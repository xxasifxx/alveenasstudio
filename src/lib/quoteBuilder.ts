/* Day-by-day quote builder. The customer configures each day's crew, picks
 * deliverables, and states how the day runs. Every price is grounded in the
 * published rate card: crew lines are the card's MSRP labor shift plus a small
 * owner-operator kit allowance (professionals bring their own gear), and
 * deliverables are the card's MSRP product and finishing rows. Preferences
 * (segregation, off-site shoots) shape staffing and the final quotation; they
 * never change this indicative estimate. Confidential internal costs stay in
 * scripts/internal/ and never reach this module.
 */
import { z } from 'zod';
import { buildWhatsAppHref } from './whatsapp';
import { finishingBenchmarks, laborBenchmarks, physicalProducts } from './dignitas/rulepack';
import { money } from './modularBuilder';

export { money };

export const QUOTE_BUILDER_VERSION = 3;

/* ---------- Brief schema ---------- */

const genderSchema = z.enum(['none', 'female', 'male']);
const crewRoleSchema = z.enum(['photographer', 'videographer', 'drone', 'lighting', 'coordinator', 'sound']);
const crewLevelSchema = z.enum(['junior', 'associate', 'senior', 'lead']);
const filmSchema = z.enum(['none', 'highlight', 'full', 'cinematic']);

export const crewMemberSchema = z.object({
  id: z.string().max(40),
  role: crewRoleSchema,
  level: crewLevelSchema,
  gender: genderSchema,
});
export const daySchema = z.object({
  id: z.string().max(40),
  label: z.string().max(60).default(''),
  crew: z.array(crewMemberSchema).max(12).default([]),
});
export const deliverablesSchema = z.object({
  retouch: z.boolean().default(false),
  film: filmSchema.default('none'),
  reels: z.number().int().min(0).max(10).default(0),
  album: z.number().int().min(0).max(6).default(0),
  woodenBox: z.number().int().min(0).max(6).default(0),
  parentBooks: z.number().int().min(0).max(6).default(0),
  usb: z.number().int().min(0).max(10).default(0),
});
export const preferencesSchema = z.object({
  layout: z.enum(['mixed', 'segregated']).default('mixed'),
  areaA: z.string().max(60).default("Family / ladies' side"),
  areaB: z.string().max(60).default("Gents' side"),
  womenOnlyA: z.boolean().default(true),
  menOnlyB: z.boolean().default(true),
  offSite: z.boolean().default(false),
  offSiteDetail: z.string().max(200).default(''),
});
export const briefSchema = z.object({
  version: z.literal(3),
  name: z.string().max(80).default(''),
  contact: z.string().max(120).default(''),
  eventDescription: z.string().max(1500).default(''),
  location: z.string().max(200).default(''),
  notes: z.string().max(2000).default(''),
  days: z.array(daySchema).min(1).max(14),
  deliverables: deliverablesSchema,
  preferences: preferencesSchema,
});
export type CrewRole = z.infer<typeof crewRoleSchema>;
export type CrewLevel = z.infer<typeof crewLevelSchema>;
export type CrewMember = z.infer<typeof crewMemberSchema>;
export type Day = z.infer<typeof daySchema>;
export type Deliverables = z.infer<typeof deliverablesSchema>;
export type Preferences = z.infer<typeof preferencesSchema>;
export type Brief = z.infer<typeof briefSchema>;

/* ---------- Rates, derived from the published rate card ---------- */

const laborMsrp = (id: string): number | null => laborBenchmarks[id]?.msrp_pkr ?? null;
const withKit = (base: number | null, allowance: number): number | null =>
  base === null ? null : base + allowance;

/** Owner-operator kit allowances. Professionals bring their own gear, so these
 * are small wear-and-tear allowances, not rental-house rates. The lead
 * photographer allowance covers stand lighting and a specialist portrait lens. */
export const KIT_ALLOWANCE = {
  standard: 2000,
  video: 4000,
  leadPhoto: 8000,
  leadVideo: 5000,
  drone: 7000,
} as const;

/** Turnkey shift rates: published MSRP labor plus the owner-operator allowance.
 * Camera and drone roles carry a kit allowance; lighting, coordination and
 * sound are labor-only — extra lighting or sound equipment and production
 * transport are quoted by the desk, never invented here. */
