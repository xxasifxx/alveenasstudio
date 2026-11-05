import { z } from 'zod';
import type { BuilderBand, BuilderObjective, BuilderRegion } from './packageBuilderEngine';
import { buildWhatsAppHref } from './whatsapp';
import { engineEvaluation, tierOf, packageFor, type EngineEvaluation } from './dignitas/adapter';
import { finishingBenchmarks, physicalProducts, constraints, craftLabel, packageById, type Tier } from './dignitas/rulepack';

export const objectives: BuilderObjective[] = ['budget', 'standard', 'cinematic'];
export const bands: BuilderBand[] = ['bronze', 'silver', 'gold'];
export const genders = ['Any', 'Female', 'Male'] as const;
const genderSchema = z.enum(genders);
const areaSchema = z.object({ name: z.string().max(100), photo: z.boolean(), video: z.boolean(), womenOnly: z.boolean() });
const componentSchema = z.object({
  id: z.string().max(100), kind: z.enum(['function', 'session']), name: z.string().max(100),
  date: z.string().max(30), start: z.string().max(10).default(''), venue: z.string().max(200), hours: z.number().min(1).max(24),
  photo: z.boolean(), video: z.boolean(), segregated: z.boolean(), simultaneous: z.boolean(),
  areas: z.array(areaSchema).min(1).max(6), photoGender: genderSchema, videoGender: genderSchema,
  professional: z.string().max(150), creative: z.enum(['Documentary', 'Posed portraits', 'Cinematic outdoor portraits']),
  subjects: z.string().max(300), privacy: z.string().max(1000),
  objective: z.enum(['budget', 'standard', 'cinematic']), band: z.enum(['bronze', 'silver', 'gold']),
  finish: z.enum(['budget', 'standard', 'cinematic']), reels: z.number().int().min(0).max(20),
  album: z.boolean(), extraPhoto: z.number().int().min(0).max(10), extraVideo: z.number().int().min(0).max(10),
  options: z.record(z.boolean()), platinum: z.boolean(),
});
export const proposalSchema = z.object({ version: z.literal(1), region: z.enum(['lahore', 'twin-cities', 'sialkot']), studio: z.string().max(100).default(''), components: z.array(componentSchema).min(1).max(12), notes: z.string().max(3000) });
export type CoverageComponent = z.infer<typeof componentSchema>;
export type Proposal = z.infer<typeof proposalSchema>;
export function newComponent(id: string, name = 'Baraat', kind: CoverageComponent['kind'] = 'function'): CoverageComponent {
  return { id, kind, name, date: '', start: '', venue: '', hours: 5, photo: true, video: kind === 'function', segregated: false, simultaneous: true, areas: [{ name: 'Main function', photo: true, video: true, womenOnly: false }], photoGender: 'Any', videoGender: 'Any', professional: '',
    creative: kind === 'session' ? 'Posed portraits' : 'Documentary', subjects: 'Couple, family and guests', privacy: '',
    objective: 'standard', band: 'bronze', finish: 'standard', reels: 0, album: false, extraPhoto: 0, extraVideo: 0, options: {}, platinum: false };
}
export const defaultProposal = (): Proposal => ({ version: 1, region: 'sialkot', studio: '', components: [newComponent('baraat')], notes: '' });

/** Access constraints are separate from gender preference. Inaccessible roles never satisfy an area. */
export function coverageCapacity(c: CoverageComponent) {
  const areas = c.segregated ? c.areas : [{ name: 'Main function', photo: c.photo, video: c.video, womenOnly: false }];
  const assignments = areas.flatMap(a => (['photo', 'video'] as const).flatMap(media => {
    if (!c[media] || !a[media]) return [];
    const preferred = media === 'photo' ? c.photoGender : c.videoGender;
    return [{ area: a.name, media, gender: a.womenOnly ? 'Female' : preferred, restricted: a.womenOnly && preferred === 'Male' }];
  }));
  const count = (media: 'photo' | 'video') => {
    const selected = assignments.filter(a => a.media === media);
    if (c.simultaneous) return selected.length;
    const specific = new Set(selected.map(a => a.gender).filter(g => g !== 'Any'));
    return Math.max(selected.length ? 1 : 0, specific.size);
  };
  return { photo: count('photo') + c.extraPhoto, video: count('video') + c.extraVideo, assignments };
}

