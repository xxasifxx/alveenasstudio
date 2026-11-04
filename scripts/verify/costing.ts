import { internalPackageCosts } from '../internal/package-costs';
// Slice 4 verification: resource costing and commercial viability (spec §8–§9).
// Expectations are pinned from the published catalog and the costing engine.
// Nothing here derives a resource cost from the historical package price.

import {
  buildCatalog,
  buildRecipes,
  costConfiguration,
  resolveRate,
  parseMoneyValue,
  unitsCompatible,
  consolidateSharedShift,
} from '../../src/lib/commercial';
import type {
  CommercialCatalog,
  PackageRecipe,
  RecipeConfiguration,
  RecipeLine,
  SharedShiftDeclaration,
} from '../../src/lib/commercial';

let failed = 0;
function check(name: string, ok: boolean) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failed++;
}
function section(name: string) {
  console.log(`\n── ${name} ${'─'.repeat(Math.max(1, 66 - name.length))}`);
}
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
const snap = (r: PackageRecipe, days: number): RecipeConfiguration => {
  const c = r.configurations.find((x) => x.durationDays === days);
  if (!c) throw new Error(`${r.id} has no ${days}-day snapshot`);
  return c;
};
const withoutLine = (c: RecipeConfiguration, id: string): RecipeConfiguration => {
  const n = clone(c);
  n.lines = n.lines.filter((l) => l.catalogId !== id);
  return n;
};
const withLine = (c: RecipeConfiguration, line: Partial<RecipeLine> & { catalogId: string }): RecipeConfiguration => {
  const n = clone(c);
  n.lines.push({
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per standard shift',
    functions: [],
    requires: [],
    provenance: { sources: [], rules: [], conflicts: [], rulings: [] },
    ...line,
  } as RecipeLine);
  return n;
};

const catalog: CommercialCatalog = buildCatalog({ internalCosts: internalPackageCosts });
const recipes = buildRecipes(catalog);
if (recipes.length !== 9) {
  console.error('Slice 4 suite requires the nine recipes; aborting.');
  process.exit(1);
}
const byId = new Map(recipes.map((r) => [r.id, r]));
const needed = [
  'REC-BUDGET-BRONZE',
  'REC-BUDGET-SILVER',
  'REC-BUDGET-GOLD',
  'REC-STANDARD-BRONZE',
  'REC-STANDARD-SILVER',
  'REC-STANDARD-GOLD',
  'REC-CINEMATIC-BRONZE',
  'REC-CINEMATIC-SILVER',
  'REC-CINEMATIC-GOLD',
];
for (const id of needed) {
  if (!byId.has(id)) {
    console.error(`Slice 4 suite requires recipe ${id}; aborting.`);
    process.exit(1);
  }
}
const budgetBronze = byId.get('REC-BUDGET-BRONZE')!;
const budgetSilver = byId.get('REC-BUDGET-SILVER')!;
const cinBronze = byId.get('REC-CINEMATIC-BRONZE')!;
const cinSilver = byId.get('REC-CINEMATIC-SILVER')!;
const cinGold = byId.get('REC-CINEMATIC-GOLD')!;

const costOf = (
  r: PackageRecipe,
  days: number,
  mutate?: (c: RecipeConfiguration) => RecipeConfiguration,
) => {
  const configuration = mutate ? mutate(snap(r, days)) : snap(r, days);
  return costConfiguration(catalog, { recipe: r, configuration });
};
const hasKind = (
  c: { unresolvedInputs: Array<{ kind: string }> },
  kind: string,
): boolean => c.unresolvedInputs.some((u) => u.kind === kind);

// ─── 1. Rate resolution: accepted register vs proposed benchmark ───────────

section('1. Rate resolution: accepted register vs benchmark');

const lab = catalog.entryById.get('LAB-01-L2');
if (!lab) {
  console.error('LAB-01-L2 missing from the catalog; aborting.');
  process.exit(1);
}