export const CREW_RATES: Record<CrewRole, Record<CrewLevel, number | null>> = {
  photographer: {
    junior: withKit(laborMsrp('LAB-01-L1'), KIT_ALLOWANCE.standard),
    associate: withKit(laborMsrp('LAB-01-L2'), KIT_ALLOWANCE.standard),
    senior: withKit(laborMsrp('LAB-01-L3'), KIT_ALLOWANCE.standard),
    lead: withKit(laborMsrp('LAB-01-L4'), KIT_ALLOWANCE.leadPhoto),
  },
  videographer: {
    junior: withKit(laborMsrp('LAB-04-L1'), KIT_ALLOWANCE.video),
    associate: withKit(laborMsrp('LAB-04-L2'), KIT_ALLOWANCE.video),
    senior: withKit(laborMsrp('LAB-04-L3'), KIT_ALLOWANCE.video),
    lead: withKit(laborMsrp('LAB-04-L4'), KIT_ALLOWANCE.leadVideo),
  },
  drone: {
    junior: null,
    associate: null,
    senior: withKit(laborMsrp('LAB-07-L3'), KIT_ALLOWANCE.drone),
    lead: null,
  },
  lighting: {
    junior: laborMsrp('LAB-09-L1'),
    associate: laborMsrp('LAB-09-L2'),
    senior: laborMsrp('LAB-09-L3'),
    lead: laborMsrp('LAB-09-L4'),
  },
  coordinator: {
    junior: laborMsrp('LAB-12-L1'),
    associate: laborMsrp('LAB-12-L2'),
    senior: laborMsrp('LAB-12-L3'),
    lead: laborMsrp('LAB-12-L4'),
  },
  sound: {
    junior: laborMsrp('LAB-11-L1'),
    associate: laborMsrp('LAB-11-L2'),
    senior: laborMsrp('LAB-11-L3'),
    lead: laborMsrp('LAB-11-L4'),
  },
};

export const crewRate = (role: CrewRole, level: CrewLevel): number | null => CREW_RATES[role][level];

export const ROLE_LABELS: Record<CrewRole, string> = {
  photographer: 'Photographer',
  videographer: 'Videographer',
  drone: 'Drone operator',
  lighting: 'Lighting operator',
  coordinator: 'Floor manager',
  sound: 'Sound technician',
};
export const LEVEL_LABELS: Record<CrewLevel, string> = {
  junior: 'Junior',
  associate: 'Associate',
  senior: 'Senior',
  lead: 'Lead',
};
/** What each seniority means, in plain words. */
export const LEVEL_HELP: Record<CrewLevel, string> = {
  junior: 'Works under direction, never alone.',
  associate: 'Works independently.',
  senior: 'Can direct a junior teammate.',
  lead: 'Coordinates the crew and brings specialist kit.',
};
/** The seniorities offered per role. Drone work starts at Senior: a licensed
 * commercial operator. */
export const LEVELS_FOR_ROLE: Record<CrewRole, CrewLevel[]> = {
  photographer: ['junior', 'associate', 'senior', 'lead'],
  videographer: ['junior', 'associate', 'senior', 'lead'],
  drone: ['senior'],
  lighting: ['junior', 'associate', 'senior', 'lead'],
  coordinator: ['junior', 'associate', 'senior', 'lead'],
  sound: ['junior', 'associate', 'senior', 'lead'],
};

/** Rate-card staffing rule: a camera junior works under direction. The day
 * needs at least one Senior or Lead camera professional, plus another
 * independent (Associate or higher) professional, per two professionals at
 * most one junior. A junior never shoots alone. */
export const juniorCapacity = (day: Day): { pros: number; directors: number; juniors: number; over: boolean } => {
  const camera = day.crew.filter(m => m.role === 'photographer' || m.role === 'videographer');
  const pros = camera.filter(m => m.level !== 'junior').length;
  const directors = camera.filter(m => m.level === 'senior' || m.level === 'lead').length;
  const juniors = camera.length - pros;
  const over = juniors > 0 && (juniors > Math.floor(pros / 2) || directors === 0);
  return { pros, directors, juniors, over };
};

/** Curated photo editing per event day: eight Associate editor hours at the published MSRP hour. */
export const RETOUCH_HOURS_PER_DAY = 8;
export const RETOUCH_PER_DAY: number | null = (() => {
  const hour = laborMsrp('LAB-16-L2');
  return hour === null ? null : hour * RETOUCH_HOURS_PER_DAY;
})();

export type FilmId = Exclude<z.infer<typeof filmSchema>, 'none'>;
export const FILMS: Array<{ id: FilmId; label: string; price: number | null; blurb: string }> = [
  { id: 'highlight', label: 'Highlight film', price: finishingBenchmarks.Budget?.msrp_pkr ?? null, blurb: 'A short montage with licensed music.' },
  { id: 'full', label: 'Full film', price: finishingBenchmarks.Standard?.msrp_pkr ?? null, blurb: 'A narrative edit with sound design.' },
  { id: 'cinematic', label: 'Cinematic film', price: finishingBenchmarks.Cinematic?.msrp_pkr ?? null, blurb: 'Fine-art grading with retouched hero frames.' },
];

