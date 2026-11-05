/* Resource-based quote builder. The customer picks disciplines, quantities and
 * editing hours; published rate-card rows price every line. No packages, no tiers.
 * Confidential internal costs stay in scripts/internal/ and never reach this module.
 */
import { z } from 'zod';
import { buildWhatsAppHref } from './whatsapp';
import { laborBenchmarks, physicalProducts } from './dignitas/rulepack';
import { money, publicLevelName } from './modularBuilder';

export { money, publicLevelName };

export const QUOTE_BUILDER_VERSION = 2;

const levelSchema = z.enum(['L1', 'L2', 'L3', 'L4', 'L5']);
const genderSchema = z.enum(['none', 'female', 'male']);

export const personnelLineSchema = z.object({
  id: z.string().max(40),
  familyId: z.string().max(20),
  level: levelSchema,
  people: z.number().int().min(1).max(12),
  shifts: z.number().int().min(1).max(30),
  gender: genderSchema,
});
export const editingLineSchema = z.object({
  id: z.string().max(40),
  familyId: z.string().max(20),
  level: levelSchema,
  hours: z.number().int().min(1).max(500),
});
export const extraLineSchema = z.object({
  token: z.string().max(20),
  quantity: z.number().int().min(1).max(50),
});
export const briefSchema = z.object({
  version: z.literal(2),
  name: z.string().max(80).default(''),
  contact: z.string().max(120).default(''),
  eventDescription: z.string().max(1500).default(''),
  location: z.string().max(200).default(''),
  technical: z.string().max(1000).default(''),
  notes: z.string().max(2000).default(''),
  personnel: z.array(personnelLineSchema).max(24).default([]),
  editing: z.array(editingLineSchema).max(12).default([]),
  extras: z.array(extraLineSchema).max(12).default([]),
});
export type PersonnelLine = z.infer<typeof personnelLineSchema>;
export type EditingLine = z.infer<typeof editingLineSchema>;
export type ExtraLine = z.infer<typeof extraLineSchema>;
export type Brief = z.infer<typeof briefSchema>;

/* ---------- Catalogs, derived from the published rate card ---------- */

export type Discipline = { familyId: string; family: string; levels: string[]; unit: string };

const levelSort = (a: string, b: string) => parseInt(a.slice(1), 10) - parseInt(b.slice(1), 10);

const disciplinesByUnit = (unit: string): Discipline[] => {
  const order: string[] = [];
  const byFamily = new Map<string, Discipline>();
  for (const row of Object.values(laborBenchmarks)) {
    if (row.unit !== unit) continue;
    let d = byFamily.get(row.family_id);
    if (!d) {
      d = { familyId: row.family_id, family: row.family, levels: [], unit };
      byFamily.set(row.family_id, d);
      order.push(row.family_id);
    }
    d.levels.push(`L${row.level}`);
  }
  return order.map(id => {
    const d = byFamily.get(id)!;
    d.levels.sort(levelSort);
    return d;
  });
};

/** Every discipline billed per standard shift. */
export const personnelDisciplines = disciplinesByUnit('per standard shift');
/** Every editing discipline billed per hour. */
export const editingDisciplines = disciplinesByUnit('per hour');
/** Physical deliverables with a published price. Unpriced products are excluded. */
export const extraCatalog = Object.entries(physicalProducts)
  .filter(([, p]) => p.map_pkr !== null)
  .map(([token, p]) => ({ token, name: p.name, mapPkr: p.map_pkr as number }));

export const disciplineById = (familyId: string): Discipline | undefined =>
  [...personnelDisciplines, ...editingDisciplines].find(d => d.familyId === familyId);

/** Only the seniorities that exist for the chosen discipline. */
export const levelsForFamily = (familyId: string): string[] =>
  Object.values(laborBenchmarks)
    .filter(r => r.family_id === familyId)
    .map(r => `L${r.level}`)
    .sort(levelSort);

/** Editing guidance from the published finishing benchmarks. Guides, not bundles. */
export const EDITING_GUIDANCE = [
  { hours: 12, text: 'Around 12 hours: basic selection and assembly.' },
  { hours: 22, text: 'Around 22 hours: developed color and narrative.' },
  { hours: 36, text: 'Around 36 hours: intensive finishing.' },
];

/* ---------- Live pricing ---------- */

export type LineSection = 'personnel' | 'editing' | 'extras';
export type QuoteLine = {
  section: LineSection;
  label: string;
  detail: string;
  quantity: number;
  unit: string;
  rate: number | null;
  total: number | null;
  note: string;
};

