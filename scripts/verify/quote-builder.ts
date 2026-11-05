/* Quote builder verify (2026-11-05). Pins the resource-based quotation form:
 * the customer picks disciplines, quantities and editing hours; published
 * rate-card rows price every line. No package selection, no tier labels, no
 * equipment catalogue, no invented rates: anything unapproved shows
 * "Awaiting quotation". Acceptance scenario per the builder spec. */
import {
  EDITING_GUIDANCE, briefFromSearch, briefHref, briefMessage, briefSchema, decodeBrief,
  editingDisciplines, editingLineSchema, editingQuoteLine, encodeBrief, estimateBrief,
  extraCatalog, extraLineSchema, extraQuoteLine, levelsForFamily, money, newEditingLine,
  newPersonnelLine, defaultBrief, personnelDisciplines, personnelLineSchema, personnelQuoteLine,
  type Brief, type PersonnelLine,
} from '../../src/lib/quoteBuilder';
import { laborBenchmarks } from '../../src/lib/dignitas/rulepack';
import { buildWhatsAppHref } from '../../src/lib/whatsapp';

let failed = 0;
function check(name: string, ok: boolean, got?: unknown) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || got === undefined ? '' : `  (got ${String(got)})`}`);
  if (!ok) failed++;
}
function section(name: string) {
  console.log(`\n== ${name} ==`);
}

const CODE = /\b(?:LAB|EQ|PKG|POST|PRN|REC|OPT|CAM|AUD|DIT|LGT|DRN|FIN)-\d/;
const deepEqual = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

// Spec acceptance scenario: Senior female photographer x 2 shifts, Lead male
// videographer x 1 shift, 25 senior editorial hours, minimal customer info.
const acceptance: Brief = {
  version: 2,
  name: 'Ayesha Khan',
  contact: '+92 300 0000000',
  eventDescription: 'Wedding coverage in Lahore',
  location: 'Lahore',
  technical: '',
  notes: '',
  personnel: [
    { id: 'p1', familyId: 'LAB-01', level: 'L3', people: 1, shifts: 2, gender: 'female' },
    { id: 'p2', familyId: 'LAB-04', level: 'L4', people: 1, shifts: 1, gender: 'male' },
  ],
  editing: [{ id: 'e1', familyId: 'LAB-16', level: 'L3', hours: 25 }],
  extras: [],
};

// ---------------------------------------------------------------------------
section('Rate-card pins behind the acceptance arithmetic');

check('Senior event photography shift is PKR 11,000 (LAB-01-L3 MAP)', laborBenchmarks['LAB-01-L3']?.map_pkr === 11000, laborBenchmarks['LAB-01-L3']?.map_pkr);
check('Lead video capture shift is PKR 18,000 (LAB-04-L4 MAP)', laborBenchmarks['LAB-04-L4']?.map_pkr === 18000, laborBenchmarks['LAB-04-L4']?.map_pkr);
check('Senior photo editing hour is PKR 1,800 (LAB-16-L3 MAP)', laborBenchmarks['LAB-16-L3']?.map_pkr === 1800, laborBenchmarks['LAB-16-L3']?.map_pkr);

// ---------------------------------------------------------------------------
section('Acceptance scenario: each line priced from the published card');

const estimate = estimateBrief(acceptance);
check('exactly three priced lines appear, nothing auto-added', estimate.lines.length === 3, estimate.lines.length);
check('line 1: Senior photographer, 2 shifts = PKR 22,000', estimate.personnel[0].total === 22000, estimate.personnel[0].total);
check('line 2: Lead videographer, 1 shift = PKR 18,000', estimate.personnel[1].total === 18000, estimate.personnel[1].total);
check('line 3: 25 senior editing hours = PKR 45,000', estimate.editing[0].total === 45000, estimate.editing[0].total);
check('priced subtotal is PKR 85,000', estimate.pricedSubtotal === 85000, estimate.pricedSubtotal);
check('complete total is PKR 85,000, nothing awaiting', estimate.total === 85000 && estimate.awaiting === false, estimate.total);
check('every line states what, quantity, unit rate and total', estimate.lines.every(l =>
  l.label.length > 0 && l.quantity >= 1 && l.unit.length > 0 && l.rate !== null && l.total === l.rate * l.quantity));

// ---------------------------------------------------------------------------
section('Immediate recalculation');

const photographer = acceptance.personnel[0];
check('gender preference never changes the rate',
  personnelQuoteLine({ ...photographer, gender: 'male' }).rate === personnelQuoteLine({ ...photographer, gender: 'female' }).rate
  && personnelQuoteLine({ ...photographer, gender: 'none' }).total === personnelQuoteLine({ ...photographer, gender: 'female' }).total);
check('changing shifts recalculates immediately', personnelQuoteLine({ ...photographer, shifts: 3 }).total === 33000);
const secondSenior: PersonnelLine = { id: 'p3', familyId: 'LAB-01', level: 'L3', people: 1, shifts: 2, gender: 'male' };
const withSecond = estimateBrief({ ...acceptance, personnel: [...acceptance.personnel, secondSenior] });
check('a second Senior photographer line prices on its own; still no extra lines',
  withSecond.lines.length === 4 && withSecond.personnel[2].total === 22000 && withSecond.total === 107000, withSecond.total);

// ---------------------------------------------------------------------------
section('No package system survives');

const briefKeys = Object.keys(briefSchema.shape);
check('the brief has no package, tier, objective, band or finishing field',
  !briefKeys.some(k => /package|tier|objective|band|finish/i.test(k)), briefKeys.join(','));
check('a personnel line carries no scheduling, name or venue field',
  deepEqual(Object.keys(personnelLineSchema.shape), ['id', 'familyId', 'level', 'people', 'shifts', 'gender']));
check('an editing line is discipline, seniority and hours only',
  deepEqual(Object.keys(editingLineSchema.shape), ['id', 'familyId', 'level', 'hours']));

const message = briefMessage(acceptance);
check('the WhatsApp brief never mentions package tiers', !/\b(Budget|Cinematic|Bronze|Silver|Gold|package)\b/i.test(message));
check('the WhatsApp brief has no Standard tier label (no extras selected)', !message.includes('Standard'));
check('the WhatsApp brief leaks no internal codes', !CODE.test(message), message.match(CODE)?.[0]);
check('the handoff opens the desk WhatsApp line with the exact message',
  briefHref(acceptance).startsWith('https://wa.me/923275324081?text=') && briefHref(acceptance) === buildWhatsAppHref(message));
check('the brief reads as a plain request with itemized pricing',
  message.includes('2 shifts at PKR 11,000 per shift = PKR 22,000') &&
  message.includes('1 shift at PKR 18,000 per shift = PKR 18,000') &&
  message.includes('25 hours at PKR 1,800 per hour = PKR 45,000') &&
  message.includes('Priced subtotal: PKR 85,000') && message.includes('Total: PKR 85,000'));
check('gender preferences travel as staffing requests',
  message.includes('female professional preferred') && message.includes('male professional preferred'));

// ---------------------------------------------------------------------------
section('Awaiting quotation, never a fabricated rate');

check('money(null) renders Awaiting quotation', money(null) === 'Awaiting quotation');
const unpriced = estimateBrief({
  ...acceptance,
  personnel: [...acceptance.personnel, { id: 'p9', familyId: 'LAB-99', level: 'L3', people: 1, shifts: 1, gender: 'none' }],
});
check('a discipline with no approved rate prices as null',
  unpriced.personnel[2].rate === null && unpriced.personnel[2].total === null);
check('the estimate flags awaiting and withholds a complete total',
  unpriced.awaiting === true && unpriced.total === null && unpriced.pricedSubtotal === 85000);
check('the message says awaiting quotation instead of a number', briefMessage(unpraced()).includes('awaiting quotation'));
check('technical requests are free text and never invent a charge',
  estimateBrief({ ...acceptance, technical: 'LED wall and a camera crane' }).total === estimateBrief(acceptance).total);

// ---------------------------------------------------------------------------
section('Catalogs follow the card');

check('personnel disciplines are billed per standard shift', personnelDisciplines.length >= 15 && personnelDisciplines.every(d => d.unit === 'per standard shift'));
check('editing disciplines are billed per hour', editingDisciplines.length >= 5 && editingDisciplines.every(d => d.unit === 'per hour'));
check('seniority options are only the levels the card carries', deepEqual(levelsForFamily('LAB-01'), ['L1', 'L2', 'L3', 'L4']));
check('editing guidance stays 12, 22 and 36 hours, guides not bundles', deepEqual(EDITING_GUIDANCE.map(g => g.hours), [12, 22, 36]));
check('extras list only priced products; unpriced courier stays out', extraCatalog.every(p => p.mapPkr !== null) && !extraCatalog.some(p => p.name.includes('courier')));
const album = extraQuoteLine({ token: 'PRN-03', quantity: 2 });
check('extras price from the published product rate', album.total === 30000 && album.label === 'Standard Layflat Album', album.total);
check('an unknown product shows awaiting quotation', extraQuoteLine({ token: 'PRN-99', quantity: 1 }).total === null);
check('no line can be anything but personnel, editing or extras', estimate.lines.every(l => ['personnel', 'editing', 'extras'].includes(l.section)));

// ---------------------------------------------------------------------------
section('Share codec round-trips the customer selection');

const roundTrip = decodeBrief(encodeBrief(acceptance));
check('encode then decode returns the exact brief', deepEqual(roundTrip, acceptance));
check('corrupt scopes decode to null', decodeBrief('not-a-scope') === null);
check('a scope that cannot parse is flagged invalid', briefFromSearch('?scope=zzzz').invalid === true);
check('no scope gives the working default: one personnel line, no packages', (() => {
  const { brief, invalid } = briefFromSearch('');
  return invalid === false && brief.personnel.length === 1 && brief.editing.length === 0 && brief.extras.length === 0;
})());
check('defaults construct and parse', briefSchema.safeParse(defaultBrief()).success === true);
check('new lines land on real card rows', laborBenchmarks['LAB-01-L3'] !== undefined && newPersonnelLine('x').shifts === 1 && newEditingLine('x').hours === 12);

// ---------------------------------------------------------------------------

if (failed > 0) {
  console.error(`\nquote-builder verify: ${failed} check(s) failed`);
  process.exit(1);
} else {
  console.log('\nquote-builder verify: all checks passed');
}

function unpraced(): Brief {
  return {
    ...acceptance,
    personnel: [...acceptance.personnel, { id: 'p9', familyId: 'LAB-99', level: 'L3', people: 1, shifts: 1, gender: 'none' }],
  };
}
