/* Quote builder verify (2026-11-05, v3). Pins the day-by-day builder: the
 * customer configures each day's crew, picks deliverables and states how the
 * day runs. Crew rates are the published MSRP labor shift plus a small
 * owner-operator kit allowance; deliverables are published MSRP product and
 * finishing rows. Preferences (segregation, off-site shoots) never change the
 * indicative estimate. Anything unapproved shows "Awaiting quotation". */
import {
  CREW_RATES, FILMS, KIT_ALLOWANCE, PRODUCTS, RETOUCH_HOURS_PER_DAY, RETOUCH_PER_DAY,
  briefFromSearch, briefHref, briefMessage, briefSchema, crewMemberSchema, crewQuoteLine, crewRate, daySchema, decodeBrief,
  juniorCapacity,
  defaultBrief, deliverableLines, encodeBrief, estimateBrief, money, newCrewMember, newDay, REELS_MAX, REELS_PRICE,
  type Brief,
} from '../../src/lib/quoteBuilder';
import { finishingBenchmarks, laborBenchmarks, physicalProducts } from '../../src/lib/dignitas/rulepack';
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

// Acceptance scenario: two days with independent crews, deliverables and
// preferences that must not move the estimate.
const acceptance: Brief = {
  version: 3,
  name: 'Ayesha Khan',
  contact: '+92 300 0000000',
  eventDescription: 'Wedding coverage in Lahore',
  location: 'Lahore',
  notes: '',
  days: [
    { id: 'd1', label: '', crew: [
      { id: 'c1', role: 'photographer', level: 'lead', gender: 'female' },
      { id: 'c2', role: 'videographer', level: 'associate', gender: 'male' },
    ] },
    { id: 'd2', label: 'Walima', crew: [
      { id: 'c3', role: 'photographer', level: 'senior', gender: 'none' },
      { id: 'c4', role: 'drone', level: 'senior', gender: 'none' },
    ] },
  ],
  deliverables: { retouch: true, film: 'full', reels: 0, album: 1, woodenBox: 0, parentBooks: 0, usb: 2 },
  preferences: {
    layout: 'segregated', areaA: "Family / ladies' side", areaB: "Gents' side",
    womenOnlyA: true, menOnlyB: true, offSite: true, offSiteDetail: 'garden shoot next morning',
  },
};

// ---------------------------------------------------------------------------
section('Rates reconcile to the published card (MSRP + owner-operator kit)');

check('Associate photographer = LAB-01-L2 MSRP + standard kit = 12,000',
  CREW_RATES.photographer.associate === (laborBenchmarks['LAB-01-L2']?.msrp_pkr ?? 0) + KIT_ALLOWANCE.standard
  && CREW_RATES.photographer.associate === 12000, CREW_RATES.photographer.associate);
check('Senior photographer = LAB-01-L3 MSRP + standard kit = 17,000',
  CREW_RATES.photographer.senior === (laborBenchmarks['LAB-01-L3']?.msrp_pkr ?? 0) + KIT_ALLOWANCE.standard
  && CREW_RATES.photographer.senior === 17000, CREW_RATES.photographer.senior);
check('Lead photographer = LAB-01-L4 MSRP + lead kit = 30,000',
  CREW_RATES.photographer.lead === (laborBenchmarks['LAB-01-L4']?.msrp_pkr ?? 0) + KIT_ALLOWANCE.leadPhoto
  && CREW_RATES.photographer.lead === 30000, CREW_RATES.photographer.lead);
check('Associate videographer = LAB-04-L2 MSRP + video kit = 15,000',
  CREW_RATES.videographer.associate === (laborBenchmarks['LAB-04-L2']?.msrp_pkr ?? 0) + KIT_ALLOWANCE.video
  && CREW_RATES.videographer.associate === 15000, CREW_RATES.videographer.associate);