const rateRow = (familyId: string, level: string) => laborBenchmarks[`${familyId}-${level}`] ?? null;
const plural = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`;

/** Gender preference is a staffing requirement and never changes the rate. */
export function personnelQuoteLine(line: PersonnelLine): QuoteLine {
  const row = rateRow(line.familyId, line.level);
  const rate = row?.map_pkr ?? null;
  const genderText = line.gender === 'none' ? '' : `, ${line.gender} professional${line.people > 1 ? 's' : ''} preferred`;
  return {
    section: 'personnel',
    label: `${publicLevelName(line.level)} ${row?.family ?? 'Selected discipline'}`,
    detail: `at least ${plural(line.people, 'professional')}${genderText}`,
    quantity: line.shifts,
    unit: 'shift',
    rate,
    total: rate === null ? null : rate * line.shifts,
    note: line.people > line.shifts
      ? `${line.people} professionals minimum across ${plural(line.shifts, 'shift')}; the desk confirms how the shifts split.`
      : '',
  };
}

export function editingQuoteLine(line: EditingLine): QuoteLine {
  const row = rateRow(line.familyId, line.level);
  const rate = row?.map_pkr ?? null;
  return {
    section: 'editing',
    label: `${publicLevelName(line.level)} ${row?.family ?? 'Editing discipline'}`,
    detail: 'editing hours',
    quantity: line.hours,
    unit: 'hour',
    rate,
    total: rate === null ? null : rate * line.hours,
    note: '',
  };
}

export function extraQuoteLine(line: ExtraLine): QuoteLine {
  const row = physicalProducts[line.token];
  const rate = row?.map_pkr ?? null;
  return {
    section: 'extras',
    label: row?.name ?? 'Selected deliverable',
    detail: 'priced deliverable',
    quantity: line.quantity,
    unit: 'item',
    rate,
    total: rate === null ? null : rate * line.quantity,
    note: '',
  };
}

export type Estimate = {
  lines: QuoteLine[];
  personnel: QuoteLine[];
  editing: QuoteLine[];
  extras: QuoteLine[];
  pricedSubtotal: number;
  hasLines: boolean;
  awaiting: boolean;
  /** Null while any selected line has no approved rate. */
  total: number | null;
};

export function estimateBrief(b: Brief): Estimate {
  const personnel = b.personnel.map(personnelQuoteLine);
  const editing = b.editing.map(editingQuoteLine);
  const extras = b.extras.map(extraQuoteLine);
  const lines = [...personnel, ...editing, ...extras];
  const pricedSubtotal = lines.reduce((n, l) => n + (l.total ?? 0), 0);
  const awaiting = lines.some(l => l.total === null);
  return {
    lines, personnel, editing, extras,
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
  const extra = [l.detail, l.note].filter(Boolean).join('; ');
  return extra ? `${row} (${extra})` : row;
};

const sectionBlock = (title: string, lines: QuoteLine[]): string[] =>
  lines.length ? [title, ...lines.map(lineText)] : [`${title}: none selected`];

export function briefMessage(b: Brief): string {
  const e = estimateBrief(b);
  const out = [
    'Hello Dignitas,',
    'Please quote the production resources I have selected.',
    `Name: ${b.name.trim() || 'To share on reply'}`,
    `Contact: ${b.contact.trim() || 'To share on reply'}`,
    `Event or project: ${b.eventDescription.trim() || 'To describe on reply'}`,
    `Location: ${b.location.trim() || 'To confirm'}`,
  ];
  if (b.technical.trim()) out.push(`Technical requirements beyond the standard kit: ${b.technical.trim()}`);
  out.push(
    '', ...sectionBlock('Production personnel', e.personnel),
    '', ...sectionBlock('Editing hours', e.editing),
    '', ...sectionBlock('Additional deliverables', e.extras),
  );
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

export const newPersonnelLine = (id: string): PersonnelLine => ({
  id, familyId: personnelDisciplines[0]?.familyId ?? 'LAB-01', level: 'L3', people: 1, shifts: 1, gender: 'none',
});
export const newEditingLine = (id: string): EditingLine => ({
  id, familyId: editingDisciplines[0]?.familyId ?? 'LAB-16', level: 'L2', hours: 12,
});
export const defaultBrief = (): Brief => briefSchema.parse({
  version: 2, name: '', contact: '', eventDescription: '', location: '', technical: '', notes: '',
  personnel: [newPersonnelLine('p1')], editing: [], extras: [],
});
