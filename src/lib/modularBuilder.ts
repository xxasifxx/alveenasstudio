import { z } from 'zod';
import { buildCatalog, buildRecipes, assembleConfigurationOutcome, recipeConfigurationSchema, resolveEquipmentLaborGate, FINISHING_UPGRADE_PREREQUISITES } from './commercial';
import type { RecipeLine } from './commercial';
import { builderConfiguration, builderRecipeId, type BuilderBand, type BuilderObjective, type BuilderRegion } from './packageBuilderEngine';
import { buildWhatsAppHref } from './whatsapp';
import { crewLabel, equipmentLabel, serviceLabel } from './productionPreview';

const catalog = buildCatalog();
const recipes = buildRecipes(catalog);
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
  return { id, kind, name, date: '', start: '', venue: '', hours: 5, photo: true, video: kind === 'function', segregated: false, simultaneous: true,
    areas: [{ name: 'Main function', photo: true, video: true, womenOnly: false }], photoGender: 'Any', videoGender: 'Any', professional: '',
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

/** One person on the day. A person covers one area at a time: simultaneous areas get
 *  separate people; sequential areas share a person when the access rule allows it. */
export type StaffSlot = { media: 'photo' | 'video' | 'hybrid'; areas: string[]; gender: 'Any' | 'Female' | 'Male'; source: 'package' | 'addition'; reason: string };
export function allocateCrew(c: CoverageComponent, base: { photo: number; video: number; hybrid: boolean }): StaffSlot[] {
  const { assignments } = coverageCapacity(c);
  const slotsFor = (media: 'photo' | 'video') => {
    const own = assignments.filter(a => a.media === media);
    const slots: { areas: string[]; gender: StaffSlot['gender'] }[] = [];
    for (const a of own) {
      const g = a.gender as StaffSlot['gender'];
      const fit = c.simultaneous ? undefined : slots.find(s => s.gender === g || g === 'Any' || s.gender === 'Any');
      if (fit) { fit.areas.push(a.area); if (fit.gender === 'Any') fit.gender = g; }
      else slots.push({ areas: [a.area], gender: g });
    }
    const extra = media === 'photo' ? c.extraPhoto : c.extraVideo;
    for (let i = 0; i < extra; i++) slots.push({ areas: ['Additional coverage'], gender: media === 'photo' ? c.photoGender : c.videoGender });
    return slots;
  };
  const photo = slotsFor('photo'), video = slotsFor('video');
  if (base.hybrid && photo.length === 1 && video.length === 1 && !c.simultaneous && (photo[0].gender === video[0].gender || photo[0].gender === 'Any' || video[0].gender === 'Any')) {
    return [{ media: 'hybrid', areas: [...new Set([...photo[0].areas, ...video[0].areas])], gender: photo[0].gender === 'Any' ? video[0].gender : photo[0].gender, source: 'package', reason: 'One hybrid operator covers photo and video in sequence.' }];
  }
  const tag = (media: 'photo' | 'video', list: typeof photo, included: number): StaffSlot[] => list.map((s, i) => ({ media, ...s, source: i < included ? 'package' : 'addition',
    reason: i < included ? 'Package operator.' : s.areas[0] === 'Additional coverage' ? 'Extra coverage you asked for.' : c.simultaneous ? 'Areas run at the same time; one person cannot cover both.' : 'Access rules need a different operator here.' }));
  return [...tag('photo', photo, base.hybrid ? Math.min(1, base.photo) : base.photo), ...tag('video', video, base.hybrid ? 0 : base.video)];
}
/** Package minimums by resource class, from the recipe baseline only. */
export function packageManifest(raw: { catalogId?: string; quantity?: number }[]) {
  const lines = raw.map(l => ({ catalogId: l.catalogId ?? "", quantity: l.quantity ?? 0 }));
  const pick = (re: RegExp) => lines.filter(l => re.test(l.catalogId)).map(l => ({ id: l.catalogId, label: named(l.catalogId), quantity: l.quantity }));
  return { crew: pick(/^LAB-/), equipment: pick(/^EQ-/), finishing: pick(/^POST-FIN-/), deliverables: pick(/^PRN-/) };
}
const numeric = (v: unknown): number | null => typeof v === 'number' && Number.isFinite(v) ? v : null;
export const money = (n: number | null) => n === null ? 'Awaiting quotation' : `PKR ${n.toLocaleString('en-PK')}`;
// Current ladder: Junior, Associate, Senior, Lead, Master. Leads are seniors with a specialization.
// Source rows keep the workbook names; only the public label changes.
export const PUBLIC_LEVEL_NAMES: Record<string, string> = { L1: 'Junior', L2: 'Associate', L3: 'Senior', L4: 'Lead', L5: 'Master' };
export const publicLevelName = (code: string | null | undefined) => (code && PUBLIC_LEVEL_NAMES[code]) || 'Qualified';
const named = (id: string) => {
  const label = id.startsWith('LAB-') ? crewLabel(id) : id.startsWith('EQ-') ? equipmentLabel(id).label : serviceLabel(id).label;
  if (label !== id) return label;
  const role = catalog.laborMatrix.find(l => l.id === id);
  return role ? `${publicLevelName(role.levelCode)} ${role.roleFamily ?? 'operator'}` : catalog.entryById.get(id)?.item ?? 'Scoped service';
};
// R-020 names the level, not only the family: Budget Silver → Standard finishing needs a Lead Cinema Gimbal Operator.
const UPGRADE_MIN_LEVEL: Record<string, Record<string, string>> = { 'POST-UP-01': { 'LAB-06': 'L4' } };
/** Resolve a labor spec (family "LAB-09" or exact "LAB-10-L4") to an assignable row.
 *  A family resolves to its lowest level that carries a customer price. */
export function operatorFor(spec: string): string | null {
  if (/-L\d$/.test(spec)) return catalog.entryById.has(spec) ? spec : null;
  const rows = catalog.laborMatrix.filter(l => l.id.startsWith(`${spec}-`) && numeric(catalog.entryById.get(l.id)?.msrp) !== null)
    .sort((a, b) => (a.levelNumber ?? 9) - (b.levelNumber ?? 9));
  return rows[0]?.id ?? null;
}
const satisfies = (lines: { catalogId?: string }[], spec: string) =>
  lines.map(l => ({ catalogId: l.catalogId ?? '' })).some(l => /-L\d$/.test(spec) ? l.catalogId === spec || (l.catalogId.slice(0, -1) === spec.slice(0, -1) && Number(l.catalogId.slice(-1)) >= Number(spec.slice(-1))) : l.catalogId.startsWith(`${spec}-`));
function lineFor(id: string, c: CoverageComponent, quantity = 1): RecipeLine {
  const row = catalog.entryById.get(id);
  if (!row?.billingUnit) throw new Error(`Resource missing: ${id}`);
  const labor = catalog.laborMatrix.find(l => l.id === id);
  return { catalogId: id, inclusion: 'included', quantity, billingUnit: row.billingUnit,
    ...(labor ? { craft: labor.roleFamily ?? '', eventDays: 1 } : id.startsWith('EQ-') ? { rentalDays: 1 } : { serviceUnits: 1 }),
    functions: [c.name], requires: [], provenance: { sources: [], rules: [], conflicts: [], rulings: [] } };
}
const finishUpgrade = (c: CoverageComponent): string | null => {
  if (c.finish === c.objective) return null;
  if (c.band !== 'silver') return null;
  if (c.objective === 'budget') return c.finish === 'standard' ? 'POST-UP-01' : c.finish === 'cinematic' ? 'POST-UP-02' : null;
  return c.objective === 'standard' && c.finish === 'cinematic' ? 'POST-UP-03' : null;
};
/** POST-RULE-01: finishing never falls below the included baseline. Upgrades are
 *  selectable on every band; only the Silver paths carry a defined delta (R-035). */
export function finishingAllowed(c: CoverageComponent, finish: BuilderObjective) {
  return objectives.indexOf(finish) >= objectives.indexOf(c.objective);
}

export function resolveComponent(c: CoverageComponent, region: BuilderRegion) {
  const recipe = recipes.find(r => r.id === builderRecipeId(c.objective, c.band));
  if (!recipe) throw new Error('Unknown production configuration');
  const config = builderConfiguration({ region, functions: [c.name], arcDays: 1, objective: c.objective, band: c.band, options: c.options });
  const originalConfig = builderConfiguration({ region, functions: [c.name], arcDays: 1, objective: c.objective, band: c.band, options: {} });
  const baselineIds = new Set(originalConfig.lines.map(l => l.catalogId));
  const capacity = coverageCapacity(c);
  const notes: string[] = [];
  const publicLines: PublicLine[] = [];
  const pending: string[] = [];
  const addResource = (id: string, quantity = 1) => {
    if (quantity <= 0) return;
    const existing = config.lines.find(l => l.catalogId === id);
    if (existing) existing.quantity += quantity;
    else config.lines.push(lineFor(id, c, quantity));
    if (id.startsWith('EQ-')) {
      const gate = resolveEquipmentLaborGate(catalog, id);
      for (const spec of gate?.laborSpecs ?? []) {
        if (satisfies(config.lines, spec)) continue;
        const op = operatorFor(spec);
        if (op) { addResource(op); notes.push(`${named(id)} needs ${gate?.expects}. The operator is added; a surcharge never replaces the operator.`); }
        else pending.push(`${named(id)} needs ${gate?.expects}, which has no assignable catalogue rate.`);
      }
    }
    const row = catalog.entryById.get(id);
    publicLines.push({ label: `${quantity} × ${named(id)}`, amount: numeric(row?.msrp) === null ? null : Number(row?.msrp) * quantity,
      map: numeric(row?.map) === null ? null : Number(row?.map) * quantity, note: 'Additional customer catalogue reference. Equipment and staffing remain subject to scope confirmation.' });
  };
  const pricedIds = new Set<string>();
  for (const l of config.lines) {
    if (pricedIds.has(l.catalogId)) continue;
    pricedIds.add(l.catalogId);
    const oldQuantity = originalConfig.lines.filter(b => b.catalogId === l.catalogId).reduce((n,b) => n+b.quantity,0);
    const added = Math.max(0,config.lines.filter(b => b.catalogId === l.catalogId).reduce((n,b) => n+b.quantity,0)-oldQuantity);
    if (!added) continue;
    const row = catalog.entryById.get(l.catalogId);
    publicLines.push({ label: `${added} × ${named(l.catalogId)}`, amount: numeric(row?.msrp) === null ? null : Number(row?.msrp)*added,
      map: numeric(row?.map) === null ? null : Number(row?.map)*added, note: 'Selected addition and its required operator. Customer catalogue reference, not a confirmed price.' });
  }
  // Portrait and gimbal specialists retain their assignments; they are not spare general-coverage operators.
  const photoBase = config.lines.filter(l => (c.objective === 'cinematic' ? /^LAB-0[12]-/ : /^LAB-01-/).test(l.catalogId)).reduce((n,l) => n + l.quantity, 0);
  const videoBase = config.lines.filter(l => (c.objective === 'cinematic' ? /^LAB-05-/ : /^LAB-04-/).test(l.catalogId)).reduce((n,l) => n + l.quantity, 0);
  const hybrid = c.objective === 'budget' && c.band === 'bronze';
  if (hybrid && c.photo && c.video && (c.simultaneous || c.photoGender !== c.videoGender)) {
    pending.push('Budget Bronze uses one hybrid operator. Separate or simultaneous photo/video assignments need a different configuration.');
  }
  if (!hybrid) {
    const photoId = c.objective === 'cinematic' ? 'LAB-02-L4' : 'LAB-01-L2';
    const videoId = c.objective === 'cinematic' ? 'LAB-05-L4' : 'LAB-04-L2';
    const morePhoto = Math.max(0, capacity.photo - photoBase), moreVideo = Math.max(0, capacity.video - videoBase);
    addResource(photoId, morePhoto); addResource(videoId, moreVideo);
    // Each added camera operator brings one body of the package's own capture tier (R-010: kit and labor stay separate lines).
    const body = originalConfig.lines.find(l => /^EQ-CAM-/.test(l.catalogId))?.catalogId;
    if (body && morePhoto + moreVideo > 0) addResource(body, morePhoto + moreVideo);
    else if (morePhoto + moreVideo > 0) pending.push('Camera kits for the added operators need quotation.');
    if (morePhoto + moreVideo > 0) notes.push('Added operators are priced at the package role level. The desk confirms access-specific staffing.');
  } else if (capacity.photo > 1 || capacity.video > 1) pending.push('One hybrid operator cannot cover these separate areas. Choose a larger configuration.');
  if (!c.photo || !c.video || c.kind === 'session') {
    pending.push('This is a tailored scope, not the full package. The desk must price the requested media or session; no automatic package discount is assumed.');
  }
  if (!c.photo && !c.video) pending.push('Select photography or videography.');
  if (capacity.assignments.length === 0) pending.push('Select media in at least one coverage area.');
  if (capacity.assignments.some(a => a.restricted)) notes.push('Women-only access requires a female operator in that area. The male preference remains a request for accessible areas.');
  if (c.professional.trim()) pending.push(`${c.professional.trim()} is a named-professional request. Individual acceptance, role, date and price need confirmation.`);
  if (c.hours > 5) pending.push('Coverage exceeds the catalogue standard shift. Overtime or additional shifts need quotation.');
  if (c.creative === 'Cinematic outdoor portraits') {
    notes.push('Cinematic outdoor portraits describe the desired look, not a mandatory Cinematic production tier.');
    if (!baselineIds.has('LAB-02-L4')) addResource('LAB-02-L4');
    pending.push('Outdoor light, location permission, travel and the portrait brief need confirmation.');
  }
  const upgrade = finishUpgrade(c);
  if (objectives.indexOf(c.finish) < objectives.indexOf(c.objective)) pending.push('Finishing cannot fall below the included baseline.');
  if (upgrade) {
    const row = catalog.post.find(p => p.id === upgrade);
    config.lines.push(lineFor(upgrade, c));
    // The baseline is already paid for. Only the authorised delta is added.
    publicLines.push({ label: `${c.finish} finishing upgrade`, amount: numeric(row?.benchmark), map: null, note: 'Defined per-booking upgrade delta; baseline finishing is already included.' });
    // Capture prerequisites come from the catalogue's upgrade matrix (R-035), not page logic.
    const prereq = FINISHING_UPGRADE_PREREQUISITES.get(upgrade);
    for (const eq of prereq?.equipment ?? []) if (!config.lines.some(l => l.catalogId === eq)) addResource(eq);
    for (const family of prereq?.laborFamilies ?? []) { const fam = UPGRADE_MIN_LEVEL[upgrade]?.[family] ? `${family}-${UPGRADE_MIN_LEVEL[upgrade][family]}` : family; if (!satisfies(config.lines, fam)) { const op = operatorFor(fam); if (op) addResource(op); else pending.push(`Finishing upgrade needs ${fam} labor with no assignable rate.`); } }
    notes.push(upgrade === 'POST-UP-01' ? 'Standard finishing requires 4K/10-bit capture and a qualified cinema gimbal operator.' : 'Cinematic finishing requires suitable source capture, DIT handoff and Cinematic delivery obligations. Field kit is not included by implication.');
  } else if (c.finish !== c.objective) {
    // R-035: no defined delta outside the Managed Silver paths. Quote it, never imply one.
    pending.push('This finishing upgrade has no defined catalogue delta on this configuration. The desk quotes the finishing scope and its capture prerequisites.');
  }
  const finishRow = catalog.post.find(p => p.id === `POST-FIN-0${objectives.indexOf(c.finish) + 1}`);
  if (c.reels > 0) publicLines.push({ label: `${c.reels} social reel${c.reels === 1 ? '' : 's'}`, amount: null, map: null, note: 'Reel duration, edit and aspect ratio need quotation. An included teaser is not charged again as a reel.' });
  if (c.album) {
    const included = config.lines.some(l => l.catalogId.startsWith('PRN-'));
    if (included) publicLines.push({ label: 'Album', amount: 0, map: null, included: true, note: 'Physical delivery already included in this package. Changes to size or extra copies need quotation.' });
    else {
      const row = catalog.print.find(p => p.id === 'PRN-01');
      publicLines.push({ label: row?.product ?? 'Album', amount: numeric(row?.msrp), map: numeric(row?.map), note: row?.specification ?? 'Specification to confirm' });
      config.lines.push(lineFor('PRN-01', c));
    }
  }
  const outcome = assembleConfigurationOutcome(catalog, recipe, recipeConfigurationSchema.parse(config));
  const blocking = outcome.findings.filter(f => f.severity === 'ineligible');
  for (const f of blocking.slice(0, 4)) pending.push(`Qualification gate: ${f.message}`);
  if (outcome.outcome !== 'eligible' && blocking.length === 0) pending.push('The production qualification checks require desk review.');
  const conflicts = outcome.dimensions.sourceConflicts.map(d => ({ id: d.conflictId, topic: d.topic ?? d.conflictId, bearing: d.bearing }));
  if (conflicts.some(d => d.bearing === 'provisional-until-costing')) pending.push(`Open rate-card conflicts on this package (${conflicts.filter(d => d.bearing === 'provisional-until-costing').map(d => d.id).join(', ')}) need a desk decision before the final quote.`);
  if (config.provisional) pending.push('This package has provisional source counts. The desk confirms its final scope.');
  if (c.platinum) {
    const id = `PROG-PLAT-0${objectives.indexOf(c.objective)+1}`;
    const row = catalog.programs.find(p => p.id === id);
    publicLines.push({ label: 'Platinum leadership attendance (one day)', amount: numeric(row?.priceLow), map: null, note: 'Attendance reference, counted once per applicable day. Named leader and substitution approval required.' });
    pending.push('Platinum attendance needs a named leader, attendance dates and approved substitution terms.');
  }
  const packageRow = catalog.packages.find(p => p.id === recipe.packageRef);
  const baseAmount = !c.photo || !c.video || c.kind === 'session' ? null : numeric(packageRow?.oneDayMsrp);
  const base: PublicLine = { label: `${c.name}: ${c.objective} ${c.band}`, amount: baseAmount, map: baseAmount === null ? null : numeric(packageRow?.oneDayMap),
    note: baseAmount === null ? `Full-package comparison reference: ${money(numeric(packageRow?.oneDayMsrp))}. Not a price for this tailored scope.` : 'Proposed one-day MSRP reference. Included crew, kit, baseline finishing and physical delivery are not charged again.' };
  publicLines.unshift(base);
  publicLines.forEach((l, i) => { l.kind = lineKind(l, i); });
  const staff = allocateCrew(c, { photo: photoBase, video: videoBase, hybrid });
  const manifest = packageManifest(originalConfig.lines);
  const knownSubtotal = publicLines.reduce((n,l) => n + (l.amount ?? 0), 0);
  const unresolved = pending.length > 0 || publicLines.some(l => l.amount === null);
  return { component: c, recipe, config, capacity, staff, manifest, conflicts, lines: publicLines, knownSubtotal, unresolved, notes, pending, outcome, finishScope: finishRow?.scope ?? '',
    crew: config.lines.filter(l => l.catalogId.startsWith('LAB-')).map(l => ({ label: named(l.catalogId), quantity: l.quantity })),
    included: config.lines.filter(l => !l.catalogId.startsWith('LAB-') && !l.catalogId.startsWith('POST-UP')).map(l => ({ label: named(l.catalogId), quantity: l.quantity })) };
}

export function resolveProposal(p: Proposal) {
  const components = p.components.map(c => resolveComponent(c, p.region));
  const dates = p.components.map(c => c.date);
  const missingDate = p.components.length > 1 && dates.some(d => !d);
  const sharedDates = [...new Set(dates.filter((d, i) => d && dates.indexOf(d) !== i))];
  // Platinum attendance is per distinct attended day (PROG-PLAT), not per function.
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
  if (sharedDates.length) notes.push(`Functions on ${sharedDates.join(', ')} share one attendance day. The desk consolidates shared crew and finishing; their package references are not added together.`);
  if (missingDate) notes.push('Add a date to every component so separate days can be totalled and shared days consolidated.');
  // Separate dates are separate production days: their references add. Shared or unknown dates do not.
  const additive = !missingDate && sharedDates.length === 0;
  const knownSubtotal = additive ? components.reduce((n, c) => n + c.knownSubtotal, 0) : null;
  const unresolved = !additive || components.some(c => c.unresolved);
  return { components, knownSubtotal, unresolved, total: unresolved ? null : knownSubtotal, notes };
}

export function proposalMessage(p: Proposal) {
  const resolved = resolveProposal(p);
  const lines = ['Hello Dignitas,', 'Please review my configured wedding proposal.', `Region: ${p.region}`, `Studio requested: ${p.studio || 'Any suitable network studio'}`, ''];
  for (const r of resolved.components) {
    const c = r.component;
    lines.push(`${c.kind === 'session' ? 'Separate session' : 'Function'}: ${c.name}`, `Date: ${c.date || 'To confirm'}; start: ${c.start || 'To confirm'}; venue: ${c.venue || 'To confirm'}; hours: ${c.hours}`,
      `Media: ${[c.photo ? 'Photography' : '', c.video ? 'Videography' : ''].filter(Boolean).join(' + ') || 'None selected'}`,
      `Coverage: ${c.segregated ? 'Separate areas' : 'Shared area'}; ${c.simultaneous ? 'simultaneous' : 'sequential'}`,
      ...r.capacity.assignments.map(a => `${a.area}: ${a.media}, ${a.gender} operator${a.restricted ? ' (women-only access overrides male preference here)' : ''}`),
      `Minimum area capacity: ${r.capacity.photo} photo, ${r.capacity.video} video assignments`,
      `Personnel preferences: photographer ${c.photoGender}; videographer ${c.videoGender}; named professional ${c.professional || 'None'}`,
      `Subjects: ${c.subjects}`, `Creative outcome: ${c.creative}`, `Privacy: ${c.privacy || 'To confirm'}`,
      `Proposed production: ${c.objective} ${c.band}; finishing: ${c.finish}`, `Finishing scope: ${r.finishScope}`,
      `Required full-package crew: ${r.crew.map(l => `${l.quantity} ${l.label}`).join('; ')}`,
      `Crew plan: ${r.staff.map(s => `${s.gender === 'Any' ? '' : s.gender + ' '}${s.media} (${s.areas.join(', ')}; ${s.source})`).join('; ') || 'None'}`,
      `Package includes: ${[...r.manifest.equipment, ...r.manifest.deliverables].map(l => `${l.quantity} ${l.label}`).join('; ')}`,
      ...r.lines.map(l => `[${l.kind === 'quote' ? 'Awaiting quote' : l.kind === 'included' ? 'Included' : l.kind === 'package' ? 'Package' : 'Addition'}] ${l.label}: ${l.included ? 'Included' : money(l.amount)}. ${l.note}`),
      `Platinum requested: ${c.platinum ? 'Yes, named attendance to confirm' : 'No'}`,
      ...(r.conflicts.length ? [`Rate-card conflicts: ${r.conflicts.map(d => `${d.id} ${d.topic}`).join('; ')}`] : []),
      ...r.notes, ...r.pending, '');
  }
  lines.push(...resolved.notes, `Known customer references: ${money(resolved.knownSubtotal)}`, `Indicative total: ${money(resolved.total)}`,
    `Other requirements: ${p.notes || 'None'}`, 'Please confirm scope, suitable professionals and the final quotation. No availability or booking is confirmed.', 'Sent from photo-studio.online');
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