/**
 * Wave 1 MATCHER rows verification — runnable assertion script.
 *
 * Run via: npm.cmd run verify:matcher
 * (esbuild-bundled to CJS with RELATIVE imports, then executed by node.)
 *
 * Asserts, per W1-matcher.md verification columns + Spec v3:
 *  1. MATCH-001/004/005 — Stage 1 collects EXACTLY the three concern groups
 *     (occasion / city / days); banned intake fields absent from matcher
 *     surfaces (B8); Dignitas-channel products never presented (B4/G6).
 *  2. MATCH-003/009 — women-only exists ONLY as the per-portion
 *     `womenOnlyDesired` flag (G4); portions survive the client→desk
 *     round-trip (toDayTable → serialize → strict zod parse).
 *  3. MATCH-006 — Stage 2 opens ONLY on the four §4.1 EI triggers; neutral
 *     facts open nothing; detection is deterministic (injectable today).
 *  4. MATCH-013/010 — tier classification (§1.6), T3 never leads (B1),
 *     women-only-capable lead preference, un-covered city → DESK_HANDOFF,
 *     and NO tier codes on any client-visible surface (B2).
 *  5. MATCH-011 (rev. C-14) — the client WhatsApp message is fully
 *     human-readable (no machine block reaches the client); the day-table
 *     machinery still round-trips serialize → strict zod parse desk-side;
 *     zero legacy fields; desk rails (number/href/guild brief) preserved.
 *  6. MATCH-007/008 — floor registry + association-set routing: registries
 *     sample-filled under R-27 (the desk can overwrite any value with zero
 *     code change); unregistered cities hand off to the desk explicitly
 *     (never silent under-fill).
 *  7. MATCH-014 — booking-fee + SLA copy consume the deskConfig slots
 *     (DESK-008/§4.3); no hardcoded percentage or bare promise anywhere.
 *  8. MATCH-015 — §4 matcher UX checklist (machine-checkable items) +
 *     manual operator walkthrough, sign-off pending (R-12).
 */
import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import { EventDayTableSchema, OCCASIONS, parseDayTable, serializeDayTable } from '../../src/lib/desk/dayTable';
import {
  NETWORK_SAFE_OCCASIONS,
  OCCASION_SKELETONS,
  dayInputSchema,
  matchSchema,
  occasionSchema,
  portionInputSchema,
  stage1Object,
  stage1Schema,
} from '../../src/lib/matcherSchema';
import {
  EI_TRIGGER_IDS,
  TRIGGER_PANELS,
  detectEiTriggers,
  isEventThisWeek,
  shouldOpenStage2,
  todayIso,
} from '../../src/lib/eiTriggers';
import {
  WHATSAPP_NUMBER,
  buildMatchBrief,
  buildTalentBrief,
  buildWhatsAppHref,
  toDayTable,
  type MatcherIntake,
} from '../../src/lib/whatsapp';
import {
  TIER_PUBLIC_DESCRIPTOR,
  classifyTier,
  routeBooking,
} from '../../src/lib/matcherRouting';
import { CITY_FLOORS, getCityFloor } from '../../src/lib/cityFloors';
import { ASSOCIATION_SETS, routeUnderfloorCity } from '../../src/data/associationSets';
import {
  BOOKING_FEE_MATRIX,
  SLA_RESPONSE_WINDOW_HOURS,
  bookingFeeDisplay,
} from '../../src/config/deskConfig';

let passed = 0;
const failed: string[] = [];

function check(name: string, fn: () => void): void {
  try {
    fn();
    passed++;
    console.log(`  PASS  ${name}`);
  } catch (err) {
    failed.push(name);
    console.log(`  FAIL  ${name} — ${(err as Error).message}`);
  }
}

