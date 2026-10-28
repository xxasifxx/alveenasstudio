/* Package recipe baseline checks (Slice 2).
 * Nine structurally valid, source-traceable recipes: grid completeness,
 * catalog/provenance resolution, line-shape separation (headcount vs
 * assignments vs shift-days vs rental-days vs service units), gateOverrides
 * consumption and eligibility-engine agreement. Headless: no builder UI,
 * no legacy package-builder imports, no prices (costing is Slice 4). */
import {
  buildCatalog,
  CatalogValidationError,
  buildRecipes,
  RecipeValidationError,
  resolveCatalogEligibility,
  gateOverrides,
  rulings,
  MONEY_FIELDS,
  type PackageRecipe,
  type RecipeLine,
} from '../../src/lib/commercial';

let failed = 0;
function check(name: string, ok: boolean) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failed++;
}

const catalog = buildCatalog();
let recipes: PackageRecipe[] = [];
try {
  recipes = buildRecipes(catalog);
  check('nine recipes build without validation errors', recipes.length === 9);
} catch (err) {
  check('nine recipes build without validation errors', false);
  if (err instanceof RecipeValidationError) {
    for (const issue of err.issues) console.error(`  ${issue.scope}: ${issue.message}`);
  } else if (err instanceof CatalogValidationError) {
    console.error(err.message);
  } else {
    console.error(err);
  }
}

