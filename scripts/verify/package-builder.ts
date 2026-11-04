/* Production Preview verify (2026-10-28). Replaces the legacy generic
 * builder's price/codec pins: /package-builder now serves the pre-launch
 * Production Preview, an illustrative demo powered by the Slice 1-4
 * commercial engine. These checks pin what the page actually serves:
 * canonical engine-derived configurations, engine-validated adjustment
 * states, customer-language spec rows, comparison deltas and the
 * plain-English WhatsApp handoff. No price pins on purpose: no customer
 * price is approved for any configuration, so none may appear anywhere. */
import {
  APPROACH_ORDER,
  PREVIEW_DURATION_DAYS,
  describeAdjustments,
  inquiryHref,
  inquiryMessage,
  previewComparison,
  previewConfiguration,
  previewSpec,
} from '../../src/lib/productionPreview';
import type { PreviewAdjustments, PreviewSpec } from '../../src/lib/productionPreview';
import {
  buildCatalog,
  buildRecipes,
  resolveConfigurationEligibility,
} from '../../src/lib/commercial';
import { buildWhatsAppHref } from '../../src/lib/whatsapp';
import './modular-builder';

let failed = 0;
function check(name: string, ok: boolean, got?: unknown) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || got === undefined ? '' : `  (got ${String(got)})`}`);
  if (!ok) failed++;
}
function section(name: string) {
  console.log(`\n== ${name} ==`);
}

const OFF: PreviewAdjustments = { secondPhotographer: false, drone: false };
const SECOND_ONLY: PreviewAdjustments = { secondPhotographer: true, drone: false };
const DRONE_ONLY: PreviewAdjustments = { secondPhotographer: false, drone: true };
const BOTH: PreviewAdjustments = { secondPhotographer: true, drone: true };

const labelOf = (spec: PreviewSpec, kind: 'crew' | 'equipment' | 'services', label: string) =>
  spec[kind].find((r) => r.label === label);

const codesIn = (text: string): string[] =>
  ['LAB-', 'EQ-', 'POST-', 'PRN-', 'REC-', 'PKG-'].filter((c) => text.includes(c));

// ---------------------------------------------------------------------------
section('Canonical example: one illustrative day per approach');

check('approach order is budget, standard, cinematic',
  JSON.stringify(APPROACH_ORDER) === JSON.stringify(['budget', 'standard', 'cinematic']));
check('the example is a one-day production', PREVIEW_DURATION_DAYS === 1);

for (const approach of APPROACH_ORDER) {
  const config = previewConfiguration(approach, OFF);
  const spec = previewSpec(approach, OFF);
  check(`${approach}: canonical recipe id`,
    spec.recipeId ===
      { budget: 'REC-BUDGET-BRONZE', standard: 'REC-STANDARD-SILVER', cinematic: 'REC-CINEMATIC-SILVER' }[approach],
    spec.recipeId);
  check(`${approach}: configuration is the illustrative one-day wedding`,
    config.durationDays === PREVIEW_DURATION_DAYS &&
    config.label === 'Illustrative one-day wedding' &&
    JSON.stringify(config.functions) === JSON.stringify(['Baraat']),
    `${config.durationDays}d "${config.label}" [${config.functions.join(', ')}]`);
  check(`${approach}: published as-published state is engine-eligible`,
    spec.eligible && spec.eligibility.gateChecks.every((g) => g.satisfied),
    `eligible=${spec.eligible} failedGates=${spec.eligibility.gateChecks.filter((g) => !g.satisfied).length}`);
  check(`${approach}: crew is staffed`, spec.crewTotal > 0, spec.crewTotal);
}

// ---------------------------------------------------------------------------
section('Spec composition: what each approach visibly requires');

const budget = previewSpec('budget', OFF);
check('budget: one associate photographer works alone',
  budget.crewTotal === 1 && budget.crew.length === 1 &&
  budget.crew[0].label === 'Associate photographer' && budget.crew[0].quantity === 1,
  JSON.stringify(budget.crew));
check('budget: three equipment rows (body, lens kit, flash)', budget.equipment.length === 3,
  budget.equipment.map((r) => r.label).join(', '));
check('budget: essential finishing is the only after-event service',
  JSON.stringify(budget.services.map((r) => r.label)) === JSON.stringify(['Essential finishing']),
  JSON.stringify(budget.services.map((r) => r.label)));

const standardBase = previewSpec('standard', OFF);
check('standard: six crew before any adjustment', standardBase.crewTotal === 6, standardBase.crewTotal);
check('standard: two pro bodies cover photo and video',
  labelOf(standardBase, 'equipment', 'Pro hybrid camera body')?.quantity === 2,
  labelOf(standardBase, 'equipment', 'Pro hybrid camera body')?.quantity);
check('standard: album, prints and standard finishing after the event',
  JSON.stringify([...standardBase.services.map((r) => r.label)].sort()) ===
    JSON.stringify(['Hardcover album', 'Matte prints', 'Standard finishing']),
  JSON.stringify(standardBase.services.map((r) => r.label)));
check('standard: matte prints are a quantity, not a promise of count parity',
  labelOf(standardBase, 'services', 'Matte prints')?.quantity === 30,
  labelOf(standardBase, 'services', 'Matte prints')?.quantity);
check('standard: no drone in the base state',
  !standardBase.equipment.some((r) => r.catalogId === 'EQ-DRN-01') &&
  !standardBase.crew.some((r) => r.catalogId === 'LAB-07-L3'));

const cinematic = previewSpec('cinematic', OFF);
check('cinematic: nine crew, senior-led core plus paired specialists',
  cinematic.crewTotal === 9, cinematic.crewTotal);
check('cinematic: DIT custody, sound recordist and master drone pilot are in the core',
  !!labelOf(cinematic, 'crew', 'Media custodian (DIT)') &&
  !!labelOf(cinematic, 'crew', 'Location sound recordist') &&
  !!labelOf(cinematic, 'crew', 'Master drone pilot'),
  cinematic.crew.map((r) => r.label).join(', '));
check('cinematic: two flagship cinema bodies under the senior DOPs',
  labelOf(cinematic, 'equipment', 'Flagship cinema camera')?.quantity === 2,
  labelOf(cinematic, 'equipment', 'Flagship cinema camera')?.quantity);
check('cinematic: master cinema drone and ingest workstation are base equipment',
  !!labelOf(cinematic, 'equipment', 'Master cinema drone') &&
  !!labelOf(cinematic, 'equipment', 'Field ingest workstation'),
  cinematic.equipment.map((r) => r.label).join(', '));
check('cinematic: cinematic finishing is the only after-event service',
  JSON.stringify(cinematic.services.map((r) => r.label)) === JSON.stringify(['Cinematic finishing']),
  JSON.stringify(cinematic.services.map((r) => r.label)));

// ---------------------------------------------------------------------------
section('Customer language: no catalog codes reach the spec rows');

for (const approach of APPROACH_ORDER) {
  const spec = previewSpec(approach, OFF);
  const rows = [...spec.crew, ...spec.equipment, ...spec.services];
  check(`${approach}: every row label is a customer name, not a code`,
    rows.every((r) => r.label !== r.catalogId && !/[A-Z]{2,}-\d/.test(r.label) && r.label.length > 0),
    rows.filter((r) => /[A-Z]{2,}-\d/.test(r.label)).map((r) => r.label).join(', ') || 'ok');
}

// ---------------------------------------------------------------------------
section('Adjustment: second photographer (Standard only)');

const cfgOff = previewConfiguration('standard', OFF);
const cfgSecond = previewConfiguration('standard', SECOND_ONLY);
check('base state: second photographer excluded, no optional line carried',
  cfgOff.options.secondPhotographer === 'excluded' &&
  !cfgOff.lines.some((l) => l.catalogId === 'LAB-01-L2' && l.inclusion === 'optional'));
check('toggled state: the published optional line returns as included crew',
  cfgSecond.options.secondPhotographer === 'included' &&
  cfgSecond.lines.filter((l) => l.catalogId === 'LAB-01-L2' && l.inclusion === 'included').length === 2);
check('toggled state: exactly one line changes versus base',
  cfgSecond.lines.length === cfgOff.lines.length + 1 &&
  cfgSecond.lines.filter((l) => l.inclusion === 'optional').length === 0);

const specSecond = previewSpec('standard', SECOND_ONLY);
check('spec: associate photographer row 1 to 2, engine still eligible',
  labelOf(standardBase, 'crew', 'Associate photographer')?.quantity === 1 &&
  labelOf(specSecond, 'crew', 'Associate photographer')?.quantity === 2 &&
  specSecond.eligible,
  `${labelOf(standardBase, 'crew', 'Associate photographer')?.quantity} -> ${labelOf(specSecond, 'crew', 'Associate photographer')?.quantity}`);
check('spec: crew total rises by exactly one', specSecond.crewTotal === standardBase.crewTotal + 1,
  `${standardBase.crewTotal} -> ${specSecond.crewTotal}`);

// ---------------------------------------------------------------------------
section('Adjustment: drone with its licensed operator (Standard only)');

const cfgDrone = previewConfiguration('standard', DRONE_ONLY);
check('base state: no drone line and no operator line',
  cfgOff.options.commercialDrone === 'excluded' &&
  !cfgOff.lines.some((l) => l.catalogId === 'EQ-DRN-01' || l.catalogId === 'LAB-07-L3'));
check('toggled state: drone included and its licensed operator always paired',
  cfgDrone.options.commercialDrone === 'included' &&
  cfgDrone.lines.some((l) => l.catalogId === 'EQ-DRN-01' && l.inclusion === 'included') &&
  cfgDrone.lines.some((l) => l.catalogId === 'LAB-07-L3'));

const specDrone = previewSpec('standard', DRONE_ONLY);
check('spec: commercial drone row appears in equipment',
  !!labelOf(specDrone, 'equipment', 'Commercial drone') &&
  !labelOf(standardBase, 'equipment', 'Commercial drone'));
check('spec: licensed operator row appears in crew, engine still eligible',
  !!labelOf(specDrone, 'crew', 'Licensed drone operator') &&
  !labelOf(standardBase, 'crew', 'Licensed drone operator') &&
  specDrone.eligible && specDrone.eligibility.gateChecks.every((g) => g.satisfied));
check('spec: crew total rises by exactly the operator',
  specDrone.crewTotal === standardBase.crewTotal + 1,
  `${standardBase.crewTotal} -> ${specDrone.crewTotal}`);

// ---------------------------------------------------------------------------
section('Engine refuses a drone without its operator; the preview never offers one');

const catalog = buildCatalog();
const recipes = buildRecipes(catalog);
const stripped = previewConfiguration('standard', DRONE_ONLY);
stripped.lines = stripped.lines.filter((l) => l.catalogId !== 'LAB-07-L3');
const refused = resolveConfigurationEligibility(catalog, 'REC-STANDARD-SILVER', stripped);
check('removing the operator makes the configuration ineligible',
  recipes.some((r) => r.id === 'REC-STANDARD-SILVER') &&
  refused.eligible === false &&
  refused.gateChecks.some((g) => !g.satisfied),
  `eligible=${refused.eligible}`);
check('every offered preview state passes the same engine',
  APPROACH_ORDER.every((a) =>
    [OFF, SECOND_ONLY, DRONE_ONLY, BOTH]
      .filter((adj) => a === 'standard' || adj === OFF)
      .every((adj) => previewSpec(a, adj).eligible)),
  'all offered states eligible');

// ---------------------------------------------------------------------------
section('Comparison: the delta, not a sales pitch');

check('no comparison for fixed approaches or the unchanged base',
  previewComparison('budget', BOTH) === null &&
  previewComparison('cinematic', BOTH) === null &&
  previewComparison('standard', OFF) === null);

const cmpSecond = previewComparison('standard', SECOND_ONLY);
check('second photographer: one added crew row, no equipment change',
  !!cmpSecond && cmpSecond.crewBefore === 6 && cmpSecond.crewAfter === 7 &&
  cmpSecond.addedCrew.length === 1 && cmpSecond.addedCrew[0].label === 'Associate photographer' &&
  cmpSecond.addedCrew[0].quantity === 1 && cmpSecond.addedEquipment.length === 0 &&
  cmpSecond.notes.length === 1,
  JSON.stringify(cmpSecond));

const cmpDrone = previewComparison('standard', DRONE_ONLY);
check('drone: operator plus kit, nothing else moves',
  !!cmpDrone && cmpDrone.crewBefore === 6 && cmpDrone.crewAfter === 7 &&
  cmpDrone.addedCrew.length === 1 && cmpDrone.addedCrew[0].label === 'Licensed drone operator' &&
  cmpDrone.addedEquipment.length === 1 && cmpDrone.addedEquipment[0].label === 'Commercial drone' &&
  cmpDrone.notes.length === 1,
  JSON.stringify(cmpDrone));

const cmpBoth = previewComparison('standard', BOTH);
check('both adjustments: two crew and one kit added, two notes',
  !!cmpBoth && cmpBoth.crewBefore === 6 && cmpBoth.crewAfter === 8 &&
  cmpBoth.addedCrew.length === 2 && cmpBoth.addedEquipment.length === 1 &&
  cmpBoth.notes.length === 2,
  JSON.stringify(cmpBoth));

check('describeAdjustments is empty for the base state', describeAdjustments(OFF).length === 0);

// ---------------------------------------------------------------------------
section('Fixed approaches ignore adjustment state entirely');

check('budget: toggles change nothing in the configuration',
  JSON.stringify(previewConfiguration('budget', BOTH)) === JSON.stringify(previewConfiguration('budget', OFF)) &&
  previewConfiguration('budget', OFF).options.secondPhotographer === undefined);
check('cinematic: toggles change nothing in the configuration',
  JSON.stringify(previewConfiguration('cinematic', BOTH)) === JSON.stringify(previewConfiguration('cinematic', OFF)) &&
  previewConfiguration('cinematic', OFF).options.commercialDrone === undefined);

// ---------------------------------------------------------------------------
section('Inquiry handoff: plain English for the Dignitas desk');

for (const approach of APPROACH_ORDER) {
  const msg = inquiryMessage(approach, OFF);
  check(`${approach}: names the approach and signs off`,
    msg.includes(`Production approach: ${approach === 'budget' ? 'Budget' : approach === 'standard' ? 'Standard' : 'Cinematic'}`) &&
    msg.includes('Sent from photo-studio.online'));
  const codes = codesIn(msg);
  check(`${approach}: no catalog codes in the message`, codes.length === 0, codes.join(', '));
  check(`${approach}: no tier vocabulary in the message`,
    !/Bronze|Silver|Gold/.test(msg), msg.match(/Bronze|Silver|Gold/)?.[0]);
}

const msgBudget = inquiryMessage('budget', OFF);
const msgStandardOff = inquiryMessage('standard', OFF);
const msgStandardOn = inquiryMessage('standard', BOTH);
check('fixed approaches state the scope is fixed',
  msgBudget.includes('Scope: fixed for this approach') &&
  inquiryMessage('cinematic', OFF).includes('Scope: fixed for this approach'));
check('standard: toggles are stated as included or not included',
  msgStandardOff.includes('Second photographer: not included') &&
  msgStandardOff.includes('Drone coverage with a licensed operator: not included') &&
  msgStandardOn.includes('Second photographer: included') &&
  msgStandardOn.includes('Drone coverage with a licensed operator: included'));
check('standard message differs when the visitor adjusts the example',
  msgStandardOff !== msgStandardOn);
check('the message invites scope review, it does not confirm anything',
  inquiryMessage('standard', BOTH).includes('review the scope and prepare a quote'));
check('handoff href is the desk WhatsApp line carrying the exact message',
  inquiryHref('standard', BOTH).startsWith('https://wa.me/923275324081?text=') &&
  inquiryHref('standard', BOTH) === buildWhatsAppHref(inquiryMessage('standard', BOTH)));

// ---------------------------------------------------------------------------

if (failed > 0) {
  console.error(`\npackage-builder verify: ${failed} check(s) failed`);
  process.exit(1);
} else {
  console.log('\npackage-builder verify: all checks passed');
}