const bench = resolveRate({ entry: lab, unit: 'per standard shift' });
check(
  'unregistered rate resolves to the MSRP proposed benchmark (RM-09)',
  bench.state === 'proposed-benchmark' && bench.amount === 10000,
);
check(
  'benchmark basis declares RM-03, never an acquisition cost',
  typeof bench.basis === 'string' &&
    bench.basis.startsWith('MSRP benchmark') &&
    bench.basis.includes('not an acquisition cost'),
);

const accepted = {
  catalogId: 'LAB-01-L2',
  unit: 'per standard shift',
  amount: 9000,
  kind: 'studio-sourced' as const,
  source: 'studio accepted terms (suite)',
};
const acc = resolveRate({ entry: lab, unit: 'per standard shift', register: [accepted] });
check('accepted register term beats the proposed benchmark', acc.state === 'accepted' && acc.amount === 9000);

const dayTerm = {
  catalogId: 'LAB-01-L2',
  unit: 'per standard shift',
  amount: 9500,
  kind: 'agreed-actual' as const,
  source: 'booked day rate (suite)',
  day: 2,
};
const accDay2 = resolveRate({ entry: lab, unit: 'per standard shift', day: 2, register: [accepted, dayTerm] });
check('day-specific accepted term wins on its own day', accDay2.state === 'accepted' && accDay2.amount === 9500);
const accDay1 = resolveRate({ entry: lab, unit: 'per standard shift', day: 1, register: [accepted, dayTerm] });
check('other days keep the undated accepted term', accDay1.state === 'accepted' && accDay1.amount === 9000);

// ─── 2. C-18: unit mismatch blocks, never converts ─────────────────────────

section('2. C-18: unit mismatch blocks resolution');

check('unit compatibility gate separates shifts from rental days', !unitsCompatible('per standard shift', 'per kit / rental day'));
const mismatch = resolveRate({ entry: lab, unit: 'per kit / rental day' });
check('incompatible unit does not adopt the row benchmark', mismatch.state === 'unresolved');
check('mismatch basis names the unit failure', typeof mismatch.basis === 'string' && mismatch.basis.includes('unit mismatch'));

// ─── 3. RM-20: blank and zero money law ────────────────────────────────────

section('3. RM-20: blank is not zero, zero is preserved');

check('blank money parses to nothing', parseMoneyValue(null) !== null && parseMoneyValue(null).kind === 'empty');
check('open-ended money parses from the plus suffix', parseMoneyValue('35000+') !== null && parseMoneyValue('35000+') !== undefined);

const zeroed = { ...clone(lab), map: 0, msrp: 0, peak: 0 };
const zeroRes = resolveRate({ entry: zeroed, unit: 'per standard shift' });
check(
  'uncertain zero is never adopted as a benchmark of zero',
  !(zeroRes.state === 'proposed-benchmark' && zeroRes.amount === 0),
);

// ─── 4. RM-19: open-ended benchmarks are indicative, never a ceiling ───────

section('4. RM-19: open-ended peak');

const openEntry = { ...clone(lab), peak: '35000+' };
const openRes = resolveRate({ entry: openEntry, unit: 'per standard shift', benchmark: 'peak' });
check(
  'plus-suffix peak resolves as proposed-benchmark but open-ended',
  openRes.state === 'proposed-benchmark' && openRes.openEnded === true,
);

// ─── 5. Benchmark fallback chain across blank columns ──────────────────────

section('5. Blank-column fallback (RM-03/RM-09)');

const prn = catalog.entryById.get('PRN-01');
if (!prn) {
  console.error('PRN-01 missing from the catalog; aborting.');
  process.exit(1);
}
const peakFallback = resolveRate({ entry: prn, unit: 'per album', benchmark: 'peak' });
check(
  'blank PEAK falls to MSRP as the labeled fallback',
  peakFallback.state === 'proposed-benchmark' &&
    peakFallback.amount === 12000 &&
    typeof peakFallback.basis === 'string' &&
    peakFallback.basis.includes('PEAK is blank') &&
    peakFallback.basis.includes('MSRP used as the labeled fallback'),
);
const mapFallback = resolveRate({ entry: { ...clone(prn), msrp: null }, unit: 'per album' });
check(
  'blank MSRP falls to MAP as the labeled fallback',
  mapFallback.state === 'proposed-benchmark' &&
    mapFallback.amount === 10000 &&
    typeof mapFallback.basis === 'string' &&
    mapFallback.basis.startsWith('MAP benchmark'),
);

