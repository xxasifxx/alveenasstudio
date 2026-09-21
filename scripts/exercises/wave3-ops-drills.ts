/**
 * Wave-3 desk-operation drills (OPS-002…013) — operator-directed rehearsal
 * over the REAL engines. Run via: npm.cmd run exercise:ops
 * (esbuild-bundled to CJS with RELATIVE imports, then executed by node.)
 *
 * Per [W3-desk-operations.md]: each drill walks the scenario an operator
 * would run on day 1, logs the arithmetic/decisions, and asserts the
 * refusal branches the law requires. R-15 placeholders stay placeholders
 * (deputy identity, association partner data, milestone protection account ref).
 * OPS-014 (incident log template) and OPS-015 (handover pack) are
 * documented artifacts, not code drills.
 */
import {
  makeDayRow,
  makeDayTable,
  makePortion,
  parseDayTable,
} from '../../src/lib/desk/dayTable';
import {
  appendBookingRow,
  appendEntry,
  createBookingRows,
  createLedger,
} from '../../src/lib/desk/ledger';
import type { BookingLedgerRow, DeskLedger, LedgerEntryInput } from '../../src/lib/desk/ledger';
import {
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
  assertGateRelease,
  supplierPayoutStateForBooking,
} from '../../src/lib/desk/payouts';
import {
  computeCancellationOutcome,
  creditFromForfeited,
  seventyPercentPoolPkr,
} from '../../src/lib/desk/cancellation';
import { buildSlaReport, evaluateSla } from '../../src/lib/desk/slaTracker';
import { buildFamilyChainView, reconcileLoyaltyView, referralEntry } from '../../src/lib/desk/loyaltyView';
import { buildContinuityKit } from '../../src/lib/desk/continuityKit';
import {
  assertBookingCompleted,
  referralCreditIssuance,
  vaultRewardIssuance,
} from '../../src/lib/desk/loyaltyAccrual';
import { creditIssuedForFamily } from '../../src/lib/desk/loyaltyRedemption';
import { buildLoyaltyReport } from '../../src/lib/desk/loyaltyReport';
import { NETWORK_SAFE_OCCASIONS } from '../../src/lib/matcherSchema';
import { toDayTable } from '../../src/lib/whatsapp';
import type { OccasionCode } from '../../src/lib/desk/dayTable';
import {
  assertPremiumChannel,
  assertStandardChannel,
  isPremiumOccasion,
  PREMIUM_OCCASIONS,
} from '../../src/lib/desk/dignitasSeam';
import {
  ASSOCIATION_SETS,
  routeUnderfloorCity,
  type AssociationSet,
} from '../../src/data/associationSets';
import { routeBooking } from '../../src/lib/matcherRouting';
import { SUPPLIERS } from '../../src/data/suppliers';
import { fromLegacySupplier, parseSupplierRecord } from '../../src/lib/desk/supplierRecord';
import {
  applyConsentToRecord,
  captureSupplierConsent,
} from '../../src/lib/desk/supplierConsent';
import {
  assertWomenOnlyAssignment,
  flaggedWomenOnlyPortions,
  womenOnlyDrillEvidence,
  womenOnlyGateFor,
} from '../../src/lib/desk/womenOnlyAssignment';
import { payoutVisibilityForBooking } from '../../src/lib/talent/payoutVisibility';
import { anchorMomentEntry, assertGateReleaseFromLedger } from '../../src/lib/desk/payoutAnchors';

// ---------------------------------------------------------------------------
// Drill harness — operator-readable log
// ---------------------------------------------------------------------------

let passed = 0;
const failures: string[] = [];

function step(msg: string): void {
  console.log(`    · ${msg}`);
}

function drill(id: string, name: string, fn: () => void): void {
  console.log(`\n[DRILL ${id}] ${name}`);
  try {
    fn();
    passed++;
    console.log(`  PASS ${id}`);
  } catch (e) {
    failures.push(`${id}: ${(e as Error).message}`);
    console.log(`  FAIL ${id}: ${(e as Error).message}`);
  }
}

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

function assertThrows(fn: () => void, needle?: string): void {
  try {
    fn();
  } catch (err) {
    const msg = (err as Error).message;
    if (needle && !msg.includes(needle)) throw new Error(`threw, but wrong error: ${msg}`);
    step(`refused as required${needle ? ` (${needle})` : ''}`);
    return;
  }
  throw new Error('expected a refusal, got none');
}

function seedOf(slug: string) {
  const s = SUPPLIERS.find((x) => x.slug === slug);
  if (!s) throw new Error(`registry seed missing: ${slug}`);
  return s;
}

const PKR = (n: number) => `PKR ${n.toLocaleString('en-PK')}`;

