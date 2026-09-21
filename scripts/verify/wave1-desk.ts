/**
 * Wave 1 DESK rows verification — runnable assertion script (DESK rails).
 *
 * Run via: npm.cmd run verify:desk
 * (esbuild-bundled to CJS with RELATIVE imports, then executed by node.)
 *
 * Asserts, per W1-desk-readiness.md verification columns + Spec v3
 * (as amended by operator law C-16):
 *  1. DESK-001 — day-table schema round-trip; portions survive; G4
 *     (women-only exists ONLY at portion level).
 *  2. DESK-002 — milestone protection ladder, RECEIVED-SIDE machine (operator law C-16):
 *     25/(25+fees)/70/90/100; no stage reachable out of order; failure path
 *     reachable only pre-T-14 (RESERVED/SECURED); quote + fee recording.
 *  3. DESK-004 (MI3) — platform cut fires exactly at T-14, never earlier;
 *     spread math per G1; cut recorded once in the ledger.
 *  4. DESK-003 (MI4/MI1) — supplier gates 35/35/20/10 with evidence anchors;
 *     gates cannot be skipped or reordered (throws); desk-discretion release
 *     is a ledger entry, not auto-pay (R-08).
 *  5. DESK-005 (MI5/G8) — cancellation law: all four branches incl.
 *     stipulated supplier-fee retention (C-16) and net-of-sunk-costs credit;
 *     refund + retained === collected closure.
 *  6. DESK-001 — ledger append-only (frozen, monotonic seq, immutable append).
 *  7. DESK-010 (G9) — SLA windows across business hours; deputy response
 *     counts; breach surfaces in report.
 *  8. DESK-009 (MI1) — loyalty view reconciles to ledger totals to the rupee.
 *  9. DESK-006 (B3) — continuity kit: one-pass cold read; continuity-never-
 *     compensation; no compensation calculation anywhere.
 * 10. DESK-007/DESK-008/OPS-001 — placeholder-safe consumption points (R-15).
 */