check('Lead videographer = LAB-04-L4 MSRP + lead video kit = 30,000',
  CREW_RATES.videographer.lead === (laborBenchmarks['LAB-04-L4']?.msrp_pkr ?? 0) + KIT_ALLOWANCE.leadVideo
  && CREW_RATES.videographer.lead === 30000, CREW_RATES.videographer.lead);
check('Drone operator = LAB-07-L3 MSRP + drone kit = 22,000',
  CREW_RATES.drone.senior === (laborBenchmarks['LAB-07-L3']?.msrp_pkr ?? 0) + KIT_ALLOWANCE.drone
  && CREW_RATES.drone.senior === 22000, CREW_RATES.drone.senior);
check('Junior photographer = LAB-01-L1 MSRP + standard kit = 8,000',
  CREW_RATES.photographer.junior === (laborBenchmarks['LAB-01-L1']?.msrp_pkr ?? 0) + KIT_ALLOWANCE.standard
  && CREW_RATES.photographer.junior === 8000, CREW_RATES.photographer.junior);
check('Junior videographer = LAB-04-L1 MSRP + video kit = 12,000',
  CREW_RATES.videographer.junior === (laborBenchmarks['LAB-04-L1']?.msrp_pkr ?? 0) + KIT_ALLOWANCE.video
  && CREW_RATES.videographer.junior === 12000, CREW_RATES.videographer.junior);
check('Senior videographer = LAB-04-L3 MSRP + video kit = 21,000',
  CREW_RATES.videographer.senior === (laborBenchmarks['LAB-04-L3']?.msrp_pkr ?? 0) + KIT_ALLOWANCE.video
  && CREW_RATES.videographer.senior === 21000, CREW_RATES.videographer.senior);
check('lighting operator is LAB-09 MSRP labor only: 3,500 / 4,200 / 7,000 / 10,000',
  deepEqual(['L1', 'L2', 'L3', 'L4'].map(l => laborBenchmarks[`LAB-09-${l}`]?.msrp_pkr), [3500, 4200, 7000, 10000])
  && deepEqual([CREW_RATES.lighting.junior, CREW_RATES.lighting.associate, CREW_RATES.lighting.senior, CREW_RATES.lighting.lead], [3500, 4200, 7000, 10000]));
check('floor manager is LAB-12 MSRP labor only: 4,000 / 8,000 / 12,000 / 18,000',
  deepEqual([CREW_RATES.coordinator.junior, CREW_RATES.coordinator.associate, CREW_RATES.coordinator.senior, CREW_RATES.coordinator.lead],
    ['L1', 'L2', 'L3', 'L4'].map(l => laborBenchmarks[`LAB-12-${l}`]?.msrp_pkr))
  && CREW_RATES.coordinator.lead === 18000);
check('sound technician is LAB-11 MSRP labor only: 4,000 / 8,000 / 15,000 / 25,000',
  deepEqual(['L1', 'L2', 'L3', 'L4'].map(l => laborBenchmarks[`LAB-11-${l}`]?.msrp_pkr), [4000, 8000, 15000, 25000])
  && deepEqual([CREW_RATES.sound.junior, CREW_RATES.sound.associate, CREW_RATES.sound.senior, CREW_RATES.sound.lead], [4000, 8000, 15000, 25000]));
check('creative director is no longer offered: the desk cannot source one',
  crewMemberSchema.safeParse({ id: 'x', role: 'director', level: 'senior', gender: 'none' }).success === false);
check('unlisted seniorities stay unpriced, never fabricated',
  crewRate('drone', 'junior') === null && crewRate('drone', 'associate') === null && crewRate('drone', 'lead') === null);

check('curated editing per day = LAB-16-L2 MSRP hour x 8 = 12,800',
  RETOUCH_PER_DAY === (laborBenchmarks['LAB-16-L2']?.msrp_pkr ?? 0) * RETOUCH_HOURS_PER_DAY
  && RETOUCH_PER_DAY === 12800, RETOUCH_PER_DAY);
