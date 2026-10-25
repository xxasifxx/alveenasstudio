/* Package builder pins (2026-10-12, state/codec VERSION 2). Every pin is
 * scoped to a PackageDef: the corridor wedding pins the shipped quote and
 * stays reachable only by its desk link; the default surface is the generic
 * standard-wedding package and must carry no private itinerary; a second,
 * different fixture (single-day in-station nikah, no travel plan) pins
 * generality. The v2 model: ritual ticks floor crew from zero, days are
 * declared segregated or mixed (women 25k/day, men 20k/day, unisex on a
 * mixed day), lighting bills per lit day, cameras are policy prose with no
 * upsell, second lenses are a flat drawer, highlight films are a count and
 * albums are quantities only. */
import { CORRIDOR_WEDDING } from '../../src/lib/packageBuilder/packages/corridor-wedding';
import { BUILDER_PATH, DEFAULT_PACKAGE, getPackage } from '../../src/lib/packageBuilder/catalog';
import { decodeState, encodeState } from '../../src/lib/packageBuilder/code';
import { computeQuickQuote, computeQuote, quickRoleRate, travelOf } from '../../src/lib/packageBuilder/pricing';
import { QUICK_ROLES, blankState, normalize, type BuilderState } from '../../src/lib/packageBuilder/state';
import type { OptionImage, PackageDef } from '../../src/lib/packageBuilder/packages/types';