import {
  EventDayTableSchema,
  deserializeDayTable,
  makeDayRow,
  makeDayTable,
  makePortion,
  parseDayTable,
  serializeDayTable,
} from '../../src/lib/desk/dayTable';
import {
  appendBookingRow,
  appendEntry,
  createBookingRows,
  createLedger,
} from '../../src/lib/desk/ledger';
import {
  CLIENT_MILESTONE_STAGES,
  CLIENT_STAGE_CUMULATIVE_PERCENT,
  CLIENT_STAGE_TRANCHE_PERCENT,
  assertStageAdvance,
  computePlatformCutPkr,
  cumulativeTargetPkr,
  milestoneCollectionEntry,
  milestoneStateForBooking,
  evaluatePlatformCutAlarm,
  platformCutEntry,
  quoteUpdateEntry,
  stageChangeEntry,
  supplierFeeStipulationEntry,
  tMinus14Iso,
} from '../../src/lib/desk/milestoneLadder';
import {
  SUPPLIER_GATE_TRANCHES,
  assertGateAdvance,
  assertGateRelease,
  recordShiftEndDistribution,
  supplierPayoutStateForBooking,
} from '../../src/lib/desk/payouts';
import {
  SUPPLIER_FEE_NOTE,
  computeCancellationOutcome,
  creditFromForfeited,
  seventyPercentPoolPkr,
} from '../../src/lib/desk/cancellation';
import {
  buildSlaReport,
  evaluateSla,
} from '../../src/lib/desk/slaTracker';
import {
  buildFamilyChainView,
  reconcileLoyaltyView,
  referralEntry,
} from '../../src/lib/desk/loyaltyView';
import { buildContinuityKit } from '../../src/lib/desk/continuityKit';
import {
  BOOKING_FEE_MATRIX,
  DESK_DEPUTY,
  COLLECTION_ACCOUNT,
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

console.log('\n[1] DESK-001 — day-table schema (§3.1) + G4 portion semantics');

const weddingTable = makeDayTable(
  'WEDDING_ARC',
  [
    makeDayRow('2026-03-20', {
      label: 'mehndi',
      venue: 'Family courtyard',
      city: 'Sialkot',
      portions: [makePortion('daytime women gathering', { womenOnlyDesired: true }), makePortion('evening dinner')],
    }),
    makeDayRow('2026-03-21', { label: 'baraat', portions: [makePortion('ceremony', { timeRange: '16:00-23:00' })] }),
  ],
  { contextBrief: 'Conservative family; natural light preferred.', adjacentFamilyEvents: "Cousin's nikkah next year" },
);

check('day-table parses with full umbrella incl. Dignitas-channel occasions', () => {
  const atelier = parseDayTable({ occasion: 'ATELIER_STUDIO', days: [{ date: '2026-04-02', portions: [] }] });
  const encounters = parseDayTable({ occasion: 'MICRO_EVENT_ENCOUNTERS', days: [{ date: '2026-04-03', portions: [] }] });
  assert(atelier.occasion === 'ATELIER_STUDIO' && encounters.occasion === 'MICRO_EVENT_ENCOUNTERS', 'umbrella union incomplete');
});

check('portions survive serialize/deserialize round-trip (DESK-001)', () => {
  const json = serializeDayTable(weddingTable);
  const back = deserializeDayTable(json);
  assert(JSON.stringify(back) === JSON.stringify(weddingTable), 'round-trip changed the payload');
  assert(back.days[0].portions[0].womenOnlyDesired === true, 'portion flag lost');
  assert(!('womenOnlyDesired' in back.days[0].portions[1]), 'absent flag must stay absent (no constraint)');
});

check('thin 2-minute brief is a valid submission (§3.1 all detail optional)', () => {
  const thin = parseDayTable({ occasion: 'OTHER', days: [{ date: '2026-05-01', portions: [] }] });
  assert(thin.days.length === 1, 'thin brief rejected');
});

check('G4: no event-level or day-level women-only toggle anywhere', () => {
  assertThrows(() => parseDayTable({ ...weddingTable, womenOnlyDesired: true }), 'recognized key');
  const dayLevel = parseDayTable(JSON.parse(JSON.stringify(weddingTable)));
  assertThrows(
    () => EventDayTableSchema.parse({ ...dayLevel, days: [{ ...dayLevel.days[0], womenOnlyDesired: true }, ...dayLevel.days.slice(1)] }),
    'recognized key',
  );
});

console.log('\n[2] DESK-002 — client milestone protection ladder (received-side machine, operator law C-16)');

check('stage constants: RESERVED → SECURED → FUNDED_70 → PRODUCTION_PAID → ACCEPTED', () => {
  assert(
    CLIENT_MILESTONE_STAGES.join(' → ') === 'RESERVED → SECURED → FUNDED_70 → PRODUCTION_PAID → ACCEPTED',
    `stage order: ${CLIENT_MILESTONE_STAGES.join(' → ')}`,
  );
  assert(CLIENT_STAGE_TRANCHE_PERCENT.RESERVED === 25, 'RESERVED must be 25%');
  assert(CLIENT_STAGE_CUMULATIVE_PERCENT.FUNDED_70 === 70, 'FUNDED_70 must be 70% cumulative');
  assert(CLIENT_STAGE_CUMULATIVE_PERCENT.PRODUCTION_PAID === 90, 'PRODUCTION_PAID must be 90% cumulative');
  assert(CLIENT_STAGE_CUMULATIVE_PERCENT.ACCEPTED === 100, 'ACCEPTED closes at 100% = full invoice (C-16)');
});

check('cumulative targets on a PKR 200,000 quote with PKR 15,000 stipulated fees', () => {
  assert(cumulativeTargetPkr('RESERVED', 200000) === 50000, '25% of 200k = 50k');
  assert(cumulativeTargetPkr('SECURED', 200000, 15000) === 65000, 'SECURED = 25% + stipulated fees = 50k + 15k');
  assert(cumulativeTargetPkr('FUNDED_70', 200000, 15000) === 140000, 'fees sit INSIDE the 70% pool: still 140k');
  assert(cumulativeTargetPkr('PRODUCTION_PAID', 200000) === 180000, '90% of 200k = 180k');
  assert(cumulativeTargetPkr('ACCEPTED', 200000) === 200000, 'at 100 you are at 100% invoice (C-16)');
});

check('no stage reachable out of order (skip SECURED, reorder, post-70 failure all throw)', () => {
  assertThrows(() => assertStageAdvance('RESERVED', 'FUNDED_70'));
  assertThrows(() => assertStageAdvance('RESERVED', 'PRODUCTION_PAID'));
  assertThrows(() => assertStageAdvance('FUNDED_70', 'T14_MISSED')); // 70% is due BY T-14 — no failure branch after it
  assertThrows(() => assertStageAdvance('PRODUCTION_PAID', 'FUNDED_70'));
  assertThrows(() => assertStageAdvance('ACCEPTED', 'PRODUCTION_PAID'));
});

check('failure path reachable ONLY pre-T-14 (RESERVED/SECURED) + grace recovery', () => {
  assertStageAdvance('RESERVED', 'T14_MISSED');
  assertStageAdvance('SECURED', 'T14_MISSED');
  assertStageAdvance('T14_MISSED', 'GRACE_72H');
  assertStageAdvance('GRACE_72H', 'CREW_RELEASED');
  assertStageAdvance('GRACE_72H', 'FUNDED_70'); // paid within ~72h grace (§1.1 missed T-14)
  assertThrows(() => assertStageAdvance('CREW_RELEASED', 'ACCEPTED'));
});

check('C-16 recording: updated quote + stipulated fees fold into the read model', () => {
  let ledger = createLedger();
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'B-C16', updatedQuotePkr: 200000, at: '2026-03-05T09:00:00Z' }));
  ledger = appendEntry(ledger, supplierFeeStipulationEntry({ bookingId: 'B-C16', supplierId: 'SUP-A', feePkr: 10000, at: '2026-03-05T09:05:00Z' }));
  ledger = appendEntry(ledger, supplierFeeStipulationEntry({ bookingId: 'B-C16', supplierId: 'SUP-B', feePkr: 5000, at: '2026-03-05T09:06:00Z' }));
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'B-C16', stage: 'RESERVED', amountPkr: 50000, at: '2026-03-01T10:00:00Z' }));
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'B-C16', stage: 'SECURED', amountPkr: 65000, at: '2026-03-06T10:00:00Z' }));
  const state = milestoneStateForBooking(ledger, 'B-C16');
  assert(state.stage === 'SECURED', `stage ${state.stage}`);
  assert(state.collectedPkr === 115000, `collected 50k + 65k = 115k, got ${state.collectedPkr}`);
  assert(state.stipulatedFeesPkr === 15000, `fees 10k + 5k = 15k, got ${state.stipulatedFeesPkr}`);
  assert(state.updatedQuotePkr === 200000, `quote in force 200k, got ${state.updatedQuotePkr}`);
  assertThrows(
    () => supplierFeeStipulationEntry({ bookingId: 'B-C16', supplierId: 'SUP-C', feePkr: 0, at: '2026-03-05T09:07:00Z' }),
    'positive',
  );
});