check('film rows are the published finishing MSRPs',
  deepEqual(FILMS.map(f => f.price), [finishingBenchmarks.Budget?.msrp_pkr, finishingBenchmarks.Standard?.msrp_pkr, finishingBenchmarks.Cinematic?.msrp_pkr])
  && deepEqual(FILMS.map(f => f.price), [22250, 51700, 95100]), FILMS.map(f => f.price).join(','));
check('short-form reels price flat at 2,000 each, capped at 10',
  REELS_PRICE === 2000 && REELS_MAX === 10
  && deepEqual(deliverableLines({ ...defaultBrief(), deliverables: { ...defaultBrief().deliverables, reels: 3 } })
    .map(l => [l.quantity, l.rate, l.total]), [[3, 2000, 6000]]));
check('product rows are the published product MSRPs',
  deepEqual(PRODUCTS.map(p => p.price), [physicalProducts['PRN-03']?.msrp_pkr, physicalProducts['PRN-04']?.msrp_pkr, physicalProducts['PRN-05']?.msrp_pkr, physicalProducts['PRN-08']?.msrp_pkr])
  && deepEqual(PRODUCTS.map(p => p.price), [18000, 26000, 15000, 3000]), PRODUCTS.map(p => p.price).join(','));

// ---------------------------------------------------------------------------
section('Acceptance scenario: days price independently');

const estimate = estimateBrief(acceptance);
check('four crew lines and four deliverable lines, nothing auto-added',
  estimate.crew.length === 4 && estimate.deliverables.length === 4 && estimate.lines.length === 8, estimate.lines.length);
check('crew lines price 30,000 / 15,000 / 17,000 / 22,000',
  deepEqual(estimate.crew.map(l => l.total), [30000, 15000, 17000, 22000]), estimate.crew.map(l => l.total).join(','));
check('crew lines stay grouped under their own days',
  estimate.crew[0].day === 'Day 1' && estimate.crew[1].day === 'Day 1'
  && estimate.crew[2].day === 'Day 2 (Walima)' && estimate.crew[3].day === 'Day 2 (Walima)');
check('retouching multiplies by the number of days: 12,800 x 2 = 25,600',
  estimate.deliverables[0].total === 25600 && estimate.deliverables[0].quantity === 2, estimate.deliverables[0].total);
check('film, album and USB price flat: 51,700 / 18,000 / 6,000',
  estimate.deliverables[1].total === 51700 && estimate.deliverables[2].total === 18000 && estimate.deliverables[3].total === 6000);
check('total is PKR 185,300 with nothing awaiting',
  estimate.total === 185300 && estimate.awaiting === false && estimate.pricedSubtotal === 185300, estimate.total);

// ---------------------------------------------------------------------------
section('Choices that must never move the estimate');

check('gender preference never changes the rate',
  crewQuoteLine('Day 1', { id: 'x', role: 'photographer', level: 'lead', gender: 'female' }).total
  === crewQuoteLine('Day 1', { id: 'x', role: 'photographer', level: 'lead', gender: 'male' }).total
  && crewQuoteLine('Day 1', { id: 'x', role: 'photographer', level: 'lead', gender: 'none' }).total === 30000);
const plain = estimateBrief({ ...acceptance, preferences: { ...acceptance.preferences, layout: 'mixed', offSite: false, offSiteDetail: '' } });
check('segregation and off-site preferences never change the total', plain.total === estimate.total, plain.total);
const twins = estimateBrief({
  ...acceptance,
  days: [{ id: 'd1', label: '', crew: [
    { id: 'c1', role: 'photographer' as const, level: 'associate' as const, gender: 'none' as const },
    { id: 'c2', role: 'photographer' as const, level: 'associate' as const, gender: 'none' as const },
    { id: 'c3', role: 'photographer' as const, level: 'associate' as const, gender: 'female' as const },
  ] }],
});
check('identical crew on a day collapse into one line with a quantity',
  twins.crew.length === 2 && twins.crew[0].quantity === 2 && twins.crew[0].total === 24000
  && twins.crew[1].quantity === 1 && twins.crew[1].detail === 'female professional preferred');