// ---------------------------------------------------------------------------
// OPS-002 — Day-1 booking rehearsal on the ledger template (§7 ops, §3.1)
// ---------------------------------------------------------------------------

drill('OPS-002', 'Day-1 booking rehearsal — desk-first, thin brief to ledger template', () => {
  // 1. Client sends the thin 2-minute brief; intake accepts it as-is.
  const thin = parseDayTable({ occasion: 'OTHER', days: [{ date: '2026-05-01', portions: [] }] });
  assert(thin.days.length === 1, 'thin brief must be a valid submission');
  step('thin brief accepted (occasion OTHER, 1 day, no detail required)');

  // 2. Desk completes the brief on the call: wedding arc, mehndi + baraat.
  const table = makeDayTable('WEDDING_ARC', [
    makeDayRow('2026-05-01', { label: 'mehndi', city: 'Sialkot', portions: [makePortion('ladies mehndi', { womenOnlyDesired: true }), makePortion('dinner')] }),
    makeDayRow('2026-05-02', { label: 'baraat', city: 'Sialkot', portions: [makePortion('ceremony')] }),
  ], { contextBrief: 'Conservative family; natural light preferred.' });
  step('desk completes the brief: WEDDING_ARC, 2 days, portions incl. one flagged');

  // 3. Booking row + opening ledger entries.
  let rows = createBookingRows();
  rows = appendBookingRow(rows, {
    bookingId: 'OPS2-001',
    createdAt: '2026-03-01T09:00:00.000Z',
    familyId: 'family-rehman',
    supplierIds: ['studio-nur'],
    event: table,
  });
  let ledger = createLedger();
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'OPS2-001', updatedQuotePkr: 200000, at: '2026-03-01T09:05:00.000Z' }));
  ledger = appendEntry(ledger, supplierFeeStipulationEntry({ bookingId: 'OPS2-001', supplierId: 'studio-nur', feePkr: 15000, at: '2026-03-01T09:06:00.000Z' }));
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'OPS2-001', familyId: 'family-rehman', stage: 'RESERVED', amountPkr: 50000, at: '2026-03-01T10:00:00.000Z' }));
  const state = milestoneStateForBooking(ledger, 'OPS2-001');
  assert(state.stage === 'RESERVED' && state.collectedPkr === 50000, 'rehearsal booking opens RESERVED at 25%');
  assert(state.updatedQuotePkr === 200000 && state.stipulatedFeesPkr === 15000, 'quote in force + fees recorded');
  step(`booking OPS2-001 open: RESERVED, collected ${PKR(50000)} (25% of ${PKR(200000)}), fees ${PKR(15000)}`);
  step('rehearsal flowed desk-first with zero template friction');
});

// ---------------------------------------------------------------------------
// OPS-003 — Ladder stage transition drill, all 4 stages (§7 ops, §3.2)
// ---------------------------------------------------------------------------

drill('OPS-003', 'Ladder transitions RESERVED→ACCEPTED in order; out-of-order refused', () => {
  let ledger = createLedger();
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'OPS3-001', updatedQuotePkr: 200000, at: '2026-03-01T09:00:00.000Z' }));
  ledger = appendEntry(ledger, supplierFeeStipulationEntry({ bookingId: 'OPS3-001', supplierId: 'studio-nur', feePkr: 15000, at: '2026-03-01T09:01:00.000Z' }));
  const walk: { from: string; to: string; amountPkr: number; at: string }[] = [
    { from: 'RESERVED', to: 'SECURED', amountPkr: 15000, at: '2026-03-06T10:00:00.000Z' }, // 25%+fees = 65k collected cumulatively
    { from: 'SECURED', to: 'FUNDED_70', amountPkr: 75000, at: '2026-04-01T10:00:00.000Z' }, // 70% = 140k
    { from: 'FUNDED_70', to: 'PRODUCTION_PAID', amountPkr: 40000, at: '2026-04-20T10:00:00.000Z' }, // 90% = 180k
    { from: 'PRODUCTION_PAID', to: 'ACCEPTED', amountPkr: 20000, at: '2026-05-10T10:00:00.000Z' }, // 100% = 200k
  ];
  step(`targets: RESERVED ${PKR(cumulativeTargetPkr('RESERVED', 200000))} · SECURED ${PKR(cumulativeTargetPkr('SECURED', 200000, 15000))} (25%+fees) · FUNDED_70 ${PKR(cumulativeTargetPkr('FUNDED_70', 200000, 15000))} (fees inside pool) · PRODUCTION_PAID ${PKR(cumulativeTargetPkr('PRODUCTION_PAID', 200000))} · ACCEPTED ${PKR(cumulativeTargetPkr('ACCEPTED', 200000))}`);
  // opening RESERVED collection first
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'OPS3-001', stage: 'RESERVED', amountPkr: 50000, at: '2026-03-01T10:00:00.000Z' }));
  let stage = 'RESERVED';
  for (const s of walk) {
    assertStageAdvance(stage as never, s.to as never);
    ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'OPS3-001', stage: s.to as never, amountPkr: s.amountPkr, at: s.at }));
    ledger = appendEntry(ledger, stageChangeEntry({ bookingId: 'OPS3-001', from: stage as never, to: s.to as never, at: s.at }));
    stage = s.to;
    const st = milestoneStateForBooking(ledger, 'OPS3-001');
    step(`advanced ${s.from} → ${s.to} with ${PKR(s.amountPkr)} (cumulative collected ${PKR(st.collectedPkr)})`);
  }
  const final = milestoneStateForBooking(ledger, 'OPS3-001');
  assert(final.stage === 'ACCEPTED' && final.collectedPkr === 200000, 'drill ends ACCEPTED at 100% invoice');
  // Out-of-order attempts are refused by the machine, not by desk discipline.
  assertThrows(() => assertStageAdvance('RESERVED', 'FUNDED_70'), 'illegal stage transition');
  assertThrows(() => assertStageAdvance('RESERVED', 'PRODUCTION_PAID'), 'illegal stage transition');
  assertThrows(() => assertStageAdvance('PRODUCTION_PAID', 'FUNDED_70'), 'illegal stage transition');
  step('out-of-order attempts (skip, double-skip, reorder) all refused by the ladder');
});