console.log('\n[3] DESK-004 (MI3) — platform cut at T-14, spread accounting (G1)');

check('T-14 = first event date minus 14 calendar days', () => {
  assert(tMinus14Iso('2026-03-20') === '2026-03-06', `expected 2026-03-06, got ${tMinus14Iso('2026-03-20')}`);
});

check('alarm fires exactly at T-14; never earlier (MI3)', () => {
  const before = evaluatePlatformCutAlarm({ deskTodayIso: '2026-03-05', firstEventDate: '2026-03-20', platformCutTaken: false });
  assert(before.phase === 'BEFORE_T14' && before.alarm === false, 'alarm fired before T-14');
  const at = evaluatePlatformCutAlarm({ deskTodayIso: '2026-03-06', firstEventDate: '2026-03-20', platformCutTaken: false });
  assert(at.phase === 'DUE_AT_T14' && at.alarm === true, 'alarm must fire on T-14');
  const after = evaluatePlatformCutAlarm({ deskTodayIso: '2026-03-13', firstEventDate: '2026-03-20', platformCutTaken: false });
  assert(after.phase === 'OVERDUE' && after.alarm === true, 'untaken cut stays due');
  const done = evaluatePlatformCutAlarm({ deskTodayIso: '2026-03-13', firstEventDate: '2026-03-20', platformCutTaken: true });
  assert(done.alarm === false, 'taken cut must not re-alarm');
});

check('platform cut = spread; quote must exceed supply side (G1); cut recorded once with T-14 proof', () => {
  assert(computePlatformCutPkr(200000, 150000) === 50000, 'spread math');
  assertThrows(() => computePlatformCutPkr(150000, 150000), 'G1');
  const entry = platformCutEntry({ bookingId: 'B-G1', t14Iso: '2026-03-06', amountPkr: 50000, at: '2026-03-06T10:00:00Z' });
  assert((entry.note ?? '').includes('2026-03-06'), 'log must prove T-14 timing');
});

console.log('\n[4] DESK-003 (MI4/MI1) — supplier payout gates + R-08 record-only');

check('gate order cannot be skipped or reordered (throws)', () => {
  assertThrows(() => assertGateAdvance('BOOKED', 'DATA_WITH_GUILD'), 'order violation');
  assertThrows(() => assertGateAdvance('SHIFT_END', 'BOOKED'), 'order violation');
  assertThrows(() => assertGateAdvance('DATA_WITH_GUILD', 'FINAL_HANDOVER_CONFIRMED'), 'order violation');
});

check('release requires the gate evidence anchor (§5.5, R-11)', () => {
  assertThrows(
    () =>
      assertGateRelease({
        fromGate: 'BOOKED',
        toGate: 'SHIFT_END',
        evidence: [],
        bookingId: 'B-G1',
        supplierId: 'SUP-A',
        supplierContractPkr: 150000,
        at: '2026-03-21T21:00:00Z',
      }),
    'SHIFT_LOG',
  );
});