check('deliverables list excludes zero quantities', deliverableLines({
  ...acceptance, deliverables: { retouch: false, film: 'none', reels: 0, album: 0, woodenBox: 0, parentBooks: 0, usb: 0 },
}).length === 0);

// ---------------------------------------------------------------------------
section('Junior staffing rule: a Senior or Lead plus another professional');

const dayWith = (crew: Array<{ id: string; role: 'photographer' | 'videographer'; level: 'junior' | 'associate' | 'senior' | 'lead' }>) =>
  ({ id: 'd', label: '', crew: crew.map(c => ({ ...c, gender: 'none' as const })) });
check('a lone junior breaches the rule', juniorCapacity(dayWith([{ id: 'a', role: 'photographer', level: 'junior' }])).over === true);
check('one professional cannot cover a junior', juniorCapacity(dayWith([
  { id: 'a', role: 'photographer', level: 'associate' }, { id: 'b', role: 'videographer', level: 'junior' },
])).over === true);
check('two associates without a Senior or Lead cannot cover a junior', juniorCapacity(dayWith([
  { id: 'a', role: 'photographer', level: 'associate' }, { id: 'b', role: 'videographer', level: 'associate' }, { id: 'c', role: 'photographer', level: 'junior' },
])).over === true);
check('a Senior plus an Associate covers one junior', juniorCapacity(dayWith([
  { id: 'a', role: 'photographer', level: 'senior' }, { id: 'b', role: 'videographer', level: 'associate' }, { id: 'c', role: 'photographer', level: 'junior' },
])).over === false);
check('a Lead plus an Associate covers one junior', juniorCapacity(dayWith([
  { id: 'a', role: 'photographer', level: 'lead' }, { id: 'b', role: 'videographer', level: 'associate' }, { id: 'c', role: 'photographer', level: 'junior' },
])).over === false);
check('two professionals do not cover two juniors', juniorCapacity(dayWith([
  { id: 'a', role: 'photographer', level: 'lead' }, { id: 'b', role: 'videographer', level: 'senior' },
  { id: 'c', role: 'photographer', level: 'junior' }, { id: 'd', role: 'videographer', level: 'junior' },
])).over === true);
check('juniors in non-camera roles do not consume camera capacity', juniorCapacity({
  id: 'd', label: '', crew: [
    { id: 'a', role: 'lighting', level: 'junior', gender: 'none' },
    { id: 'b', role: 'sound', level: 'junior', gender: 'none' },
  ],
}).juniors === 0);
const juniorBrief = briefMessage({
  ...acceptance,
  days: [dayWith([{ id: 'a', role: 'photographer', level: 'junior' }])],
  deliverables: { retouch: false, film: 'none', reels: 0, album: 0, woodenBox: 0, parentBooks: 0, usb: 0 },
});
check('the brief asks the desk to confirm junior staffing',
  juniorBrief.includes('junior crew on Day 1 work under direction') && juniorBrief.includes('a Senior or Lead plus another independent professional'));

// ---------------------------------------------------------------------------
section('The brief schema carries no package system');

const briefKeys = Object.keys(briefSchema.shape);
check('the brief has no package, tier, objective, band or finishing field',
  !briefKeys.some(k => /package|tier|objective|band|finish/i.test(k)), briefKeys.join(','));
check('a day is only id, optional label and crew', deepEqual(Object.keys(daySchema.shape), ['id', 'label', 'crew']));
check('a crew member is role, seniority and preference only',
  deepEqual(Object.keys(crewMemberSchema.shape), ['id', 'role', 'level', 'gender']));

// ---------------------------------------------------------------------------
section('WhatsApp brief: complete, plain, no internal codes');

const message = briefMessage(acceptance);
check('every day appears with its crew', message.includes('Day 1:') && message.includes('Day 2 (Walima):'));
check('itemized crew pricing reads plainly',
  message.includes('Lead photographer: 1 shift at PKR 30,000 per shift = PKR 30,000')
  && message.includes('Associate videographer: 1 shift at PKR 15,000 per shift = PKR 15,000'));
