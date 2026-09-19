/**
 * Wave 4 SUPPLIER surfaces verification — runnable assertion script.
 *
 * Run via: npm.cmd run verify:wave4-supplier
 * (esbuild-bundled to CJS with RELATIVE imports, then executed by node.)
 *
 * Asserts, per the supplier-facing work order (order management, inventory
 * updates, communication tools, reporting dashboards):
 *  1. W4-SUP-1 — engagements (order management): schema refusals, duplicate
 *     (supplier,booking,kind) refusal, checklist journey order, per-supplier
 *     isolation, supplierOrderBook distinct bookings.
 *  2. W4-SUP-2 — availability (inventory): LIMITED requires capacity,
 *     BLOCKED forbids capacity, latest-wins fold, isBookable truth table,
 *     calendar month fold + malformed-month refusal.
 *  3. W4-SUP-3 — comms (communication tools): mandatory opening message,
 *     duplicate-thread + unknown-thread + wrong-supplier refusals, subject
 *     prefix, `awaiting` = the OTHER party (desk-opened thread awaits the
 *     supplier), commsSummary.lastMessageAt = latest across ALL threads.
 *  4. W4-SUP-4 — reporting dashboard: folds ledger truth (anchors with
 *     supplierGate, SUPPLIER_PAYOUT_RELEASE, SUPPLIER_FEE_STIPULATED) +
 *     engagement/availability/comms stores; per-supplier isolation.
 */
import {
  ENGAGEMENT_ACTION_KINDS,
  SupplierEngagementError,
  appendEngagementAction,
  engagementChecklist,
  engagementActionsFor,
  supplierOrderBook,
  type SupplierEngagementStore,
} from '../../src/lib/supplier/engagements';
import {
  AvailabilityError,
  appendAvailabilityChange,
  availabilityCalendar,
  availabilityOn,
  isBookable,
  type AvailabilityStore,
} from '../../src/lib/supplier/availability';
import {
  CommsError,
  appendCommsMessage,
  commsSummary,
  openThread,
  threadView,
  threadsForSupplier,
  type CommsStore,
} from '../../src/lib/supplier/comms';
import { buildSupplierReport } from '../../src/lib/supplier/report';
import { appendEntry, createLedger } from '../../src/lib/desk/ledger';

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

const ENGAGE = {
  at: '2026-03-01T09:00:00Z',
  supplierId: 'SUP-ASVA',
  bookingId: 'BK-W4-01',
  kind: 'ACKNOWLEDGEMENT',
  note: 'Assignment accepted; team briefed.',
} as const;

console.log('\n[1] W4-SUP-1 — engagements: order management checklist');

check('valid action appends; empty note refused; unknown kind refused', () => {
  const s = appendEngagementAction(Object.freeze([]), { ...ENGAGE });
  assert(s.length === 1, 'append failed');
  assertThrows(
    () => appendEngagementAction(Object.freeze([]), { ...ENGAGE, note: ' ' }),
    'note',
  );
  assertThrows(
    () => appendEngagementAction(Object.freeze([]), { ...ENGAGE, kind: 'OVERTIME' }),
    'kind',
  );
  assert(ENGAGEMENT_ACTION_KINDS.join(',') === 'ACKNOWLEDGEMENT,SHIFT_LOG,COMPLETION_CONFIRM', 'kinds changed');
});

check('duplicate (supplier, booking, kind) refused — one of each per booking', () => {
  const s = appendEngagementAction(Object.freeze([]), { ...ENGAGE });
  assertThrows(
    () => appendEngagementAction(s, { ...ENGAGE, at: '2026-03-02T09:00:00Z', note: 'again' }),
    'already recorded',
  );
  // Same kind for a DIFFERENT booking is fine.
  const s2 = appendEngagementAction(s, { ...ENGAGE, bookingId: 'BK-W4-02' });
  assert(s2.length === 2, 'same kind on another booking must append');
});

check('checklist reports timestamps + outstanding in journey order', () => {
  let s: SupplierEngagementStore = Object.freeze([]);
  s = appendEngagementAction(s, { ...ENGAGE, kind: 'SHIFT_LOG', note: 'Shift logged.' });
  s = appendEngagementAction(s, { ...ENGAGE });
  const c = engagementChecklist(s, 'SUP-ASVA', 'BK-W4-01');
  assert(c.acknowledgedAt !== null && c.shiftLogAt !== null, 'recorded kinds missing');
  assert(c.completionConfirmedAt === null, 'unrecorded kind must be null');
  assert(c.outstanding.join(',') === 'COMPLETION_CONFIRM', `outstanding order: ${c.outstanding.join(',')}`);
  const empty = engagementChecklist(Object.freeze([]), 'SUP-ASVA', 'BK-W4-01');
  assert(empty.outstanding.length === 3, 'empty store must leave all three outstanding');
});