/** Short-form reels: half an hour of editing each, priced as a flat approved rate. */
export const REELS_PRICE = 2000;
export const REELS_MAX = 10;

export type ProductKey = 'album' | 'woodenBox' | 'parentBooks' | 'usb';
const product = (token: string) => ({
  name: physicalProducts[token]?.name ?? 'Deliverable',
  price: physicalProducts[token]?.msrp_pkr ?? null,
});
export const PRODUCTS: Array<{ key: ProductKey; name: string; price: number | null }> = [
  { key: 'album', ...product('PRN-03') },
  { key: 'woodenBox', ...product('PRN-04') },
  { key: 'parentBooks', ...product('PRN-05') },
  { key: 'usb', ...product('PRN-08') },
];

/* ---------- Live estimate ---------- */

export type QuoteLine = {
  section: 'crew' | 'deliverables';
  /** Grouping label such as "Day 2 (Walima)"; empty for deliverables. */
  day: string;
  label: string;
  detail: string;
  quantity: number;
  unit: string;
  rate: number | null;
  total: number | null;
};

export const dayName = (index: number, label: string): string =>
  `Day ${index + 1}${label.trim() ? ` (${label.trim()})` : ''}`;

const genderText = (g: CrewMember['gender']): string =>
  g === 'none' ? '' : `${g} professional preferred`;

export function crewQuoteLine(day: string, m: CrewMember): QuoteLine {
  const rate = crewRate(m.role, m.level);
  return {
    section: 'crew',
    day,
    label: `${LEVEL_LABELS[m.level]} ${ROLE_LABELS[m.role].toLowerCase()}`,
    detail: genderText(m.gender),
    quantity: 1,
    unit: 'shift',
    rate,
    total: rate,
  };
}

export function deliverableLines(b: Brief): QuoteLine[] {
  const lines: QuoteLine[] = [];
  const d = b.deliverables;
  if (d.retouch) {
    lines.push({
      section: 'deliverables', day: '',
      label: 'Curated photo editing',
      detail: `about ${RETOUCH_HOURS_PER_DAY} editor hours per event day`,
      quantity: b.days.length, unit: 'event day',
      rate: RETOUCH_PER_DAY,
      total: RETOUCH_PER_DAY === null ? null : RETOUCH_PER_DAY * b.days.length,
    });
  }
  const film = FILMS.find(f => f.id === d.film);
  if (film) {
    lines.push({
      section: 'deliverables', day: '',
      label: film.label, detail: film.blurb,
      quantity: 1, unit: 'film', rate: film.price, total: film.price,
    });
  }
  if (d.reels > 0) {
    lines.push({
      section: 'deliverables', day: '',
      label: 'Short-form reels', detail: 'vertical clips for sharing',
      quantity: d.reels, unit: 'reel', rate: REELS_PRICE,
      total: REELS_PRICE * d.reels,
    });
  }
  for (const p of PRODUCTS) {
    const qty = d[p.key];
    if (qty > 0) {
      lines.push({
        section: 'deliverables', day: '',
        label: p.name, detail: '',
        quantity: qty, unit: 'item', rate: p.price,
        total: p.price === null ? null : p.price * qty,
      });
    }
  }
  return lines;
}

export type Estimate = {
  lines: QuoteLine[];
  crew: QuoteLine[];
  deliverables: QuoteLine[];
  pricedSubtotal: number;
  hasLines: boolean;
  awaiting: boolean;
  /** Null while any selected line has no approved rate. */
  total: number | null;
};

export function estimateBrief(b: Brief): Estimate {
  // Identical crew members on the same day (same role, seniority and gender
  // preference) collapse into one line with a quantity, so two Associate
  // photographers price as "2 shifts", not the same line twice.
  const crew = b.days.flatMap((day, i) => {
    const name = dayName(i, day.label);
    const merged: QuoteLine[] = [];
    for (const m of day.crew) {
      const line = crewQuoteLine(name, m);
      const same = merged.find(x => x.label === line.label && x.detail === line.detail && x.rate === line.rate);
      if (same) {
        same.quantity += 1;
        same.total = same.rate === null ? null : same.rate * same.quantity;
      } else {
        merged.push(line);
      }
    }
    return merged;
  });
  const deliverables = deliverableLines(b);
  const lines = [...crew, ...deliverables];
  const pricedSubtotal = lines.reduce((n, l) => n + (l.total ?? 0), 0);
  const awaiting = lines.some(l => l.total === null);
  return {
    lines, crew, deliverables,
    pricedSubtotal,
    hasLines: lines.length > 0,
    awaiting,
    total: awaiting ? null : pricedSubtotal,
  };
}

/* ---------- WhatsApp brief and share codec ---------- */