let failed = 0;
function check(name: string, ok: boolean, got?: unknown) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || got === undefined ? '' : `  (got ${String(got)})`}`);
  if (!ok) failed++;
}

const pkg = CORRIDOR_WEDDING;

// Default surface: the bare builder opens the generic package, never a
// client's itinerary. The corridor package exists only behind its link.
check('default package is the generic standard wedding',
  DEFAULT_PACKAGE.id === 'standard-wedding' && DEFAULT_PACKAGE !== CORRIDOR_WEDDING);
check('registry resolves the corridor id by link only', getPackage(pkg.id) === pkg);
check('registry rejects unknown ids', getPackage('no-such-package') === undefined);

const defBlank = computeQuote(DEFAULT_PACKAGE, blankState(DEFAULT_PACKAGE));
check('default blank quotes 0 with no travel line',
  defBlank.total === 0 && !defBlank.lines.some((l) => l.key === 'travel'), defBlank.total);
check('default undated: T-14 stays open until dates exist', defBlank.t14Date === null, defBlank.t14Date);
const defDump = JSON.stringify(DEFAULT_PACKAGE).toLowerCase();
check('default package carries no family itinerary',
  ['pattoki', 'okara', 'lahore', 'salon', 'convoy', 'n-5', '2026-12', '1:00 pm'].every((t) => !defDump.includes(t)));

// Side-agnostic surface: which side of the family is planning must not be
// encoded in the package structure. Every day removable, labels name rituals.
check('default package: every day is removable',
  DEFAULT_PACKAGE.days.length >= 5 && DEFAULT_PACKAGE.days.every((d) => d.optional),
  DEFAULT_PACKAGE.days.filter((d) => !d.optional).map((d) => d.key).join(','));
const defStructure = JSON.stringify({
  titles: DEFAULT_PACKAGE.days.map((d) => d.title),
  labels: DEFAULT_PACKAGE.days.flatMap((d) => d.rituals.map((r) => r.label)),
});
check('default package: no bride/groom-owned phrasing in structure',
  !/\b(bride|bridal|groom)\b/i.test(defStructure),
  defStructure.match(/\b(bride|bridal|groom)\w*/i)?.[0]);

// Anchorless share codes: optional dates encode absolutely and round-trip.
const defOpt = DEFAULT_PACKAGE.days.find((d) => d.optional)!;
const defState = blankState(DEFAULT_PACKAGE);
defState.ticks[defOpt.rituals[0].key] = true;
defState.dates[defOpt.key] = '2027-03-20';
const defBack = decodeState(DEFAULT_PACKAGE, encodeState(DEFAULT_PACKAGE, defState));
check('default: optional dates round-trip without an anchor',
  !!defBack && defBack.dates[defOpt.key] === '2027-03-20', defBack?.dates[defOpt.key]);

// Blank state seeds the v2 model from the package: the floor sits at one
// woman per day, men start at zero, and days whose rituals justify
// off-camera lighting arrive switched on.
const bs = blankState(pkg);
check('blank crew floor is one woman, no men, on every day',
  pkg.days.every((d) => bs.crew[d.key].f === 1 && bs.crew[d.key].m === 0));
check('lighting auto-switches on for light-justifying rituals only',
  bs.litDays.mehndi === false && bs.litDays.rukhsati === true &&
  bs.litDays.walima === true && bs.litDays.maklava === true,
  JSON.stringify(bs.litDays));
check('day declarations seed from the package',
  bs.modes.mehndi === 'segregated' && bs.modes.dholki === 'mixed' && bs.modes.rukhsati === 'mixed');

const blank = computeQuote(pkg, blankState(pkg));
check('blank builder quotes 0', blank.total === 0, blank.total);
check('blank builder books no crew and no lighting', blank.crewDays === 0 && blank.coveredCount === 0);

// Signature: the three core days ticked, an extra woman on the mehndi, a
// man and a woman on the mixed rukhsati, mehndi lighting switched on by
// hand (rukhsati and walima ride in on their light-justifying rituals),
// two highlight films, two albums, default Okara stay.
//
//   crew_f  4 crew-days x 25,000 = 100,000   (mehndi 2, rukhsati 1, walima 1)
//   crew_m  1 crew-day  x 20,000 =  20,000   (rukhsati)
//   light   3 days      x 15,000 =  45,000   (mehndi manual + 2 auto)
//   films   2           x 10,000 =  20,000
//   albums  2x15,000 + 1x8,000       =  38,000
//   stay                            =  65,000
//   total                           = 288,000
function signature(): BuilderState {
  const s = blankState(pkg);
  for (const k of [
    ...pkg.days.find((d) => d.key === 'mehndi')!.rituals.map((r) => r.key),
    ...pkg.days.find((d) => d.key === 'rukhsati')!.rituals.map((r) => r.key),
    ...pkg.days.find((d) => d.key === 'walima')!.rituals.map((r) => r.key),
  ]) s.ticks[k] = true;
  s.crew.mehndi = { f: 2, m: 0 };
  s.crew.rukhsati = { f: 1, m: 1 };
  s.crew.walima = { f: 1, m: 0 };
  s.litDays.mehndi = true;
  s.highlights = 2;
  s.albums.rexine = 2;
  s.albums.parent = 1;
  return s;
}

const sig = signature();
const q = computeQuote(pkg, sig);
check('signature total = 288,000', q.total === 288_000, q.total);
check('signature has no overtime', !q.lines.some((l) => l.key === 'overtime'));
check('signature T-14 = 10 December', q.t14Date === '2026-12-10', q.t14Date);
check('deposit 25% = 72,000', q.deposit === 72_000, q.deposit);
check('70% by T-14 = 201,600', q.byT14 === 201_600, q.byT14);
check('crew lines print their arithmetic',
  q.lines.find((l) => l.key === 'crew_f')?.detail === '4 crew-days x PKR 25,000' &&
  q.lines.find((l) => l.key === 'crew_m')?.detail === '1 crew-day x PKR 20,000');
check('lighting line counts only covered lit days',
  q.lines.find((l) => l.key === 'lighting')?.detail === '3 days x PKR 15,000, kit and assistant on site');
check('a lit day that is not covered bills nothing',
  q.days.find((d) => d.day.key === 'maklava')?.lit === false);
check('highlight films are a plain count',
  q.lines.find((l) => l.key === 'highlights')?.label === 'Highlight films' &&
  q.lines.find((l) => l.key === 'highlights')?.detail === '2 films x PKR 10,000');
check('album lines show quantities only',
  q.lines.find((l) => l.key === 'album_rexine')?.label.startsWith('2 x ') === true &&
  q.lines.find((l) => l.key === 'album_parent')?.label.startsWith('1 x ') === true &&
  q.lines.find((l) => l.key === 'album_rexine')?.detail === 'PKR 15,000 each');
check('signature is a firm number, not a from-price', q.from === false);

// Segregated guards: a segregated day crews only women, whatever the state
// carries; declaring a mixed day segregated zeroes the men it booked.
const smuggled = signature();
smuggled.crew.mehndi = { f: 2, m: 3 };
check('segregated day books no men', computeQuote(pkg, smuggled).total === 288_000,
  computeQuote(pkg, smuggled).total);
const closed = signature();
closed.modes.rukhsati = 'segregated';
check('declaring the rukhsati segregated zeroes its men',
  computeQuote(pkg, closed).total === 288_000 - 20_000, computeQuote(pkg, closed).total);

// Full coverage: every day ticked, drone on the rukhsati. The maklava
// lights ride in automatically with its ticked couple portraits.
//   crew_f 7 x 25,000 = 175,000; crew_m 20,000; light 4 x 15,000 = 60,000
//   drone 1 day = 10,000; films 20,000; albums 38,000; stay 65,000
const full = signature();
for (const k of [
  ...pkg.days.find((d) => d.key === 'mayun')!.rituals.map((r) => r.key),
  ...pkg.days.find((d) => d.key === 'dholki')!.rituals.map((r) => r.key),
  ...pkg.days.find((d) => d.key === 'maklava')!.rituals.map((r) => r.key),
]) full.ticks[k] = true;
full.drone.rukhsati = true;
const fq = computeQuote(pkg, full);
check('full coverage = 388,000', fq.total === 388_000, fq.total);
check('maklava lighting rides in on the ticked portraits',
  fq.days.find((d) => d.day.key === 'maklava')?.lit === true &&
  fq.lines.find((l) => l.key === 'lighting')?.detail.startsWith('4 days x PKR 15,000') === true);
check('drone bills per day flown',
  fq.lines.find((l) => l.key === 'drone')?.detail === '1 day x PKR 10,000');
check('full coverage spans six covered days', fq.coveredCount === 6 && fq.crewDays === 8);

// The daily drive counts the highway run inside the day, so long days tip
// into overtime for every person on site, lighting assistant included.
//   mehndi 180+150 -> 1h x 3 people; rukhsati 270+270 -> 4h x 3; walima 210+270 -> 3h x 2
//   overtime (3 + 12 + 6) x 5,000 = 105,000; total 288,000 - 65,000 + 48,000 + 105,000
const drive = signature();
drive.travel = 'drive';
const dq = computeQuote(pkg, drive);
check('drive option overtime = 105,000', dq.lines.find((l) => l.key === 'overtime')?.amount === 105_000,
  dq.lines.find((l) => l.key === 'overtime')?.amount);
check('drive option total = 376,000', dq.total === 376_000, dq.total);

// Travel alternatives are mutually exclusive fixed quotes from the plan.
check('exactly one travel line per alternative',
  q.lines.filter((l) => l.category === 'travel').length === 1 &&
  dq.lines.filter((l) => l.category === 'travel').length === 1);
check('travel lines carry the supplied fixed quotes',
  q.lines.find((l) => l.key === 'travel')?.amount === 65_000 &&
  dq.lines.find((l) => l.key === 'travel')?.amount === 48_000);

// Advisory truth table: commutes AND a dated covered day in an advisory month.
check('advisory off for the non-commuting stay', !q.advisory);
check('advisory on for the commuting drive in December', dq.advisory);
const feb = signature();
feb.travel = 'drive';
for (const k of Object.keys(feb.ticks)) feb.ticks[k] = false;
feb.ticks.m4_r1 = true;
feb.dates.maklava = '2027-02-20';
check('advisory off outside the advisory months', !computeQuote(pkg, feb).advisory);
check('advisory off with nothing covered', !computeQuote(pkg, { ...blankState(pkg), travel: 'drive' }).advisory);

// Second lenses: a flat drawer beyond the default 20-85mm zoom, priced by
// the fixture whatever the glass, only once a day is covered.
const glass = signature();
glass.lenses.prime = true;
glass.lenses.macro = true;
const gq = computeQuote(pkg, glass);
check('lenses price flat from the package rows',
  gq.total === 288_000 + 8_000 + 10_000 &&
  gq.lines.find((l) => l.key === 'lens_prime')?.amount === 8_000 &&
  gq.lines.find((l) => l.key === 'lens_macro')?.amount === 10_000, gq.total);

const bare = blankState(pkg);
bare.lenses.teleZoom = true;
check('lenses stay unpriced with nothing covered',
  !computeQuote(pkg, bare).lines.some((l) => l.category === 'lenses'));

// Pop-up portraits quote as a from-price; the custodian is a flat option.
const pop = signature();
pop.popup = true;
const pq = computeQuote(pkg, pop);
check('pop-up session raises the from-price', pq.total === 298_000 && pq.from === true, pq.total);
const cust = signature();
cust.privacy = 'custodian';
check('female data custodian bills flat',
  computeQuote(pkg, cust).total === 288_000 + 25_000 &&
  computeQuote(pkg, cust).lines.some((l) => l.category === 'privacy'));

// Ceremony audio needs the full ceremony film; normalize keeps them honest.
const orphan = normalize({ ...signature(), interview: true, multimic: true }, pkg);
check('interview and multi-mic need the archival film',
  !orphan.interview && !orphan.multimic &&
  !computeQuote(pkg, orphan).lines.some((l) => ['interview', 'multimic'].includes(l.key)));
const filmSet = normalize({ ...signature(), archival: true, interview: true, multimic: true }, pkg);
check('archival set bills film, interviews and mics together',
  computeQuote(pkg, filmSet).total === 288_000 + 25_000 + 15_000 + 12_000,
  computeQuote(pkg, filmSet).total);

// Line categories: drawers fold these subtotals, so they must reconcile.
const rich = signature();
rich.lenses.prime = true;
rich.lenses.macro = true;
rich.drone.rukhsati = true;
const rq = computeQuote(pkg, rich);
const cats = new Set(rq.lines.map((l) => l.category));
check('rich quote spans the expected categories',
  ['crew', 'days', 'lighting', 'lenses', 'deliverables', 'albums', 'travel'].every((c) => cats.has(c)) &&
  !cats.has('privacy'),
  [...cats].join(','));
const lineSum = rq.lines.reduce((n, l) => n + l.amount, 0);
check('line amounts reconcile to the total', lineSum === rq.total, lineSum - rq.total);
const byCat = new Map<string, number>();
for (const l of rq.lines) byCat.set(l.category, (byCat.get(l.category) ?? 0) + l.amount);
check('category subtotals fold to the total', [...byCat.values()].reduce((a, b) => a + b, 0) === rq.total);

const code = encodeState(pkg, sig);
check('code is compact (<= 80 chars)', code.length <= 80, code.length);
check('signature code is byte-identical (codec drift pin)',
  code === 'IA___4QJ0y1KrNIzSE2iAAAAEQhIYnEYgCAQBA', code);
const back = decodeState(pkg, code);
check('code round-trips',
  !!back && encodeState(pkg, back) === code && computeQuote(pkg, back).total === 288_000);
check('code carries the v2 fields',
  !!back && back.modes.mehndi === 'segregated' && back.crew.rukhsati.f === 1 &&
  back.crew.rukhsati.m === 1 && back.litDays.mehndi === true &&
  back.highlights === 2 && back.albums.rexine === 2 && back.travel === 'stay');
check('garbage decodes to null', decodeState(pkg, 'not*a*code') === null && decodeState(pkg, 'AAAAAAAAAAAA') === null);
check('v1 codes open blank after the model change',
  decodeState(pkg, 'EA_Z_oQJ0y1KrNIzSE2iAAAACCgAAAg') === null);

// Second fixture: a different itinerary proves the engine reads the package,
// not the corridor. One fixed day, in station, no travel plan, other rates.
const IMG: OptionImage = { prompt: 'sample style', alt: 'Sample style', tone: '#c9bcb4' };
const NIKAH: PackageDef = {
  id: 'nikah-lahore',
  anchorDate: '2027-02-14',
  days: [
    {
      key: 'nikah',
      title: 'Nikah',
      date: '2027-02-14',
      optional: false,
      start: 10 * 60,
      end: 13 * 60 + 30,
      place: 'Family residence, Gulberg, Lahore',
      driveMin: 0,
      mode: 'mixed',
      rituals: [
        { key: 'n1_r1', label: 'Nikah ceremony' },
        { key: 'n1_r2', label: 'Family portraits' },
      ],
    },
  ],
  rates: {
    crewFemale: 30_000,
    crewMale: 18_000,
    lighting: 12_000,
    popupFrom: 25_000,
    drone: 12_000,
    overtimeHour: 6_000,
    shiftMin: 300,
    highlight: 40_000,
    archival: 35_000,
    interview: 20_000,
    multimic: 15_000,
    priority: 20_000,
    custodian: 30_000,
  },
  lightingNote: 'A lit day puts one strobe kit with its assistant on site.',
  cameraPolicy: 'Crew bring the professional bodies they shoot with daily; default glass is a 20-85mm zoom.',
  lenses: [{ key: 'prime50', label: '50mm prime', detail: 'Fast portraiture glass.', price: 9_000 }],
  albums: [
    { key: 'layflat', label: 'Layflat album', detail: '30 spreads.', price: 16_000, image: IMG },
    { key: 'parent', label: "Parents' book", detail: '20 spreads.', price: 9_000, image: IMG },
  ],
  albumMax: 4,
  optionImages: {},
};

const nb = blankState(NIKAH);
check('fixture: blank state derives from the fixture',
  nb.ticks.n1_r1 === false && nb.travel === '' && nb.modes.nikah === 'mixed' &&
  nb.litDays.nikah === false && nb.crew.nikah.f === 1);
check('fixture: blank quotes 0 with no travel line',
  computeQuote(NIKAH, nb).total === 0 && !computeQuote(NIKAH, nb).lines.some((l) => l.key === 'travel'));

const nt = blankState(NIKAH);
nt.ticks.n1_r1 = true;
nt.ticks.n1_r2 = true;
nt.crew.nikah = { f: 1, m: 1 };
const ntq = computeQuote(NIKAH, nt);
const ntExpected = 30_000 + 18_000;
check('fixture: unit rates come from the fixture', ntq.total === ntExpected, ntq.total);
check('fixture: no advisory without a travel plan', !ntq.advisory);
check('fixture: travelOf resolves to nothing', travelOf(NIKAH, nt) === undefined);

const late = blankState(NIKAH);
late.ticks.n1_r1 = late.ticks.n1_r2 = true;
late.crew.nikah = { f: 1, m: 1 };
late.times.nikah = { start: 10 * 60, end: 17 * 60 };
// 420 min span over a 300 min shift: 2 hours x 2 people x PKR 6,000.
check('fixture: overtime uses the fixture shift and rate',
  computeQuote(NIKAH, late).total === ntExpected + 2 * 2 * 6_000, computeQuote(NIKAH, late).total);

const ntSeg = { ...nt, modes: { nikah: 'segregated' as const } };
check('fixture: a segregated declaration zeroes the men',
  computeQuote(NIKAH, ntSeg).total === 30_000, computeQuote(NIKAH, ntSeg).total);

const nlens = blankState(NIKAH);
nlens.lenses.prime50 = true;
check('fixture: lens stays unpriced with nothing covered',
  !computeQuote(NIKAH, nlens).lines.some((l) => l.key === 'lens_prime50'));
const nlensCov = { ...nlens, ticks: { ...nlens.ticks, n1_r1: true } };
check('fixture: lens prices from the fixture once a day is covered',
  computeQuote(NIKAH, nlensCov).total === 30_000 + 9_000, computeQuote(NIKAH, nlensCov).total);

const nalbum = blankState(NIKAH);
nalbum.ticks.n1_r1 = nalbum.ticks.n1_r2 = true;
nalbum.crew.nikah = { f: 2, m: 0 };
nalbum.albums.layflat = 1;
check('fixture: albums are quantities at fixture prices',
  computeQuote(NIKAH, nalbum).total === 2 * 30_000 + 16_000, computeQuote(NIKAH, nalbum).total);

const ncode = encodeState(NIKAH, nt);
const nback = decodeState(NIKAH, ncode);
check('fixture: codes are package-scoped and round-trip',
  !!nback && encodeState(NIKAH, nback) === ncode && computeQuote(NIKAH, nback).total === ntExpected);
const nalbumBack = decodeState(NIKAH, encodeState(NIKAH, nalbum));
check('fixture: album quantities round-trip',
  !!nalbumBack && nalbumBack.albums.layflat === 1);
check('fixture: garbage decodes to null', decodeState(NIKAH, 'not*a*code') === null);

// Quick mode: headcount-and-days pricing off the same package rates, with
// the arithmetic printed on every line so unit economics never hide behind
// coverage or delivery detail. Roles price by gender: women at the female
// crew rate, men at the male rate.
const RATES = DEFAULT_PACKAGE.rates;
check('quick rows draw on the crew rates by gender',
  quickRoleRate(DEFAULT_PACKAGE, 'fp') === RATES.crewFemale &&
  quickRoleRate(DEFAULT_PACKAGE, 'fv') === RATES.crewFemale &&
  quickRoleRate(DEFAULT_PACKAGE, 'fa') === RATES.crewFemale &&
  quickRoleRate(DEFAULT_PACKAGE, 'mp') === RATES.crewMale &&
  quickRoleRate(DEFAULT_PACKAGE, 'mv') === RATES.crewMale &&
  quickRoleRate(DEFAULT_PACKAGE, 'ma') === RATES.crewMale);

const qblank = computeQuickQuote(DEFAULT_PACKAGE, blankState(DEFAULT_PACKAGE));
check('quick blank quotes 0 with no lines and no day blocks',
  qblank.total === 0 && qblank.lines.length === 0 && qblank.days.length === 0 && qblank.coveredCount === 0);

const qs = blankState(DEFAULT_PACKAGE);
qs.mode = 'quick';
qs.quick.crew.fp = { count: 2, days: 3 };
qs.quick.crew.mv = { count: 1, days: 2 };
qs.quick.crew.ma = { count: 1, days: 2 };
const qq = computeQuickQuote(DEFAULT_PACKAGE, qs);
// 2x3 women photographers + 1x2 men video + 1x2 men assistants, each role
// at its gendered crew rate.
const qqExpected = 2 * 3 * 25_000 + 1 * 2 * 20_000 + 1 * 2 * 20_000;
check('quick quote prices count x days x rate per role', qq.total === qqExpected, qq.total);
const qfp = qq.lines.find((l) => l.key === 'q_fp');
check('quick crew lines carry their arithmetic',
  !!qfp && qfp.detail === '3 days x PKR 25,000' && qfp.amount === 150_000, qfp?.detail);
check('quick books crew-days, not day blocks',
  qq.crewDays === 10 && qq.coveredCount === 0 && qq.days.length === 0);

const qsHalf = blankState(DEFAULT_PACKAGE);
qsHalf.quick.crew.fp = { count: 2, days: 0 };
check('quick headcount without days books and charges nothing',
  computeQuickQuote(DEFAULT_PACKAGE, qsHalf).crewDays === 0 &&
  computeQuickQuote(DEFAULT_PACKAGE, qsHalf).total === 0);

qs.quick.firstDate = '2026-12-24';
const qd = computeQuickQuote(DEFAULT_PACKAGE, qs);
check('quick ladder keys off the quick first date',
  qd.t14Date === '2026-12-10' && qd.deposit === Math.round(qd.total * 0.25) && qd.byT14 === Math.round(qd.total * 0.7));

const qsa = blankState(DEFAULT_PACKAGE);
qsa.mode = 'quick';
qsa.quick.crew.mp = { count: 1, days: 1 };
qsa.albums.rexine = 2;
const qaq = computeQuickQuote(DEFAULT_PACKAGE, qsa);
const qalb = qaq.lines.find((l) => l.key === 'album_rexine');
check('quick albums price qty x package price',
  qaq.total === 20_000 + 2 * 15_000 &&
  !!qalb && qalb.label.startsWith('2 x ') && qalb.detail === 'PKR 15,000 each', qaq.total);

// Codec: quick state round-trips; a ritual code carries no quick block and
// never misreads the padding as quick data.
const qcode = encodeState(DEFAULT_PACKAGE, qs);
const qback = decodeState(DEFAULT_PACKAGE, qcode);
check('quick code round-trips crew, date and mode',
  !!qback && qback.mode === 'quick' &&
  qback.quick.crew.fp.count === 2 && qback.quick.crew.fp.days === 3 &&
  qback.quick.crew.mv.count === 1 && qback.quick.crew.mv.days === 2 &&
  qback.quick.crew.ma.days === 2 && qback.quick.firstDate === '2026-12-24');
check('ritual code decodes as ritual with zeroed crew',
  !!back && back.mode === 'ritual' &&
  QUICK_ROLES.every((r) => back.quick.crew[r].count === 0 && back.quick.crew[r].days === 0) &&
  back.quick.firstDate === null);

console.log(`\nSignature link: ${BUILDER_PATH}?p=${pkg.id}&c=${code}`);
if (failed) {
  console.error(`\n${failed} package builder check(s) failed`);
  process.exit(1);
}
console.log('\nAll package builder checks passed');