check('per-supplier isolation; supplierOrderBook lists distinct bookings', () => {
  let s: SupplierEngagementStore = Object.freeze([]);
  s = appendEngagementAction(s, { ...ENGAGE });
  s = appendEngagementAction(s, { ...ENGAGE, bookingId: 'BK-W4-02' });
  s = appendEngagementAction(s, { ...ENGAGE, supplierId: 'SUP-LWPG', bookingId: 'BK-W4-03' });
  assert(engagementActionsFor(s, 'SUP-ASVA').length === 2, 'supplier filter wrong');
  assert(engagementChecklist(s, 'SUP-LWPG', 'BK-W4-01').acknowledgedAt === null, 'cross-supplier leak');
  const book = supplierOrderBook(s, 'SUP-ASVA');
  assert(book.length === 2, `order book: ${book.length}`);
  assert(book.map((b) => b.bookingId).join(',') === 'BK-W4-01,BK-W4-02', 'order book ids wrong');
});

console.log('\n[2] W4-SUP-2 — availability: inventory calendar');

const DAY = { at: '2026-02-20T10:00:00Z', supplierId: 'SUP-ASVA', date: '2026-03-10', note: 'ok' } as const;

check('LIMITED requires a capacity; BLOCKED forbids one', () => {
  assertThrows(
    () => appendAvailabilityChange(Object.freeze([]), { ...DAY, status: 'LIMITED' }),
    'LIMITED requires a positive capacity',
  );
  assertThrows(
    () => appendAvailabilityChange(Object.freeze([]), { ...DAY, status: 'BLOCKED', capacity: 3 }),
    'BLOCKED cannot carry a capacity',
  );
  const s = appendAvailabilityChange(Object.freeze([]), { ...DAY, status: 'OPEN' });
  assert(s.length === 1, 'valid OPEN refused');
});

check('latest-wins fold per date', () => {
  let s: AvailabilityStore = Object.freeze([]);
  s = appendAvailabilityChange(s, { ...DAY, status: 'OPEN' });
  s = appendAvailabilityChange(s, {
    ...DAY,
    at: '2026-02-21T10:00:00Z',
    status: 'LIMITED',
    capacity: 2,
    note: 'one crew only',
  });
  s = appendAvailabilityChange(s, {
    ...DAY,
    at: '2026-02-22T10:00:00Z',
    status: 'BLOCKED',
    note: 'family commitment',
  });
  const cur = availabilityOn(s, 'SUP-ASVA', '2026-03-10');
  assert(cur?.status === 'BLOCKED' && cur.capacity === undefined, 'latest-wins fold wrong');
});

check('isBookable truth table (OPEN yes, BLOCKED no, LIMITED by capacity, unset no)', () => {
  const open = appendAvailabilityChange(Object.freeze([]), { ...DAY, status: 'OPEN' });
  const blocked = appendAvailabilityChange(Object.freeze([]), { ...DAY, status: 'BLOCKED' });
  const limited = appendAvailabilityChange(Object.freeze([]), { ...DAY, status: 'LIMITED', capacity: 2 });
  assert(isBookable(open[0], 0) === true, 'OPEN must be bookable');
  assert(isBookable(blocked[0], 0) === false, 'BLOCKED must not be bookable');
  assert(isBookable(limited[0], 1) === true, 'LIMITED under capacity must be bookable');
  assert(isBookable(limited[0], 2) === false, 'LIMITED at capacity must not be bookable');
  assert(isBookable(undefined, 0) === false, 'unset date must not be bookable');
});

check('calendar folds per-month latest state, sorted; malformed month refused', () => {
  let s: AvailabilityStore = Object.freeze([]);
  s = appendAvailabilityChange(s, { ...DAY, status: 'OPEN' });
  s = appendAvailabilityChange(s, { ...DAY, date: '2026-03-11', status: 'BLOCKED' });
  s = appendAvailabilityChange(s, { ...DAY, date: '2026-04-01', status: 'OPEN' });
  s = appendAvailabilityChange(s, { ...DAY, date: '2026-03-11', at: '2026-02-25T10:00:00Z', status: 'OPEN' });
  const march = availabilityCalendar(s, 'SUP-ASVA', '2026-03');
  assert(march.map((d) => d.date).join(',') === '2026-03-10,2026-03-11', 'calendar sort wrong');
  assert(march[0].status === 'OPEN' && march[1].status === 'OPEN', 'latest-wins per day wrong');
  assertThrows(() => availabilityCalendar(s, 'SUP-ASVA', '2026/03'), 'yyyy-mm');
});