// ---------------------------------------------------------------------------
// OPS-004 — Payout anchor drill with evidence capture (§7 ops, §3.4)
// ---------------------------------------------------------------------------

drill('OPS-004', 'Supplier payout gates — release only on recorded evidence anchors', () => {
  let ledger = createLedger();
  const contract = 150000;
  const walk: { from: string; to: string; evidence: string[] }[] = [
    { from: 'BOOKED', to: 'SHIFT_END', evidence: ['SHIFT_LOG'] },
    { from: 'SHIFT_END', to: 'DATA_WITH_GUILD', evidence: ['GUILD_DATA_RECEIPT'] },
    { from: 'DATA_WITH_GUILD', to: 'ALL_SHIFTS_DONE_COMPLETE_BACKUP', evidence: ['ALL_SHIFTS_DONE', 'COMPLETE_BACKUP_REDUNDANT_CUSTODY'] },
    { from: 'ALL_SHIFTS_DONE_COMPLETE_BACKUP', to: 'FINAL_HANDOVER_CONFIRMED', evidence: ['HANDOVER_CONFIRMATION'] },
  ];
  // Attempt a release with NO evidence first — the machine refuses it.
  assertThrows(
    () =>
      assertGateRelease({
        fromGate: 'BOOKED',
        toGate: 'SHIFT_END',
        evidence: [],
        bookingId: 'OPS4-001',
        supplierId: 'studio-nur',
        supplierContractPkr: contract,
        at: '2026-05-01T21:00:00.000Z',
      }),
    'SHIFT_LOG',
  );
  let ledger2 = ledger;
  for (const s of walk) {
    const release = assertGateRelease({
      fromGate: s.from as never,
      toGate: s.to as never,
      evidence: s.evidence,
      bookingId: 'OPS4-001',
      supplierId: 'studio-nur',
      supplierContractPkr: contract,
      at: '2026-05-01T21:00:00.000Z',
    });
    ledger2 = appendEntry(ledger2, release.entry);
    step(`gate ${s.from} → ${s.to} released on evidence [${s.evidence.join(', ')}]`);
  }
  const state = supplierPayoutStateForBooking(ledger2, 'OPS4-001', 'studio-nur');
  assert(state.gate === 'FINAL_HANDOVER_CONFIRMED' && state.releasedPkr === contract, `35+35+20+10 must total ${PKR(contract)}`);
  step(`final payout state: FINAL_HANDOVER_CONFIRMED, released ${PKR(state.releasedPkr)}`);
  // Anchor moments are per booking+supplier — a second supplier cannot ride the first's moment.
  let tal = createLedger();
  tal = appendEntry(tal, anchorMomentEntry({ bookingId: 'OPS4-002', supplierId: 'studio-nur', anchor: 'SHIFT_LOG', evidence: ['whatsapp:shift-log:day1'], at: '2026-05-01T18:00:00.000Z' }));
  assertThrows(
    () =>
      assertGateReleaseFromLedger({
        ledger: tal,
        bookingId: 'OPS4-002',
        supplierId: 'lens-collective',
        fromGate: 'BOOKED',
        toGate: 'SHIFT_END',
        supplierContractPkr: 100000,
        at: '2026-05-02T09:00:00.000Z',
      }),
    'missing required evidence anchor',
  );
  const rel = assertGateReleaseFromLedger({
    ledger: tal,
    bookingId: 'OPS4-002',
    supplierId: 'studio-nur',
    fromGate: 'BOOKED',
    toGate: 'SHIFT_END',
    supplierContractPkr: 100000,
    at: '2026-05-02T09:00:00.000Z',
  });
  assert(rel.amountPkr === 35000, 'release = the 35% tranche of that supplier’s contract');
  step(`per-supplier anchor holds: lens-collective refused; studio-nur released ${PKR(35000)} on its own moment`);
  assert(ledger.entries.length === 0, 'original drill ledger untouched (append-only discipline)');
});

