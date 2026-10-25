import type { DayMode, EventDay, PackageDef, TravelAlternative } from "./packages/types";
import { QUICK_ROLES, type BuilderState, type QuickRole } from "./state";

/** Drawer a line folds into; ids match the page drawers. Quick mode
 *  reuses the "crew" group for its six role lines. */
export type LineCategory = "crew" | "days" | "travel" | "lighting" | "lenses" | "deliverables" | "albums" | "privacy";

/** Display order and labels for quote-line groups in the summary rail. */
export const LINE_GROUPS: { category: LineCategory; label: string }[] = [
  { category: "crew", label: "Crew" },
  { category: "days", label: "Days" },
  { category: "travel", label: "Travel" },
  { category: "lighting", label: "Lighting" },
  { category: "lenses", label: "Lenses" },
  { category: "deliverables", label: "Films and delivery" },
  { category: "albums", label: "Albums" },
  { category: "privacy", label: "Privacy" },
];

export interface Line {
  key: string;
  category: LineCategory;
  label: string;
  detail?: string;
  amount: number;
  from?: boolean;
}

export interface DayQuote {
  day: EventDay;
  date: string | null;
  covered: boolean;
  /** Declared segregated or mixed. */
  mode: DayMode;
  /** Crew booked for the day; zeroed when the day is not covered. */
  crew: { f: number; m: number };
  /** Off-camera lighting on site this day. */
  lit: boolean;
  ticked: number;
  start: number;
  end: number;
  spanMin: number;
  invalidTime: boolean;
  overtimeHours: number;
  overtimePeople: number;
  overtimeCost: number;
  drone: boolean;
}

export interface Quote {
  days: DayQuote[];
  lines: Line[];
  total: number;
  from: boolean;
  coveredCount: number;
  crewDays: number;
  firstDate: string | null;
  t14Date: string | null;
  deposit: number;
  byT14: number;
  undatedCovered: EventDay[];
  extraDates: boolean;
  /** Seasonal travel advisory fires: a dated covered day sits in an advisory
   *  month and the chosen alternative commutes. */
  advisory: boolean;
}

const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;