// ─── 6. Ranges: low-only stays a range; equal bounds declare a point ───────

section('6. Range-only and declared point');

const postUp = catalog.entryById.get('POST-UP-01');
if (!postUp) {
  console.error('POST-UP-01 missing from the catalog; aborting.');
  process.exit(1);
}
const rangeRes = resolveRate({ entry: postUp, unit: '+PKR per booking' });
check(
  'low-only range stays range-only with both bounds reported',
  rangeRes.state === 'range-only' &&
    rangeRes.range?.low === 21650 &&
    rangeRes.range?.high === null,
);
check('range-only carries no chargeable amount', rangeRes.amount === undefined);

const pointRes = resolveRate({
  entry: { ...clone(prn), map: null, msrp: null, peak: null, rangeLow: 20000, rangeHigh: 20000 },
  unit: 'per album',
});
check(
  'equal bounds declare a point, flagged as proposed',
  pointRes.state === 'proposed-benchmark' &&
    pointRes.amount === 20000 &&
    pointRes.basis === 'declared point (rangeLow = rangeHigh) — proposed, not an acquisition cost',
);

// ─── 7. L5 house-service precedes unit matching ────────────────────────────

section('7. L5 house-service economics');

const l5 = catalog.entryById.get('LAB-01-L5');
if (!l5) {
  console.error('LAB-01-L5 missing from the catalog; aborting.');
  process.exit(1);
}
const house = resolveRate({ entry: l5, unit: 'per kit / rental day' });
check('house-service is detected even under a mismatched unit', house.state === 'house-service');

const houseCost = costOf(budgetBronze, 1, (c) =>
  withLine(c, {
    catalogId: 'LAB-01-L5',
    craft: 'Event & General Photography',
    eventDays: 1,
    billingUnit: 'House service/package, not labor shift',
  }),
);
check('L5 BOM line is reported as an unresolved house-service input', hasKind(houseCost, 'house-service'));
check('house-service input blocks quote-readiness', houseCost.costingReady === false && houseCost.estimateStatus === 'conditional-estimate');
check('house-service line does not distort the resource subtotal', houseCost.resourceCostSubtotal === 37900);

// ─── 8. Package corridors are references, never BOM resources ──────────────

section('8. PKG corridor row as BOM line');

const pkgCost = costOf(budgetBronze, 1, (c) =>
  withLine(c, { catalogId: 'PKG-04', billingUnit: 'per booking (1-day or 3-day)' }),
);
check('PKG BOM line is rejected as not-in-catalog', hasKind(pkgCost, 'not-in-catalog'));
check('corridor rejection blocks quote-readiness', pkgCost.costingReady === false);

// ─── 9. R-034: mandatory pre-event sessions must be scheduled ──────────────

section('9. Mandatory pre-event sessions (Cinematic Gold)');

const gold = costOf(cinGold, 1);
check(
  'both mandatory sessions are reported as unassigned',
  gold.unresolvedInputs.filter((u) => u.kind === 'missing-session-assignment').length === 2,
);
check('provisional BOM is itself an unresolved input', hasKind(gold, 'provisional-bom'));
check('Cinematic Gold stays a conditional estimate', gold.estimateStatus === 'conditional-estimate' && gold.costingReady === false);
check('provisional flag is carried on the costing', gold.provisional === true);

// ─── 10. Shared-person rule: charge the shift once ─────────────────────────

section('10. Shared-person shift consolidation');