// ---------------------------------------------------------------------------
// OPS-005 — T-14 platform cut drill (§7 ops, §1)
// ---------------------------------------------------------------------------

drill('OPS-005', 'Platform cut fires at T-14 exactly; earlier attempt refused', () => {
  const firstEvent = '2026-05-01';
  const t14 = tMinus14Iso(firstEvent);
  assert(t14 === '2026-04-17', `T-14 of ${firstEvent} is 2026-04-17, got ${t14}`);
  const before = evaluatePlatformCutAlarm({ deskTodayIso: '2026-04-16', firstEventDate: firstEvent, platformCutTaken: false });
  assert(before.phase === 'BEFORE_T14' && before.alarm === false, 'no alarm before T-14 — desk does not act early');
  step('T-14 − 1 day: no alarm, no cut (earlier attempt refused)');
  const at = evaluatePlatformCutAlarm({ deskTodayIso: t14, firstEventDate: firstEvent, platformCutTaken: false });
  assert(at.phase === 'DUE_AT_T14' && at.alarm === true, 'alarm fires on T-14');
  const spread = computePlatformCutPkr(200000, 150000);
  assert(spread === 50000, 'cut = client-side minus supply-side');
  assertThrows(() => computePlatformCutPkr(150000, 150000), 'G1');
  const entry = platformCutEntry({ bookingId: 'OPS5-001', t14Iso: t14, amountPkr: spread, at: `${t14}T10:00:00.000Z` });
  assert((entry.note ?? '').includes(t14), 'ledger entry carries the T-14 proof');
  step(`T-14 (${t14}): alarm fired; cut = ${PKR(spread)} spread on a ${PKR(200000)} / ${PKR(150000)} pair; G1 refuses equal sides`);
  const done = evaluatePlatformCutAlarm({ deskTodayIso: '2026-04-20', firstEventDate: firstEvent, platformCutTaken: true });
  assert(done.alarm === false, 'taken cut never re-alarms');
  step('cut recorded once — no re-alarm afterwards');
});

// ---------------------------------------------------------------------------
// OPS-006 — Cancellation drill: 48h window case (§7 ops, §1)
// ---------------------------------------------------------------------------

drill('OPS-006', 'Cancellation ≤48h — full refund, arithmetic on the log', () => {
  const out = computeCancellationOutcome({
    bookingPaymentAt: '2026-03-01T10:00:00.000Z',
    t14Iso: '2026-04-17',
    cancelledAt: '2026-03-03T09:59:00.000Z',
    quoteInForcePkr: 200000,
    collectedPkr: 50000,
    initialDepositPkr: 50000,
    receiptedSunkCostsPkr: 0,
    supplierFeesPkr: 0,
  });
  assert(out.window === 'WITHIN_48H' && out.refundPkr === 50000 && out.retainedPkr === 0 && out.creditPkr === 0, '≤48h ⇒ 100% refund');
  step(`cancelled 47h59m after payment: refund ${PKR(out.refundPkr)}, retained ${PKR(out.retainedPkr)}, credit ${PKR(out.creditPkr)}`);
  const edge = computeCancellationOutcome({
    bookingPaymentAt: '2026-03-01T10:00:00.000Z',
    t14Iso: '2026-04-17',
    cancelledAt: '2026-03-03T10:00:00.000Z',
    quoteInForcePkr: 200000,
    collectedPkr: 50000,
    initialDepositPkr: 50000,
    receiptedSunkCostsPkr: 0,
    supplierFeesPkr: 0,
  });
  assert(edge.window === 'WITHIN_48H', 'exactly 48h is still ≤48h (inclusive)');
  step('edge case: exactly 48h → still the full-refund window');
  assert(out.refundPkr + out.retainedPkr === 50000, 'closure: refund + retained === collected');
});