export type LineKind = 'package' | 'included' | 'addition' | 'quote';
export type PublicLine = { label: string; amount: number | null; map: number | null; note: string; included?: boolean; kind?: LineKind };
export const lineKind = (l: PublicLine, index: number): LineKind => l.included ? 'included' : l.amount === null ? 'quote' : index === 0 ? 'package' : 'addition';

export const money = (n: number | null) => n === null ? 'Awaiting quotation' : `PKR ${n.toLocaleString('en-PK')}`;
// Current ladder: Junior, Associate, Senior, Lead, Master. Leads are seniors with a specialization.
// Source rows keep the workbook names; only the public label changes.
export const PUBLIC_LEVEL_NAMES: Record<string, string> = { L1: 'Junior', L2: 'Associate', L3: 'Senior', L4: 'Lead', L5: 'Master' };
export const publicLevelName = (code: string | null | undefined) => (code && PUBLIC_LEVEL_NAMES[code]) || 'Qualified';

/** POST-RULE-01: finishing never falls below the included production baseline. */
export function finishingAllowed(c: CoverageComponent, finish: BuilderObjective) {
  return objectives.indexOf(finish) >= objectives.indexOf(c.objective);
}

const physicalLabel = (token: string): { label: string; priced: boolean } => {
  const row = physicalProducts[token];
  if (row) return { label: row.name, priced: true };
  return { label: token.replace(/_/g, ' ').replace(/\b\w/g, ch => ch.toUpperCase()), priced: false };
};

/** Resolve one component through the supplied evaluator: classification, coverage,
 *  finishing and the itemized custom-resource estimate all come from the engine. */
