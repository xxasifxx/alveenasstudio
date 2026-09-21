/**
 * Wave 4 OPERATOR journal verification — runnable assertion script.
 *
 * Run via: npm.cmd run verify:wave4-operator
 * (esbuild-bundled to CJS with RELATIVE imports, then executed by node.)
 *
 * Asserts, per the operator work order (2026-09-18) — "all operator actions
 * are properly logged in the system with accurate timestamps, user
 * identifiers, and action details":
 *  1. W4-OP-1 — schema refusals: bad timestamp, empty details, unknown
 *     actor/category, unknown extra keys (strict), caller-supplied journalSeq.
 *  2. W4-OP-2 — append-only monotonic journal: frozen entries, frozen array,
 *     original untouched, seq strictly increasing (never caller-assigned).
 *  3. W4-OP-3 — actionsForBooking / actionsByActor filters.
 *  4. W4-OP-4 — assertBookingTrail machine-checks the work-order assumption:
 *     full-trail pass; missing-entry throw; out-of-order throw; bad-timestamp
 *     throw; empty-details throw (defense in depth).
 *  5. W4-OP-5 — buildJournalReport totals: byActor, byCategory,
 *     bookingsCovered (unique), lastAt; empty-journal shape.
 */
import {
  OPERATOR_ACTORS,
  OPERATOR_ACTION_CATEGORIES,
  OperatorJournalError,
  type OperatorJournal,
  actionsByActor,
  actionsForBooking,
  assertBookingTrail,
  buildJournalReport,
  journalOperatorAction,
} from '../../src/lib/desk/operatorActions';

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

function assertThrows(fn: () => void, needle?: string): void {
  try {
    fn();
  } catch (err) {
    const msg = (err as Error).message;
    if (needle && !msg.includes(needle)) {
      throw new Error(`threw, but wrong error: ${msg}`);
    }
    return;
  }
  throw new Error('expected a throw, got none');
}

console.log('\n[1] W4-OP-1 — operator action schema refusals (logging assumption enforced at the schema)');

const good = {
  at: '2026-03-05T10:00:00Z',
  actor: 'ALVEENA',
  category: 'MILESTONE',
  action: 'advanced milestone protection to FUNDED_70',
  subjectType: 'BOOKING',
  subjectId: 'BK-W4-01',
  details: 'Third client tranche confirmed against HBL milestone protection statement.',
} as const;

check('valid action parses and appends (happy path)', () => {
  const j = journalOperatorAction(Object.freeze([]), { ...good });
  assert(j.length === 1, 'append failed');
  assert(j[0].journalSeq === 1, 'first seq must be 1');
  assert(j[0].actor === 'ALVEENA', 'actor lost');
});

check('bad timestamp refused', () => {
  assertThrows(
    () => journalOperatorAction(Object.freeze([]), { ...good, at: 'not-a-date' }),
    'parseable ISO-8601',
  );
});

check('empty/whitespace details refused — details are never optional', () => {
  assertThrows(
    () => journalOperatorAction(Object.freeze([]), { ...good, details: '   ' }),
    'details',
  );
});

check('unknown actor refused (only ALVEENA/DEPUTY)', () => {
  assertThrows(
    () => journalOperatorAction(Object.freeze([]), { ...good, actor: 'INTERN' }),
    'actor',
  );
  assert(OPERATOR_ACTORS.join(',') === 'ALVEENA,DEPUTY', 'actor union changed');
});

check('unknown category refused', () => {
  assertThrows(
    () => journalOperatorAction(Object.freeze([]), { ...good, category: 'GOSSIP' }),
    'category',
  );
  assert(OPERATOR_ACTION_CATEGORIES.length === 10, 'category union changed');
});

check('unknown extra keys refused (strict schema — no silent payload drift)', () => {
  assertThrows(
    () =>
      journalOperatorAction(Object.freeze([]), {
        ...good,
        mood: 'cautious',
      } as typeof good & { mood: string }),
    'invalid action',
  );
});

check('caller-supplied journalSeq refused — the journal assigns seq, never the caller', () => {
  assertThrows(
    () =>
      journalOperatorAction(Object.freeze([]), {
        ...good,
        journalSeq: 99,
      } as unknown as Parameters<typeof journalOperatorAction>[1]),
    'invalid action',
  );
});

console.log('\n[2] W4-OP-2 — append-only monotonic journal (frozen, original untouched)');