const shift: SharedShiftDeclaration = {
  personId: 'person-1',
  day: 1,
  members: [
    { catalogId: 'LAB-01-L2', functionLabel: 'Event & General Photography', unit: 'per standard shift' },
    { catalogId: 'LAB-04-L1', functionLabel: 'Event Support', unit: 'per standard shift' },
  ],
};
const sharedCost = costConfiguration(catalog, {
  recipe: budgetBronze,
  configuration: withLine(snap(budgetBronze, 1), {
    catalogId: 'LAB-04-L1',
    eventDays: 1,
    billingUnit: 'per standard shift',
  }),
  sharedShifts: [shift],
});
check(
  'the highest-paid compatible function is charged once',
  sharedCost.sharedShifts.length === 1 &&
    sharedCost.sharedShifts[0].charged?.amount === 10000 &&
    sharedCost.sharedShifts[0].absorbed.length === 1,
);
check(
  'the double-count is reversed as a negative adjustment line',
  sharedCost.lines.some(
    (l) => l.id === 'shared-shift#person-1#d1' && l.category === 'adjustment' && l.extendedCost === -8000,
  ),
);
check('the person is still costed exactly once in the subtotal', sharedCost.resourceCostSubtotal === 37900);

const solo = costConfiguration(catalog, {
  recipe: budgetBronze,
  configuration: snap(budgetBronze, 1),
  sharedShifts: [
    {
      personId: 'solo',
      day: 1,
      members: [{ catalogId: 'LAB-01-L2', functionLabel: 'Event & General Photography', unit: 'per standard shift' }],
    },
  ],
});
check(
  'no adjustment line when nothing was double-counted',
  !solo.lines.some((l) => l.id.startsWith('shared-shift#solo')) && solo.resourceCostSubtotal === 37900,
);

const ghost = costConfiguration(catalog, {
  recipe: budgetBronze,
  configuration: snap(budgetBronze, 1),
  sharedShifts: [
    {
      personId: 'ghost',
      day: 1,
      members: [{ catalogId: 'LAB-99-L9', functionLabel: 'Unknown', unit: 'per standard shift' }],
    },
  ],
});
check(
  'an unresolvable member blocks consolidation with nothing charged',
  ghost.sharedShifts[0].charged === undefined && !ghost.lines.some((l) => l.id.startsWith('shared-shift#ghost')),
);
check(
  'the blocked member surfaces as an unresolved rate input',
  ghost.unresolvedInputs.some((u) => u.kind === 'rate' && u.catalogId === 'LAB-99-L9'),
);

// ─── 11. Platinum leader economics (§7) ────────────────────────────────────

section('11. Platinum allocation vs platform retention');

const plat = costConfiguration(catalog, {
  recipe: budgetBronze,
  configuration: withLine(snap(budgetBronze, 1), {
    catalogId: 'PROG-PLAT-02',
    billingUnit: 'per day',
    quantity: 1,
    serviceUnits: 2,
  }),
});
check(
  'the declared per-day program fee drives the Platinum accounting',
  plat.platinum !== null &&
    plat.platinum.feePerDay === 50000 &&
    plat.platinum.selectedDays === 2 &&
    plat.platinum.totalFee === 100000,
);
check(
  '95% goes to the attending leader, distinct from platform retention',
  plat.platinum !== null && plat.platinum.leaderAllocation === 95000 && plat.platinum.platformRetention === 5000,
);
check('the Platinum fee stays outside the resource subtotal', plat.resourceCostSubtotal === 37900);
check(
  'the Platinum total is reported as a separately defined cost',
  plat.separatelyDefinedCosts.length === 1 &&
    plat.separatelyDefinedCosts[0].amount === 95000 &&
    plat.separatelyDefinedCosts[0].label.includes('100,000') &&
    plat.totalEstimatedCost === 37900 + 95000,
);

// ─── 12. Benchmark extraction and C-17 peak treatment ──────────────────────

section('12. Corridor extraction, arbitrary durations, C-17');