export function addDays(iso: string, n: number): string {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** The chosen alternative, falling back to the plan default. */
export function travelOf(pkg: PackageDef, s: BuilderState): TravelAlternative | undefined {
  const plan = pkg.travel;
  if (!plan) return undefined;
  return plan.alternatives.find((a) => a.id === s.travel) ?? plan.alternatives.find((a) => a.id === plan.defaultAlternative);
}

/** Ritual mode: every ticked day floors at one crew member. A segregated
 *  day crews only women; a mixed day is unisex, so men and women both
 *  qualify. Lighting, drone and overtime ride on the days the family set. */
export function computeQuote(pkg: PackageDef, s: BuilderState): Quote {
  const R = pkg.rates;
  const shift = R.shiftMin;
  const otHours = (min: number) => (min > shift ? Math.ceil((min - shift) / 60) : 0);
  const alt = travelOf(pkg, s);

  const days: DayQuote[] = pkg.days.map((day) => {
    const ticked = day.rituals.filter((r) => s.ticks[r.key]);
    const covered = ticked.length > 0;
    const mode: DayMode = s.modes[day.key] ?? day.mode;
    const sel = s.crew[day.key] ?? { f: 0, m: 0 };
    const crew = {
      f: covered ? sel.f : 0,
      m: covered && mode === "mixed" ? sel.m : 0,
    };
    const lit = covered && !!s.litDays[day.key];
    const t = s.times[day.key];
    const invalidTime = t.end <= t.start;
    const spanMin = invalidTime ? 0 : t.end - t.start;

    let overtimeHours = 0;
    let overtimePeople = 0;
    let overtimeCost = 0;
    if (covered && !invalidTime) {
      const people = crew.f + crew.m + (lit ? 1 : 0);
      const hours = otHours(spanMin + (alt?.commutes ? day.driveMin : 0));
      overtimeHours = people ? hours : 0;
      overtimePeople = hours ? people : 0;
      overtimeCost = hours * people * R.overtimeHour;
    }

    return {
      day,
      date: day.optional ? s.dates[day.key] : day.date,
      covered,
      mode,
      crew,
      lit,
      ticked: ticked.length,
      start: t.start,
      end: t.end,
      spanMin,
      invalidTime,
      overtimeHours,
      overtimePeople,
      overtimeCost,
      drone: covered && s.drone[day.key],
    };
  });

  const covered = days.filter((d) => d.covered);
  const femaleDays = days.reduce((n, d) => n + d.crew.f, 0);
  const maleDays = days.reduce((n, d) => n + d.crew.m, 0);
  const crewDays = femaleDays + maleDays;
  const litDays = days.filter((d) => d.lit).length;
  const droneDays = days.filter((d) => d.drone).length;
  const overtime = days.reduce((n, d) => n + d.overtimeCost, 0);
  const lines: Line[] = [];
  const add = (l: Line) => {
    if (l.amount > 0) lines.push(l);
  };
  const num = (n: number) => n.toLocaleString("en-GB");

  add({ key: "crew_f", category: "crew", label: "Female crew", detail: `${plural(femaleDays, "crew-day")} x PKR ${num(R.crewFemale)}`, amount: femaleDays * R.crewFemale });
  add({ key: "crew_m", category: "crew", label: "Male crew", detail: `${plural(maleDays, "crew-day")} x PKR ${num(R.crewMale)}`, amount: maleDays * R.crewMale });
  if (litDays)
    add({ key: "lighting", category: "lighting", label: "Off-camera lighting", detail: `${plural(litDays, "day")} x PKR ${num(R.lighting)}, kit and assistant on site`, amount: litDays * R.lighting });
  if (s.popup && covered.length) add({ key: "popup", category: "lighting", label: "Pop-up portrait session", amount: R.popupFrom, from: true });
  if (covered.length) {
    for (const l of pkg.lenses) {
      if (s.lenses[l.key]) add({ key: `lens_${l.key}`, category: "lenses", label: l.label, amount: l.price });
    }
  }
  add({ key: "drone", category: "days", label: "Drone", detail: `${plural(droneDays, "day")} x PKR ${num(R.drone)}`, amount: droneDays * R.drone });
  add({
    key: "overtime",
    category: "days",
    label: "Overtime",
    detail: `PKR ${R.overtimeHour.toLocaleString("en-GB")} per hour per person`,
    amount: overtime,
  });
  if (s.highlights > 0)
    add({ key: "highlights", category: "deliverables", label: "Highlight films", detail: `${plural(s.highlights, "film")} x PKR ${num(R.highlight)}`, amount: s.highlights * R.highlight });
  if (s.priority && covered.length) add({ key: "priority", category: "deliverables", label: "Priority Delivery", amount: R.priority });
  if (s.archival && covered.length) {
    add({ key: "archival", category: "deliverables", label: "Full ceremony film", amount: R.archival });
    if (s.interview) add({ key: "interview", category: "deliverables", label: "Sit-down interviews", amount: R.interview });
    if (s.multimic) add({ key: "multimic", category: "deliverables", label: "Multi-mic ceremony audio", amount: R.multimic });
  }
  for (const a of pkg.albums) {
    const qty = s.albums[a.key];
    add({ key: `album_${a.key}`, category: "albums", label: `${qty} x ${a.label}`, detail: `PKR ${num(a.price)} each`, amount: qty * a.price });
  }
  if (s.privacy === "custodian" && covered.length)
    add({ key: "custodian", category: "privacy", label: "Female data custodian", amount: R.custodian });
  if (crewDays && alt)
    add({ key: "travel", category: "travel", label: alt.lineLabel, detail: alt.lineDetail, amount: alt.price });

  const total = lines.reduce((n, l) => n + l.amount, 0);
  const extraDates = covered.some((d) => d.day.optional) && crewDays > 0;
  const dated = covered.map((d) => d.date).filter((d): d is string => !!d).sort();
  const firstDate = dated[0] ?? null;
  const advisoryMonths = pkg.travel?.advisory?.months ?? [];
  const advisory =
    !!alt?.commutes &&
    covered.some((d) => d.date !== null && advisoryMonths.includes(Number(d.date.slice(5, 7))));

  return {
    days,
    lines,
    total,
    from: lines.some((l) => l.from) || extraDates,
    coveredCount: covered.length,
    crewDays,
    firstDate,
    t14Date: firstDate ? addDays(firstDate, -14) : null,
    deposit: Math.round(total * 0.25),
    byT14: Math.round(total * 0.7),
    undatedCovered: covered.filter((d) => !d.date).map((d) => d.day),
    extraDates,
    advisory,
  };
}

/** Quick-mode role labels, keyed like QUICK_ROLES. */
export const QUICK_ROLE_LABEL: Record<QuickRole, string> = {
  fp: "Female photographer",
  mp: "Male photographer",
  fv: "Female videographer",
  mv: "Male videographer",
  ma: "Male assistant",
  fa: "Female assistant",
};

/** Quick-mode day rate for one role; women crew at the female rate. */
export function quickRoleRate(pkg: PackageDef, r: QuickRole): number {
  return r === "fp" || r === "fv" || r === "fa" ? pkg.rates.crewFemale : pkg.rates.crewMale;
}

/** Quick mode: one line per role with people and days booked. No day
 *  array and no travel; the ladder rides on the first function date. */
export function computeQuickQuote(pkg: PackageDef, s: BuilderState): Quote {
  const lines: Line[] = [];
  let crewDays = 0;
  for (const r of QUICK_ROLES) {
    const { count, days } = s.quick.crew[r];
    if (!count || !days) continue;
    const rate = quickRoleRate(pkg, r);
    crewDays += count * days;
    lines.push({
      key: `q_${r}`,
      category: "crew",
      label: `${count} x ${QUICK_ROLE_LABEL[r]}`,
      detail: `${plural(days, "day")} x PKR ${rate.toLocaleString("en-GB")}`,
      amount: count * days * rate,
    });
  }
  // Albums ride into quick mode too: the drawer is shared across modes.
  for (const a of pkg.albums) {
    const qty = s.albums[a.key];
    if (qty > 0)
      lines.push({ key: `album_${a.key}`, category: "albums", label: `${qty} x ${a.label}`, detail: `PKR ${a.price.toLocaleString("en-GB")} each`, amount: qty * a.price });
  }
  const total = lines.reduce((n, l) => n + l.amount, 0);
  const firstDate = s.quick.firstDate;
  return {
    days: [],
    lines,
    total,
    from: false,
    coveredCount: 0,
    crewDays,
    firstDate,
    t14Date: firstDate ? addDays(firstDate, -14) : null,
    deposit: Math.round(total * 0.25),
    byT14: Math.round(total * 0.7),
    undatedCovered: [],
    extraDates: false,
    advisory: false,
  };
}

/** PKR 325,000 */
export const pkr = (n: number) => `PKR ${n.toLocaleString("en-GB")}`;

/** Minutes since midnight as a 12-hour clock time. */
export function formatTime(min: number): string {
  const h24 = Math.floor(min / 60) % 24;
  const m = min % 60;
  const suffix = h24 < 12 ? "am" : "pm";
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  return m ? `${h}:${String(m).padStart(2, "0")} ${suffix}` : `${h} ${suffix}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** ISO date as "24 Dec"; the flag adds the year. */
export function formatDate(iso: string, withYear = false): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}${withYear ? ` ${y}` : ""}`;
}