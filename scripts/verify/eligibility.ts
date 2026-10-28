/* Eligibility and scheduling verification suite (Slice 3).
 * Exercises the headless rule layers against the built catalog and the nine
 * recipes: qualification and crew-ratio law (R-014, R-026 camera-team scope,
 * R-031), dependency and ruling enforcement (tier locks, per-equipment gates,
 * finishing prerequisites, Platinum leader, gateOverrides precedence with a
 * fail-safe that never falls back to superseded workbook prose), scheduling
 * validation (unit separation, coverage, C-05 drone allocation, R-034
 * pre-event units, R-030 advisory boundary) and outcome assembly (dimension
 * separation, conflict dispositions, the fail-safe gate bridge).
 * Headless: no builder UI, no prices, no legacy migration (Slice 4 owns costing). */
import {
  buildCatalog,
  CatalogValidationError,
  buildRecipes,
  RecipeValidationError,
  auditQualification,
  auditDependencies,
  auditGateOverrides,
  resolveEquipmentLaborGate,
  auditScheduling,
  resolveConfigurationEligibility,
  assembleConfigurationOutcome,
  assembleRecipeOutcome,
  assembleCatalogOutcome,
  gateOverrides,
  type CommercialCatalog,
  type PackageRecipe,
  type RecipeConfiguration,
  type RecipeLine,
  type EligibilityFinding,
  type OutcomeStatus,
  type RecipeConfidence,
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
const hasCheck = (fs: EligibilityFinding[], id: string): boolean => fs.some((f) => f.check === id);
const getCheck = (fs: EligibilityFinding[], id: string): EligibilityFinding | undefined =>
  fs.find((f) => f.check === id);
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

const catalog = buildCatalog();
const craftOf = (id: string): string | undefined => catalog.laborMatrix.find((r) => r.id === id)?.roleFamily;

let recipes: PackageRecipe[] = [];
try {
  recipes = buildRecipes(catalog);
} catch (err) {
  check('recipes build', false);
  if (err instanceof RecipeValidationError) for (const i of err.issues) console.error(`  ${i.scope}: ${i.message}`);
  else console.error(err);
}
if (recipes.length !== 9) {
  console.error('Slice 3 suite requires the nine recipes; aborting.');
  process.exit(1);
}
const byId = new Map(recipes.map((r) => [r.id, r]));
const budgetBronze = byId.get('REC-BUDGET-BRONZE')!;
const budgetSilver = byId.get('REC-BUDGET-SILVER')!;
const budgetGold = byId.get('REC-BUDGET-GOLD')!;
const standardBronze = byId.get('REC-STANDARD-BRONZE')!;
const standardSilver = byId.get('REC-STANDARD-SILVER')!;
const standardGold = byId.get('REC-STANDARD-GOLD')!;
const cinBronze = byId.get('REC-CINEMATIC-BRONZE')!;
const cinSilver = byId.get('REC-CINEMATIC-SILVER')!;
const cinGold = byId.get('REC-CINEMATIC-GOLD')!;

// ─── Composition preconditions (fail loudly if snapshots change shape) ──────

section('Snapshot composition preconditions');
check('Budget Bronze 1d solo operator is LAB-01-L2',
  snap(budgetBronze, 1).lines.some((l) => l.catalogId === 'LAB-01-L2'));
check('Budget Silver carries support L1 rows (LAB-04-L1 / LAB-08-L1)',
  snap(budgetSilver, 1).lines.some((l) => l.catalogId === 'LAB-04-L1') &&
  snap(budgetSilver, 1).lines.some((l) => l.catalogId === 'LAB-08-L1'));
check('Standard foundation carries professional camera (LAB-01-L2/LAB-02-L4/LAB-06-L4), junior camera (LAB-04-L1) and runner (LAB-08-L1)',
  ['LAB-01-L2', 'LAB-02-L4', 'LAB-06-L4', 'LAB-04-L1', 'LAB-08-L1'].every((id) =>
    snap(standardBronze, 1).lines.some((l) => l.catalogId === id)));
check('Standard Gold carries the included LAB-10-L4 gaffer, an optional FX6 selection and the dependency-held LAB-05-L4 row',
  snap(standardGold, 1).lines.some((l) => l.catalogId === 'LAB-10-L4' && l.inclusion === 'included') &&
  snap(standardGold, 1).lines.some((l) => l.catalogId === 'EQ-CAM-04' && l.inclusion === 'optional') &&
  snap(standardGold, 1).lines.some((l) => l.catalogId === 'LAB-05-L4' && l.inclusion === 'required-as-dependency'));
check('Cinematic Bronze 3d carries EQ-LGT-03, LAB-10-L4, EQ-AUD-01 gate crew (LAB-11-L3)',
  ['EQ-LGT-03', 'LAB-10-L4', 'EQ-AUD-01', 'LAB-11-L3'].every((id) =>
    snap(cinBronze, 3).lines.some((l) => l.catalogId === id)));
check('Cinematic Silver 1d carries EQ-DIT-01 with core DIT and the Master Drone pair',
  snap(cinSilver, 1).lines.some((l) => l.catalogId === 'EQ-DIT-01') &&
  snap(cinSilver, 1).lines.some((l) => l.catalogId === 'LAB-14-L3' && l.inclusion !== 'optional') &&
  snap(cinSilver, 1).lines.some((l) => l.catalogId === 'EQ-DRN-02') &&
  snap(cinSilver, 1).lines.some((l) => l.catalogId === 'LAB-07-L4'));
check('Cinematic Gold 1d carries EQ-DRN-02 and preEventSessions',
  snap(cinGold, 1).lines.some((l) => l.catalogId === 'EQ-DRN-02') &&
  cinGold.preEventSessions.length === 2);
check('labor matrix records LAB-07-L3 and LAB-14-L1',
  catalog.laborMatrix.some((r) => r.id === 'LAB-07-L3') && catalog.laborMatrix.some((r) => r.id === 'LAB-14-L1'));

// ─── 1. Qualification: catalog/craft/level integrity ─────────────────────────

section('Qualification: assignment integrity (per-craft, recorded levels)');
{
  const bad = withLine(clone(snap(budgetBronze, 1)), { catalogId: 'LAB-99-L9', craft: 'Nonexistent Craft', eventDays: 1 });
  const fs = auditQualification(catalog, budgetBronze, bad);
  check('unknown labor row → labor-catalog-ref ineligible', hasCheck(fs, 'labor-catalog-ref'));
  check('unknown catalog ref → catalog-ref ineligible', hasCheck(fs, 'catalog-ref'));

  const mismatched = clone(snap(budgetBronze, 1));
  const solo = mismatched.lines.find((l) => l.catalogId === 'LAB-01-L2')!;
  solo.craft = 'Video Capture / Camera Operation';
  const mismatchFs = auditQualification(catalog, budgetBronze, mismatched);
  check('craft that contradicts the matrix roleFamily → labor-craft-match ineligible (R-007)',
    getCheck(mismatchFs, 'labor-craft-match')?.severity === 'ineligible' &&
    getCheck(mismatchFs, 'labor-craft-match')?.rules.includes('R-007') === true);

  const nullRow = catalog.laborMatrix.find((r) => r.levelNumber === null);
  if (nullRow) {
    const fs2 = auditQualification(catalog, budgetBronze, withLine(clone(snap(budgetBronze, 1)), {
      catalogId: nullRow.id, craft: nullRow.roleFamily, eventDays: 1,
    }));
    check('null-level labor row → labor-level-recorded needs-review, never silently eligible',
      getCheck(fs2, 'labor-level-recorded')?.severity === 'needs-review');
  } else {
    check('every labor matrix row records a qualification level (no missing-evidence rows to probe)', true);
  }
}

// ─── 2. R-014 Budget ladder ──────────────────────────────────────────────────

section('R-014: Budget Bronze L2 solo, Silver supervised all-L1, Gold support-only');
{
  check('Budget Bronze L2 solo baseline → no R-014 finding',
    !hasCheck(auditQualification(catalog, budgetBronze, snap(budgetBronze, 1)), 'R-014-budget-bronze-level'));

  const l1Solo = clone(snap(budgetBronze, 1));
  const op = l1Solo.lines.find((l) => l.catalogId === 'LAB-01-L2')!;
  op.catalogId = 'LAB-04-L1';
  op.craft = craftOf('LAB-04-L1');
  check('Budget Bronze L1 solo operator → R-014 ineligible',
    getCheck(auditQualification(catalog, budgetBronze, l1Solo), 'R-014-budget-bronze-level')?.severity === 'ineligible');

  const silver = auditQualification(catalog, budgetSilver, snap(budgetSilver, 1));
  const silverAdv = getCheck(silver, 'R-014-budget-silver-bounded-l1');
  check('Budget Silver all-L1 crew → bounded-work advisory (supervision evidence at staffing, never assumed)',
    silverAdv?.severity === 'advisory' && silverAdv.rules.includes('R-014'));

  const gold = auditQualification(catalog, budgetGold, snap(budgetGold, 1));
  check('Budget Gold baseline support L1s (LAB-04-L1/LAB-08-L1) → no support-only finding',
    !hasCheck(gold, 'R-014-budget-gold-l1-support-only'));
  check('Budget Gold non-support L1 (LAB-14-L1) → R-014 ineligible',
    getCheck(auditQualification(catalog, budgetGold, withLine(clone(snap(budgetGold, 1)), {
      catalogId: 'LAB-14-L1', craft: craftOf('LAB-14-L1'), eventDays: 1,
    })), 'R-014-budget-gold-l1-support-only')?.severity === 'ineligible');
}

// ─── 3. R-026 Standard camera-team ratio boundaries ─────────────────────────

section('R-026: Standard junior camera ratio (camera-team scope per ruling)');
{
  const base = clone(snap(standardBronze, 1));
  check('Standard Bronze baseline (4 professional / 1 junior camera) → no R-026 finding',
    !hasCheck(auditQualification(catalog, standardBronze, base), 'R-026-standard-camera-ratio'));

  const ratioProbe = (lines: RecipeLine[]): RecipeConfiguration => {
    const c = clone(base);
    c.label = 'R-026 ratio probe';
    c.lines = lines;
    return c;
  };
  const qline = (id: string, qty = 1): RecipeLine => {
    const l = clone(base.lines.find((x) => x.catalogId === id)!);
    l.quantity = qty;
    l.eventDays = 1;
    return l;
  };

  // 2 professional : 1 junior — exactly at the bound.
  check('boundary 2 professional : 1 junior camera → passes',
    !hasCheck(auditQualification(catalog, standardBronze, ratioProbe([
      qline('LAB-01-L2'), qline('LAB-02-L4'), qline('LAB-04-L1'),
    ])), 'R-026-standard-camera-ratio'));
  // 2 professional : 2 juniors — one past the bound.
  const over = auditQualification(catalog, standardBronze, ratioProbe([
    qline('LAB-01-L2'), qline('LAB-02-L4'), qline('LAB-04-L1'), qline('LAB-04-L1'),
  ]));
  check('boundary 2 professional : 2 junior cameras → R-026 ineligible',
    getCheck(over, 'R-026-standard-camera-ratio')?.severity === 'ineligible' &&
    getCheck(over, 'R-026-standard-camera-ratio')?.rules.includes('R-026'));
  // Quantities count, not line count.
  check('quantities count from the matrix, not line count (2 pro vs 2 juniors by quantity fails)',
    hasCheck(auditQualification(catalog, standardBronze, ratioProbe([
      qline('LAB-01-L2', 2), qline('LAB-04-L1', 2),
    ])), 'R-026-standard-camera-ratio'));
  // Support junior (runner) is outside the camera-team ratio.
  check('support junior (LAB-08-L1 runner) is unconstrained by R-026',
    !hasCheck(auditQualification(catalog, standardBronze, ratioProbe([
      qline('LAB-01-L2'), qline('LAB-02-L4'), qline('LAB-04-L1'), qline('LAB-08-L1'),
    ])), 'R-026-standard-camera-ratio'));
}

// ─── 4. R-031 Cinematic core crew and the portering exception ────────────────

section('R-031: Cinematic senior-led core, portering exception');
{
  const b3 = snap(cinBronze, 3);
  check('Cinematic Bronze baseline core → no R-031 findings',
    !hasCheck(auditQualification(catalog, cinBronze, b3), 'R-031-cinematic-core-ban') &&
    !hasCheck(auditQualification(catalog, cinBronze, b3), 'R-031-cinematic-core-junior') &&
    !hasCheck(auditQualification(catalog, cinBronze, b3), 'R-031-cinematic-porter-unsupervised'));

  check('junior video operator in core → R-031 core-ban ineligible',
    getCheck(auditQualification(catalog, cinBronze, withLine(clone(b3), {
      catalogId: 'LAB-04-L1', craft: craftOf('LAB-04-L1'), eventDays: 3,
    })), 'R-031-cinematic-core-ban')?.severity === 'ineligible');
  check('generic L1 (LAB-14-L1) in core → R-031 core-junior ineligible',
    getCheck(auditQualification(catalog, cinBronze, withLine(clone(b3), {
      catalogId: 'LAB-14-L1', craft: craftOf('LAB-14-L1'), eventDays: 3,
    })), 'R-031-cinematic-core-junior')?.severity === 'ineligible');

  const withPorter = auditQualification(catalog, cinBronze, withLine(clone(b3), {
    catalogId: 'LAB-08-L1', craft: craftOf('LAB-08-L1'), eventDays: 3,
  }));
  check('porter with Gaffer present → the one permitted exception, surfaced as advisory',
    getCheck(withPorter, 'R-031-cinematic-porter-exception')?.severity === 'advisory' &&
    !hasCheck(withPorter, 'R-031-cinematic-porter-unsupervised'));

  const porterNoGaffer = auditQualification(catalog, cinBronze, withLine(
    withoutLine(b3, 'LAB-10-L4'),
    { catalogId: 'LAB-08-L1', craft: craftOf('LAB-08-L1'), eventDays: 3 },
  ));
  check('porter without the Gaffer → R-031 unsupervised-porter ineligible',
    getCheck(porterNoGaffer, 'R-031-cinematic-porter-unsupervised')?.severity === 'ineligible');
}

// ─── 5. Tier locks and per-equipment gates (dependency layer) ────────────────

section('Dependencies: Budget hard locks (R-011, R-022…R-025)');
{
  const locked: Array<Partial<RecipeLine> & { catalogId: string }> = [
    { catalogId: 'EQ-CAM-04', rentalDays: 1 }, { catalogId: 'EQ-CAM-05', rentalDays: 1 },
    { catalogId: 'EQ-OPT-05', rentalDays: 1 }, { catalogId: 'EQ-OPT-06', rentalDays: 1 },
    { catalogId: 'EQ-LGT-03', rentalDays: 1 }, { catalogId: 'EQ-DRN-02', rentalDays: 1 },
    { catalogId: 'LAB-10-L4', craft: craftOf('LAB-10-L4'), eventDays: 1 },
    { catalogId: 'LAB-05-L4', craft: craftOf('LAB-05-L4'), eventDays: 1 },
    { catalogId: 'LAB-13-L4', craft: craftOf('LAB-13-L4'), eventDays: 1 },
    { catalogId: 'LAB-25-L4', craft: craftOf('LAB-25-L4'), eventDays: 1 },
    { catalogId: 'LAB-07-L4', craft: craftOf('LAB-07-L4'), eventDays: 1 },
  ];
  let cfg = clone(snap(budgetBronze, 1));
  for (const l of locked) cfg = withLine(cfg, l);
  const fs = auditDependencies(catalog, budgetBronze, cfg);
  const locks = fs.filter((f) => f.check === 'budget-hard-lock');
  const citedRules = new Set(locks.flatMap((f) => f.rules));
  const citedSubjects = new Set(locks.map((f) => f.subject));
  check('every Budget hard-locked resource is cited budget-hard-lock ineligible',
    locks.length >= 11 && locks.every((f) => f.severity === 'ineligible') &&
    locked.every((l) => citedSubjects.has(l.catalogId)));
  check('lock citations carry the governing rules (R-022/R-023/R-024/R-025 + R-011)',
    ['R-022', 'R-023', 'R-024', 'R-025'].every((r) => citedRules.has(r)) &&
    locks.every((f) => f.rules.includes('R-011')));
}

section('Dependencies: per-equipment labor gates (kit never supplies its operator)');
{
  // EQ-LGT-02 → LAB-09 family (R-015)
  const bb1 = snap(budgetBronze, 1);
  const sb1 = snap(standardBronze, 1);
  check('EQ-LGT-02 without LAB-09 → gate ineligible (R-015)',
    getCheck(auditDependencies(catalog, budgetBronze, withLine(clone(bb1), { catalogId: 'EQ-LGT-02', rentalDays: 1 })),
      'equipment-gate-EQ-LGT-02')?.severity === 'ineligible');
  check('EQ-LGT-02 with LAB-09-L2 assigned → gate satisfied',
    !hasCheck(auditDependencies(catalog, standardBronze, withLine(clone(sb1), { catalogId: 'EQ-LGT-02', rentalDays: 1 })),
      'equipment-gate-EQ-LGT-02'));

  // EQ-DRN-01 → LAB-07-L3 (R-018); Commercial/Intro vs Master resources distinct
  const withDrone01 = auditDependencies(catalog, standardBronze, withLine(clone(sb1), { catalogId: 'EQ-DRN-01', rentalDays: 1 }));
  check('EQ-DRN-01 without LAB-07-L3 → gate ineligible (R-018)',
    getCheck(withDrone01, 'equipment-gate-EQ-DRN-01')?.severity === 'ineligible');
  check('EQ-DRN-01 with included LAB-07-L3 → gate satisfied',
    !hasCheck(auditDependencies(catalog, standardBronze, withLine(withLine(clone(sb1), { catalogId: 'EQ-DRN-01', rentalDays: 1 }),
      { catalogId: 'LAB-07-L3', craft: craftOf('LAB-07-L3'), eventDays: 1 })), 'equipment-gate-EQ-DRN-01'));
  check('optional LAB-07-L3 never satisfies the EQ-DRN-01 gate',
    hasCheck(auditDependencies(catalog, standardBronze, withLine(withLine(clone(sb1), { catalogId: 'EQ-DRN-01', rentalDays: 1 }),
      { catalogId: 'LAB-07-L3', craft: craftOf('LAB-07-L3'), eventDays: 1, inclusion: 'optional' })), 'equipment-gate-EQ-DRN-01'));

  // EQ-DIT-01 → LAB-14 family (R-019/R-029/R-010): Field Ingest Kit is not labor
  const s1 = snap(cinSilver, 1);
  check('Cinematic Silver baseline: EQ-DIT-01 with core DIT → gate satisfied',
    !hasCheck(auditDependencies(catalog, cinSilver, s1), 'equipment-gate-EQ-DIT-01'));
  check('EQ-DIT-01 with the DIT line removed → gate ineligible (kit rental and labor stay separate)',
    getCheck(auditDependencies(catalog, cinSilver, withoutLine(s1, 'LAB-14-L3')),
      'equipment-gate-EQ-DIT-01')?.severity === 'ineligible');

  // EQ-LGT-03 → exact row LAB-10-L4 (R-028)
  const b3 = snap(cinBronze, 3);
  check('Cinematic Bronze baseline: EQ-LGT-03 with LAB-10-L4 → gate satisfied',
    !hasCheck(auditDependencies(catalog, cinBronze, b3), 'equipment-gate-EQ-LGT-03'));
  check('EQ-LGT-03 with the L4 Gaffer removed → gate ineligible (R-028)',
    getCheck(auditDependencies(catalog, cinBronze, withoutLine(b3, 'LAB-10-L4')),
      'equipment-gate-EQ-LGT-03')?.severity === 'ineligible');

  // EQ-DRN-02 → exact row LAB-07-L4 (R-029): Master pilot, distinct from LAB-07-L3
  check('EQ-DRN-02 with the Master pilot removed → gate ineligible (R-029; LAB-07-L3 is a different role)',
    getCheck(auditDependencies(catalog, cinSilver, withoutLine(s1, 'LAB-07-L4')),
      'equipment-gate-EQ-DRN-02')?.severity === 'ineligible');
}

section('Dependencies: Standard Gold gates and finishing prerequisites');
{
  const sg1 = snap(standardGold, 1);
  check('Standard Gold baseline → no R-028 findings',
    !hasCheck(auditDependencies(catalog, standardGold, sg1), 'R-028-standard-gold-gaffer') &&
    !hasCheck(auditDependencies(catalog, standardGold, sg1), 'R-028-cinema-source-dop'));
  check('FX6 selected in Standard Gold while LAB-05-L4 is held as a dependency → gate satisfied',
    !hasCheck(auditDependencies(catalog, standardGold, withLine(clone(sg1), { catalogId: 'EQ-CAM-04', rentalDays: 1 })),
      'R-028-cinema-source-dop'));
  check('FX6 selected in Standard Gold with the LAB-05-L4 dependency removed → R-028-cinema-source-dop ineligible',
    getCheck(auditDependencies(catalog, standardGold, withLine(withoutLine(sg1, 'LAB-05-L4'),
      { catalogId: 'EQ-CAM-04', rentalDays: 1 })), 'R-028-cinema-source-dop')?.severity === 'ineligible');

  const sb1 = snap(standardBronze, 1);
  const fin = auditDependencies(catalog, standardBronze, withLine(clone(sb1), { catalogId: 'POST-UP-01', serviceUnits: 1 }));
  check('POST-UP-01 without its capture source (EQ-CAM-03) → R-035 prerequisite ineligible',
    getCheck(fin, 'R-035-finishing-prerequisites-POST-UP-01')?.severity === 'ineligible' &&
    getCheck(fin, 'R-035-finishing-prerequisites-POST-UP-01')?.message.includes('EQ-CAM-03'));
  check('POST-UP-01 with EQ-CAM-03 and LAB-06 present → prerequisite satisfied',
    !hasCheck(auditDependencies(catalog, standardBronze, withLine(withLine(clone(sb1),
      { catalogId: 'POST-UP-01', serviceUnits: 1 }), { catalogId: 'EQ-CAM-03', rentalDays: 1 })),
      'R-035-finishing-prerequisites-POST-UP-01'));

  const plat = auditDependencies(catalog, standardBronze, withLine(clone(sb1), { catalogId: 'PROG-PLAT-02', serviceUnits: 1 }));
  check('Platinum attendance without named-leader evidence → R-036 needs-review, never eligible',
    getCheck(plat, 'R-036-platinum-named-leader-evidence')?.severity === 'needs-review');
}

// ─── 6. gateOverrides precedence and fail-safe ───────────────────────────────

section('gateOverrides: precedence (RUL-002 operative) and fail-safe');
{
  check('single operative override: EQ-AUD-01 → LAB-11 family via RUL-002',
    gateOverrides.length === 1 && gateOverrides[0].id === 'EQ-AUD-01' &&
    JSON.stringify(gateOverrides[0].gateFamilies) === JSON.stringify(['LAB-11']) &&
    gateOverrides[0].rulingRef === 'RUL-002');

  const gate = resolveEquipmentLaborGate(catalog, 'EQ-AUD-01');
  check('resolved operative gate is the LAB-11 family with the ruling reference',
    gate !== null && gate.rulingRef === 'RUL-002' &&
    JSON.stringify(gate.laborSpecs) === JSON.stringify(['LAB-11']));

  const b3 = snap(cinBronze, 3);
  const res = resolveConfigurationEligibility(catalog, cinBronze.id, b3);
  const eqAud = res.gateChecks.find((g) => g.equipmentId === 'EQ-AUD-01');
  check('override takes precedence over the workbook dependency (basis gate-override, LAB-11 satisfied by LAB-11-L3)',
    eqAud?.basis === 'gate-override' && eqAud.rulingRef === 'RUL-002' &&
    JSON.stringify(eqAud.requiredLabor) === JSON.stringify(['LAB-11']) &&
    eqAud.satisfied && eqAud.satisfiedBy.includes('LAB-11-L3'));
  check('the superseded gimbal-operator text is not an operative textual gate while the override stands',
    !res.textualGates.some((t) => t.equipmentId === 'EQ-AUD-01'));

  // Fail-safe: catalog that cannot resolve the override id.
  const brokenCatalog: CommercialCatalog = {
    ...catalog,
    equipment: catalog.equipment.filter((e) => e.id !== 'EQ-AUD-01'),
  };
  check('unresolvable override → resolveEquipmentLaborGate returns null (no workbook fallback)',
    resolveEquipmentLaborGate(brokenCatalog, 'EQ-AUD-01') === null);
  const audit = auditGateOverrides(brokenCatalog);
  check('unresolvable override → catalog audit reports gate-override-unresolvable needs-review',
    audit.length === 1 && audit[0].check === 'gate-override-unresolvable' && audit[0].severity === 'needs-review');
  check('configuration carrying the broken override → dependency layer reports it, never eligible',
    hasCheck(auditDependencies(brokenCatalog, cinBronze, b3), 'gate-override-unresolvable') &&
    assembleConfigurationOutcome(brokenCatalog, cinBronze, b3).outcome === 'needs-review');
}

// ─── 7. Scheduling validation ────────────────────────────────────────────────

section('Scheduling: unit separation, coverage, rental coverage');
{
  const bb1 = snap(budgetBronze, 1);
  const shiftAsUnits = clone(bb1);
  const labor = shiftAsUnits.lines.find((l) => l.catalogId === 'LAB-01-L2')!;
  delete (labor as Partial<RecipeLine>).eventDays;
  labor.serviceUnits = 1;
  check('labor scheduled in service units → sched-unit-separation ineligible (R-001/R-010)',
    getCheck(auditScheduling(catalog, budgetBronze, shiftAsUnits), 'sched-unit-separation')?.severity === 'ineligible');

  const kitAsShift = clone(bb1);
  const kit = kitAsShift.lines.find((l) => l.catalogId === 'EQ-CAM-02')!;
  delete (kit as Partial<RecipeLine>).rentalDays;
  kit.eventDays = 1;
  check('equipment scheduled in eventDays → sched-unit-separation ineligible (R-010)',
    hasCheck(auditScheduling(catalog, budgetBronze, kitAsShift), 'sched-unit-separation'));

  const over = clone(bb1);
  const lens = over.lines.find((l) => l.catalogId === 'EQ-OPT-01')!;
  lens.rentalDays = 2;
  check('resource committed beyond covered days → sched-day-outside-coverage ineligible',
    hasCheck(auditScheduling(catalog, budgetBronze, over), 'sched-day-outside-coverage'));

  const gap = clone(snap(budgetBronze, 3));
  for (const l of gap.lines) if (l.catalogId.startsWith('LAB-')) l.eventDays = 1;
  check('covered day with no assigned crew → sched-coverage-gap ineligible (R-001)',
    hasCheck(auditScheduling(catalog, budgetBronze, gap), 'sched-coverage-gap'));

  const g3 = snap(cinGold, 3);
  const shortRental = clone(g3);
  shortRental.lines.find((l) => l.catalogId === 'EQ-DRN-02')!.rentalDays = 1;
  const rentalFs = auditScheduling(catalog, cinGold, shortRental);
  check('kit rented fewer days than its operator is engaged → sched-equipment-rental-coverage ineligible',
    getCheck(rentalFs, 'sched-equipment-rental-coverage')?.severity === 'ineligible' &&
    getCheck(rentalFs, 'sched-equipment-rental-coverage')?.subject === 'EQ-DRN-02');

  const partial = clone(snap(budgetBronze, 3));
  partial.lines.find((l) => l.catalogId === 'LAB-01-L2')!.eventDays = 2;
  const partialFs = auditScheduling(catalog, budgetBronze, partial);
  check('partial-period specialist → full-shift advisory, never prorated implicitly (R-001)',
    getCheck(partialFs, 'sched-specialist-full-shift')?.severity === 'advisory' &&
    getCheck(partialFs, 'sched-specialist-full-shift')?.rules.includes('R-001'));
}

section('Scheduling: simultaneous commitments and arbitrary durations');
{
  const bb1 = snap(budgetBronze, 1);
  check('baseline single-function crew → no simultaneous-commitment finding',
    !hasCheck(auditScheduling(catalog, budgetBronze, bb1), 'sched-simultaneous-commitment'));
  const doubled = clone(bb1);
  doubled.lines.find((l) => l.catalogId === 'LAB-01-L2')!.functions = ['reception'];
  doubled.lines.push({ ...clone(doubled.lines.find((l) => l.catalogId === 'LAB-01-L2')!), functions: ['ceremony'] });
  const sim = auditScheduling(catalog, budgetBronze, doubled);
  check('same row committed to disjoint function sets → sched-simultaneous-commitment needs-review (R-002)',
    getCheck(sim, 'sched-simultaneous-commitment')?.severity === 'needs-review' &&
    getCheck(sim, 'sched-simultaneous-commitment')?.rules.includes('R-002'));

  // Anti-rigidity: durations are any positive integer. Build a 5-day Gold.
  const g5 = clone(snap(cinGold, 3));
  g5.label = '5-day probe — arbitrary duration';
  g5.durationDays = 5;
  for (const l of g5.lines) {
    if (l.eventDays !== undefined) l.eventDays = 5;
    if (l.rentalDays !== undefined) l.rentalDays = 5;
  }
  const g5Fs = auditScheduling(catalog, cinGold, g5);
  check('a five-day configuration validates as a resource schedule (no two-duration law)',
    !hasCheck(g5Fs, 'sched-day-outside-coverage') && !hasCheck(g5Fs, 'sched-coverage-gap'));
  check('but the C-05 Gold ceiling still governs: drone at 5 days → ineligible (R-033)',
    getCheck(g5Fs, 'sched-C05-drone-allocation')?.severity === 'ineligible');
}

section('Scheduling: C-05 allocation, R-034 pre-event units, R-030 boundary');
{
  const s1 = snap(cinSilver, 1);
  const s3 = snap(cinSilver, 3);
  check('Cinematic Silver 1-day: governing one-day allocation → no C-05 finding',
    !hasCheck(auditScheduling(catalog, cinSilver, s1), 'sched-C05-drone-allocation'));
  const s3Fs = auditScheduling(catalog, cinSilver, s3);
  const s3Drone = s3.lines.filter((l) => ['EQ-DRN-02', 'LAB-07-L4'].includes(l.catalogId));
  check('Cinematic Silver 3-day snapshot → C-05 governing allocation holds: pilot and kit on one selected production day, no finding (R-033)',
    !hasCheck(s3Fs, 'sched-C05-drone-allocation') &&
    s3Drone.length === 2 &&
    s3Drone.every((l) => (l.rentalDays ?? l.eventDays) === 1));

  check('Cinematic Gold 3-day: drone for three days → no C-05 finding',
    !hasCheck(auditScheduling(catalog, cinGold, snap(cinGold, 3)), 'sched-C05-drone-allocation'));

  const g1 = snap(cinGold, 1);
  const r034 = auditScheduling(catalog, cinGold, g1).filter((f) => f.check === 'sched-pre-event-session-units');
  check('Gold baseline without session units → R-034 needs-review for the mandatory lifestyle session',
    r034.length === 1 && r034[0].severity === 'needs-review' && r034[0].rules.includes('R-034'));
  const allocated = clone(g1);
  allocated.options = { ...allocated.options, coupleLifestyleSession: 1, grwmSession: 1 };
  check('distinct pre-event session units recorded → R-034 finding clears',
    !hasCheck(auditScheduling(catalog, cinGold, allocated), 'sched-pre-event-session-units'));

  check('Standard Gold with designated resources → R-030 advisory only (commercial dimension, not an eligibility failure)',
    getCheck(auditScheduling(catalog, standardGold, snap(standardGold, 1)), 'sched-R030-commercial-gate-note')?.severity === 'advisory');
  check('Standard Silver without designated resources → no R-030 note',
    !hasCheck(auditScheduling(catalog, standardSilver, snap(standardSilver, 1)), 'sched-R030-commercial-gate-note'));
}

// ─── 8. Outcome assembly: dimension separation and dispositions ──────────────

section('Outcomes: configuration profile across all 18 snapshots');
{
  const expected: Array<[string, number, OutcomeStatus, RecipeConfidence]> = [
    ['REC-BUDGET-BRONZE', 1, 'eligible', 'settled'], ['REC-BUDGET-BRONZE', 3, 'eligible', 'settled'],
    ['REC-BUDGET-SILVER', 1, 'eligible', 'settled'], ['REC-BUDGET-SILVER', 3, 'eligible', 'settled'],
    ['REC-BUDGET-GOLD', 1, 'eligible', 'provisional'], ['REC-BUDGET-GOLD', 3, 'eligible', 'provisional'],
    ['REC-STANDARD-BRONZE', 1, 'eligible', 'settled'], ['REC-STANDARD-BRONZE', 3, 'eligible', 'settled'],
    ['REC-STANDARD-SILVER', 1, 'eligible', 'settled'], ['REC-STANDARD-SILVER', 3, 'eligible', 'settled'],
    ['REC-STANDARD-GOLD', 1, 'eligible', 'provisional'], ['REC-STANDARD-GOLD', 3, 'eligible', 'provisional'],
    ['REC-CINEMATIC-BRONZE', 1, 'eligible', 'provisional'], ['REC-CINEMATIC-BRONZE', 3, 'eligible', 'provisional'],
    ['REC-CINEMATIC-SILVER', 1, 'eligible', 'provisional'], ['REC-CINEMATIC-SILVER', 3, 'eligible', 'provisional'],
    ['REC-CINEMATIC-GOLD', 1, 'needs-review', 'provisional'], ['REC-CINEMATIC-GOLD', 3, 'needs-review', 'provisional'],
  ];
  let allMatch = true;
  let mirrorsCosting = true;
  let actionableEverywhere = true;
  for (const [id, days, outcome, confidence] of expected) {
    const recipe = byId.get(id)!;
    const o = assembleConfigurationOutcome(catalog, recipe, snap(recipe, days));
    if (o.outcome !== outcome || o.dimensions.recipeConfidence !== confidence ||
        o.recipeId !== id || o.durationDays !== days) {
      allMatch = false;
      console.error(`  ${id} ${days}d: expected ${outcome}/${confidence}, got ${o.outcome}/${o.dimensions.recipeConfidence}`);
    }
    if (o.dimensions.priceCompleteness !== o.costing.completeness.status ||
        o.dimensions.commercialViability !== o.costing.viability.status) {
      mirrorsCosting = false;
    }
    if (o.dimensions.recipeConfidence === 'provisional' &&
        (!o.dimensions.provisionalReason || o.actionable.length === 0)) {
      actionableEverywhere = false;
    }
  }
  check('all 18 snapshots resolve to the pinned outcome and confidence', allMatch);
  check('price completeness and commercial viability mirror the Slice 4 costing result everywhere (never silently satisfied)', mirrorsCosting);
  check('provisional configurations carry their reason and actionable lines', actionableEverywhere);
}

section('Outcomes: conflict dispositions stay separate dimensions');
{
  const disp = (id: string, days: number, conflictId: string) => {
    const recipe = byId.get(id)!;
    return assembleConfigurationOutcome(catalog, recipe, snap(recipe, days))
      .dimensions.sourceConflicts.find((c) => c.conflictId === conflictId);
  };
  const c03 = disp('REC-BUDGET-GOLD', 1, 'C-03');
  check('C-03 Budget Gold: provisional-until-costing — eligible yet visibly provisional',
    c03?.bearing === 'provisional-until-costing');
  const c04 = disp('REC-STANDARD-GOLD', 1, 'C-04');
  check('C-04 Standard Gold: provisional-until-costing with gates enforced (eligible outcome)',
    c04?.bearing === 'provisional-until-costing');
  const c05s = disp('REC-CINEMATIC-SILVER', 1, 'C-05');
  check('C-05 Cinematic Silver: governing allocation enforced (one selected production day)',
    c05s?.bearing === 'governing' && c05s.note.includes('one selected production day'));
  const c06 = disp('REC-CINEMATIC-BRONZE', 1, 'C-06');
  const c07 = disp('REC-CINEMATIC-BRONZE', 1, 'C-07');
  check('C-06/C-07 Cinematic Bronze: commercial-deferred to Slice 4, not eligibility failures',
    c06?.bearing === 'commercial-deferred' && c07?.bearing === 'commercial-deferred');
  const c17 = disp('REC-CINEMATIC-GOLD', 3, 'C-17');
  const c05g = disp('REC-CINEMATIC-GOLD', 3, 'C-05');
  check('C-17 Cinematic Gold: open-ended reference is not a ceiling; C-05 still governing at three days',
    c17?.bearing === 'open-ended-reference' && c05g?.bearing === 'governing');
}

section('Outcomes: rollup and the fail-safe gate bridge');
{
  check('REC-CINEMATIC-SILVER rolls up eligible (C-05 allocation resolved)',
    assembleRecipeOutcome(catalog, cinSilver).outcome === 'eligible');
  check('REC-CINEMATIC-GOLD rolls up needs-review; Budget recipes roll up eligible',
    assembleRecipeOutcome(catalog, cinGold).outcome === 'needs-review' &&
    assembleRecipeOutcome(catalog, budgetBronze).outcome === 'eligible' &&
    assembleRecipeOutcome(catalog, budgetGold).outcome === 'eligible');
  check('catalog outcome rolls up to the worst recipe (needs-review while Cinematic Gold awaits session units)',
    assembleCatalogOutcome(catalog, recipes).outcome === 'needs-review');

  const b3 = snap(cinBronze, 3);
  const noAudio = withoutLine(b3, 'LAB-11-L3');
  const gate = resolveConfigurationEligibility(catalog, cinBronze.id, noAudio)
    .gateChecks.find((g) => g.equipmentId === 'EQ-AUD-01');
  check('LAB-11 crew removed → the operative RUL-002 gate is unsatisfied in the Slice 2 resolution',
    gate !== undefined && !gate.satisfied);
  const bridged = assembleConfigurationOutcome(catalog, cinBronze, noAudio);
  const bridge = getCheck(bridged.findings, 'gate-bridge-unsatisfied');
  check('fail-safe bridge: the unsatisfied override gate is cited ineligible with RUL-002 (layers never disagree silently)',
    bridged.outcome === 'ineligible' && bridge?.severity === 'ineligible' &&
    bridge.subject === 'EQ-AUD-01' && bridge.rulings?.includes('RUL-002'));
}

// ─── Result ──────────────────────────────────────────────────────────────────

console.log('');
if (failed > 0) {
  console.error(`${failed} check(s) FAILED`);
  process.exit(1);
}
console.log('All checks pass — Slice 3 eligibility/scheduling verified.');