export function resolveComponent(c: CoverageComponent, _region: BuilderRegion) {
  const capacity = coverageCapacity(c);
  const engine = engineEvaluation(c, capacity.assignments);
  const rule = engine.rule;
  const notes: string[] = [];
  const pending: string[] = [];
  const lines: PublicLine[] = [];

  // Itemized custom-resource estimate, from the engine's own quote lines.
  const roleOf = new Map(engine.crew.map(v => [v.id, v]));
  for (const l of engine.quote.lines) {
    if (l.unit === '5 active hours') {
      const crew = roleOf.get(l.label.split(' ')[0]);
      lines.push({ label: crew ? `${craftLabel(l.source)} (${crew.areas.join(', ')})` : craftLabel(l.source), amount: l.amount_pkr, map: l.unit_price_pkr,
        note: `${l.quantity} × ${l.unit} per assigned person. Working public labor benchmark.` });
    } else if (l.unit === 'asset-rental days') {
      lines.push({ label: `${l.quantity} × ${l.label}`, amount: l.amount_pkr, map: l.unit_price_pkr, note: `${l.unit} at the working public equipment benchmark.` });
    } else if (l.unit === 'scoped bundle') {
      lines.push({ label: l.label, amount: l.amount_pkr, map: l.unit_price_pkr, note: finishingBenchmarks[rule.finishing].included_outputs });
    } else {
      lines.push({ label: l.label, amount: l.amount_pkr, map: l.unit_price_pkr, note: 'Needs a benchmarked rate before this can be quoted.' });
    }
  }
  // Finishing upgrade: the engine's matrix delta, labelled by its own priced status.
  const fin = engine.finishing;
  if (fin.target !== rule.finishing) {
    if (!fin.permitted) pending.push('This finishing change is not offered as a downgrade.');
    else if (fin.priced_status === 'published_managed_silver_delta') {
      lines.push({ label: `${fin.target} finishing upgrade`, amount: fin.indicative_delta_map_pkr, map: fin.indicative_delta_map_pkr,
        note: 'Defined per-booking delta on the Managed Silver path. The baseline bundle above is already priced.' });
    } else {
      lines.push({ label: `${fin.target} finishing upgrade (indicative)`, amount: fin.indicative_delta_map_pkr, map: fin.indicative_delta_map_pkr,
        note: 'Derived indicative delta only; not a published upgrade path on this configuration. The desk quotes the finishing scope with its capture prerequisites.' });
    }
    if (!fin.output_promisable) pending.push(`Finishing prerequisites missing: ${fin.missing.join('; ')}.`);
  }
  if (engine.finishClamped) pending.push('Finishing cannot fall below the included baseline.');

  // Deliverables: finishing outputs, the production's physical tokens, chosen products.
  const deliverables = {
    finishing: { tier: fin.target as Tier, included_outputs: finishingBenchmarks[fin.target]?.included_outputs ?? finishingBenchmarks[rule.finishing].included_outputs,
      missing: fin.missing, permitted: fin.permitted, priced_status: fin.priced_status, output_promisable: fin.output_promisable },
    physical: rule.physical.map(token => { const p = physicalLabel(token);
      return p.priced ? { label: p.label, amount: physicalProducts[token]?.msrp_pkr ?? null, map: physicalProducts[token]?.map_pkr ?? null, included: true, note: 'Included in this production benchmark.' }
        : { label: p.label, amount: null, map: null, included: true, note: 'Included in this production. Specification and any changes are confirmed by the desk.' }; }),
    additions: [] as PublicLine[],
  };
  if (c.reels > 0) { const line: PublicLine = { label: `${c.reels} social reel${c.reels === 1 ? '' : 's'}`, amount: null, map: null, note: 'Reel duration, edit and aspect ratio need quotation. An included teaser is not charged again as a reel.' };
    lines.push(line); deliverables.additions.push(line); }
  if (c.album) {
    if (rule.physical.length) { const line: PublicLine = { label: 'Album', amount: 0, map: null, included: true, note: 'Physical delivery already included in this production. Changes to size or extra copies need quotation.' };
      lines.push(line); deliverables.additions.push(line); }
    else { const row = physicalProducts['PRN-01']; const line: PublicLine = { label: row?.name ?? 'Album', amount: row?.msrp_pkr ?? null, map: row?.map_pkr ?? null, note: 'Basic album benchmark; size and copies are confirmed by the desk.' };
      lines.push(line); deliverables.additions.push(line); }
  }
  if (c.platinum) {
    const map = constraints.platinum_attendance_per_unique_calendar_day[tierOf(c.objective)];
    lines.push({ label: 'Platinum leadership attendance (one day)', amount: map, map, note: 'Working benchmark, counted once per unique calendar day. Named leader and substitution approval required.' });
    pending.push('Platinum attendance needs a named leader, attendance dates and approved substitution terms.');
  }

  // Coverage and qualification surfaced exactly as the engine reports them.
  for (const conflict of engine.coverageConflicts) pending.push(`Coverage conflict: ${conflict}`);
  for (const issue of engine.quote.issues.filter(i => !engine.coverageConflicts.includes(i))) notes.push(issue);
  if (!c.photo && !c.video) pending.push('Select photography or videography.');
  if (capacity.assignments.length === 0) pending.push('Select media in at least one coverage area.');
  if (capacity.assignments.some(a => a.restricted)) notes.push('Women-only access requires a female operator in that area. The male preference remains a request for accessible areas.');
  if (c.professional.trim()) pending.push(`${c.professional.trim()} is a named-professional request. Individual acceptance, role, date and price need confirmation.`);
  if (c.hours > constraints.shift_active_hours) pending.push(`Coverage exceeds the ${constraints.shift_active_hours}-active-hour catalogue shift. Overtime or additional shifts need quotation.`);
  if (!c.photo || !c.video || c.kind === 'session') pending.push('This is a tailored scope, not the full package. The desk prices the requested media or session; no automatic package discount is assumed.');
  if (c.creative === 'Cinematic outdoor portraits') notes.push('Cinematic outdoor portraits describe the desired look, not a mandatory Cinematic production tier. Outdoor light, location permission and travel need confirmation.');
  if (engine.selected.status === 'studio_not_authorized') pending.push('The network studio is not authorized for this production tier on this date.');

  lines.forEach((l, i) => { l.kind = lineKind(l, i); });
  const knownSubtotal = lines.reduce((n, l) => n + (l.amount ?? 0), 0);
  const unresolved = pending.length > 0 || !engine.quote.complete || lines.some(l => l.amount === null);
  return { component: c, engine, capacity, deliverables, lines, knownSubtotal, unresolved, notes, pending,
    packageLabel: `${rule.tier} ${rule.band}`, packagePricing: engine.packagePricing };
}
export type ResolvedComponent = ReturnType<typeof resolveComponent>;