const bb1 = costOf(budgetBronze, 1);
check('a 1-day configuration extracts the one-day corridor', bb1.benchmarks.columnSet === 'one-day');
const bb3 = costOf(budgetBronze, 3);
check('a 3-day configuration extracts the three-day corridor', bb3.benchmarks.columnSet === 'three-day');
const two = costConfiguration(catalog, {
  recipe: budgetBronze,
  configuration: { ...clone(snap(budgetBronze, 1)), durationDays: 2 },
});
check(
  'an arbitrary duration reports both corridors without interpolation',
  two.benchmarks.columnSet === 'both' && typeof two.benchmarks.durationNote === 'string' && two.benchmarks.durationNote.length > 0,
);
check('no viability verdict is manufactured for an undefined corridor', two.viability.status === 'indeterminate');
check(
  'C-17 flips Peak to open-ended indicative, never a ceiling',
  gold.benchmarks.peakTreatment === 'open-ended-indicative-not-a-ceiling',
);

// ─── 13. Corridor comparisons: cost vs HC and managed wholesale ────────────

section('13. Corridor comparison deltas');

const cmp1 = bb1.comparisons;
check('1-day cost vs HC corridor delta is +32,400', cmp1.some((c) => c.reference === 5500 && c.cost === 37900 && c.delta === 32400));
check('1-day cost vs managed wholesale delta is +31,575', cmp1.some((c) => c.reference === 6325 && c.delta === 31575));
check('HC and wholesale references are individually labeled, never merged', cmp1.some((c) => c.referenceLabel === 'proposed hard cost (HC)') && cmp1.some((c) => c.referenceLabel === 'managed wholesale'));
check('cost comparisons are valid only when the cost is complete', cmp1.filter((c) => c.kind === 'cost-vs-hc').every((c) => c.validity === 'valid'));
const cmp3 = bb3.comparisons;
check('3-day cost vs HC corridor delta is +53,700', cmp3.some((c) => c.reference === 15500 && c.delta === 53700));
check('3-day cost vs managed wholesale delta is +51,375', cmp3.some((c) => c.reference === 17825 && c.delta === 51375));

// ─── 14. Price references: MAP / MSRP / Peak margins ───────────────────────

section('14. MAP / MSRP / Peak margins (Budget Bronze 1d)');

check('MAP margin is −19,900 (−110.6%)', cmp1.some((c) => c.delta === -19900 && c.marginPct === -110.6));
check('MSRP margin is −15,900 (−72.3%)', cmp1.some((c) => c.delta === -15900 && c.marginPct === -72.3));
check('Peak margin is −2,900 (−8.3%)', cmp1.some((c) => c.delta === -2900 && c.marginPct === -8.3));

// ─── 15. Viability verdicts and the quote-ready gate ───────────────────────

section('15. Viability and quote-readiness');

check(
  'Budget Bronze 1d sits above its corridor — reported, not concealed',
  bb1.viability.status === 'above-reference' && bb1.viability.basis.length > 0 && bb1.resourceCostSubtotal === 37900,
);
check('Budget Bronze 3d reports above-reference at 69,200', bb3.viability.status === 'above-reference' && bb3.resourceCostSubtotal === 69200);
const bs1 = costOf(budgetSilver, 1);
check(
  'Budget Silver 1d rolls up to 87,900 across ten resource lines',
  bs1.resourceCostSubtotal === 87900 && bs1.lines.filter((l) => l.treatment === 'resource-cost').length === 10,
);
check(
  'Budget Bronze 1d is quote-ready',
  bb1.estimateStatus === 'estimate-complete' && bb1.costingReady === true && bb1.unresolvedInputs.length === 0,
);
check('Budget Silver 1d is quote-ready on the same terms', bs1.estimateStatus === 'estimate-complete' && bs1.costingReady === true);

console.log('');
if (failed > 0) {
  console.error(`${failed} check(s) FAILED`);
  process.exit(1);
}
console.log('All checks pass — Slice 4 costing and viability verified.');