if (recipes.length === 9) {
  const byId = new Map(recipes.map((r) => [r.id, r]));
  const sourceIds = new Set(catalog.sources.map((s) => s.id));
  const ruleIds = new Set(catalog.rules.map((r) => r.id));
  const conflictIds = new Set(catalog.conflicts.map((c) => c.id));
  const rulingIds = new Set(rulings.map((r) => r.id));

  // Grid completeness: every objective x band exactly once, unique ids.
  const cells = new Set(recipes.map((r) => `${r.objective}/${r.band}`));
  check(
    '9-cell objective x band grid, unique ids',
    cells.size === 9 && byId.size === 9 &&
      ['budget', 'standard', 'cinematic'].every((o) =>
        ['bronze', 'silver', 'gold'].every((b) => cells.has(`${o}/${b}`))),
  );

  // Snapshot configurations: two per recipe, distinct durations (snapshots are
  // illustrative minimums, not a fixed 1d/3d law).
  check(
    'two snapshot configurations per recipe with distinct durations',
    recipes.every((r) =>
      r.configurations.length === 2 &&
      new Set(r.configurations.map((c) => c.durationDays)).size === 2 &&
      r.configurations.every((c) => c.durationDays >= 1)),
  );

  // Package corridors resolve; Cinematic pins to PKG-07/08/09.
  const packageIds = new Set(catalog.packages.map((p) => p.id));
  check(
    'every packageRef resolves in catalog.packages',
    recipes.every((r) => packageIds.has(r.packageRef)),
  );
  check(
    'cinematic corridors pin to PKG-07 / PKG-08 / PKG-09',
    byId.get('REC-CINEMATIC-BRONZE')?.packageRef === 'PKG-07' &&
      byId.get('REC-CINEMATIC-SILVER')?.packageRef === 'PKG-08' &&
      byId.get('REC-CINEMATIC-GOLD')?.packageRef === 'PKG-09',
  );

  // Finishing baselines resolve; Cinematic floor is POST-FIN-03 (R-035).
  const postIds = new Set(catalog.post.map((p) => p.id));
  check(
    'every finishingBaseline resolves in catalog.post',
    recipes.every((r) => postIds.has(r.finishingBaseline)),
  );
  check(
    'cinematic finishing floor pins to POST-FIN-03 (R-035)',
    recipes
      .filter((r) => r.objective === 'cinematic')
      .every((r) => r.finishingBaseline === 'POST-FIN-03'),
  );
  check(
    'each configuration carries exactly one POST- line equal to its finishingBaseline',
    recipes.every((r) =>
      r.configurations.every((c) => {
        const post = c.lines.filter((l) => l.catalogId.startsWith('POST-'));
        return post.length === 1 && post[0].catalogId === r.finishingBaseline;
      })),
  );

  // Line shapes stay distinct: headcount, assignments, shift-days, rental-days
  // and service units are different quantities.
  const allLines: RecipeLine[] = recipes.flatMap((r) => r.configurations.flatMap((c) => c.lines));
  const matrixById = new Map(catalog.laborMatrix.map((m) => [m.id, m]));
  check(
    'every line catalogId resolves in the catalog',
    allLines.every((l) => catalog.entryById.has(l.catalogId)),
  );
  check(
    'labor lines carry craft matching the matrix roleFamily and eventDays (never rental-days)',
    allLines
      .filter((l) => l.catalogId.startsWith('LAB-'))
      .every((l) =>
        l.craft !== undefined &&
        matrixById.get(l.catalogId)?.roleFamily === l.craft &&
        (l.eventDays ?? 0) >= 1 &&
        l.rentalDays === undefined),
  );
  check(
    'equipment lines carry rental-days (never event-days)',
    allLines
      .filter((l) => l.catalogId.startsWith('EQ-'))
      .every((l) => (l.rentalDays ?? 0) >= 1 && l.eventDays === undefined),
  );
  check(
    'service lines carry service units (never event-days or rental-days)',
    allLines
      .filter((l) => l.catalogId.startsWith('POST-'))
      .every((l) => (l.serviceUnits ?? 0) >= 1 && l.eventDays === undefined && l.rentalDays === undefined),
  );
  check(
    'no money fields on any line (costing deferred to Slice 4)',
    allLines.every((l) => !MONEY_FIELDS.some((f) => f in l)),
  );

  // Provenance traceability at recipe and line level.
  const provenanceResolves = (p: { sources?: string[]; rules?: string[]; conflicts?: string[]; rulings?: string[] }) =>
    (p.sources ?? []).every((s) => sourceIds.has(s)) &&
    (p.rules ?? []).every((r) => ruleIds.has(r)) &&
    (p.conflicts ?? []).every((c) => conflictIds.has(c)) &&
    (p.rulings ?? []).every((r) => rulingIds.has(r));
  check(
    'every recipe-level provenance ref resolves (sources, rules, conflicts, rulings)',
    recipes.every((r) => provenanceResolves(r.provenance)),
  );
  check(
    'every line-level provenance ref resolves',
    allLines.every((l) => provenanceResolves(l.provenance)),
  );

  // Pre-event sessions: provenance resolves; R-034 mandatory pair is Gold-only.
  check(
    'pre-event sessions carry resolved provenance; the R-034 mandatory pair is Gold-only',
    recipes.every((r) =>
      r.preEventSessions.every((s) => s.name && s.timing && provenanceResolves(s.provenance))) &&
      recipes.every((r) => {
        const mandatory = r.preEventSessions.filter((s) => s.mandatory);
        return r.objective === 'cinematic' && r.band === 'gold'
          ? mandatory.length === 2 &&
              mandatory.every((s) => (s.provenance.rules ?? []).includes('R-034'))
          : mandatory.length === 0;
      }),
  );

  // gateOverrides consumption: the operative audio gate.
  const audioLines = allLines.filter((l) => l.catalogId === 'EQ-AUD-01');
  check(
    'gate override guard: EQ-AUD-01 lines carry no hard-coded requires and cite RUL-002',
    audioLines.length > 0 &&
      audioLines.every((l) => l.requires.length === 0 && (l.provenance.rulings ?? []).includes('RUL-002')),
  );
  check(
    'gateOverrides machine-resolve to labor families with resolvable rulingRefs',
    gateOverrides.every((o) =>
      o.gateFamilies.length > 0 &&
      o.gateFamilies.every((f) => /^LAB-\d{2}$/.test(f)) &&
      rulingIds.has(o.rulingRef)),
  );

  // Eligibility engine agreement.
  const reports = resolveCatalogEligibility(catalog, recipes);
  check(
    'every configuration of all nine recipes is gate-eligible',
    reports.length === 9 &&
      reports.every((r) => r.configurations.every((c) => c.eligible)),
  );
  const audioChecks = reports
    .flatMap((r) => r.configurations)
    .flatMap((c) => c.gateChecks)
    .filter((g) => g.equipmentId === 'EQ-AUD-01');
  check(
    'EQ-AUD-01 operative gate: override-based, cites RUL-002, resolves to LAB-11, satisfied',
    audioChecks.length === 6 &&
      audioChecks.every((g) =>
        g.basis === 'gate-override' &&
        g.rulingRef === 'RUL-002' &&
        JSON.stringify(g.requiredLabor) === JSON.stringify(['LAB-11']) &&
        g.satisfied &&
        g.satisfiedBy.length > 0 &&
        g.satisfiedBy.every((id) => id.startsWith('LAB-11-'))),
  );
  const textualIds = new Set(
    reports.flatMap((r) => r.configurations).flatMap((c) => c.textualGates.map((t) => t.equipmentId)),
  );
  check(
    'the overridden audio row never falls back to textual status',
    !textualIds.has('EQ-AUD-01'),
  );
  check(
    'textual gate advisories pinned (workbook prose kept as provenance, not operative)',
    ['EQ-DIT-01', 'EQ-DIT-02', 'EQ-LGT-01', 'EQ-OPT-01', 'EQ-OPT-02', 'EQ-OPT-05'].every((id) =>
      textualIds.has(id)) && textualIds.size === 6,
  );
  const requireChecks = reports
    .flatMap((r) => r.configurations)
    .flatMap((c) => c.gateChecks)
    .filter((g) => g.basis === 'recipe-requires');
  check(
    'all declared recipe-requires satisfied',
    requireChecks.length > 0 && requireChecks.every((g) => g.satisfied),
  );

  // Cinematic law pins.
  const cinematicLines = recipes
    .filter((r) => r.objective === 'cinematic')
    .flatMap((r) => r.configurations.flatMap((c) => c.lines));
  const bannedJuniors = ['LAB-01-L2', 'LAB-04-L1', 'LAB-08-L1', 'LAB-07-L3'];
  check(
    'R-031: banned juniors absent from every Cinematic configuration',
    cinematicLines.every((l) => !bannedJuniors.includes(l.catalogId)),
  );
  const cinByBand = (band: string) => byId.get(`REC-CINEMATIC-${band.toUpperCase()}`)!;
  check(
    'R-032/R-033: DIT optional at Bronze, core at Silver/Gold; ingest kit Silver/Gold only',
    cinByBand('bronze').configurations.every(
      (c) => c.lines.find((l) => l.catalogId === 'LAB-14-L3')?.inclusion === 'optional' &&
        !c.lines.some((l) => l.catalogId === 'EQ-DIT-01'),
    ) &&
      ['silver', 'gold'].every((b) =>
        cinByBand(b).configurations.every(
          (c) => c.lines.find((l) => l.catalogId === 'LAB-14-L3')?.inclusion === 'included' &&
            c.lines.some((l) => l.catalogId === 'EQ-DIT-01'),
        )),
  );
  const droneLines = cinematicLines.filter((l) => ['EQ-DRN-02', 'LAB-07-L4'].includes(l.catalogId));
  check(
    'C-05 recorded on drone kit and pilot lines; allocation resolved (Silver one selected production day, Gold per production day)',
    droneLines.length > 0 &&
      droneLines.every((l) => (l.provenance.conflicts ?? []).includes('C-05')) &&
      ['silver', 'gold'].every((b) =>
        cinByBand(b).configurations.every((c) => {
          const drone = c.lines.filter((l) => ['EQ-DRN-02', 'LAB-07-L4'].includes(l.catalogId));
          const expectedDays = b === 'silver' ? 1 : c.durationDays;
          return (b === 'silver'
            ? c.options.masterDroneDays === 'one-selected-production-day-C-05'
            : c.options.masterDroneDays === 'per-production-day-C-05') &&
            drone.length === 2 &&
            drone.every((l) => (l.rentalDays ?? l.eventDays) === expectedDays);
        })),
  );
  check(
    'C-17: Gold Peak ceiling explicitly open in options',
    cinByBand('gold').configurations.every((c) => c.options.peakCeiling === 'none-C-17'),
  );
  check(
    'provisional flags pin grounded vs benchmark snapshots; conflict reasons preserved',
    byId.get('REC-BUDGET-BRONZE')!.configurations.every((c) => !c.provisional) &&
      byId.get('REC-BUDGET-SILVER')!.configurations.every((c) => !c.provisional) &&
      byId.get('REC-BUDGET-GOLD')!.configurations.every(
        (c) => c.provisional && c.provisionalReason.includes('C-03')) &&
      byId.get('REC-STANDARD-BRONZE')!.configurations.every((c) => !c.provisional) &&
      byId.get('REC-STANDARD-SILVER')!.configurations.every((c) => !c.provisional) &&
      byId.get('REC-STANDARD-GOLD')!.configurations.every(
        (c) => c.provisional && c.provisionalReason.includes('C-04')) &&
      cinByBand('bronze').configurations.every(
        (c) => c.provisional && c.provisionalReason.includes('C-06')) &&
      ['silver', 'gold'].every((b) =>
        cinByBand(b).configurations.every(
          (c) => c.provisional && c.provisionalReason.includes('C-07'))),
  );
  const headcount = (band: string, catalogId: string) =>
    cinByBand(band).configurations[0].lines.find((l) => l.catalogId === catalogId)?.quantity;
  check(
    'band headcounts: photographers/DOPs 1-1, 1-2, 2-2 across Bronze/Silver/Gold',
    headcount('bronze', 'LAB-02-L4') === 1 && headcount('bronze', 'LAB-05-L4') === 1 &&
      headcount('silver', 'LAB-02-L4') === 1 && headcount('silver', 'LAB-05-L4') === 2 &&
      headcount('gold', 'LAB-02-L4') === 2 && headcount('gold', 'LAB-05-L4') === 2,
  );
}

if (failed > 0) {
  console.error(`\nrecipes verify: ${failed} check(s) failed`);
  process.exit(1);
} else {
  console.log('\nrecipes verify: all checks passed');
}
