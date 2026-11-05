/* Adapter: existing Package Builder selections -> supplied engine Configuration.
 * Mapping only. Every qualification, conflict, finishing and price decision below
 * comes from dignitas-rule-engine.ts over the supplied rulepack; none is derived here.
 * Customer coverage stays authoritative: people are built from requested assignments,
 * never from the full package manifest. */
import type { CoverageComponent } from '../modularBuilder';
import {
  classify, checkConcurrentAssignments, checkCoverageDemands, evaluateFinishing, priceCustomResources,
  type Assignment, type Configuration, type CoverageDemand, type Gear, type Person, type QuoteLine, type Validation,
} from './dignitas-rule-engine';
import { rulepack, packages, laborBenchmarks, equipmentBenchmarks, physicalProducts, qualificationLabels, craftLabel, type Tier, type PackageRule } from './rulepack';

/** The customer's requested operational assignment, as produced by coverageCapacity(). */
export type AreaAssignment = { area: string; media: 'photo' | 'video'; gender: 'Any' | 'Female' | 'Male'; restricted: boolean };

export const tierOf = (objective: CoverageComponent['objective']): Tier =>
  objective === 'budget' ? 'Budget' : objective === 'standard' ? 'Standard' : 'Cinematic';

/** Selected production tier and band map to the rulepack's own package row. */
export function packageFor(objective: CoverageComponent['objective'], band: CoverageComponent['band']): PackageRule {
  const tier = tierOf(objective);
  const bandName = band === 'bronze' ? 'Bronze' : band === 'silver' ? 'Silver' : 'Gold';
  const rule = packages.find(p => p.tier === tier && p.band === bandName);
  if (!rule) throw new Error(`No package rule for ${tier} ${bandName}`);
  return rule;
}

/** Highest benchmarked craft level at or below the desired level; lowest available
 *  when none fits. Never emits a rate id absent from public_labor_benchmarks. */
export function craftAtOrBelow(family: string, desired: number): { rate_id: string; level: number } | null {
  const levels = Object.keys(laborBenchmarks)
    .filter(id => id.startsWith(`${family}-L`))
    .map(id => Number(id.slice(-1)))
    .sort((a, b) => a - b);
  if (!levels.length) return null;
  const fit = levels.filter(l => l <= desired);
  const level = fit.length ? Math.max(...fit) : levels[0];
  return { rate_id: `${family}-L${level}`, level };
}

/** Craft family and floor the selected production asks of each medium. Budget
 * rules crew general photo/video; Standard and Cinematic rules crew portrait
 * and gimbal/video specialists. The families and levels come from the
 * rulepack's own roles, never from a parallel ladder. */
export function craftFor(rule: PackageRule, media: 'photo' | 'video'): { family: string; level: number } {
  const preferred = media === 'photo' ? ['LAB-02', 'LAB-01'] : ['LAB-06', 'LAB-04'];
  for (const family of preferred) {
    const role = rule.roles.find(r => r.family.split('|').includes(family));
    if (role) return { family, level: role.min_level };
  }
  return { family: media === 'photo' ? 'LAB-01' : 'LAB-04', level: 2 };
}

/** Engine requirement strings in customer language: rate ids and L-levels
 * become the rulepack's own public names. The decision text is untouched. */
export function humanizeRequirement(text: string): string {
  return text
    .replace(/\b(LAB-\d+)(?:-L(\d))?\b/g, (_m, family: string, level?: string) => {
      const row = Object.values(laborBenchmarks).find(r => r.family_id === family);
      const name = row?.family ?? family;
      return level ? `${name} (${qualificationLabels[`L${level}`] ?? `L${level}`})` : name;
    })
    .replace(/\bL(\d)\+/g, (_m, level: string) => `${qualificationLabels[`L${level}`] ?? `L${level}`} level or above`)
    .replace(/\b(?:EQ-[A-Z]+-\d+|PRN-\d+)\b/g, m => equipmentBenchmarks[m]?.name ?? physicalProducts[m]?.name ?? m);
}

type Slot = { media: 'photo' | 'video'; areas: string[]; gender: AreaAssignment['gender'] };

/** One person per simultaneous need; sequential areas share a person when access allows. */
function slotsFor(c: CoverageComponent, assignments: AreaAssignment[], media: 'photo' | 'video'): Slot[] {
  const slots: Slot[] = [];
  for (const a of assignments.filter(x => x.media === media)) {
    const fit = c.simultaneous ? undefined : slots.find(s => s.gender === a.gender || a.gender === 'Any' || s.gender === 'Any');
    if (fit) { fit.areas.push(a.area); if (fit.gender === 'Any') fit.gender = a.gender; }
    else slots.push({ media, areas: [a.area], gender: a.gender });
  }
  const extra = media === 'photo' ? c.extraPhoto : c.extraVideo;
  for (let i = 0; i < extra; i++) slots.push({ media, areas: ['Additional coverage'], gender: media === 'photo' ? c.photoGender : c.videoGender });
  return slots;
}