console.log('\n[3] W4-SUP-3 — comms: communication tools');

check('opening message mandatory; subject prefixed into body; duplicate thread refused', () => {
  const s = openThread(Object.freeze([]), {
    at: '2026-03-01T09:00:00Z',
    threadId: 'TH-1',
    supplierId: 'SUP-ASVA',
    from: 'DESK',
    subject: 'Booking BK-W4-01 assignment',
    body: 'You are booked for 2026-03-20 in Sialkot.',
  });
  assert(s.length === 1, 'open failed');
  assert(s[0].body.startsWith('Booking BK-W4-01 assignment — '), `body: ${s[0].body}`);
  assertThrows(
    () =>
      openThread(s, {
        at: '2026-03-01T10:00:00Z',
        threadId: 'TH-1',
        supplierId: 'SUP-ASVA',
        from: 'DESK',
        subject: 'again',
        body: 'x',
      }),
    'already exists',
  );
  assertThrows(
    () =>
      openThread(Object.freeze([]), {
        at: '2026-03-01T10:00:00Z',
        threadId: 'TH-2',
        supplierId: 'SUP-ASVA',
        from: 'DESK',
        subject: '',
        body: 'x',
      }),
    'requires a subject',
  );
});

check('append to unknown thread refused; wrong supplier on a thread refused', () => {
  const s = openThread(Object.freeze([]), {
    at: '2026-03-01T09:00:00Z',
    threadId: 'TH-1',
    supplierId: 'SUP-ASVA',
    from: 'DESK',
    subject: 'S',
    body: 'B',
  });
  assertThrows(
    () =>
      appendCommsMessage(s, {
        at: '2026-03-01T09:30:00Z',
        threadId: 'TH-404',
        supplierId: 'SUP-ASVA',
        from: 'DESK',
        body: 'hello?',
      }),
    'unknown thread',
  );
  assertThrows(
    () =>
      appendCommsMessage(s, {
        at: '2026-03-01T09:30:00Z',
        threadId: 'TH-1',
        supplierId: 'SUP-LWPG',
        from: 'DESK',
        body: 'wrong window',
      }),
    'belongs to SUP-ASVA',
  );
});

check('awaiting = the OTHER party (desk-opened thread awaits the SUPPLIER)', () => {
  let s: CommsStore = openThread(Object.freeze([]), {
    at: '2026-03-01T09:00:00Z',
    threadId: 'TH-1',
    supplierId: 'SUP-ASVA',
    from: 'DESK',
    subject: 'S',
    body: 'B',
  });
  assert(threadView(s, 'TH-1').awaiting === 'SUPPLIER', 'desk-opened thread must await the supplier');
  s = appendCommsMessage(s, {
    at: '2026-03-01T09:30:00Z',
    threadId: 'TH-1',
    supplierId: 'SUP-ASVA',
    from: 'SUPPLIER',
    body: 'Acknowledged.',
  });
  assert(threadView(s, 'TH-1').awaiting === 'DESK', 'supplier reply must await the desk');
  s = appendCommsMessage(s, {
    at: '2026-03-01T10:00:00Z',
    threadId: 'TH-1',
    supplierId: 'SUP-ASVA',
    from: 'DESK',
    body: 'Thanks — anchor filed.',
  });
  const v = threadView(s, 'TH-1');
  assert(v.awaiting === 'SUPPLIER', 'desk reply must await the supplier');
  assert(v.lastAt === '2026-03-01T10:00:00Z', 'lastAt wrong');
  assert(v.messages.length === 3, 'message count wrong');
});