// ---------------------------------------------------------------------------
// OPS-007 — Cancellation drill: T-14 credit case (§7 ops, §1)
// ---------------------------------------------------------------------------

drill('OPS-007', 'Cancellation inside T-14 — 70% pool retained; credit = 50% net of sunk', () => {
  const pool = seventyPercentPoolPkr(220000);
  assert(pool === 154000, `70% of the updated quote ${PKR(220000)} = ${PKR(154000)}`);
  const out = computeCancellationOutcome({
    bookingPaymentAt: '2026-03-01T10:00:00.000Z',
    t14Iso: '2026-04-17',
    cancelledAt: '2026-04-21T10:00:00.000Z',
    quoteInForcePkr: 220000,
    collectedPkr: 180000,
    initialDepositPkr: 50000,
    receiptedSunkCostsPkr: 20000,
    supplierFeesPkr: 15000,
  });
  assert(out.window === 'INSIDE_T14', 'window classified INSIDE_T14');
  assert(out.refundPkr === 26000 && out.retainedPkr === 154000, `refund ${PKR(26000)} = collected ${PKR(180000)} − pool ${PKR(154000)}`);
  assert(out.creditPkr === 67000 && out.creditIssued, `credit = 50% of (pool ${PKR(154000)} − sunk ${PKR(20000)}) = ${PKR(67000)}`);
  assert(out.refundPkr + out.retainedPkr === 180000, 'closure: refund + retained === collected');
  step(`inside T-14 on the updated quote: refund ${PKR(out.refundPkr)} + retained ${PKR(out.retainedPkr)} = ${PKR(180000)}; credit ${PKR(out.creditPkr)} transferable`);
  const consumed = creditFromForfeited(25000, 25000);
  assert(!consumed.creditIssued && consumed.creditPkr === 0, 'sunk costs consuming the pool issue no credit');
  step('edge: sunk costs consuming the pool → no credit issued');
});

// ---------------------------------------------------------------------------
// OPS-008 — Takeover drill: continuity kit assumes desk function (§7 ops)
// ---------------------------------------------------------------------------

drill('OPS-008', 'Continuity takeover — a kit-holder completes a booking action from the kit alone', () => {
  let ledger = createLedger();
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'OPS8-001', updatedQuotePkr: 200000, at: '2026-03-01T09:00:00.000Z' }));
  ledger = appendEntry(ledger, supplierFeeStipulationEntry({ bookingId: 'OPS8-001', supplierId: 'studio-nur', feePkr: 15000, at: '2026-03-01T09:01:00.000Z' }));
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'OPS8-001', stage: 'RESERVED', amountPkr: 50000, at: '2026-03-01T10:00:00.000Z' }));
  let rows = createBookingRows();
  rows = appendBookingRow(rows, {
    bookingId: 'OPS8-001',
    createdAt: '2026-03-01T09:00:00.000Z',
    familyId: 'family-rehman',
    supplierIds: ['studio-nur'],
    event: makeDayTable('WEDDING_ARC', [
      makeDayRow('2026-05-01', { label: 'mehndi', city: 'Sialkot', portions: [makePortion('ladies mehndi', { womenOnlyDesired: true })] }),
      makeDayRow('2026-05-02', { label: 'baraat', city: 'Sialkot', portions: [makePortion('ceremony')] }),
    ]),
  });
  const kit = buildContinuityKit({
    bookings: rows,
    ledger,
    vendorContacts: [{ supplierId: 'studio-nur', displayName: 'Studio Nur', role: 'lead crew', phone: '923000000000', city: 'Sialkot' }],
    shotListsByBooking: { 'OPS8-001': ['couple portraits at golden hour'] },
    generatedAt: '2026-03-05T08:00:00.000Z',
  });
  const snap = kit.bookings[0];
  // The kit-holder reads everything needed from the snapshot alone…
  assert(snap.bookingId === 'OPS8-001' && snap.milestone protection.stage === 'RESERVED' && snap.milestone protection.collectedPkr === 50000, 'kit shows booking + milestone protection state');
  assert(snap.dayTable.days.length === 2 && snap.shotLists.length === 1 && snap.vendorContacts.length === 1, 'schedules, shot lists, vendor contacts present');
  assert(snap.dayTable.days[0].portions[0].womenOnlyDesired === true, 'portion-level flag carried into the kit');
  assert(kit.deputy.name === 'PENDING-DESK-FILL' && kit.deputy.compensationNote.includes('NOT a guarantee of compensation'), 'R-15 deputy placeholder + required statement');
  assert(kit.basis === 'CONTINUITY-NOT-COMPENSATION', 'takeover is continuity-never-compensation');
  step('cold read from kit alone: booking, day schedule, flagged portion, vendor, milestone protection RESERVED @ 50k');
  // …and completes a booking action unaided: the next milestone protection collection.
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: snap.bookingId, stage: 'SECURED', amountPkr: 15000, at: '2026-03-06T10:00:00.000Z' }));
  const after = milestoneStateForBooking(ledger, 'OPS8-001');
  assert(after.stage === 'SECURED' && after.collectedPkr === 65000, 'booking action executed from kit data: SECURED at 25%+fees');
  step(`kit-holder booked the SECURED top-up ${PKR(15000)} → cumulative ${PKR(65000)} (25% + ${PKR(15000)} fees)`);
  assert(!('compensationPkr' in snap) && !('compensation' in snap), 'no compensation calculation anywhere in the kit');
});