export function resolveProposal(p: Proposal) {
  const components = p.components.map(c => resolveComponent(c, p.region));
  const dates = p.components.map(c => c.date);
  const missingDate = p.components.length > 1 && dates.some(d => !d);
  const sharedDates = [...new Set(dates.filter((d, i) => d && dates.indexOf(d) !== i))];
  // Platinum attendance is per distinct attended day, not per function.
  for (const d of sharedDates) {
    const plat = components.filter(r => r.component.date === d && r.component.platinum);
    for (const r of plat.slice(1)) for (const l of r.lines) if (l.label.startsWith('Platinum')) { l.amount = 0; l.included = true; l.note = `Same attendance day as ${plat[0].component.name}; counted once.`; }
  }
  // Same-date components share people only when their times do not overlap.
  const window = (c: CoverageComponent) => { const m = /^(\d{1,2}):(\d{2})$/.exec(c.start); return m ? [Number(m[1]) * 60 + Number(m[2]), Number(m[1]) * 60 + Number(m[2]) + c.hours * 60] : null; };
  const overlaps: string[] = [];
  for (const d of sharedDates) {
    const same = components.filter(r => r.component.date === d);
    for (let i = 0; i < same.length; i++) for (let j = i + 1; j < same.length; j++) {
      const a = window(same[i].component), b = window(same[j].component);
      if (!a || !b) overlaps.push(`${same[i].component.name} and ${same[j].component.name} on ${d}: add start times so the desk can tell whether one crew can cover both.`);
      else if (a[0] < b[1] && b[0] < a[1]) overlaps.push(`${same[i].component.name} and ${same[j].component.name} overlap on ${d}. They need separate crews; no person is counted in two places.`);
      else overlaps.push(`${same[i].component.name} and ${same[j].component.name} do not overlap on ${d}. One crew can cover both, so shared people are not charged twice.`);
    }
  }
  for (const r of components) r.knownSubtotal = r.lines.reduce((n, l) => n + (l.amount ?? 0), 0);
  const notes: string[] = [...overlaps];
  if (sharedDates.length) notes.push(`Functions on ${sharedDates.join(', ')} share one attendance day. The desk consolidates shared crew and finishing; their references are not added together.`);
  if (missingDate) notes.push('Add a date to every component so separate days can be totalled and shared days consolidated.');
  // Separate dates are separate production days: their estimates add. Shared or unknown dates do not.
  const additive = !missingDate && sharedDates.length === 0;
  const knownSubtotal = additive ? components.reduce((n, c) => n + c.knownSubtotal, 0) : null;
  const unresolved = !additive || components.some(c => c.unresolved);
  return { components, knownSubtotal, unresolved, total: unresolved ? null : knownSubtotal, notes };
}

const statusText = (r: ResolvedComponent): string => {
  const v = r.engine.selected;
  if (v.status === 'studio_not_authorized') return `${r.engine.packageId} ${r.packageLabel}: studio not authorized for this tier`;
  if (v.qualified) return `${r.engine.packageId} ${r.packageLabel}: qualified on resources; studio confirmation pending`;
  return `${r.engine.packageId} ${r.packageLabel}: not met by this coverage alone`;
};