check('G1 supplier closure: 35+35+20+10 = 100 recorded through the machine', () => {
  let ledger = createLedger();
  const walk: Array<{ from: 'BOOKED' | 'SHIFT_END' | 'DATA_WITH_GUILD' | 'ALL_SHIFTS_DONE_COMPLETE_BACKUP'; to: 'SHIFT_END' | 'DATA_WITH_GUILD' | 'ALL_SHIFTS_DONE_COMPLETE_BACKUP' | 'FINAL_HANDOVER_CONFIRMED'; evidence: string[] }> = [
    { from: 'BOOKED', to: 'SHIFT_END', evidence: ['SHIFT_LOG'] },
    { from: 'SHIFT_END', to: 'DATA_WITH_GUILD', evidence: ['GUILD_DATA_RECEIPT'] },
    { from: 'DATA_WITH_GUILD', to: 'ALL_SHIFTS_DONE_COMPLETE_BACKUP', evidence: ['ALL_SHIFTS_DONE', 'COMPLETE_BACKUP_REDUNDANT_CUSTODY'] },
    { from: 'ALL_SHIFTS_DONE_COMPLETE_BACKUP', to: 'FINAL_HANDOVER_CONFIRMED', evidence: ['HANDOVER_CONFIRMATION'] },
  ];
  for (const step of walk) {
    const release = assertGateRelease({
      fromGate: step.from,
      toGate: step.to,
      evidence: step.evidence,
      bookingId: 'B-G1',
      supplierId: 'SUP-A',
      supplierContractPkr: 150000,
      at: '2026-04-01T10:00:00Z',
    });
    ledger = appendEntry(ledger, release.entry);
  }
  const state = supplierPayoutStateForBooking(ledger, 'B-G1', 'SUP-A');
  assert(state.gate === 'FINAL_HANDOVER_CONFIRMED', `gate walk ended at ${state.gate}`);
  assert(state.releasedPkr === 150000, `35+35+20+10 of 150k must be 150k, got ${state.releasedPkr}`);
  assert(SUPPLIER_GATE_TRANCHES.SHIFT_END + SUPPLIER_GATE_TRANCHES.DATA_WITH_GUILD + SUPPLIER_GATE_TRANCHES.ALL_SHIFTS_DONE_COMPLETE_BACKUP + SUPPLIER_GATE_TRANCHES.FINAL_HANDOVER_CONFIRMED === 100, 'G1 percentages');
});

check('desk-discretion 35% distribution is a ledger entry, not auto-pay (R-08)', () => {
  const entry = recordShiftEndDistribution({
    bookingId: 'B-G1',
    supplierId: 'SUP-A',
    allocations: [{ dayDate: '2026-03-20', amountPkr: 30000 }, { dayDate: '2026-03-21', amountPkr: 22500 }],
    portionTotalPkr: 52500,
    at: '2026-03-22T09:00:00Z',
  });
  assert(entry.kind === 'DESK_DISTRIBUTION' && entry.amountPkr === 52500, 'distribution entry');
  assertThrows(
    () =>
      recordShiftEndDistribution({
        bookingId: 'B-G1',
        supplierId: 'SUP-A',
        allocations: [{ dayDate: '2026-03-20', amountPkr: 30000 }],
        portionTotalPkr: 52500,
        at: '2026-03-22T09:00:00Z',
      }),
    'sum exactly',
  );
});

console.log('\n[5] DESK-005 (MI5/G8) — cancellation law, §1.4 verbatim + C-16 fee law');

check('branch 1 — ≤48h: 100% full refund (no fee note when no fees stipulated)', () => {
  const out = computeCancellationOutcome({
    bookingPaymentAt: '2026-03-01T10:00:00Z',
    t14Iso: '2026-04-06', // first event 2026-04-20
    cancelledAt: '2026-03-03T09:59:00Z',
    quoteInForcePkr: 200000,
    collectedPkr: 50000,
    initialDepositPkr: 50000,
    receiptedSunkCostsPkr: 0,
    supplierFeesPkr: 0,
  });
  assert(out.window === 'WITHIN_48H', `window ${out.window}`);
  assert(out.refundPkr === 50000 && out.retainedPkr === 0 && out.creditPkr === 0, '100% refund expected');
  assert(out.checklist[0].startsWith('≤ 48h'), 'checklist must quote the law');
  assert(!out.checklist.some((l) => l === SUPPLIER_FEE_NOTE), 'no fee note without stipulated fees');
});

