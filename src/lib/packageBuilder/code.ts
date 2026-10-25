// Compact share code for `/package-builder?c=...`.
// Bit-packs the configuration and writes it as base64url. Not a secret and
// not encrypted: the link only pre-fills a builder anyone can open blank.
// Codes are scoped to one package: always encode and decode against the same
// PackageDef, the one the desk link names. Version 2 carries the per-day
// declaration, crew, lighting and lens model; older codes fail the version
// check and open blank.
import { addDays } from "./pricing";
import { blankState, normalize, QUICK_ROLES, type BuilderState } from "./state";
import type { PackageDef } from "./packages/types";

const VERSION = 2;

class Bits {
  bytes: number[] = [];
  private n = 0;
  write(value: number, width: number) {
    for (let i = width - 1; i >= 0; i--) {
      if (this.n % 8 === 0) this.bytes.push(0);
      if ((value >> i) & 1) this.bytes[this.bytes.length - 1] |= 0x80 >> this.n % 8;
      this.n++;
    }
  }
}

class Reader {
  private n = 0;
  constructor(private bytes: Uint8Array) {}
  read(width: number): number {
    let v = 0;
    for (let i = 0; i < width; i++) {
      const byte = this.bytes[this.n >> 3];
      if (byte === undefined) throw new Error("short");
      v = (v << 1) | ((byte >> (7 - (this.n % 8))) & 1);
      this.n++;
    }
    return v;
  }
  /** True once every written bit has been consumed. Padding is zeros, so a
   *  code without a quick block ends here or with a zero run. */
  atEnd(): boolean {
    return this.n >= this.bytes.length * 8;
  }
}

const dayOffset = (pkg: PackageDef, iso: string) =>
  Math.round((Date.parse(iso + "T00:00:00Z") - Date.parse(pkg.anchorDate! + "T00:00:00Z")) / 86_400_000);

// Anchorless packages store optional dates as absolute day numbers.
const dayNum = (iso: string) => Math.round(Date.parse(iso + "T00:00:00Z") / 86_400_000);
const dateFromNum = (n: number) => new Date(n * 86_400_000).toISOString().slice(0, 10);

/** Alternatives after the default each get one bit; the default is all zeros. */
const altBits = (pkg: PackageDef) => pkg.travel?.alternatives.slice(1) ?? [];

/** The quick block exists only when quick data exists, so codes minted
 *  before quick mode (and ritual-only codes since) stay byte-identical. */
const quickUsed = (s: BuilderState) =>
  QUICK_ROLES.some((r) => s.quick.crew[r].count > 0 || s.quick.crew[r].days > 0) || s.quick.firstDate !== null;

export function encodeState(pkg: PackageDef, s: BuilderState): string {
  const b = new Bits();
  b.write(VERSION, 4);
  for (const r of pkg.days.flatMap((d) => d.rituals)) b.write(s.ticks[r.key] ? 1 : 0, 1);
  for (const d of pkg.days) {
    b.write(Math.round(s.times[d.key].start / 15), 7);
    b.write(Math.round(s.times[d.key].end / 15), 7);
  }
  for (const d of pkg.days.filter((x) => x.optional)) {
    const iso = s.dates[d.key];
    if (pkg.anchorDate === null) {
      b.write(iso ? dayNum(iso) : 0, 16);
    } else {
      const off = iso ? dayOffset(pkg, iso) : null;
      b.write(off === null || Math.abs(off) > 63 ? 0 : off + 64, 7);
    }
  }
  for (const d of pkg.days) {
    b.write(s.modes[d.key] === "mixed" ? 1 : 0, 1);
    b.write(s.litDays[d.key] ? 1 : 0, 1);
    b.write(s.drone[d.key] ? 1 : 0, 1);
    b.write(s.crew[d.key].f, 3);
    b.write(s.crew[d.key].m, 3);
  }
  b.write(s.popup ? 1 : 0, 1);
  for (const l of pkg.lenses) b.write(s.lenses[l.key] ? 1 : 0, 1);
  b.write(s.highlights, 3);
  for (const f of [s.priority, s.archival, s.interview, s.multimic]) b.write(f ? 1 : 0, 1);
  b.write(s.privacy === "custodian" ? 1 : 0, 1);
  for (const a of altBits(pkg)) b.write(s.travel === a.id ? 1 : 0, 1);
  for (const a of pkg.albums) b.write(s.albums[a.key], 3);
  if (quickUsed(s)) {
    b.write(1, 1);
    b.write(s.mode === "quick" ? 1 : 0, 1);
    for (const r of QUICK_ROLES) {
      b.write(s.quick.crew[r].count, 3);
      b.write(s.quick.crew[r].days, 3);
    }
    b.write(s.quick.firstDate ? dayNum(s.quick.firstDate) : 0, 16);
  }
  const bin = String.fromCharCode(...b.bytes);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Returns null for anything malformed; the page then opens blank. */
export function decodeState(pkg: PackageDef, code: string): BuilderState | null {
  if (!/^[A-Za-z0-9_-]{7,120}$/.test(code)) return null;
  try {
    const bin = atob(code.replace(/-/g, "+").replace(/_/g, "/"));
    const r = new Reader(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
    if (r.read(4) !== VERSION) return null;
    const s = blankState(pkg);
    for (const rit of pkg.days.flatMap((d) => d.rituals)) s.ticks[rit.key] = r.read(1) === 1;
    for (const d of pkg.days) {
      const start = r.read(7) * 15;
      const end = r.read(7) * 15;
      if (start > 1440 || end > 1440) return null;
      s.times[d.key] = { start, end };
    }
    for (const d of pkg.days.filter((x) => x.optional)) {
      if (pkg.anchorDate === null) {
        const v = r.read(16);
        s.dates[d.key] = v === 0 ? null : dateFromNum(v);
      } else {
        const v = r.read(7);
        s.dates[d.key] = v === 0 ? null : addDays(pkg.anchorDate, v - 64);
      }
    }
    for (const d of pkg.days) {
      s.modes[d.key] = r.read(1) === 1 ? "mixed" : "segregated";
      s.litDays[d.key] = r.read(1) === 1;
      s.drone[d.key] = r.read(1) === 1;
      s.crew[d.key] = { f: r.read(3), m: r.read(3) };
    }
    s.popup = r.read(1) === 1;
    for (const l of pkg.lenses) s.lenses[l.key] = r.read(1) === 1;
    s.highlights = r.read(3);
    s.priority = r.read(1) === 1;
    s.archival = r.read(1) === 1;
    s.interview = r.read(1) === 1;
    s.multimic = r.read(1) === 1;
    s.privacy = r.read(1) ? "custodian" : "nda";
    const alts = altBits(pkg);
    const picked = alts.filter(() => r.read(1) === 1)[0];
    s.travel = picked?.id ?? pkg.travel?.defaultAlternative ?? "";
    for (const a of pkg.albums) s.albums[a.key] = r.read(3);
    // Optional quick block, appended after the album data. Its presence bit
    // reads 0 in the zero padding of codes without quick data.
    if (!r.atEnd() && r.read(1) === 1) {
      s.mode = r.read(1) === 1 ? "quick" : "ritual";
      for (const role of QUICK_ROLES) {
        s.quick.crew[role] = { count: r.read(3), days: r.read(3) };
      }
      const d = r.read(16);
      s.quick.firstDate = d === 0 ? null : dateFromNum(d);
    }
    return normalize(s, pkg);
  } catch {
    return null;
  }
}