export function proposalMessage(p: Proposal) {
  const resolved = resolveProposal(p);
  const lines = ['Hello Dignitas,', 'Please review my configured wedding proposal.', `Region: ${p.region}`, `Studio requested: ${p.studio || 'Any suitable network studio'}`, ''];
  for (const r of resolved.components) {
    const c = r.component;
    const fin = r.engine.finishing;
    const finText = fin.target === r.engine.rule.finishing ? `${fin.target} finishing (included baseline)`
      : fin.priced_status === 'published_managed_silver_delta' ? `${r.engine.rule.finishing} baseline plus ${fin.target} upgrade (defined Managed Silver delta ${money(fin.indicative_delta_map_pkr)})`
      : `${r.engine.rule.finishing} baseline plus ${fin.target} upgrade (indicative delta ${money(fin.indicative_delta_map_pkr)}; desk quotes the final scope)`;
    lines.push(`${c.kind === 'session' ? 'Separate session' : 'Function'}: ${c.name}`, `Date: ${c.date || 'To confirm'}; start: ${c.start || 'To confirm'}; venue: ${c.venue || 'To confirm'}; hours: ${c.hours}`,
      `Media: ${[c.photo ? 'Photography' : '', c.video ? 'Videography' : ''].filter(Boolean).join(' + ') || 'None selected'}`,
      `Coverage: ${c.segregated ? 'Separate areas' : 'Shared area'}; ${c.simultaneous ? 'simultaneous' : 'sequential'}`,
      ...r.capacity.assignments.map(a => `${a.area}: ${a.media}, ${a.gender} operator${a.restricted ? ' (women-only access overrides male preference here)' : ''}`),
      `Requested crew: ${r.engine.crew.map(v => `${v.gender ?? 'any-gender'} ${v.role} (${v.areas.join(', ')})`).join('; ') || 'None'}`,
      `Personnel preferences: photographer ${c.photoGender}; videographer ${c.videoGender}; named professional ${c.professional || 'None'}`,
      `Subjects: ${c.subjects}`, `Creative outcome: ${c.creative}`, `Privacy: ${c.privacy || 'To confirm'}`,
      `Production: ${c.objective} ${c.band} (${statusText(r)})`,
      ...(r.engine.selected.missing.length ? [`To reach the full ${r.packageLabel} package: ${r.engine.selected.missing.join('; ')}`] : []),
      ...(r.engine.classifications.filter(v => v.qualified && v.id !== r.engine.packageId).length
        ? [`This coverage also qualifies as: ${r.engine.classifications.filter(v => v.qualified && v.id !== r.engine.packageId).map(v => { const p = packageById(v.id); return p ? `${v.id} ${p.tier} ${p.band}` : v.id; }).join(', ')}`] : []),
      `Finishing: ${finText}`, `Finishing scope: ${r.deliverables.finishing.included_outputs}`,
      `Included physical delivery: ${r.engine.rule.physical.map(t => physicalLabel(t).label).join('; ') || 'Digital delivery only'}`,
      `Production kit: ${r.engine.equipment.map(e => `${e.quantity} ${e.name}`).join('; ')}`,
      ...r.lines.map(l => `[${l.kind === 'quote' ? 'Awaiting quote' : l.kind === 'included' ? 'Included' : l.kind === 'package' ? 'Estimate' : 'Addition'}] ${l.label}: ${l.included ? 'Included' : money(l.amount)}. ${l.note}`),
      `Platinum requested: ${c.platinum ? 'Yes, named attendance to confirm' : 'No'}`,
      ...r.notes, ...r.pending, '');
  }
  lines.push(...resolved.notes, `Known benchmark subtotal: ${money(resolved.knownSubtotal)}`, `Indicative total: ${money(resolved.total)}`,
    `Other requirements: ${p.notes || 'None'}`, 'Working public benchmarks, not a confirmed studio offer. Please confirm scope, suitable professionals and the final quotation. No availability or booking is confirmed.', 'Sent from photo-studio.online');
  return lines.join('\n');
}
export const proposalHref = (p: Proposal) => buildWhatsAppHref(proposalMessage(p));
export function encodeProposal(p: Proposal) {
  return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(proposalSchema.parse(p))))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function decodeProposal(encoded: string): Proposal | null {
  try {
    if (encoded.length > 60000) return null;
    const text = new TextDecoder().decode(Uint8Array.from(atob(encoded.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
    const parsed = proposalSchema.safeParse(JSON.parse(text));
    return parsed.success ? parsed.data : null;
  } catch { return null; }
}
/** Legacy brief fields and function names keep their existing meanings. */
export function proposalFromSearch(search: string): { proposal: Proposal; invalid: boolean } {
  const q = new URLSearchParams(search), encoded = q.get('scope');
  if (encoded) { const p = decodeProposal(encoded); return { proposal: p ?? defaultProposal(), invalid: !p }; }
  const legacy = q.get('plan') || q.get('brief');
  let values: Record<string, unknown> = Object.fromEntries(q);
  if (legacy) { try { values = JSON.parse(legacy); } catch { return { proposal: defaultProposal(), invalid: true }; } }
  const region = ['lahore','twin-cities','sialkot'].includes(String(values.region)) ? values.region as BuilderRegion : 'sialkot';
  const functions = Array.isArray(values.functions) ? values.functions.filter((f): f is string => typeof f === 'string') : String(values.functions || values.function || 'Baraat').split(',');
  const components = functions.slice(0,12).map((fn,i) => {
    const c = newComponent(`legacy-${i}`, fn);
    if (objectives.includes(values.objective as BuilderObjective)) { c.objective = values.objective as BuilderObjective; c.finish = c.objective; }
    if (bands.includes(values.band as BuilderBand)) c.band = values.band as BuilderBand;
    if (values.options && typeof values.options === 'object') c.options = z.record(z.boolean()).safeParse(values.options).success ? z.record(z.boolean()).parse(values.options) : {};
    return c;
  });
  return { proposal: { version: 1, region, studio: '', components: components.length ? components : [newComponent('baraat')], notes: values.arcDays === 3 ? 'Imported three-day wedding arc. Confirm dates and shared attendance with the desk.' : '' }, invalid: false };
}
export { packageFor, tierOf, type EngineEvaluation };