const lineText = (l: QuoteLine): string => {
  const unit = l.quantity === 1 ? l.unit : `${l.unit}s`;
  const price = l.rate === null ? 'awaiting quotation' : `${money(l.rate)} per ${l.unit}`;
  const row = `${l.label}: ${l.quantity} ${unit} at ${price} = ${l.total === null ? 'awaiting quotation' : money(l.total)}`;
  return l.detail ? `${row} (${l.detail})` : row;
};

const preferenceText = (p: Preferences): string[] => {
  const out: string[] = [];
  if (p.layout === 'segregated') {
    const side = (name: string, note: string) => `${name.trim() || 'Unnamed side'}${note}`;
    out.push(`Segregated coverage: ${side(p.areaA, p.womenOnlyA ? ' (women-only team)' : '')} and ${side(p.areaB, p.menOnlyB ? ' (men-only team)' : '')}. Please staff each side to suit.`);
  } else {
    out.push('Mixed coverage: one team moves freely.');
  }
  if (p.offSite) {
    out.push(`Off-site shoot requested${p.offSiteDetail.trim() ? `: ${p.offSiteDetail.trim()}` : ''}. Timing and location to confirm with the desk.`);
  }
  return out;
};

export function briefMessage(b: Brief): string {
  const e = estimateBrief(b);
  const out = [
    'Hello Dignitas,',
    'Please quote the coverage I have planned.',
    `Name: ${b.name.trim() || 'To share on reply'}`,
    `Contact: ${b.contact.trim() || 'To share on reply'}`,
    `Event or project: ${b.eventDescription.trim() || 'To describe on reply'}`,
    `Location: ${b.location.trim() || 'To confirm'}`,
    '',
  ];
  b.days.forEach((day, i) => {
    const lines = e.crew.filter(l => l.day === dayName(i, day.label));
    out.push(lines.length ? `${dayName(i, day.label)}:` : `${dayName(i, day.label)}: no crew selected`);
    out.push(...lines.map(lineText));
    if (juniorCapacity(day).over) {
      out.push(`Note: junior crew on ${dayName(i, day.label)} work under direction. Please confirm staffing; each junior needs a Senior or Lead plus another independent professional.`);
    }
  });
  out.push('', e.deliverables.length ? 'Deliverables:' : 'Deliverables: none selected');
  out.push(...e.deliverables.map(lineText));
  out.push('', 'How the day runs:', ...preferenceText(b.preferences));
  if (b.notes.trim()) out.push('', `Requests needing quotation: ${b.notes.trim()}`);
  out.push(
    '',
    `Priced subtotal: ${money(e.pricedSubtotal)}`,
    `Total: ${e.total === null ? 'awaiting quotation on some items' : money(e.total)}`,
    'Working public benchmarks, not a confirmed studio offer. Please confirm scope, suitable professionals and the final quotation. No availability or booking is confirmed.',
    'Sent from photo-studio.online',
  );
  return out.join('\n');
}
export const briefHref = (b: Brief) => buildWhatsAppHref(briefMessage(b));

export function encodeBrief(b: Brief): string {
  return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(briefSchema.parse(b)))))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function decodeBrief(encoded: string): Brief | null {
  try {
    if (encoded.length > 60000) return null;
    const text = new TextDecoder().decode(Uint8Array.from(atob(encoded.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
    const parsed = briefSchema.safeParse(JSON.parse(text));
    return parsed.success ? parsed.data : null;
  } catch { return null; }
}
export function briefFromSearch(search: string): { brief: Brief; invalid: boolean } {
  const encoded = new URLSearchParams(search).get('scope');
  if (encoded) {
    const b = decodeBrief(encoded);
    return { brief: b ?? defaultBrief(), invalid: !b };
  }
  return { brief: defaultBrief(), invalid: false };
}

/* ---------- Defaults ---------- */

export const newCrewMember = (id: string, role: CrewRole = 'photographer'): CrewMember => ({
  id,
  role,
  level: role === 'drone' ? 'senior' : 'associate',
  gender: 'none',
});
export const newDay = (id: string): Day => ({
  id, label: '', crew: [newCrewMember(`${id}-c1`)],
});
export const defaultBrief = (): Brief => briefSchema.parse({
  version: 3,
  name: '', contact: '', eventDescription: '', location: '', notes: '',
  days: [newDay('d1')],
  deliverables: { retouch: false, film: 'none', reels: 0, album: 0, woodenBox: 0, parentBooks: 0, usb: 0 },
  preferences: {
    layout: 'mixed', areaA: "Family / ladies' side", areaB: "Gents' side",
    womenOnlyA: true, menOnlyB: true, offSite: false, offSiteDetail: '',
  },
});