check('branch 1 edge — exactly 48h is still ≤48h', () => {
  const out = computeCancellationOutcome({
    bookingPaymentAt: '2026-03-01T10:00:00Z',
    t14Iso: '2026-04-06',
    cancelledAt: '2026-03-03T10:00:00Z',
    quoteInForcePkr: 200000,
    collectedPkr: 50000,
    initialDepositPkr: 50000,
    receiptedSunkCostsPkr: 0,
    supplierFeesPkr: 0,
  });
  assert(out.window === 'WITHIN_48H', '≤ 48h must be inclusive');
});

check('branch 2 — 48h→T-14 with C-16 fees: retain 50% of initial + fees in full', () => {
  const out = computeCancellationOutcome({
    bookingPaymentAt: '2026-03-01T10:00:00Z',
    t14Iso: '2026-04-06',
    cancelledAt: '2026-03-20T10:00:00Z',
    quoteInForcePkr: 200000,
    collectedPkr: 140000,
    initialDepositPkr: 50000,
    receiptedSunkCostsPkr: 20000, // 5k studio labor + 15k stipulated fees (C-16: fees are receipted sunk costs)
    supplierFeesPkr: 15000,
  });
  assert(out.window === 'AFTER_48H_BEFORE_T14', `window ${out.window}`);
  assert(out.retainedPkr === 40000, `retained = 25k initial + 15k fees = 40k, got ${out.retainedPkr}`);
  assert(out.refundPkr === 100000, `refund = 140k − 40k = 100k, got ${out.refundPkr}`);
  assert(out.refundPkr + out.retainedPkr === 140000, 'closure: refund + retained === collected');
  assert(out.creditIssued && out.creditPkr === 10000, `credit = 50% of (40k − 20k sunk incl. fees) = 10k, got ${out.creditPkr}`);
  assert(out.creditTransferable === true, 'credit must be transferable (§1.4)');
  assert(out.checklist.some((l) => l === SUPPLIER_FEE_NOTE), 'checklist must state the fee law when fees exist');
});

check('branch 3 — inside T-14 on the UPDATED quote: fees sit inside the 70% pool', () => {
  assert(seventyPercentPoolPkr(220000) === 154000, '70% of the quote in force (updated quote, C-16)');
  const out = computeCancellationOutcome({
    bookingPaymentAt: '2026-03-01T10:00:00Z',
    t14Iso: '2026-04-06',
    cancelledAt: '2026-04-10T10:00:00Z',
    quoteInForcePkr: 220000,
    collectedPkr: 180000,
    initialDepositPkr: 50000,
    receiptedSunkCostsPkr: 20000,
    supplierFeesPkr: 15000,
  });
  assert(out.window === 'INSIDE_T14', `window ${out.window}`);
  assert(out.refundPkr === 26000, `refund = 180k − 154k = 26k, got ${out.refundPkr}`);
  assert(out.retainedPkr === 154000, '70% pool retained to clear committed costs (fees inside it)');
  assert(out.creditPkr === 67000, `credit = 50% of (154k − 20k sunk) = 67k, got ${out.creditPkr}`);
});

check('branch 4 — credit net of receipted sunk costs; sunk consuming the pool → no credit', () => {
  const zeroSunk = creditFromForfeited(25000, 0);
  assert(zeroSunk.creditIssued && zeroSunk.creditPkr === 12500, '50% of face with no sunk costs');
  const consumed = creditFromForfeited(25000, 25000);
  assert(!consumed.creditIssued && consumed.creditPkr === 0, 'sunk costs consuming the pool issue no credit (§1.4)');
  const overConsumed = creditFromForfeited(25000, 40000);
  assert(!overConsumed.creditIssued, 'over-consumed pool issues no credit');
});

console.log('\n[6] DESK-001 — ledger append-only (R-08: system records, desk dictates)');

check('append returns a NEW frozen ledger; seq strictly monotonic; originals untouched', () => {
  let ledger = createLedger();
  const first = milestoneCollectionEntry({ bookingId: 'B-L', stage: 'RESERVED', amountPkr: 50000, at: '2026-03-01T10:00:00Z' });
  const withFirst = appendEntry(ledger, first);
  const withSecond = appendEntry(withFirst, milestoneCollectionEntry({ bookingId: 'B-L', stage: 'FUNDED_70', amountPkr: 90000, at: '2026-03-06T10:00:00Z' }));
  assert(withFirst.entries.length === 1 && withSecond.entries.length === 2, 'append must not mutate prior ledger');
  assert(ledger.entries.length === 0, 'root ledger stays empty');
  assert(withSecond.entries[0].seq === 1 && withSecond.entries[1].seq === 2, 'monotonic seq');
  assert(Object.isFrozen(withSecond.entries) && Object.isFrozen(withSecond.entries[0]), 'entries and array frozen');
  let pushThrew = false;
  try {
    (withSecond.entries as unknown as unknown[]).push({});
  } catch {
    pushThrew = true;
  }
  assert(pushThrew || withSecond.entries.length === 2, 'append-only violated');
});

