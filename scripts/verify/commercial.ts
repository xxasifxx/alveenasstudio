import { internalPackageCosts } from '../internal/package-costs';
/* Commercial catalog foundation checks (Slice 1).
 * Seeds must match the workbook manifest exactly; catalog laws and governing
 * rulings must be traceable. Legacy package-builder pins are untouched and
 * keep running under verify:package-builder. */
import {
  buildCatalog,
  CatalogValidationError,
  EXPECTED_COUNTS,
  guildQualificationRoutes,
  guildRegistrationTiers,
  guildRosterCredits,
  gateOverrides,
  rulings,
  classifyZeroMoney,
  moneyNullsPreserved,
  type CatalogEntry,
} from '../../src/lib/commercial';
import { equipmentDetailRows } from '../../src/lib/commercial/data/equipment-detail';
import { masterIndexRows } from '../../src/lib/commercial/data/master-index';

let failed = 0;
function check(name: string, ok: boolean) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failed++;
}

let catalog: ReturnType<typeof buildCatalog> | null = null;
try {
  catalog = buildCatalog({ internalCosts: internalPackageCosts });
  check('catalog builds without violations', true);
} catch (err) {
  check('catalog builds without violations', false);
  if (err instanceof CatalogValidationError) {
    console.error(err.message);
  } else {
    console.error(err);
  }
}