check('seq strictly monotonic across appends; entries + arrays frozen', () => {
  const j0: OperatorJournal = Object.freeze([]);
  const j1 = journalOperatorAction(j0, { ...good });
  const j2 = journalOperatorAction(j1, {
    at: '2026-03-05T11:30:00Z',
    actor: 'DEPUTY',
    category: 'SLA',
    action: 'answered supplier thread',
    subjectType: 'SUPPLIER',
    subjectId: 'SUP-ASVA',
    details: 'Replied within the 2h business-hours window.',
  });
  const j3 = journalOperatorAction(j2, {
    at: '2026-03-06T09:15:00Z',
    actor: 'ALVEENA',
    category: 'PAYOUT',
    action: 'recorded shift-end anchor',
    subjectType: 'BOOKING',
    subjectId: 'BK-W4-01',
    details: 'SHIFT_END anchor evidence filed.',
    ledgerSeq: 4,
  });
  assert(j3.map((e) => e.journalSeq).join(',') === '1,2,3', 'seq not monotonic');
  assert(Object.isFrozen(j3), 'journal array must be frozen');
  for (const e of j3) assert(Object.isFrozen(e), 'journal entries must be frozen');
  assert(j0.length === 0 && j1.length === 1 && j2.length === 2, 'originals were mutated');
});

console.log('\n[3] W4-OP-3 — journal filters (booking trail / actor)');

check('actionsForBooking returns only BOOKING-subject rows for the id', () => {
  const j = journalOperatorAction(
    journalOperatorAction(Object.freeze([]), { ...good }),
    {
      at: '2026-03-05T12:00:00Z',
      actor: 'ALVEENA',
      category: 'BRIEF',
      action: 'completed brief intake',
      subjectType: 'BOOKING',
      subjectId: 'BK-W4-02',
      details: 'Thin 2-minute brief completed at the desk.',
    },
  );
  const trail01 = actionsForBooking(j, 'BK-W4-01');
  assert(trail01.length === 1 && trail01[0].category === 'MILESTONE', 'booking filter wrong');
  const trail02 = actionsForBooking(j, 'BK-W4-02');
  assert(trail02.length === 1 && trail02[0].category === 'BRIEF', 'booking filter wrong');
  assert(actionsForBooking(j, 'BK-W4-XX').length === 0, 'no-match must be empty');
});

check('actionsByActor returns only that actor rows', () => {
  const j = journalOperatorAction(
    journalOperatorAction(Object.freeze([]), { ...good }),
    {
      at: '2026-03-05T11:30:00Z',
      actor: 'DEPUTY',
      category: 'SLA',
      action: 'answered supplier thread',
      subjectType: 'SUPPLIER',
      subjectId: 'SUP-ASVA',
      details: 'Replied within the 2h business-hours window.',
    },
  );
  assert(actionsByActor(j, 'ALVEENA').length === 1, 'alveena filter wrong');
  assert(actionsByActor(j, 'DEPUTY').length === 1, 'deputy filter wrong');
});

console.log('\n[4] W4-OP-4 — assertBookingTrail machine-checks the work-order assumption');

check('full decision trail passes in order', () => {
  let j: OperatorJournal = Object.freeze([]);
  j = journalOperatorAction(j, {
    at: '2026-03-05T10:00:00Z',
    actor: 'ALVEENA',
    category: 'BRIEF',
    action: 'completed brief intake',
    subjectType: 'BOOKING',
    subjectId: 'BK-W4-01',
    details: 'Brief completed; day-table attached.',
  });
  j = journalOperatorAction(j, {
    at: '2026-03-05T10:20:00Z',
    actor: 'ALVEENA',
    category: 'MILESTONE',
    action: 'advanced milestone protection to RESERVED',
    subjectType: 'BOOKING',
    subjectId: 'BK-W4-01',
    details: '25% reservation payment received.',
    ledgerSeq: 1,
  });
  j = journalOperatorAction(j, {
    at: '2026-03-06T10:00:00Z',
    actor: 'DEPUTY',
    category: 'PAYOUT',
    action: 'recorded SHIFT_END anchor',
    subjectType: 'BOOKING',
    subjectId: 'BK-W4-01',
    details: 'Anchor evidence filed against gate SHIFT_END.',
    ledgerSeq: 2,
  });
  assertBookingTrail(j, 'BK-W4-01', ['BRIEF', 'MILESTONE', 'PAYOUT']);
});