check('ledger rejects bad entries: caller-supplied seq, negative amounts, missing at', () => {
  const ledger = createLedger();
  assertThrows(
    () => appendEntry(ledger, { ...milestoneCollectionEntry({ bookingId: 'B-L', stage: 'RESERVED', amountPkr: 1, at: '2026-03-01T10:00:00Z' }), seq: 9 } as never),
    'seq',
  );
  assertThrows(
    () => appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'B-L', stage: 'RESERVED', amountPkr: -5, at: '2026-03-01T10:00:00Z' })),
    'non-negative',
  );
  assertThrows(
    () => appendEntry(ledger, { kind: 'CLIENT_MILESTONE_COLLECTION', clientStage: 'RESERVED', amountPkr: 5, recordedBy: 'DESK' } as never),
    'at',
  );
});

check('stage read model folds ledger truth (milestone protection state is never memory-dependent, §3.2)', () => {
  let ledger = createLedger();
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'B-L', stage: 'RESERVED', amountPkr: 50000, at: '2026-03-01T10:00:00Z' }));
  ledger = appendEntry(ledger, stageChangeEntry({ bookingId: 'B-L', from: 'RESERVED', to: 'T14_MISSED', at: '2026-03-07T00:00:00Z' }));
  const state = milestoneStateForBooking(ledger, 'B-L');
  assert(state.stage === 'T14_MISSED' && state.collectedPkr === 50000, `read model ${state.stage}/${state.collectedPkr}`);
});

console.log('\n[7] DESK-010 (G9) — SLA windows (§4.3: 2h within business hours)');

const BH = { openMinute: 10 * 60, closeMinute: 19 * 60 };

check('deadline = inbound + 2 business hours', () => {
  const sameDay = evaluateSla({ inboundAt: '2026-06-01T10:00:00Z', nowIso: '2026-06-01T11:00:00Z', businessHours: BH });
  assert(sameDay.deadlineAt.startsWith('2026-06-01T12:00'), `10:00 → 12:00, got ${sameDay.deadlineAt}`);
  const crossed = evaluateSla({ inboundAt: '2026-06-01T18:00:00Z', nowIso: '2026-06-01T18:30:00Z', businessHours: BH });
  assert(crossed.deadlineAt.startsWith('2026-06-02T11:00'), `18:00 + 1h today + 1h tomorrow = 11:00 next day, got ${crossed.deadlineAt}`);
  const afterHours = evaluateSla({ inboundAt: '2026-06-01T20:00:00Z', nowIso: '2026-06-01T21:00:00Z', businessHours: BH });
  assert(afterHours.deadlineAt.startsWith('2026-06-02T12:00'), `after close → clock starts next open, got ${afterHours.deadlineAt}`);
});

check('states: responded-within, pending-within, breached; deputy response counts (G9)', () => {
  const deputy = evaluateSla({ inboundAt: '2026-06-01T10:00:00Z', outboundAt: '2026-06-01T11:30:00Z', respondedBy: 'DEPUTY', nowIso: '2026-06-01T12:00:00Z', businessHours: BH });
  assert(deputy.state === 'RESPONDED' && deputy.respondedWithinWindow === true, 'deputy keeps the SLA alive');
  const pending = evaluateSla({ inboundAt: '2026-06-01T10:00:00Z', nowIso: '2026-06-01T11:59:00Z', businessHours: BH });
  assert(pending.state === 'WITHIN_WINDOW', 'pending within window');
  const breached = evaluateSla({ inboundAt: '2026-06-01T10:00:00Z', nowIso: '2026-06-01T12:01:00Z', businessHours: BH });
  assert(breached.state === 'BREACHED', 'past deadline without response = breach');
  const late = evaluateSla({ inboundAt: '2026-06-01T10:00:00Z', outboundAt: '2026-06-01T12:30:00Z', nowIso: '2026-06-01T13:00:00Z', businessHours: BH });
  assert(late.state === 'BREACHED', 'late response is a breach');
});

check('breach surfaces in the report (DESK-010 verification)', () => {
  const report = buildSlaReport(
    [
      { inboundAt: '2026-06-01T10:00:00Z', outboundAt: '2026-06-01T11:00:00Z' },
      { inboundAt: '2026-06-01T10:00:00Z' },
    ],
    '2026-06-01T12:30:00Z',
    BH,
  );
  assert(report.responded.length === 1 && report.breached.length === 1 && report.pending.length === 0, 'report buckets');
});

