import type { DayMode, PackageDef, Privacy, Travel } from "./packages/types";

/** The builder's two workflows. "ritual" ticks moments day by day; "quick"
 *  counts crew and booking days directly. Both keep their inputs, so a
 *  family can move between them without losing work. */
export type BuilderMode = "ritual" | "quick";

/** Quick-mode crew roles, in display order: the six headcount rows. */
export const QUICK_ROLES = ["fp", "mp", "fv", "mv", "ma", "fa"] as const;
export type QuickRole = (typeof QUICK_ROLES)[number];

export interface QuickCrew {
  /** People booked. */
  count: number;
  /** Booking days per person. */
  days: number;
}

export interface QuickState {
  crew: Record<QuickRole, QuickCrew>;
  /** First function date; sets the payment ladder dates. Null while open. */
  firstDate: string | null;
}

/** Crew booked for one day, by gender. A segregated day takes no men. */
export interface DayCrew {
  f: number;
  m: number;
}

export interface BuilderState {
  mode: BuilderMode;
  quick: QuickState;
  ticks: Record<string, boolean>;
  times: Record<string, { start: number; end: number }>;
  /** Only optional days carry an editable date. */
  dates: Record<string, string | null>;
  /** Segregated or mixed, declared per day. */
  modes: Record<string, DayMode>;
  /** Crew per day by gender; ritual ticks raise the floor from zero. */
  crew: Record<string, DayCrew>;
  /** Days with off-camera lighting on site. */
  litDays: Record<string, boolean>;
  drone: Record<string, boolean>;
  /** Extra glass beyond the default 20-85mm on every body. */
  lenses: Record<string, boolean>;
  popup: boolean;
  /** Number of highlight films. */
  highlights: number;
  priority: boolean;
  archival: boolean;
  interview: boolean;
  multimic: boolean;
  /** Album quantities, by album key. */
  albums: Record<string, number>;
  privacy: Privacy;
  travel: Travel;
}

/** Blank builder for a package. Every day floors at one female crew member;
 *  days whose rituals justify lighting arrive switched on; the travel plan's
 *  default alternative is the starting selection. */
export function blankState(pkg: PackageDef): BuilderState {
  return {
    mode: "ritual",
    quick: {
      crew: Object.fromEntries(QUICK_ROLES.map((r) => [r, { count: 0, days: 0 }])) as Record<QuickRole, QuickCrew>,
      firstDate: null,
    },
    ticks: Object.fromEntries(pkg.days.flatMap((d) => d.rituals.map((r) => [r.key, false]))),
    times: Object.fromEntries(pkg.days.map((d) => [d.key, { start: d.start, end: d.end }])),
    dates: Object.fromEntries(pkg.days.filter((d) => d.optional).map((d) => [d.key, null])),
    modes: Object.fromEntries(pkg.days.map((d) => [d.key, d.mode])),
    crew: Object.fromEntries(pkg.days.map((d) => [d.key, { f: 1, m: 0 }])),
    litDays: Object.fromEntries(pkg.days.map((d) => [d.key, d.rituals.some((r) => !!r.lights)])),
    drone: Object.fromEntries(pkg.days.map((d) => [d.key, false])),
    lenses: Object.fromEntries(pkg.lenses.map((l) => [l.key, false])),
    popup: false,
    highlights: 0,
    priority: false,
    archival: false,
    interview: false,
    multimic: false,
    albums: Object.fromEntries(pkg.albums.map((a) => [a.key, 0])),
    privacy: "nda",
    travel: pkg.travel?.defaultAlternative ?? "",
  };
}

/** Keeps dependent options consistent after any change. Men cannot crew a
 *  segregated day; ceremony audio needs the full ceremony film. */
export function normalize(s: BuilderState, pkg: PackageDef): BuilderState {
  let out = s;
  for (const d of pkg.days) {
    const c = out.crew[d.key];
    if (out.modes[d.key] === "segregated" && c?.m) {
      out = { ...out, crew: { ...out.crew, [d.key]: { ...c, m: 0 } } };
    }
  }
  if (!out.archival && (out.interview || out.multimic)) {
    out = { ...out, interview: false, multimic: false };
  }
  return out;
}