// ---------------------------------------------------------------------------
// OPS-009 — Women-only portion staffing drill (§7 ops, §3.1, §6)
// ---------------------------------------------------------------------------

drill('OPS-009', 'Women-only staffing — flagged portion staffed correctly end-to-end', () => {
  const row: BookingLedgerRow = appendBookingRow(createBookingRows(), {
    bookingId: 'OPS9-001',
    createdAt: '2026-04-10T09:00:00.000Z',
    familyId: 'family-rehman',
    supplierIds: ['studio-nur', 'lens-collective'],
    event: makeDayTable('WEDDING_ARC', [
      makeDayRow('2026-05-01', { city: 'Sialkot', portions: [makePortion('Bride prep'), makePortion('Ladies mehndi', { womenOnlyDesired: true })] }),
      makeDayRow('2026-05-02', { city: 'Sialkot', portions: [makePortion('Baraat coverage'), makePortion('Reception', { womenOnlyDesired: true })] }),
    ]),
  })[0];
  assert(flaggedWomenOnlyPortions(row).length === 2, 'two portion-level flags engage the gate');
  const nur = parseSupplierRecord({ ...fromLegacySupplier(seedOf('alveena')), slug: 'studio-nur' }); // capable, unsigned
  const lens = parseSupplierRecord({ ...fromLegacySupplier(seedOf('rana-azaz')), slug: 'lens-collective' }); // not capable
  const gate = womenOnlyGateFor(row, [nur, lens]);
  assert(!gate.ok, 'gate engaged on the flagged portions');
  assert(
    gate.refusals.some((r) => r.supplierId === 'studio-nur' && r.reason === 'ADDENDUM_UNSIGNED') &&
      gate.refusals.some((r) => r.supplierId === 'lens-collective' && r.reason === 'NOT_CAPABLE'),
    'typed refusals: unsigned vs not-capable',
  );
  assertThrows(() => assertWomenOnlyAssignment(row, [nur, lens]), 'assignment refused');
  step('gate refuses: studio-nur ADDENDUM_UNSIGNED, lens-collective NOT_CAPABLE');
  const consent = captureSupplierConsent({ slug: 'studio-nur', addendum: 'womenOnlyAddendum', evidence: ['signed-pdf:wo-studio-nur'], signedAt: '2026-04-15T09:00:00.000Z' });
  const signedNur = applyConsentToRecord(nur, consent);
  assert(womenOnlyDrillEvidence(signedNur).length === 1, 'drill evidence = the recorded consent anchor');
  assertThrows(() => womenOnlyDrillEvidence(nur), 'no signed women-only addendum on file');
  const second = applyConsentToRecord(
    parseSupplierRecord({ ...fromLegacySupplier(seedOf('sobia-mughal')), slug: 'lens-collective' }),
    captureSupplierConsent({ slug: 'lens-collective', addendum: 'womenOnlyAddendum', evidence: ['signed-pdf:wo-lens-collective'], signedAt: '2026-04-15T09:05:00.000Z' }),
  );
  const gate2 = womenOnlyGateFor(row, [signedNur, second]);
  assert(gate2.ok && gate2.clearedSupplierIds.length === 2, 'capable + signed suppliers all clear');
  assertWomenOnlyAssignment(row, [signedNur, second]);
  step('consent captured (signed addendum + evidence artifact) → assignment clears end-to-end');
});

// ---------------------------------------------------------------------------
// OPS-010 — Association-set floor drill (§7 ops, §1 association sets)
// ---------------------------------------------------------------------------