console.log('\n[8] DESK-009 (MI1) — family-chain loyalty view reconciles to the rupee');

check('view folds §3.5 chains from ledger; reconciliation drift = 0', () => {
  let ledger = createLedger();
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'B1', familyId: 'FAM-1', stage: 'RESERVED', amountPkr: 50000, at: '2026-03-01T10:00:00Z' }));
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'B2', familyId: 'FAM-2', stage: 'RESERVED', amountPkr: 80000, at: '2026-03-02T10:00:00Z' }));
  ledger = appendEntry(ledger, {
    at: '2026-03-02T10:05:00Z', kind: 'FAMILY_CHAIN_EVENT', familyId: 'FAM-1', bookingId: 'B1', chainEvent: 'BOOKING_TAGGED', note: 'B1 tagged to FAM-1', recordedBy: 'DESK',
  });
  ledger = appendEntry(ledger, referralEntry({ familyId: 'FAM-1', toFamilyId: 'FAM-2', at: '2026-03-02T10:06:00Z' }));
  ledger = appendEntry(ledger, { at: '2026-03-02T10:07:00Z', kind: 'FAMILY_CHAIN_EVENT', familyId: 'FAM-1', chainEvent: 'SEED', note: "Cousin's nikkah next year", recordedBy: 'DESK' });
  ledger = appendEntry(ledger, { at: '2026-03-02T10:08:00Z', kind: 'FAMILY_CHAIN_EVENT', familyId: 'FAM-1', chainEvent: 'MILESTONE', note: 'MILESTONE: ENGAGEMENT reached', recordedBy: 'DESK' });
  ledger = appendEntry(ledger, { at: '2026-04-01T10:00:00Z', kind: 'CREDIT_ISSUED', familyId: 'FAM-1', chainEvent: 'REFERRAL_CREDIT', amountPkr: 5000, note: 'desk-discretionary referral credit (§1.7.5)', recordedBy: 'DESK' });
  ledger = appendEntry(ledger, { at: '2026-04-01T10:01:00Z', kind: 'CREDIT_ISSUED', familyId: 'FAM-1', chainEvent: 'VAULT_REWARD', amountPkr: 2000, note: 'Vault-class reward (Dignitas-margin funded, §1.7.5)', recordedBy: 'DESK' });
  ledger = appendEntry(ledger, { at: '2026-04-01T10:02:00Z', kind: 'CREDIT_ISSUED', familyId: 'FAM-2', amountPkr: 3000, note: 'cancellation credit, transferable (§1.4)', recordedBy: 'DESK' });

  const view = buildFamilyChainView(ledger);
  const fam1 = view.families.find((f) => f.familyId === 'FAM-1');
  const fam2 = view.families.find((f) => f.familyId === 'FAM-2');
  assert(!!fam1 && !!fam2, 'both families present');
  assert(fam1!.milestoneCollectedPkr === 50000 && fam2!.milestoneCollectedPkr === 80000, 'milestone protection folded per family');
  assert(fam1!.referralCreditPkr === 5000 && fam1!.vaultRewardPkr === 2000, 'chain-position rewards');
  assert(fam1!.referralEdgesOut.length === 1 && fam1!.referralEdgesOut[0].toFamilyId === 'FAM-2', 'referral edge (§3.5)');
  assert(fam1!.seeds.length === 1, 'seed folded');
  assert(fam1!.milestonesFired.includes('ENGAGEMENT') && fam1!.nextMilestone === 'WEDDING', 'milestone horizon (§1.7.2)');
  assert(fam2!.nextMilestone === 'ENGAGEMENT' && fam2!.cancellationCreditPkr === 3000, 'next horizon + cancellation credit');
  const rec = reconcileLoyaltyView(view, ledger);
  assert(rec.reconciled && rec.driftPkr === 0, `view must reconcile to the rupee, drift ${rec.driftPkr}`);
});

console.log('\n[9] DESK-006 (B3) — continuity kit: cold read, continuity-never-compensation');