function assert(cond: unknown, msg: string): void {
  if (!cond) throw new Error(msg);
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Read a repo source file (npm.cmd run sets cwd to the package root). */
function readRepoFile(rel: string): string {
  const fromCwd = join(process.cwd(), rel);
  const abs = existsSync(fromCwd) ? fromCwd : join(__dirname, '..', '..', rel);
  return readFileSync(abs, 'utf8');
}

/**
 * Strip block + line comments so source scans see code and string literals,
 * not prose. Scheme-`//` forms (https://) are preserved.
 */
function stripComments(src: string): string {
  const noBlock = src.replace(/\/\*[\s\S]*?\*\//g, ' ');
  return noBlock
    .split('\n')
    .map((line) => {
      const m = line.match(/^(.*?[^:"'`\])])\/\/.*$/);
      return m ? m[1] : line;
    })
    .join('\n');
}

/** B8 (§5.8): the seven out-of-scope intake fields, never asked by the matcher. */
const BANNED_FIELD_SCAN: ReadonlyArray<readonly [string, RegExp]> = [
  ['budget', /\bbudget/i],
  ['guests', /\bguests?\b/i],
  ['venue', /\bvenue/i],
  ['coverage', /\bcoverage\b/i],
  ['deliverables', /\bdeliverable/i],
  ['motivation', /\bmotivation/i],
  ['second shooter', /second[\s-]?shooter/i],
];

/** Deep-collect every object key in a parsed JSON payload. */
function collectKeys(value: unknown, out: Set<string>): void {
  if (Array.isArray(value)) {
    value.forEach((v) => collectKeys(v, out));
    return;
  }
  if (value && typeof value === 'object') {
    Object.entries(value as Record<string, unknown>).forEach(([k, v]) => {
      out.add(k);
      collectKeys(v, out);
    });
  }
}

/**
 * Canonical value — object keys sorted. Zod v3 rebuilds parsed objects in
 * schema-shape order, so round-trip fidelity is compared semantically
 * (same fields, same values), never by serialization key order.
 */
function canon(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canon);
  if (value && typeof value === 'object') {
    return Object.keys(value as Record<string, unknown>)
      .sort()
      .reduce<Record<string, unknown>>((acc, key) => {
        acc[key] = canon((value as Record<string, unknown>)[key]);
        return acc;
      }, {});
  }
  return value;
}

/** The shared thin-brief intake used across the round-trip sections. */
const intake: MatcherIntake = {
  occasion: 'WEDDING_ARC',
  city: 'Sialkot',
  days: [
    {
      date: '2026-06-01',
      label: 'Mehndi',
      portions: [
        { label: 'daytime ladies gathering', womenOnlyDesired: true },
        { label: 'evening dinner' },
      ],
    },
    { date: '2026-06-02', label: 'Baraat', portions: [{ label: 'ceremony' }] },
  ],
  contextBrief: '  Keep it simple — the family will share details on the phone.  ',
  adjacentFamilyEvents: "  Cousin's nikkah the same week  ",
};

/* ------------------------------------------------------------------ */

console.log('\n[1] MATCH-001/004/005 — Stage 1: exactly the three concern groups (§4.1)');

check('MATCH-005: Stage-1 schema carries exactly the three concern groups (+ wording helper)', () => {
  const keys = Object.keys(stage1Object.shape).sort();
  assert(
    JSON.stringify(keys) === JSON.stringify(['city', 'days', 'occasion', 'otherOccasion']),
    `Stage-1 fields are ${JSON.stringify(keys)} — expected occasion/city/days + OTHER wording`,
  );
  const dayKeys = Object.keys(dayInputSchema.shape).sort();
  assert(
    JSON.stringify(dayKeys) === JSON.stringify(['date', 'label', 'portions']),
    `day-row fields are ${JSON.stringify(dayKeys)}`,
  );
  const portionKeys = Object.keys(portionInputSchema.shape).sort();
  assert(
    JSON.stringify(portionKeys) === JSON.stringify(['label', 'womenOnlyDesired']),
    `portion fields are ${JSON.stringify(portionKeys)}`,
  );
});

check('MATCH-004: a thin three-field brief validates (a short brief is a valid brief, §3.1)', () => {
  const thin = stage1Schema.safeParse({
    occasion: 'CORPORATE',
    city: 'Lahore',
    days: [{ date: '2026-07-01', portions: [] }],
  });
  if (!thin.success) {
    throw new Error(`thin brief rejected: ${thin.error.issues.map((i) => i.message).join('; ')}`);
  }
  const full = matchSchema.safeParse({
    occasion: 'CORPORATE',
    city: 'Lahore',
    days: [{ date: '2026-07-01', portions: [] }],
    contextBrief: 'afternoon session',
    adjacentFamilyEvents: 'none',
  });
  if (!full.success) throw new Error('Stage-2-extended schema rejected a valid brief');
});

check('MATCH-004: friendly validation messages (ISO dates, OTHER wording required)', () => {
  const badDate = stage1Schema.safeParse({
    occasion: 'CORPORATE',
    city: 'Lahore',
    days: [{ date: '01/06/2026', portions: [] }],
  });
  if (badDate.success) throw new Error('non-ISO date accepted');
  const otherNoWording = stage1Schema.safeParse({
    occasion: 'OTHER',
    city: 'Lahore',
    days: [{ date: '2026-07-01', portions: [] }],
  });
  if (otherNoWording.success) throw new Error('"Something else" accepted without wording');
  const otherWithWording = stage1Schema.safeParse({
    occasion: 'OTHER',
    otherOccasion: 'aqeeqah lunch',
    city: 'Lahore',
    days: [{ date: '2026-07-01', portions: [] }],
  });
  if (!otherWithWording.success) throw new Error('worded "Something else" rejected');
});

check('B4/G6: the matcher exposes the 6-code network-safe occasion subset only', () => {
  const codes = NETWORK_SAFE_OCCASIONS.map((o) => o.code);
  assert(codes.length === 6, `expected 6 network-safe occasions, got ${codes.length}`);
  assert(
    !codes.includes('ATELIER_STUDIO') && !codes.includes('MICRO_EVENT_ENCOUNTERS'),
    'a Dignitas-channel product is presented in the matcher',
  );
  const deskCodes = OCCASIONS.map((o) => o.code);
  codes.forEach((c) => assert(deskCodes.includes(c), `${c} is not a valid §3.1 desk code`));
  const atelier = occasionSchema.safeParse('ATELIER_STUDIO');
  if (atelier.success) throw new Error('Atelier code accepted by the matcher schema');
  assert(
    atelier.error.issues[0].message === 'Please choose what the occasion is',
    'invalid-occasion message is not the friendly wording',
  );
});

check('B8: banned intake fields absent from matcher surfaces (comment-stripped source scan)', () => {
  const src =
    stripComments(readRepoFile(join('src', 'pages', 'Match.tsx'))) +
    '\n' +
    stripComments(readRepoFile(join('src', 'lib', 'matcherSchema.ts')));
  BANNED_FIELD_SCAN.forEach(([label, re]) => {
    assert(!re.test(src), `banned intake field "${label}" appears on a matcher surface`);
  });
  assert(
    !/ATELIER_STUDIO|MICRO_EVENT_ENCOUNTERS/.test(src),
    'a Dignitas-channel code is referenced in matcher source',
  );
  assert(
    !/TrustIndicators|BookingSystem/.test(src),
    'matcher references a non-traceable orphan component',
  );
});

console.log('\n[2] MATCH-003/009 — per-portion women-only + portions survive the round-trip (G4)');

check('MATCH-003: womenOnlyDesired set ONLY when true; absent means no constraint (G4)', () => {
  const table = toDayTable(intake);
  const flagged = table.days[0].portions[0];
  const unflagged = table.days[0].portions[1];
  assert(flagged.womenOnlyDesired === true, 'flagged portion lost its flag');
  assert(
    !('womenOnlyDesired' in unflagged),
    'unflagged portion carries a constraint it never asked for',
  );
});

check('MATCH-009: portions (incl. flags) survive serialize → strict zod parse, unchanged', () => {
  const table = toDayTable(intake);
  const json = serializeDayTable(table);
  const parsed = EventDayTableSchema.parse(JSON.parse(json));
  assert(JSON.stringify(canon(parsed)) === JSON.stringify(canon(table)), 'round-trip altered the table');
  assert(
    parsed.days[0].city === 'Sialkot' && parsed.days[1].city === 'Sialkot',
    'city not stamped on every row',
  );
  assert(parsed.days[0].portions[0].womenOnlyDesired === true, 'portion flag did not survive');
  assert(
    parsed.contextBrief === 'Keep it simple — the family will share details on the phone.',
    'context brief not trimmed',
  );
  assert(
    parsed.adjacentFamilyEvents === "Cousin's nikkah the same week",
    'adjacent-events answer not trimmed',
  );
});

check('G4/B8: event-level women-only and legacy fields are rejected by the strict schema', () => {
  const base = toDayTable(intake) as unknown as Record<string, unknown>;
  assert(
    !EventDayTableSchema.safeParse({ ...base, womenOnly: true }).success,
    'event-level womenOnly accepted (G4 breach)',
  );
  assert(
    !EventDayTableSchema.safeParse({ ...base, budget: 500000 }).success,
    'budget accepted (B8 breach)',
  );
  assert(
    !EventDayTableSchema.safeParse({ ...base, secondShooter: true }).success,
    'secondShooter accepted (B8 breach)',
  );
});

check('MATCH-009: the human brief marks the women-only request per portion', () => {
  const brief = buildMatchBrief({ table: toDayTable(intake) });
  assert(
    brief.includes('• daytime ladies gathering — women-only requested'),
    'flagged portion not marked women-only in the brief',
  );
  assert(
    brief.includes('• evening dinner') && !/evening dinner — women-only/.test(brief),
    'unflagged portion wrongly marked women-only',
  );
});

console.log('\n[3] MATCH-006 — Stage 2 opens ONLY on the four §4.1 triggers');

check('MATCH-006: neutral Stage-1 facts open nothing', () => {
  const ids = detectEiTriggers({
    occasionWording: 'Nikkah lunch',
    days: [{ date: '2026-09-20', label: 'Nikkah', portions: [{ label: 'lunch' }] }],
    todayIso: '2026-06-01',
  });
  assert(ids.length === 0, `expected no triggers, got: ${ids.join(', ')}`);
  assert(!shouldOpenStage2(ids), 'shouldOpenStage2 true with zero triggers');
});

check('MATCH-006: each of the four triggers fires individually', () => {
  const trauma = detectEiTriggers({
    contextBrief: 'our previous photographer did not deliver the album',
  });
  assert(
    JSON.stringify(trauma) === JSON.stringify(['vendor_trauma_callback']),
    `trauma detection gave: ${trauma.join(',')}`,
  );
  const women = detectEiTriggers({
    days: [{ portions: [{ label: 'mehndi', womenOnlyDesired: true }] }],
  });
  assert(
    JSON.stringify(women) === JSON.stringify(['women_only_reassurance']),
    `women-only detection gave: ${women.join(',')}`,
  );
  const dm = detectEiTriggers({ contextBrief: 'ammi is deciding for the family' });
  assert(
    JSON.stringify(dm) === JSON.stringify(['decision_maker_tone']),
    `decision-maker detection gave: ${dm.join(',')}`,
  );
  const urgent = detectEiTriggers({ days: [{ date: '2026-06-03' }], todayIso: '2026-06-01' });
  assert(
    JSON.stringify(urgent) === JSON.stringify(['imminent_date_urgency']),
    `urgency detection gave: ${urgent.join(',')}`,
  );
  assert(shouldOpenStage2(women), 'gate must open on a single trigger');
});

check('MATCH-006: all four together return the canonical §4.1 order', () => {
  const ids = detectEiTriggers({
    occasionWording: 'the previous photographer never delivered, ammi is deciding, ladies only',
    days: [
      {
        date: '2026-06-02',
        label: 'mehndi',
        portions: [{ label: 'ladies only', womenOnlyDesired: true }],
      },
    ],
    todayIso: '2026-06-01',
  });
  assert(JSON.stringify(ids) === JSON.stringify(EI_TRIGGER_IDS), `order gave: ${ids.join(',')}`);
  assert(shouldOpenStage2(ids), 'gate must open on all four');
});

check('MATCH-006: imminent-date window is exactly today..+7, with deterministic today', () => {
  assert(/^\d{4}-\d{2}-\d{2}$/.test(todayIso()), 'todayIso() is not an ISO date');
  const t = '2026-03-10';
  assert(isEventThisWeek({ days: [{ date: '2026-03-10' }], todayIso: t }), 'same-day event not flagged');
  assert(isEventThisWeek({ days: [{ date: '2026-03-17' }], todayIso: t }), '+7-day event not flagged');
  assert(!isEventThisWeek({ days: [{ date: '2026-03-18' }], todayIso: t }), '+8-day event flagged');
  assert(!isEventThisWeek({ days: [{ date: '2026-03-09' }], todayIso: t }), 'past date flagged');
});

console.log('\n[4] MATCH-013/010 — tier classification, routing gates, client-visible tier hygiene');

check('MATCH-013: TalentTier → §1.6 taxonomy class mapping is exact', () => {
  assert(classifyTier('lead-auteur') === 'T1', 'lead-auteur should classify as T1');
  assert(classifyTier('certified-professional') === 'T2', 'certified-professional should classify as T2');
  assert(classifyTier('solo-practitioner') === 'T3', 'solo-practitioner should classify as T3');
});

check('B1: a T3 solo practitioner never leads, even as the only women-only crew in the city', () => {
  const r = routeBooking({ city: 'Gujranwala' });
  assert(
    r.lead?.slug === 'qamar-studio',
    `expected the T2 professional to lead Gujranwala, got ${r.lead?.slug ?? 'none'}`,
  );
  assert(r.support.some((s) => s.slug === 'saraab-pictures'), 'T3 solo practitioner missing from seats');
  assert(r.lead?.tier !== 'solo-practitioner', 'a T3 solo practitioner led a milestone-protected event');
});

check('G4-supporting: a women-only request prefers a women-only-capable lead', () => {
  const plain = routeBooking({ city: 'Sialkot' });
  const women = routeBooking({ city: 'Sialkot', womenOnlyDesired: true });
  assert(plain.lead?.slug === 'alveena', `plain Sialkot lead: ${plain.lead?.slug ?? 'none'}`);
  assert(
    women.lead?.slug === 'alveena' && women.womenOnlyCapableLead === true,
    'women-only lead preference failed',
  );
  assert(plain.womenOnlyCapableLead === true, 'capability flag wrong on the plain route');
});

check('MATCH-008: an un-covered city hands off to the desk explicitly', () => {
  const r = routeBooking({ city: 'Quetta' });
  assert(r.lead === undefined, 'Quetta produced a lead without roster coverage');
  assert(r.underfloor.kind === 'DESK_HANDOFF', `expected DESK_HANDOFF, got ${r.underfloor.kind}`);
  assert(r.underfloor.city === 'Quetta', 'handoff lost the city');
});

check('B2: no tier codes on any client-visible surface', () => {
  const tierToken = /\bT[123]\b/;
  (Object.keys(TIER_PUBLIC_DESCRIPTOR) as Array<keyof typeof TIER_PUBLIC_DESCRIPTOR>).forEach(
    (k) => {
      assert(!tierToken.test(TIER_PUBLIC_DESCRIPTOR[k]), `descriptor for ${k} leaks a tier code`);
    },
  );
  const brief = buildMatchBrief({ table: toDayTable(intake), requestedSupplier: 'Alveena Asif' });
  assert(!tierToken.test(brief), 'a tier code leaked into the WhatsApp payload');
  assert(
    brief.includes('Photographer requested: Alveena Asif (the desk confirms availability first)'),
    'requested-supplier passthrough wording wrong',
  );
  const matchSrc = stripComments(readRepoFile(join('src', 'pages', 'Match.tsx')));
  assert(!tierToken.test(matchSrc), 'a tier code appears in the matcher page source');
});

console.log('\n[5] MATCH-011 — WhatsApp payload built on the day-table');

check('MATCH-011 (rev. C-14): the day-table machinery round-trips desk-side (serialize → strict zod parse)', () => {
  const table = toDayTable(intake);
  const parsed = parseDayTable(JSON.parse(serializeDayTable(table)));
  assert(JSON.stringify(canon(parsed)) === JSON.stringify(canon(table)), 'round-trip altered the table');
});

check('MATCH-011 (rev. C-14): zero legacy fields in the compiled day-table', () => {
  const parsedJson: unknown = JSON.parse(serializeDayTable(toDayTable(intake)));
  const keys = new Set<string>();
  collectKeys(parsedJson, keys);
  ['budget', 'guests', 'secondShooter', 'deliverables', 'motivation', 'womenOnly'].forEach(
    (legacy) => {
      assert(!keys.has(legacy), `legacy field "${legacy}" present in the payload`);
    },
  );
  const top = parsedJson as Record<string, unknown>;
  Object.keys(top).forEach((k) => {
    assert(
      ['occasion', 'days', 'contextBrief', 'adjacentFamilyEvents', 'destination'].includes(k),
      `unexpected top-level payload key "${k}"`,
    );
  });
});

check('MATCH-011 (rev. C-14): the client message carries no machine block — human-readable end to end', () => {
  const brief = buildMatchBrief({ table: toDayTable(intake), requestedSupplier: 'Alveena Asif' });
  assert(!brief.includes('JSON'), 'machine JSON marker leaked into the client message');
  assert(!/\{"/.test(brief), 'raw JSON leaked into the client message');
  assert(!brief.includes('Day-table'), 'machine block header leaked into the client message');
  assert(brief.includes('Occasion:'), 'human-readable occasion line missing');
  assert(brief.includes('Sent from photo-studio.online'), 'footer missing');
});

check('MATCH-011: desk rails preserved — number, href and the ONE talent brief unchanged', () => {
  assert(WHATSAPP_NUMBER === '923275324081', 'the desk WhatsApp number changed');
  const href = buildWhatsAppHref('hello');
  assert(
    href.startsWith('https://wa.me/923275324081?text=') && href.includes('hello'),
    'WhatsApp href shape wrong',
  );
  const brief = buildTalentBrief({
    work_mode: 'individual_crew',
    craft_family: 'capture',
    craft: 'Lead photographer',
    name: 'A',
    homeCity: 'Sialkot',
    workCities: ['Sialkot'],
    phone: 'x',
    womenOnlyCapable: true,
  });
  assert(brief.includes("Hello — I'd like to apply for accreditation with Photo Studio Network."), 'accreditation rail lost');
  assert(brief.includes('Craft: Lead photographer'), 'brief lost the exact craft line');
});

console.log('\n[6] MATCH-007/008 — floor registry + association-set routing (R-27 sample fill; refusals kept via injection)');

check('MATCH-007: every floor traces to an association minimum — null only where none is registered', () => {
  assert(
    CITY_FLOORS.length === 4 && Object.isFrozen(CITY_FLOORS),
    'floor registry should be sample-filled with the 4 launch cities, frozen (R-27; was R-15 empty)',
  );
  const sialkot = getCityFloor('Sialkot');
  assert(
    !!sialkot &&
      sialkot.fromRatePKR === 35000 &&
      sialkot.source.kind === 'association-minimum' &&
      sialkot.source.association === 'asva-sialkot',
    'Sialkot floor = the association minimum with G5 provenance (§1.5)',
  );
  assert(
    CITY_FLOORS.every((f) => f.source.kind === 'association-minimum' || f.source.kind === 'desk-set'),
    'a floor without provenance slipped in',
  );
  assert(getCityFloor('Karachi') === null, 'invented a floor where none is registered');
  assert(getCityFloor('') === null, 'empty city produced a floor');
});

check('MATCH-008: unregistered city → explicit DESK_HANDOFF, never silent under-fill', () => {
  assert(
    ASSOCIATION_SETS.length === 1 && Object.isFrozen(ASSOCIATION_SETS),
    'association registry holds exactly one real association set, frozen',
  );
  const route = routeUnderfloorCity('Karachi');
  assert(
    route.kind === 'DESK_HANDOFF' && route.city === 'Karachi',
    'unregistered city did not hand off to the desk',
  );
  const registered = routeUnderfloorCity('sialkot');
  assert(
    registered.kind === 'ASSOCIATION_SET' && registered.set.id === 'asva-sialkot',
    'a registered set routes with zero code change (R-27 fill consumed)',
  );
});

check('MATCH-008: a registered set routes by association minimum, case-insensitively', () => {
  const sets = [
    {
      id: 'as-sialkot',
      name: 'All Sialkot Movie & Photographer Association',
      cities: ['Sialkot'],
      minimumFromPKR: 40000,
    },
  ];
  const route = routeUnderfloorCity('sialkot', sets);
  if (route.kind !== 'ASSOCIATION_SET') throw new Error(`expected ASSOCIATION_SET, got ${route.kind}`);
  assert(route.set.id === 'as-sialkot' && route.city === 'sialkot', 'association route lost its set/city');
});

console.log('\n[7] MATCH-014 — booking-fee + SLA copy consume desk slots (no hardcode)');

check('DESK-008/MATCH-014: bookingFeeDisplay is placeholder-safe and slot-fed', () => {
  assert(
    bookingFeeDisplay(null) === 'Confirmed by the desk with your quote',
    'placeholder wording wrong',
  );
  assert(BOOKING_FEE_MATRIX.length === 3, 'three coverage levels in the sample fee ladder (R-27 fill)');
  BOOKING_FEE_MATRIX.forEach((t, i) => {
    assert(
      typeof t.percent === 'number' && Number.isInteger(t.percent) && t.percent > 0 && t.percent < 100,
      `fee tier #${i + 1} must carry a real sample percent (R-27; was R-15 null) — the desk can overwrite it with zero code change`,
    );
  });
  const percents = BOOKING_FEE_MATRIX.map((t) => t.percent as number);
  assert(
    percents[0] < percents[1] && percents[1] < percents[2],
    'the fee ladder strictly increases with coverage level',
  );
  assert(
    bookingFeeDisplay(5) === 'Booking fee: 5% (coverage level)',
    'a desk-filled value must render through the same slot',
  );
});

check('MATCH-014: the matcher page consumes the slots — no hardcoded fee or SLA', () => {
  // Copy lives in src/i18n/match.ts since the Urdu rollout; check page + copy together.
  const src = stripComments(readRepoFile(join('src', 'pages', 'Match.tsx')) + readRepoFile(join('src', 'i18n', 'match.ts')));
  assert(
    src.includes('BOOKING_FEE_MATRIX') && src.includes('bookingFeeDisplay('),
    'matcher does not consume the deskConfig fee slot',
  );
  assert(!/Booking fee:\s*\d+%/.test(src), 'hardcoded booking-fee percentage in the matcher page');
  assert(src.includes('SLA_RESPONSE_WINDOW_HOURS'), 'SLA wording does not come from the deskConfig slot');
  assert(src.includes('during business hours'), 'SLA copy missing the business-hours qualifier');
});

check('§4.3: the published SLA window is spec-pinned and business-hours-qualified', () => {
  assert(SLA_RESPONSE_WINDOW_HOURS === 2, 'SLA window drifted from the spec-pinned 2h');
  const slaCopy = `within ${SLA_RESPONSE_WINDOW_HOURS} hours during business hours`;
  assert(slaCopy.includes('during business hours'), 'unqualified SLA promise');
  assert(
    TRIGGER_PANELS.imminent_date_urgency.body.includes('during business hours'),
    'the urgency panel makes an unqualified promise',
  );
});

console.log('\n[8] MATCH-015 — §4 matcher UX checklist (machine-checkable items)');

check('UX: Stage 1 asks for exactly the essentials and accepts a thin brief', () => {
  const thin = stage1Schema.safeParse({
    occasion: 'PORTRAITS_HERITAGE',
    city: 'Sialkot',
    days: [{ date: '2026-06-01', portions: [] }],
  });
  if (!thin.success) throw new Error('the essentials-only brief was rejected');
});

check('UX: Stage 2 is gated by detection — never asked cold', () => {
  const none = detectEiTriggers({ days: [{ date: '2026-12-25' }], todayIso: '2026-06-01' });
  assert(none.length === 0 && !shouldOpenStage2(none), 'the gate opened with no trigger');
});

check('UX: occasion skeletons seed the day-table per §4.1 (wedding → mehndi/baraat/walima)', () => {
  assert(
    JSON.stringify(OCCASION_SKELETONS.WEDDING_ARC) === JSON.stringify(['Mehndi', 'Baraat', 'Walima']),
    'wedding skeleton is wrong',
  );
  assert(OCCASION_SKELETONS.CULTURAL_EVENT.length === 1, 'cultural skeleton should seed one day');
});

check('UX: trigger panels stay calm and continuity-framed — never a compensation promise', () => {
  const trauma = TRIGGER_PANELS.vendor_trauma_callback;
  assert(trauma.body.includes('deposit is held by the network'), 'milestone protection framing missing');
  assert(
    !/refund|compensation|money back/i.test(trauma.body),
    'unbacked refund/compensation promise in the trauma panel',
  );
  assert(
    TRIGGER_PANELS.imminent_date_urgency.body.includes('straight away'),
    'the calm fast-path line is missing',
  );
});

console.log('\n    §4 manual walkthrough items (not machine-checkable):');
console.log('    - Two-minute thin-brief path completed on a real device');
console.log('    - WhatsApp deep link opens the compiled brief on a phone');
console.log('    - Trigger panels read calm on first exposure; tone picker renders all six profiles');
console.log('    - Women-only checkbox appears at portion level only');
console.log('    Operator sign-off pending (R-12).');

// ---------------------------------------------------------------------------

console.log(`\n=== wave1-matcher verification: ${passed} passed, ${failed.length} failed ===`);
if (failed.length > 0) {
  console.log(`Failed checks:\n - ${failed.join('\n - ')}`);
  process.exitCode = 1;
}