drill('OPS-010', 'Association-set floor — under-floor city filled via its set', () => {
  assert(ASSOCIATION_SETS.length === 0, 'registry ships frozen-empty (R-15: partner data is an operator fill)');
  const bare = routeUnderfloorCity('Sialkot');
  assert(bare.kind === 'DESK_HANDOFF', 'no set yet → explicit desk handoff, never fake coverage');
  step('with the registry empty: Sialkot under-floor → DESK_HANDOFF (honest, no invented floor)');
  const sets: AssociationSet[] = [
    { id: 'asvp-sialkot', name: 'All Sialkot Videography & Photography Association', cities: ['Sialkot'], minimumFromPKR: 25000 },
  ];
  const routed = routeUnderfloorCity('sialkot', sets);
  assert(routed.kind === 'ASSOCIATION_SET' && routed.set.id === 'asvp-sialkot', 'city hit routes to its set (case-insensitive)');
  assert(routeUnderfloorCity('Gujranwala', sets).kind === 'DESK_HANDOFF', 'non-member city still hands off');
  const outcome = routeBooking({ city: 'Sialkot' });
  assert(outcome.underfloor.kind === 'DESK_HANDOFF' && outcome.underfloor.city === 'Sialkot', 'matcher routing exposes the underfloor route end-to-end');
  step('operator fills the partner list → Sialkot routes to asvp-sialkot with zero code change; Gujranwala still hands off');
});

// ---------------------------------------------------------------------------
// OPS-011 — Dignitas booking dry-run (§7 ops, §1 Dignitas)
// ---------------------------------------------------------------------------

drill('OPS-011', 'Dignitas dry-run — seam intact, no cross-leak either direction', () => {
  const intake = { occasion: 'WEDDING_ARC' as OccasionCode, city: 'Lahore', days: [{ date: '2026-05-01', portions: [{ label: 'ceremony' }] }] };
  const ok = toDayTable(intake);
  assert(ok.occasion === 'WEDDING_ARC' && ok.days[0].city === 'Lahore', 'standard network booking compiles unchanged');
  for (const code of PREMIUM_OCCASIONS) {
    assertThrows(() => toDayTable({ ...intake, occasion: code }), 'B4 breach');
  }
  assertThrows(() => assertStandardChannel({ occasion: PREMIUM_OCCASIONS[0] }), 'B4 breach');
  assertStandardChannel({ occasion: 'WEDDING_ARC' });
  assertThrows(() => assertPremiumChannel({ occasion: 'WEDDING_ARC' }), '§4.4 breach');
  for (const code of NETWORK_SAFE_OCCASIONS) {
    assert(!isPremiumOccasion(code), 'network-safe occasion must not be premium');
  }
  step(`standard booking compiles; ${PREMIUM_OCCASIONS.join(', ')} refused at the compile point and both gates are inverse-strict`);
  step('no cross-leak: the 6 network-safe occasions exclude every premium code');
});

// ---------------------------------------------------------------------------
// OPS-012 — Family-chain loyalty accrual dry-run (§7 ops, §3.5)
// ---------------------------------------------------------------------------