check('commsSummary: counts + lastMessageAt is the latest across ALL threads', () => {
  let s: CommsStore = Object.freeze([]);
  // Thread A opens EARLIER in wall-clock but is appended first.
  s = openThread(s, {
    at: '2026-03-02T10:00:00Z',
    threadId: 'TH-A',
    supplierId: 'SUP-ASVA',
    from: 'DESK',
    subject: 'Schedule',
    body: 'Shift timing?',
  });
  s = openThread(s, {
    at: '2026-03-02T09:00:00Z', // opened LATER in the store, EARLIER on the clock
    threadId: 'TH-B',
    supplierId: 'SUP-ASVA',
    from: 'DESK',
    subject: 'Kit',
    body: 'Gear list attached.',
  });
  s = appendCommsMessage(s, {
    at: '2026-03-02T11:00:00Z',
    threadId: 'TH-A',
    supplierId: 'SUP-ASVA',
    from: 'SUPPLIER',
    body: '10:00 works.',
  });
  const sum = commsSummary(s, 'SUP-ASVA');
  assert(sum.threads === 2, `threads ${sum.threads}`);
  // TH-A: last from SUPPLIER → awaits DESK. TH-B: last from DESK → awaits SUPPLIER.
  assert(sum.awaitingDesk === 1 && sum.awaitingSupplier === 1, 'awaiting counts wrong');
  // Latest across ALL threads = 11:00 (TH-A), even though TH-B opened last.
  assert(sum.lastMessageAt === '2026-03-02T11:00:00Z', `lastMessageAt ${sum.lastMessageAt}`);
  assert(threadsForSupplier(s, 'SUP-LWPG').length === 0, 'cross-supplier leak');
});

console.log('\n[4] W4-SUP-4 — reporting dashboard folds ledger truth + stores');

const S1 = 'SUP-ASVA';
const S2 = 'SUP-LWPG';

function fixtureLedger() {
  let ledger = createLedger();
  const base = { at: '2026-03-05T10:00:00Z', recordedBy: 'DESK' as const };
  // BK-100 (S1): two anchors, two releases, one stipulated fee.
  ledger = appendEntry(ledger, {
    ...base,
    kind: 'SUPPLIER_ANCHOR_RECORDED',
    bookingId: 'BK-100',
    supplierId: S1,
    supplierGate: 'SHIFT_END',
    evidence: ['shift-end photo log'],
    note: 'anchor',
  });
  ledger = appendEntry(ledger, {
    ...base,
    kind: 'SUPPLIER_ANCHOR_RECORDED',
    bookingId: 'BK-100',
    supplierId: S1,
    supplierGate: 'ALL_SHIFTS_DONE_COMPLETE_BACKUP',
    evidence: ['backup hash sheet'],
    note: 'anchor',
  });
  ledger = appendEntry(ledger, {
    ...base,
    kind: 'SUPPLIER_PAYOUT_RELEASE',
    bookingId: 'BK-100',
    supplierId: S1,
    amountPkr: 40000,
    note: '35% SHIFT_END (record-only)',
  });
  ledger = appendEntry(ledger, {
    ...base,
    kind: 'SUPPLIER_PAYOUT_RELEASE',
    bookingId: 'BK-100',
    supplierId: S1,
    amountPkr: 10000,
    note: 'desk-discretion partial (record-only)',
  });
  ledger = appendEntry(ledger, {
    ...base,
    kind: 'SUPPLIER_FEE_STIPULATED',
    bookingId: 'BK-100',
    supplierId: S1,
    amountPkr: 15000,
    note: 'nonrefundable prep fee (C-16)',
  });
  // BK-200 (S2) must NOT leak into S1's report.
  ledger = appendEntry(ledger, {
    ...base,
    kind: 'SUPPLIER_PAYOUT_RELEASE',
    bookingId: 'BK-200',
    supplierId: S2,
    amountPkr: 999999,
    note: 'other supplier',
  });
  return ledger;
}