const genderOf = (g: AreaAssignment['gender']): string | undefined => (g === 'Female' ? 'female' : g === 'Male' ? 'male' : undefined);

export type CrewView = { id: string; role: string; gender: string | undefined; areas: string[] };
export type EquipmentView = { rate_id: string; name: string; quantity: number; days: number };

export type EngineEvaluation = {
  packageId: string;
  rule: PackageRule;
  config: Configuration;
  classifications: Validation[];
  selected: Validation;
  packagePricing: { map: number | null; msrp: number | null };
  coverageConflicts: string[];
  finishing: ReturnType<typeof evaluateFinishing>;
  finishClamped: boolean;
  quote: { lines: QuoteLine[]; issues: string[]; known_map_reference_subtotal_pkr: number; complete: boolean; note: string };
  crew: CrewView[];
  equipment: EquipmentView[];
};

/** Execute the supplied evaluator over the customer's selections. */
export function engineEvaluation(c: CoverageComponent, assignments: AreaAssignment[]): EngineEvaluation {
  const rule = packageFor(c.objective, c.band);
  const day = c.date || 'Undated';
  const m = /^(\d{1,2}):(\d{2})$/.exec(c.start);
  const startMin = m ? Number(m[1]) * 60 + Number(m[2]) : 0;
  const endMin = startMin + c.hours * 60;
  const shift = `${c.id}-s1`;

  const people: Person[] = [];
  const demands: CoverageDemand[] = [];
  const assignmentsOut: Assignment[] = [];
  const addOperator = (family: string, level: number, areas: string[], gender: AreaAssignment['gender'], demandMedia: 'photo' | 'video') => {
    const craft = craftAtOrBelow(family, level);
    if (!craft) return null;
    const person: Person = { id: `${c.id}-p${people.length + 1}`, crafts: [{ family, level: craft.level }], ...(genderOf(gender) ? { gender: genderOf(gender) } : {}) };
    people.push(person);
    // Sequential areas share one person, so they share the window as consecutive
    // blocks; the engine's concurrency check must never see one person in two
    // places at the same minute.
    const span = endMin - startMin;
    const block = areas.length > 1 ? Math.floor(span / areas.length) : span;
    areas.forEach((area, i) => {
      const from = startMin + i * block;
      const to = i === areas.length - 1 ? endMin : from + block;
      assignmentsOut.push({ person_id: person.id, rate_id: craft.rate_id, day, shift_id: shift, area_id: area, start_minute: from, end_minute: to });
      if (area !== 'Additional coverage') {
        const g = genderOf(gender);
        demands.push({ id: `${c.id}:${area}:${demandMedia}`, area_id: area, family, ...(g ? { gender: g } : {}), day, start_minute: from, end_minute: to });
      }
    });
    return person;
  };

  const photo = slotsFor(c, assignments, 'photo');
  const video = slotsFor(c, assignments, 'video');
  // The solo hybrid package (its own combined photo|video role) serves sequential,
  // gender-compatible photo and video with one person when the customer allows it.
  const hybridRole = rule.roles.find(r => { const f = r.family.split('|'); return f.includes('LAB-01') && f.includes('LAB-04'); });
  const hybrid = !!hybridRole && photo.length === 1 && video.length === 1 && !c.simultaneous
    && (photo[0].gender === video[0].gender || photo[0].gender === 'Any' || video[0].gender === 'Any');
  if (hybrid && hybridRole) {
    const areas = [...new Set([...photo[0].areas, ...video[0].areas])].filter(a => a !== 'Additional coverage');
    const photoCraft = craftAtOrBelow('LAB-01', hybridRole.min_level);
    const videoCraft = craftAtOrBelow('LAB-04', hybridRole.min_level);
    if (photoCraft && videoCraft) {
      const gender = photo[0].gender === 'Any' ? video[0].gender : photo[0].gender;
      const person: Person = { id: `${c.id}-p${people.length + 1}`, crafts: [
        { family: 'LAB-01', level: photoCraft.level }, { family: 'LAB-04', level: videoCraft.level },
      ], ...(genderOf(gender) ? { gender: genderOf(gender) } : {}) };
      people.push(person);
      const photoAreas = new Set(photo[0].areas), videoAreas = new Set(video[0].areas);
      for (const area of areas) {
        if (photoAreas.has(area)) { assignmentsOut.push({ person_id: person.id, rate_id: photoCraft.rate_id, day, shift_id: shift, area_id: area, start_minute: startMin, end_minute: endMin });
          demands.push({ id: `${c.id}:${area}:photo`, area_id: area, family: 'LAB-01', ...(genderOf(gender) ? { gender: genderOf(gender) } : {}), day, start_minute: startMin, end_minute: endMin }); }
        if (videoAreas.has(area)) { assignmentsOut.push({ person_id: person.id, rate_id: videoCraft.rate_id, day, shift_id: shift, area_id: area, start_minute: startMin, end_minute: endMin });
          demands.push({ id: `${c.id}:${area}:video`, area_id: area, family: 'LAB-04', ...(genderOf(gender) ? { gender: genderOf(gender) } : {}), day, start_minute: startMin, end_minute: endMin }); }
      }
    }
  } else {
    for (const s of photo) { const craft = craftFor(rule, 'photo'); addOperator(craft.family, craft.level, s.areas, s.gender, 'photo'); }
    for (const s of video) { const craft = craftFor(rule, 'video'); addOperator(craft.family, craft.level, s.areas, s.gender, 'video'); }
  }

  // The priced configuration carries the customer's actual resources: one
  // hybrid body per requested operator and the craft's standard glass, as in
  // the supplied worked example. A package's own kit and crew minima stay
  // qualification comparisons shown by classify(), never billed lines here.
  const equipment: Gear[] = [];
  const mainArea = assignments[0]?.area ?? 'Main function';
  const addEquipment = (rateId: string, quantity = 1) => {
    const existing = equipment.find(e => e.rate_id === rateId);
    if (existing) existing.quantity += quantity;
    else equipment.push({ rate_id: rateId, quantity, days: 1 });
  };
  for (let i = 0; i < people.length; i++) addEquipment('EQ-CAM-02');
  if (photo.length) addEquipment('EQ-OPT-01');
  if (video.length) addEquipment('EQ-OPT-04');
  const addSupport = (family: string, level: number) => {
    const craft = craftAtOrBelow(family, level);
    if (!craft) return;
    const person: Person = { id: `${c.id}-p${people.length + 1}`, crafts: [{ family, level: craft.level }] };
    people.push(person);
    assignmentsOut.push({ person_id: person.id, rate_id: craft.rate_id, day, shift_id: shift, area_id: mainArea, start_minute: startMin, end_minute: endMin });
  };
  for (const [key, on] of Object.entries(c.options)) {
    if (!on) continue;
    const catalogId = key.split('#')[0];
    if (catalogId.startsWith('EQ-')) {
      addEquipment(catalogId);
      // The rulepack's own pairing table supplies the operator a piece of
      // gear requires; the engine's gates then verify the pairing holds.
      const pairing = rulepack.resource_pairings.find(p => p.equipment === catalogId);
      const covered = pairing && people.some(p => p.crafts.some(cr => cr.family === pairing.requires_role.family));
      if (pairing && !covered) addSupport(pairing.requires_role.family, pairing.requires_role.min_level);
    } else if (catalogId.startsWith('LAB-')) {
      const row = laborBenchmarks[catalogId];
      if (row) addSupport(row.family_id, row.level);
    }
  }

  const sessions: string[] = [];
  if (/couple|lifestyle|portrait/i.test(c.name)) sessions.push('couple_lifestyle');
  if (/getting.?ready|prepar/i.test(c.name)) sessions.push('getting_ready');

  const config: Configuration = { people, equipment, assignments: assignmentsOut, coverage_demands: demands, ...(sessions.length ? { sessions } : {}) };

  // Finishing never falls below the production baseline (POST-RULE-01); the UI blocks it,
  // shared scopes can still carry it, so the target is clamped to the baseline here.
  const ladder: CoverageComponent['objective'][] = ['budget', 'standard', 'cinematic'];
  const finishClamped = ladder.indexOf(c.finish) < ladder.indexOf(c.objective);
  const finishTarget = finishClamped ? rule.finishing : tierOf(c.finish);

  const quote = priceCustomResources(config, rulepack, rule.finishing);
  const crew: CrewView[] = people.map(p => {
    const own = assignmentsOut.filter(a => a.person_id === p.id);
    const top = own.slice().sort((a, b) => (laborBenchmarks[b.rate_id]?.map_pkr ?? 0) - (laborBenchmarks[a.rate_id]?.map_pkr ?? 0))[0];
    return { id: p.id, role: top ? craftLabel(top.rate_id) : 'Operator', gender: p.gender,
      areas: [...new Set(own.map(a => a.area_id))] };
  });
  const equipmentView: EquipmentView[] = equipment.map(e => ({ rate_id: e.rate_id, name: equipmentBenchmarks[e.rate_id]?.name ?? e.rate_id, quantity: e.quantity, days: e.days }));

  const classifications = classify(config, rulepack);
  return {
    packageId: rule.id, rule, config, classifications,
    selected: classifications.find(v => v.id === rule.id) ?? { id: rule.id, qualified: false, studio_authorized: null, missing: ['Package rule missing'], status: 'missing_resources' },
    packagePricing: { map: rule.pricing['1_day_map'] ?? null, msrp: rule.pricing['1_day_msrp'] ?? null },
    coverageConflicts: [...checkCoverageDemands(config, rulepack), ...checkConcurrentAssignments(assignmentsOut)],
    finishing: evaluateFinishing(config, rulepack, rule.id, finishTarget),
    finishClamped,
    quote: { lines: quote.lines, issues: quote.issues, known_map_reference_subtotal_pkr: quote.known_map_reference_subtotal_pkr, complete: quote.complete, note: quote.note },
    crew, equipment: equipmentView,
  };
}