drill('OPS-012', 'Loyalty accrual — posts on ACCEPTED only; reconciliation matches', () => {
  let ledger: DeskLedger = createLedger();
  const t = '2026-03-01T09:00:00.000Z';
  // Family-chain scaffolding (§3.5): the projected chain folds booking edges
  // from recorded chain events — the desk tags the booking at intake.
  const chainEvent = (p: { at: string; familyId: string; bookingId: string }): LedgerEntryInput => ({
    at: p.at,
    kind: 'FAMILY_CHAIN_EVENT',
    familyId: p.familyId,
    chainEvent: 'BOOKING_TAGGED',
    bookingId: p.bookingId,
    recordedBy: 'DESK',
  });
  ledger = appendEntry(ledger, chainEvent({ at: t, familyId: 'family-rehman', bookingId: 'OPS12-001' }));
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'OPS12-001', updatedQuotePkr: 400000, at: t }));
  ledger = appendEntry(ledger, supplierFeeStipulationEntry({ bookingId: 'OPS12-001', supplierId: 'studio-nur', feePkr: 15000, at: t }));
  assertThrows(() => assertBookingCompleted(ledger, 'OPS12-001'), 'accrual refused');
  assertThrows(
    () => referralCreditIssuance({ ledger, bookingId: 'OPS12-001', familyId: 'family-rehman', amountPkr: 5000, at: t, evidence: ['desk:referral-approval'] }),
    'accrual refused',
  );
  step('pre-completion: accrual + issuance both refused — nothing posts early');
  const walk: { stage: string; amountPkr: number; at: string }[] = [
    { stage: 'RESERVED', amountPkr: 100000, at: '2026-03-03T10:00:00.000Z' },
    { stage: 'SECURED', amountPkr: 15000, at: '2026-03-05T10:00:00.000Z' },
    { stage: 'FUNDED_70', amountPkr: 165000, at: '2026-04-01T10:00:00.000Z' },
    { stage: 'PRODUCTION_PAID', amountPkr: 80000, at: '2026-04-20T10:00:00.000Z' },
    { stage: 'ACCEPTED', amountPkr: 40000, at: '2026-05-10T10:00:00.000Z' },
  ];
  for (const s of walk) {
    ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'OPS12-001', familyId: 'family-rehman', stage: s.stage as never, amountPkr: s.amountPkr, at: s.at }));
  }
  const state = milestoneStateForBooking(ledger, 'OPS12-001');
  assert(state.stage === 'ACCEPTED' && state.collectedPkr === 400000, 'ladder walked to ACCEPTED at 100% of the quote in force');
  step('ladder walked to ACCEPTED (400k collected across five tranches)');
  const referral = referralCreditIssuance({ ledger, bookingId: 'OPS12-001', familyId: 'family-rehman', amountPkr: 5000, at: t, evidence: ['desk-memo:referral-family-malik'] });
  assert(referral.kind === 'CREDIT_ISSUED' && referral.amountPkr === 5000, 'referral credit issued with evidence');
  ledger = appendEntry(ledger, referral);
  // The referral links the two family units; the vault reward's recipient is
  // tagged onto the same booking's chain before its issuance.
  ledger = appendEntry(ledger, referralEntry({ familyId: 'family-rehman', toFamilyId: 'family-malik', at: '2026-03-02T09:00:00.000Z' }));
  ledger = appendEntry(ledger, chainEvent({ at: '2026-03-03T09:00:00.000Z', familyId: 'family-malik', bookingId: 'OPS12-001' }));
  const vault = vaultRewardIssuance({ ledger, bookingId: 'OPS12-001', familyId: 'family-malik', amountPkr: 15000, at: t, evidence: ['dignitas-margin:atelier-ops12'], recordedBy: 'DEPUTY' });
  ledger = appendEntry(ledger, vault);
  assert(creditIssuedForFamily(ledger, 'family-rehman') === 5000 && creditIssuedForFamily(ledger, 'family-malik') === 15000, 'issued folds agree with the ledger');
  step(`posted on completion only: referral ${PKR(5000)} (family-rehman) + vault ${PKR(15000)} (family-malik, deputy-recorded)`);
  const view = buildFamilyChainView(ledger);
  const rec = reconcileLoyaltyView(view, ledger);
  assert(rec.reconciled && rec.driftPkr === 0, `view must reconcile to the rupee, drift ${rec.driftPkr}`);
  const report = buildLoyaltyReport(ledger);
  assert(report.reconciled && report.chainVsViewDriftPkr === 0, 'loyalty report reconciles clean');
  step(`reconciliation: view and report both drift ${PKR(0)}`);
});

// ---------------------------------------------------------------------------
// OPS-013 — 2h SLA monitoring drill (§7 ops, §4)
// ---------------------------------------------------------------------------

drill('OPS-013', 'SLA monitoring — timestamp capture + breach surfacing', () => {
  const BH = { openMinute: 10 * 60, closeMinute: 19 * 60 };
  const responded = evaluateSla({ inboundAt: '2026-06-01T10:00:00.000Z', outboundAt: '2026-06-01T11:30:00.000Z', respondedBy: 'DEPUTY', nowIso: '2026-06-01T12:00:00.000Z', businessHours: BH });
  assert(responded.deadlineAt.startsWith('2026-06-01T12:00'), 'deadline = inbound + 2 business hours');
  assert(responded.state === 'RESPONDED' && responded.respondedWithinWindow === true, 'deputy response keeps the SLA alive');
  step(`inbound 10:00 → deadline 12:00; deputy replied 11:30 → RESPONDED within window`);
  const breached = evaluateSla({ inboundAt: '2026-06-01T10:00:00.000Z', nowIso: '2026-06-01T12:01:00.000Z', businessHours: BH });
  assert(breached.state === 'BREACHED', 'past deadline without response = breach');
  const report = buildSlaReport(
    [
      { inboundAt: '2026-06-01T10:00:00.000Z', outboundAt: '2026-06-01T11:00:00.000Z' },
      { inboundAt: '2026-06-01T10:00:00.000Z' },
    ],
    '2026-06-01T12:30:00.000Z',
    BH,
  );
  assert(report.responded.length === 1 && report.breached.length === 1 && report.pending.length === 0, 'breach surfaces in the report');
  step('report buckets: 1 responded, 1 BREACHED, 0 pending — breach surfaced for the desk');
});

// ---------------------------------------------------------------------------

console.log(`\n=== wave3 ops drills: ${passed} passed, ${failures.length} failed ===`);
if (failures.length > 0) {
  console.log(`Failed drills:\n - ${failures.join('\n - ')}`);
  process.exitCode = 1;
}