if (catalog) {
  const { counts, entries, entryById, conflicts, packages, programs } = catalog;

  // Manifest counts.
  check(`master index = ${EXPECTED_COUNTS.master} catalog entries`, counts.master === 215);
  check('role & level matrix = 135', counts.laborMatrix === 135);
  check('equipment = 30', counts.equipment === 30);
  check('post-production = 18', counts.post === 18);
  check('print = 10', counts.print === 10);
  check('packages = 9', counts.packages === 9);
  check('programs = 13', counts.programs === 13);
  check('rules = 40', counts.rules === 40);
  check('rate models = 20', counts.rateModels === 20);
  check('source conflicts = 18', counts.conflicts === 18);
  check('source register = 10', counts.sources === 10);

  // Catalog laws.
  const l5 = entries.filter((e) => e.id.endsWith('-L5'));
  check('27 L5 house-capability rows', l5.length === 27);
  check(
    'L5 rows carry the house billing unit and null money',
    l5.every(
      (e) =>
        e.billingUnit === 'House service/package, not labor shift' &&
        [e.map, e.msrp, e.peak, e.oneDayHc, e.oneDayMsrp, e.oneDayPeak, e.threeDayHc, e.threeDayMsrp, e.threeDayPeak, e.rangeLow, e.rangeHigh].every((v) => v === null),
    ),
  );
  const zeroMoney = entries.filter((e) =>
    [e.map, e.msrp, e.peak, e.oneDayHc, e.oneDayManagedWholesale, e.oneDayMap, e.oneDayMsrp, e.oneDayPeak, e.threeDayHc, e.threeDayManagedWholesale, e.threeDayMap, e.threeDayMsrp, e.threeDayPeak, e.rangeLow, e.rangeHigh].includes(0),
  );
  check('no zero-valued money cell in the seed (blank stays unknown)', zeroMoney.length === 0);
  check('no zero-money review advisories in the seed', catalog.advisories.length === 0);

  // Semantic correction B: value status vs rule applicability are separate
  // dimensions. RUL-001 retires the surcharge RULE; the printed POST-SUR
  // values stay proposed benchmarks with their supersession history intact.
  const supersededValues = entries.filter((e) => e.status === 'superseded');
  check(
    'no source value loses proposed-benchmark status',
    supersededValues.length === 0,
  );
  check(
    'all 215 entries remain proposed-benchmark',
    entries.filter((e) => e.status === 'proposed-benchmark').length === 215,
  );
  const postSur = ['POST-SUR-01', 'POST-SUR-02', 'POST-SUR-03'].map((id) => entryById.get(id)!);
  check(
    'POST-SUR surcharge RULE superseded by RUL-001 (ruleApplicability + supersededBy + rulingRefs)',
    postSur.every(
      (e) =>
        e.ruleApplicability === 'superseded' &&
        e.supersededBy === 'RUL-001' &&
        e.rulingRefs.includes('RUL-001'),
    ),
  );
  check(
    'POST-SUR printed values preserved as historical proposed benchmarks (15 / 25 / 40)',
    postSur.every((e) => e.status === 'proposed-benchmark') &&
      postSur.map((e) => e.rangeLow).join('/') === '15/25/40',
  );
  check(
    'null money cells survive ingestion and the ruling merge',
    moneyNullsPreserved(masterIndexRows.map((r) => ({ ...r, ...(internalPackageCosts[r.id] ?? {}) })) as unknown as CatalogEntry[], entries).length === 0,
  );

  // Semantic correction A behavior: explicit zero vs unknown (null).
  const prn01 = entryById.get('PRN-01')!;
  const zeroProbe = { ...prn01, id: 'EQ-CAM-99', map: 0 } as CatalogEntry;
  const zeroFindings = classifyZeroMoney([zeroProbe]);
  check(
    'explicit 0 in a money cell is flagged for review, not rejected',
    zeroFindings.length === 1 && zeroFindings[0].disposition === 'uncertain',
  );
  const l5Probe = {
    ...prn01,
    id: 'LAB-99-L5',
    billingUnit: 'House service/package, not labor shift',
    map: 0,
  } as CatalogEntry;
  const l5Findings = classifyZeroMoney([l5Probe]);
  check(
    'zero where a specific source rule prohibits it is rejected (L5 law, R-006 + RM-20)',
    l5Findings.length === 1 && l5Findings[0].disposition === 'prohibited' && (l5Findings[0].basis ?? '').includes('R-006'),
  );
  const nullProbe = { ...prn01, id: 'EQ-CAM-98', map: null } as CatalogEntry;
  check('null (unknown) produces no zero finding', classifyZeroMoney([nullProbe]).length === 0);
  const rt = (v: unknown) => JSON.parse(JSON.stringify({ v })).v;
  check('serialization keeps null and 0 distinct', rt(null) === null && rt(0) === 0 && rt(null) !== rt(0));
  const rtEntry = JSON.parse(JSON.stringify(prn01)) as CatalogEntry;
  check(
    'money nulls survive a serialization round-trip',
    moneyNullsPreserved([prn01], [rtEntry]).length === 0,
  );

  // RUL-002: audio-suite gate correction is recorded, seed text preserved.
  const aud = entryById.get('EQ-AUD-01');
  const audDetail = equipmentDetailRows.find((r) => r.id === 'EQ-AUD-01');
  check(
    'EQ-AUD-01 carries RUL-002; seed dependency text preserved, corrected gate lives in gateOverrides',
    !!aud &&
      aud.rulingRefs.includes('RUL-002') &&
      !!audDetail &&
      (audDetail.operatorDependency ?? '').includes('Lead Cinema Gimbal Operator') &&
      gateOverrides.some((g) => g.id === 'EQ-AUD-01' && g.gate.includes('Location Sound')),
  );

  // RUL-003: DIT ladder articulated, L5 not costed.
  const dit = ['LAB-14-L1', 'LAB-14-L2', 'LAB-14-L3', 'LAB-14-L4', 'LAB-14-L5'].map((id) => entryById.get(id)!);
  check(
    'DIT / Media Integrity rows carry RUL-003; L1–L4 costed, L5 house-delivered',
    dit.every((e) => e.rulingRefs.includes('RUL-003')) &&
      typeof dit[0].map === 'number' &&
      dit[4].map === null,
  );

  // Open-ended declarations (RM-19).
  const oe = (id: string, field: string) => entryById.get(id)?.openEnded.some((d) => d.field === field) ?? false;
  check('LAB-05-L4 peak declared open-ended', oe('LAB-05-L4', 'peak'));
  check('LAB-25-L4 peak declared open-ended', oe('LAB-25-L4', 'peak'));
  check('PKG-09 both day-peaks declared open-ended (C-17)', oe('PKG-09', 'oneDayPeak') && oe('PKG-09', 'threeDayPeak'));
  const pkg09 = packages.find((p) => p.id === 'PKG-09');
  check('PKG-09 printed peaks preserved as numbers (1380000 / 890000)', pkg09?.oneDayPeak === 1380000 && pkg09?.threeDayPeak === 890000);

  // RUL-004: distinct linked guild records.
  check('rulings register holds RUL-001..004', rulings.length === 4 && rulings.every((r) => /^RUL-00[1-4]$/.test(r.id)));
  check(
    'guild qualification routes 2,000 / 5,000 / 10,000',
    guildQualificationRoutes.map((r) => r.fee).join('/') === '2000/5000/10000',
  );
  const reg = Object.fromEntries(guildRegistrationTiers.map((t) => [t.tier, t.amount]));
  check('guild registration tiers 10,000 / 30,000 / 90,000', reg.Budget === 10000 && reg.Standard === 30000 && reg.Cinematic === 90000);
  check(
    'registration tiers cross-reference PROG-REG benchmarks',
    guildRegistrationTiers.every((t) => {
      const prog = programs.find((p) => p.id === t.catalogRef);
      return !!prog && prog.priceLow === t.amount && prog.priceHigh === t.amount;
    }),
  );
  const credit = guildRosterCredits[0];
  check(
    'roster credit is a linked record, not cash or booking credit',
    !!credit && credit.isCashRefund === false && credit.isRecurringBookingCredit === false,
  );

  // Conflicts preserved: none silently resolved or deleted.
  check('all 18 conflicts preserved with default open state', conflicts.length === 18 && conflicts.every((c) => c.status === 'open'));
}

if (failed > 0) {
  console.error(`\ncommercial verify: ${failed} check(s) failed`);
  process.exit(1);
} else {
  console.log('\ncommercial verify: all checks passed');
}