check('gender preferences travel as staffing requests',
  message.includes('female professional preferred') && message.includes('male professional preferred'));
check('deliverables appear with quantities and totals',
  message.includes('Curated photo editing: 2 event days at PKR 12,800 per event day = PKR 25,600')
  && message.includes('Full film: 1 film at PKR 51,700 per film = PKR 51,700'));
check('segregation and off-site requests reach the desk',
  message.includes("Segregated coverage: Family / ladies' side (women-only team) and Gents' side (men-only team)")
  && message.includes('Off-site shoot requested: garden shoot next morning'));
check('totals close the brief', message.includes('Priced subtotal: PKR 185,300') && message.includes('Total: PKR 185,300'));
check('the brief never mentions packages or tiers', !/\b(Budget|Standard|Cinematic|Bronze|Silver|Gold|package)\b/i.test(message.replace('Standard Layflat', 'Layflat')));
check('the brief leaks no internal codes', !CODE.test(message), message.match(CODE)?.[0]);
check('the handoff opens the desk WhatsApp line with the exact message',
  briefHref(acceptance).startsWith('https://wa.me/') && briefHref(acceptance) === buildWhatsAppHref(message));

// ---------------------------------------------------------------------------
section('Awaiting quotation, never a fabricated rate');

check('money(null) renders Awaiting quotation', money(null) === 'Awaiting quotation');
const unpricedBrief: Brief = {
  ...acceptance,
  days: [{ id: 'd9', label: '', crew: [{ id: 'c9', role: 'drone', level: 'lead', gender: 'none' }] }],
  deliverables: { retouch: false, film: 'none', reels: 0, album: 0, woodenBox: 0, parentBooks: 0, usb: 0 },
};
const unpriced = estimateBrief(unpricedBrief);
check('an unlisted seniority prices as null', unpriced.crew[0].rate === null && unpriced.crew[0].total === null);
check('the estimate flags awaiting and withholds a complete total',
  unpriced.awaiting === true && unpriced.total === null && unpriced.pricedSubtotal === 0);
check('the message says awaiting quotation instead of a number', briefMessage(unpricedBrief).includes('awaiting quotation'));

// ---------------------------------------------------------------------------
section('Share codec round-trips the customer selection');

const roundTrip = decodeBrief(encodeBrief(acceptance));
check('encode then decode returns the exact brief', deepEqual(roundTrip, acceptance));
check('corrupt scopes decode to null', decodeBrief('not-a-scope') === null);
check('a scope that cannot parse is flagged invalid', briefFromSearch('?scope=zzzz').invalid === true);
check('older v2 scopes are rejected, not misread', briefFromSearch(`?scope=${encodeV2()}`).invalid === true);
check('no scope gives the working default: one day, one crew member, no deliverables', (() => {
  const { brief, invalid } = briefFromSearch('');
  return invalid === false && brief.days.length === 1 && brief.days[0].crew.length === 1
    && brief.deliverables.film === 'none' && brief.deliverables.retouch === false;
})());
check('defaults construct and parse', briefSchema.safeParse(defaultBrief()).success === true);
check('new helpers land on real rows',
  newCrewMember('x', 'drone').level === 'senior' && newCrewMember('x').role === 'photographer'
  && newDay('d').crew.length === 1 && newCrewMember('x', 'videographer').level === 'associate');

// ---------------------------------------------------------------------------

if (failed > 0) {
  console.error(`\nquote-builder verify: ${failed} check(s) failed`);
  process.exit(1);
} else {
  console.log('\nquote-builder verify: all checks passed');
}

function encodeV2(): string {
  const v2 = {
    version: 2, name: '', contact: '', eventDescription: '', location: '', technical: '', notes: '',
    personnel: [], editing: [], extras: [],
  };
  return Buffer.from(JSON.stringify(v2), 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