check('kit exports briefs/schedules/shot lists/vendor contacts + ledger state in one pass', () => {
  let ledger = createLedger();
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'B1', familyId: 'FAM-1', stage: 'RESERVED', amountPkr: 50000, at: '2026-03-01T10:00:00Z' }));
  ledger = appendEntry(
    ledger,
    assertGateRelease({ fromGate: 'BOOKED', toGate: 'SHIFT_END', evidence: ['SHIFT_LOG'], bookingId: 'B1', supplierId: 'SUP-A', supplierContractPkr: 150000, at: '2026-03-21T21:00:00Z' }).entry,
  );
  let rows = createBookingRows();
  rows = appendBookingRow(rows, {
    bookingId: 'B1',
    createdAt: '2026-03-01T09:00:00Z',
    familyId: 'FAM-1',
    supplierIds: ['SUP-A'],
    event: weddingTable,
  });
  const kit = buildContinuityKit({
    bookings: rows,
    ledger,
    vendorContacts: [{ supplierId: 'SUP-A', displayName: 'Sialkot Still & Motion', role: 'lead crew', phone: '923275324081', city: 'Sialkot' }],
    shotListsByBooking: { B1: ['couple portraits at golden hour', 'heirloom print selects'] },
    generatedAt: '2026-03-05T08:00:00Z',
  });
  const snap = kit.bookings[0];
  assert(snap.bookingId === 'B1' && snap.dayTable.days.length === 2, 'briefs + schedules present');
  assert(snap.dayTable.days[0].portions[0].womenOnlyDesired === true, 'portion-level flag carried into kit');
  assert(snap.shotLists.length === 2, 'shot lists present');
  assert(snap.vendorContacts[0].displayName === 'Sialkot Still & Motion', 'vendor contacts present');
  assert(snap.milestone protection.stage === 'RESERVED' && snap.milestone protection.collectedPkr === 50000, 'milestone protection state folded');
  assert(snap.payouts[0].gate === 'SHIFT_END' && snap.payouts[0].releasedPkr === 52500, 'payout state folded');
  assert(kit.basis === 'CONTINUITY-NOT-COMPENSATION', 'B3: takeover is continuity-never-compensation');
  assert(!('compensationPkr' in snap) && !('compensation' in snap), 'no compensation calculation anywhere');
});

check('DESK-007: deputy present + NOT-a-guarantee-of-compensation statement', () => {
  const kit = buildContinuityKit({ bookings: createBookingRows(), ledger: createLedger(), vendorContacts: [], generatedAt: '2026-03-05T08:00:00Z' });
  assert(kit.deputy.name === DESK_DEPUTY.name, 'kit deputy reads the config slot (R-27 sample fill)');
  assert(kit.deputy.name.length > 0 && kit.deputy.name !== 'PENDING-DESK-FILL', 'deputy slot sample-filled per R-27');
  assert(kit.deputy.compensationNote.includes('NOT a guarantee of compensation'), 'required kit statement');
  assert(kit.deputy.authority.includes('Payouts and acceptance decisions stay with Alveena'), 'deputy limits per §3.2');
});

console.log('\n[10] DESK-007 / DESK-008 / OPS-001 — sample-filled consumption points (R-27; was R-15 placeholder)');

check('OPS-001: ledger-visible milestone protection account slot sample-filled (R-27)', () => {
  assert(COLLECTION_ACCOUNT.ref !== 'PENDING-DESK-FILL', 'milestone protection account ref no longer placeholder');
  assert(COLLECTION_ACCOUNT.ref.length > 0, 'milestone protection ref sample-filled per R-27');
  assert(/R-27/.test(COLLECTION_ACCOUNT.note), 'note marks the fill as SAMPLE, not desk-confirmed (R-27 c4)');
});

check('DESK-008: booking-fee matrix structure locked, sample percent filled (R-27)', () => {
  assert(BOOKING_FEE_MATRIX.length >= 1, 'matrix exists');
  assert(BOOKING_FEE_MATRIX.every((t) => t.percent !== null && Number.isInteger(t.percent)), 'percent sample-filled per R-27');
  assert(BOOKING_FEE_MATRIX.every((t) => (t.percent as number) > 0 && (t.percent as number) < 100), 'fees are sane percentages');
  const percents = BOOKING_FEE_MATRIX.map((t) => t.percent as number);
  assert(percents.every((p, i) => i === 0 || p > percents[i - 1]), 'fee scales UP with coverage level (§1.5 structure)');
  assert(bookingFeeDisplay(null) === 'Confirmed by the desk with your quote', 'placeholder-safe display retained');
  assert(bookingFeeDisplay(5).includes('5%'), 'filled value renders through the same consumption point');
});

check('DESK-007 config sample matches kit contract (R-27)', () => {
  assert(DESK_DEPUTY.name !== 'PENDING-DESK-FILL' && DESK_DEPUTY.name.length > 0, 'deputy identity sample-filled per R-27');
});

// ---------------------------------------------------------------------------

console.log(`\n=== wave1-desk verification: ${passed} passed, ${failed.length} failed ===`);
if (failed.length > 0) {
  console.log(`Failed checks:\n - ${failed.join('\n - ')}`);
  process.exitCode = 1;
}