function fixtureStores() {
  let eng: SupplierEngagementStore = Object.freeze([]);
  eng = appendEngagementAction(eng, { at: '2026-03-01T09:00:00Z', supplierId: S1, bookingId: 'BK-100', kind: 'ACKNOWLEDGEMENT', note: 'accepted' });
  eng = appendEngagementAction(eng, { at: '2026-03-02T09:00:00Z', supplierId: S1, bookingId: 'BK-100', kind: 'SHIFT_LOG', note: 'logged' });
  eng = appendEngagementAction(eng, { at: '2026-03-03T09:00:00Z', supplierId: S1, bookingId: 'BK-100', kind: 'COMPLETION_CONFIRM', note: 'done' });
  eng = appendEngagementAction(eng, { at: '2026-03-04T09:00:00Z', supplierId: S1, bookingId: 'BK-101', kind: 'ACKNOWLEDGEMENT', note: 'accepted' });

  let avail: AvailabilityStore = Object.freeze([]);
  avail = appendAvailabilityChange(avail, { at: '2026-02-01T10:00:00Z', supplierId: S1, date: '2026-03-01', status: 'OPEN', note: 'free' });
  avail = appendAvailabilityChange(avail, { at: '2026-02-01T10:00:00Z', supplierId: S1, date: '2026-03-10', status: 'LIMITED', capacity: 2, note: 'one crew' });
  avail = appendAvailabilityChange(avail, { at: '2026-02-01T10:00:00Z', supplierId: S1, date: '2026-04-01', status: 'BLOCKED', note: 'off' });
  avail = appendAvailabilityChange(avail, { at: '2026-02-01T10:00:00Z', supplierId: S2, date: '2026-03-05', status: 'OPEN', note: 'other supplier' });

  let comms: CommsStore = openThread(Object.freeze([]), {
    at: '2026-03-02T10:00:00Z',
    threadId: 'TH-S1',
    supplierId: S1,
    from: 'DESK',
    subject: 'BK-100 shift',
    body: 'Timing confirmed?',
  });
  comms = appendCommsMessage(comms, {
    at: '2026-03-02T10:30:00Z',
    threadId: 'TH-S1',
    supplierId: S1,
    from: 'SUPPLIER',
    body: 'Confirmed.',
  });

  return { eng, avail, comms };
}

check('report folds anchors, releases, fees, checklist, availability, comms', () => {
  const { eng, avail, comms } = fixtureStores();
  const r = buildSupplierReport(fixtureLedger(), eng, avail, comms, S1);
  assert(r.supplierId === S1, 'supplierId wrong');
  assert(r.totals.orders === 2, `orders ${r.totals.orders}`);
  const bk100 = r.orders.find((o) => o.bookingId === 'BK-100');
  assert(!!bk100, 'BK-100 row missing');
  assert(bk100!.anchorsRecorded.join(',') === 'SHIFT_END,ALL_SHIFTS_DONE_COMPLETE_BACKUP', 'anchors wrong');
  assert(bk100!.releasedPkr === 50000, `released ${bk100!.releasedPkr}`);
  assert(bk100!.stipulatedFeesPkr === 15000, `fees ${bk100!.stipulatedFeesPkr}`);
  assert(bk100!.acknowledged && bk100!.shiftLogged && bk100!.completionConfirmed, 'checklist wrong');
  assert(bk100!.outstanding.length === 0, 'BK-100 must be fully cleared');
  const bk101 = r.orders.find((o) => o.bookingId === 'BK-101');
  assert(!!bk101, 'engagement-only booking must still appear (order book)');
  assert(bk101!.releasedPkr === 0 && bk101!.outstanding.length === 2, 'BK-101 row wrong');
  assert(r.totals.anchorsRecorded === 2, 'total anchors wrong');
  assert(r.totals.releasedPkr === 50000, 'total released wrong');
  assert(r.totals.stipulatedFeesPkr === 15000, 'total fees wrong');
  assert(r.totals.outstandingActions === 2, 'total outstanding wrong');
  assert(r.availability.trackedMonths.join(',') === '2026-03,2026-04', 'tracked months wrong');
  assert(r.availability.openDays === 1 && r.availability.limitedDays === 1 && r.availability.blockedDays === 1, 'availability day counts wrong');
  assert(r.comms.threads === 1 && r.comms.awaitingDesk === 1, 'comms summary wrong');
  assert(r.comms.lastMessageAt === '2026-03-02T10:30:00Z', 'comms lastMessageAt wrong');
});

check('per-supplier isolation: S2 sees only its own truth', () => {
  const { eng, avail, comms } = fixtureStores();
  const r = buildSupplierReport(fixtureLedger(), eng, avail, comms, S2);
  assert(r.totals.orders === 1 && r.orders[0].bookingId === 'BK-200', 'S2 orders wrong');
  assert(r.orders[0].releasedPkr === 999999, 'S2 release wrong');
  assert(r.orders[0].acknowledged === false, 'S2 must not inherit S1 checklist');
  assert(r.availability.openDays === 1 && r.availability.limitedDays === 0 && r.availability.blockedDays === 0, 'S2 availability wrong');
  assert(r.comms.threads === 0 && r.comms.lastMessageAt === null, 'S2 comms wrong');
});

console.log(`\n=== wave4-supplier verification: ${passed} passed, ${failed.length} failed ===`);
if (failed.length > 0) {
  console.log(`Failed checks:\n - ${failed.join('\n - ')}`);
  process.exitCode = 1;
}