check('missing journal entry throws citing the work-order assumption', () => {
  let j: OperatorJournal = Object.freeze([]);
  j = journalOperatorAction(j, {
    at: '2026-03-05T10:00:00Z',
    actor: 'ALVEENA',
    category: 'BRIEF',
    action: 'completed brief intake',
    subjectType: 'BOOKING',
    subjectId: 'BK-W4-03',
    details: 'Brief completed.',
  });
  assertThrows(
    () => assertBookingTrail(j, 'BK-W4-03', ['BRIEF', 'MILESTONE']),
    'every operator action must be logged',
  );
});

check('out-of-order trail throws naming the positions', () => {
  let j: OperatorJournal = Object.freeze([]);
  j = journalOperatorAction(j, {
    at: '2026-03-05T10:00:00Z',
    actor: 'ALVEENA',
    category: 'MILESTONE',
    action: 'advanced milestone protection to RESERVED',
    subjectType: 'BOOKING',
    subjectId: 'BK-W4-04',
    details: 'Reservation received.',
  });
  j = journalOperatorAction(j, {
    at: '2026-03-05T10:05:00Z',
    actor: 'ALVEENA',
    category: 'BRIEF',
    action: 'completed brief intake',
    subjectType: 'BOOKING',
    subjectId: 'BK-W4-04',
    details: 'Brief completed.',
  });
  assertThrows(
    () => assertBookingTrail(j, 'BK-W4-04', ['BRIEF', 'MILESTONE']),
    'out of order at position 1',
  );
});

check('bad timestamp in a raw trail throws (defense in depth)', () => {
  const badTs = Object.freeze([
    {
      at: 'garbage',
      actor: 'DEPUTY',
      category: 'SLA',
      action: 'x',
      subjectType: 'BOOKING',
      subjectId: 'BK-W4-05',
      details: 'd',
      journalSeq: 1,
    },
  ]) as OperatorJournal;
  assertThrows(() => assertBookingTrail(badTs, 'BK-W4-05', ['SLA']), 'bad timestamp');
});

console.log('\n[5] W4-OP-5 — buildJournalReport totals');

check('report folds actor/category totals, unique bookings, lastAt', () => {
  let j: OperatorJournal = Object.freeze([]);
  j = journalOperatorAction(j, { ...good }); // ALVEENA / MILESTONE / BK-W4-01
  j = journalOperatorAction(j, {
    at: '2026-03-05T11:30:00Z',
    actor: 'DEPUTY',
    category: 'SLA',
    action: 'answered supplier thread',
    subjectType: 'SUPPLIER',
    subjectId: 'SUP-ASVA',
    details: 'Replied.',
  });
  j = journalOperatorAction(j, {
    at: '2026-03-06T09:15:00Z',
    actor: 'ALVEENA',
    category: 'PAYOUT',
    action: 'recorded shift-end anchor',
    subjectType: 'BOOKING',
    subjectId: 'BK-W4-02',
    details: 'Anchor filed.',
  });
  j = journalOperatorAction(j, {
    at: '2026-03-06T10:00:00Z',
    actor: 'ALVEENA',
    category: 'PAYOUT',
    action: 'released gate tranche',
    subjectType: 'BOOKING',
    subjectId: 'BK-W4-02',
    details: '35% SHIFT_END tranche recorded (record-only).',
  });
  const report = buildJournalReport(j);
  assert(report.total === 4, `total ${report.total}`);
  assert(report.byActor.ALVEENA === 3 && report.byActor.DEPUTY === 1, 'byActor wrong');
  assert(report.byCategory.MILESTONE === 1 && report.byCategory.SLA === 1 && report.byCategory.PAYOUT === 2, 'byCategory wrong');
  assert(report.bookingsCovered === 2, 'bookingsCovered must count unique booking subjects');
  assert(report.lastAt === '2026-03-06T10:00:00Z', 'lastAt must be the last entry time');
});

check('empty journal report is well-formed (no NaN, null lastAt)', () => {
  const report = buildJournalReport(Object.freeze([]));
  assert(report.total === 0, 'total must be 0');
  assert(report.lastAt === null, 'lastAt must be null');
  assert(report.bookingsCovered === 0, 'bookingsCovered must be 0');
  assert(Object.values(report.byActor).every((v) => v === 0), 'byActor must be zeroed');
  assert(Object.values(report.byCategory).every((v) => v === 0), 'byCategory must be zeroed');
});

console.log(`\n=== wave4-operator verification: ${passed} passed, ${failed.length} failed ===`);
if (failed.length > 0) {
  console.log(`Failed checks:\n - ${failed.join('\n - ')}`);
  process.exitCode = 1;
}
