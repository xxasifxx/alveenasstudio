/**
 * E2E module-journeys harness — runs INSIDE the browser (Puppeteer page).
 *
 * Bundled by scripts/e2e/run.mjs with esbuild (--bundle --platform=browser
 * --format=iife) and served from a local static page; Puppeteer evaluates
 * window.__e2e.* and screenshots the rendered result panel.
 *
 * Three journeys mirror the wave-4 verify suites as HAPPY-PATH END-TO-END
 * runs (each with one or two refusal proofs so the laws hold in the browser
 * bundle too, not only in node):
 *
 *   deskJourney      — operator journal: every action logged (timestamp,
 *                      actor, details), monotonic seq, machine-checked
 *                      booking trail (the core work-order assumption).
 *   supplierJourney  — order management → availability inventory → comms
 *                      → reporting dashboard, per-supplier isolation.
 *   postEventJourney — support SLA trail → §1.4 refund windows (R-08
 *                      record-only emission) → G7 consent-gated feedback →
 *                      escalation ladder with the PRINCIPAL ceiling first.
 *
 * Also exports slugs(): the programmatic long-tail landing slugs straight
 * from the registry, so the UI journeys navigate REAL routes.
 */
import { buildLongTailLandings } from '../../src/lib/keywordGraph';
import {
  assertBookingTrail,
  actionsByActor,
  actionsForBooking,
  buildJournalReport,
  journalOperatorAction,
  type OperatorJournal,
} from '../../src/lib/desk/operatorActions';
import { appendEntry, createLedger } from '../../src/lib/desk/ledger';
import {
  appendEngagementAction,
  engagementChecklist,
  supplierOrderBook,
  type SupplierEngagementStore,
} from '../../src/lib/supplier/engagements';
import {
  appendAvailabilityChange,
  availabilityCalendar,
  isBookable,
  type AvailabilityStore,
} from '../../src/lib/supplier/availability';
import {
  appendCommsMessage,
  commsSummary,
  openThread,
  threadView,
  type CommsStore,
} from '../../src/lib/supplier/comms';
import { buildSupplierReport } from '../../src/lib/supplier/report';
import {
  openSupportRequest,
  recordSupportTransition,
  supportCase,
  supportSlaRecords,
  type SupportRequestStore,
  type SupportTransitionStore,
} from '../../src/lib/postEvent/support';
import {
  openRefundRequest,
  refundLedgerEntries,
  refundOutcomeFor,
  type RefundRequest,
} from '../../src/lib/postEvent/refunds';
import {
  amendPublishConsent,
  publicTestimonialView,
  ratingSummary,
  submitFeedback,
  type FeedbackStore,
} from '../../src/lib/postEvent/feedback';
import {
  appendEscalation,
  buildEscalationReport,
  escalationState,
  type EscalationTrail,
} from '../../src/lib/postEvent/escalation';
import { buildSlaReport } from '../../src/lib/desk/slaTracker';

/* ---------------- in-page check harness ---------------- */

interface CheckResult {
  name: string;
  pass: boolean;
  detail?: string;
}
interface JourneyResult {
  name: string;
  checks: CheckResult[];
  passed: number;
  failed: number;
}

const assert = (cond: unknown, msg: string): void => {
  if (!cond) throw new Error(msg);
};

const assertThrows = (fn: () => void, needle?: string): void => {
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
};

function runJourney(name: string, specs: Array<[string, () => void]>): JourneyResult {
  const checks: CheckResult[] = [];
  for (const [checkName, fn] of specs) {
    try {
      fn();
      checks.push({ name: checkName, pass: true });
    } catch (err) {
      checks.push({ name: checkName, pass: false, detail: (err as Error).message });
    }
  }
  return {
    name,
    checks,
    passed: checks.filter((c) => c.pass).length,
    failed: checks.filter((c) => !c.pass).length,
  };
}

/* ---------------- desk journey (operator logging assumption) ---------------- */

function deskJourney(): JourneyResult {
  return runJourney('operator-desk-journey', [
    [
      'every operator action is journaled with timestamp, actor, action details; seq strictly monotonic and frozen',
      () => {
        let j: OperatorJournal = Object.freeze([]);
        j = journalOperatorAction(j, {
          at: '2026-03-05T10:00:00Z',
          actor: 'ALVEENA',
          category: 'BRIEF',
          action: 'completed brief intake',
          subjectType: 'BOOKING',
          subjectId: 'BK-E2E-01',
          details: 'Brief completed; day-table attached.',
        });
        j = journalOperatorAction(j, {
          at: '2026-03-05T10:20:00Z',
          actor: 'ALVEENA',
          category: 'MILESTONE',
          action: 'advanced milestone protection to RESERVED',
          subjectType: 'BOOKING',
          subjectId: 'BK-E2E-01',
          details: '25% reservation payment received.',
          ledgerSeq: 1,
        });
        j = journalOperatorAction(j, {
          at: '2026-03-05T11:30:00Z',
          actor: 'DEPUTY',
          category: 'SLA',
          action: 'answered supplier thread',
          subjectType: 'SUPPLIER',
          subjectId: 'SUP-ASVA',
          details: 'Replied within the 2h business-hours window.',
        });
        j = journalOperatorAction(j, {
          at: '2026-03-06T10:00:00Z',
          actor: 'ALVEENA',
          category: 'PAYOUT',
          action: 'recorded SHIFT_END anchor',
          subjectType: 'BOOKING',
          subjectId: 'BK-E2E-02',
          details: 'Anchor evidence filed against gate SHIFT_END.',
          ledgerSeq: 2,
        });
        assert(j.map((e) => e.journalSeq).join(',') === '1,2,3,4', 'seq not monotonic');
        for (const e of j) {
          assert(Object.isFrozen(e), 'entries must be frozen');
          assert(!Number.isNaN(Date.parse(e.at)), 'timestamp must be ISO');
        }
        assert(Object.isFrozen(j), 'journal must be frozen');
      },
    ],
    [
      'whitespace-only details refused — details are never optional',
      () => {
        assertThrows(
          () =>
            journalOperatorAction(Object.freeze([]), {
              at: '2026-03-05T10:00:00Z',
              actor: 'ALVEENA',
              category: 'BRIEF',
              action: 'brief',
              subjectType: 'BOOKING',
              subjectId: 'BK-E2E-01',
              details: '   ',
            }),
          'details',
        );
      },
    ],
    [
      'filters: booking trail returns BOOKING-subject rows only; actor filter splits ALVEENA/DEPUTY',
      () => {
        let j: OperatorJournal = Object.freeze([]);
        j = journalOperatorAction(j, {
          at: '2026-03-05T10:00:00Z',
          actor: 'ALVEENA',
          category: 'BRIEF',
          action: 'brief',
          subjectType: 'BOOKING',
          subjectId: 'BK-E2E-01',
          details: 'd',
        });
        j = journalOperatorAction(j, {
          at: '2026-03-05T11:30:00Z',
          actor: 'DEPUTY',
          category: 'SLA',
          action: 'thread',
          subjectType: 'SUPPLIER',
          subjectId: 'SUP-ASVA',
          details: 'd',
        });
        assert(actionsForBooking(j, 'BK-E2E-01').length === 1, 'booking filter wrong');
        assert(actionsForBooking(j, 'BK-E2E-XX').length === 0, 'no-match must be empty');
        assert(actionsByActor(j, 'ALVEENA').length === 1, 'actor filter wrong');
      },
    ],
    [
      'assertBookingTrail machine-checks BRIEF → MILESTONE → PAYOUT in order',
      () => {
        let j: OperatorJournal = Object.freeze([]);
        j = journalOperatorAction(j, {
          at: '2026-03-05T10:00:00Z',
          actor: 'ALVEENA',
          category: 'BRIEF',
          action: 'completed brief intake',
          subjectType: 'BOOKING',
          subjectId: 'BK-E2E-01',
          details: 'Brief completed; day-table attached.',
        });
        j = journalOperatorAction(j, {
          at: '2026-03-05T10:20:00Z',
          actor: 'ALVEENA',
          category: 'MILESTONE',
          action: 'advanced milestone protection to RESERVED',
          subjectType: 'BOOKING',
          subjectId: 'BK-E2E-01',
          details: '25% reservation payment received.',
          ledgerSeq: 1,
        });
        j = journalOperatorAction(j, {
          at: '2026-03-06T10:00:00Z',
          actor: 'DEPUTY',
          category: 'PAYOUT',
          action: 'recorded SHIFT_END anchor',
          subjectType: 'BOOKING',
          subjectId: 'BK-E2E-01',
          details: 'Anchor evidence filed against gate SHIFT_END.',
          ledgerSeq: 2,
        });
        assertBookingTrail(j, 'BK-E2E-01', ['BRIEF', 'MILESTONE', 'PAYOUT']);
      },
    ],
    [
      'a missing journal entry FAILS the trail — "every operator action must be logged"',
      () => {
        const j = journalOperatorAction(Object.freeze([]), {
          at: '2026-03-05T10:00:00Z',
          actor: 'ALVEENA',
          category: 'BRIEF',
          action: 'brief',
          subjectType: 'BOOKING',
          subjectId: 'BK-E2E-03',
          details: 'd',
        });
        assertThrows(
          () => assertBookingTrail(j, 'BK-E2E-03', ['BRIEF', 'MILESTONE']),
          'every operator action must be logged',
        );
      },
    ],
    [
      'buildJournalReport folds byActor / byCategory / bookingsCovered / lastAt',
      () => {
        let j: OperatorJournal = Object.freeze([]);
        j = journalOperatorAction(j, {
          at: '2026-03-05T10:00:00Z',
          actor: 'ALVEENA',
          category: 'BRIEF',
          action: 'brief',
          subjectType: 'BOOKING',
          subjectId: 'BK-E2E-01',
          details: 'd',
        });
        j = journalOperatorAction(j, {
          at: '2026-03-05T10:20:00Z',
          actor: 'ALVEENA',
          category: 'MILESTONE',
          action: 'milestone protection',
          subjectType: 'BOOKING',
          subjectId: 'BK-E2E-01',
          details: 'd',
        });
        j = journalOperatorAction(j, {
          at: '2026-03-05T11:30:00Z',
          actor: 'DEPUTY',
          category: 'SLA',
          action: 'thread',
          subjectType: 'SUPPLIER',
          subjectId: 'SUP-ASVA',
          details: 'd',
        });
        j = journalOperatorAction(j, {
          at: '2026-03-06T10:00:00Z',
          actor: 'ALVEENA',
          category: 'PAYOUT',
          action: 'payout',
          subjectType: 'BOOKING',
          subjectId: 'BK-E2E-02',
          details: 'd',
        });
        const r = buildJournalReport(j);
        assert(r.total === 4, `total ${r.total}`);
        assert(r.byActor.ALVEENA === 3 && r.byActor.DEPUTY === 1, 'byActor wrong');
        assert(
          r.byCategory.BRIEF === 1 &&
            r.byCategory.MILESTONE === 1 &&
            r.byCategory.SLA === 1 &&
            r.byCategory.PAYOUT === 1,
          'byCategory wrong',
        );
        assert(r.bookingsCovered === 2, `bookingsCovered ${r.bookingsCovered}`);
        assert(r.lastAt === '2026-03-06T10:00:00Z', `lastAt ${r.lastAt}`);
      },
    ],
  ]);
}

/* ---------------- supplier journey ---------------- */

const SUPPLIER_ID = 'SUP-ASVA';

function supplierLedger() {
  let ledger = createLedger();
  const base = { at: '2026-03-05T10:00:00Z', recordedBy: 'DESK' as const };
  ledger = appendEntry(ledger, {
    ...base,
    kind: 'SUPPLIER_ANCHOR_RECORDED',
    bookingId: 'BK-E2E-01',
    supplierId: SUPPLIER_ID,
    supplierGate: 'SHIFT_END',
    evidence: ['shift-end photo log'],
    note: 'anchor',
  });
  ledger = appendEntry(ledger, {
    ...base,
    kind: 'SUPPLIER_PAYOUT_RELEASE',
    bookingId: 'BK-E2E-01',
    supplierId: SUPPLIER_ID,
    amountPkr: 40000,
    note: '35% SHIFT_END (record-only)',
  });
  ledger = appendEntry(ledger, {
    ...base,
    kind: 'SUPPLIER_FEE_STIPULATED',
    bookingId: 'BK-E2E-01',
    supplierId: SUPPLIER_ID,
    amountPkr: 15000,
    note: 'nonrefundable prep fee (C-16)',
  });
  return ledger;
}

function supplierJourney(): JourneyResult {
  // Stores built across checks; order management → inventory → comms → report.
  let eng: SupplierEngagementStore = Object.freeze([]);
  let avail: AvailabilityStore = Object.freeze([]);
  let comms: CommsStore = Object.freeze([]);

  return runJourney('supplier-journey', [
    [
      'order management: engagement actions append, duplicates refused, checklist clears, order book lists bookings',
      () => {
        const act = {
          at: '2026-03-01T09:00:00Z',
          supplierId: SUPPLIER_ID,
          bookingId: 'BK-E2E-01',
          kind: 'ACKNOWLEDGEMENT',
          note: 'Assignment accepted; team briefed.',
        } as const;
        eng = appendEngagementAction(eng, act);
        assertThrows(
          () => appendEngagementAction(eng, { ...act, at: '2026-03-02T09:00:00Z' }),
          'already recorded',
        );
        eng = appendEngagementAction(eng, { ...act, at: '2026-03-02T09:00:00Z', kind: 'SHIFT_LOG', note: 'logged' });
        eng = appendEngagementAction(eng, { ...act, at: '2026-03-03T09:00:00Z', kind: 'COMPLETION_CONFIRM', note: 'done' });
        eng = appendEngagementAction(eng, { ...act, bookingId: 'BK-E2E-02', note: 'accepted second booking' });
        const c = engagementChecklist(eng, SUPPLIER_ID, 'BK-E2E-01');
        assert(c.acknowledgedAt !== null && c.shiftLogAt !== null && c.completionConfirmedAt !== null, 'checklist wrong');
        assert(c.outstanding.length === 0, 'BK-E2E-01 must be fully cleared');
        const c2 = engagementChecklist(eng, SUPPLIER_ID, 'BK-E2E-02');
        assert(c2.outstanding.length === 2, 'BK-E2E-02 must have 2 outstanding');
        const book = supplierOrderBook(eng, SUPPLIER_ID);
        assert(book.map((b) => b.bookingId).join(',') === 'BK-E2E-01,BK-E2E-02', 'order book wrong');
      },
    ],
    [
      'inventory: availability OPEN/LIMITED/BLOCKED; LIMITED without capacity refused; bookable truth table; calendar latest-wins',
      () => {
        const day = { at: '2026-02-20T10:00:00Z', supplierId: SUPPLIER_ID, note: 'e2e' } as const;
        assertThrows(
          () => appendAvailabilityChange(Object.freeze([]), { ...day, date: '2026-03-10', status: 'LIMITED' }),
          'LIMITED requires a positive capacity',
        );
        avail = appendAvailabilityChange(avail, { ...day, date: '2026-03-10', status: 'OPEN' });
        avail = appendAvailabilityChange(avail, { ...day, date: '2026-03-11', status: 'LIMITED', capacity: 2 });
        avail = appendAvailabilityChange(avail, { ...day, date: '2026-04-01', status: 'BLOCKED' });
        avail = appendAvailabilityChange(avail, { ...day, date: '2026-03-11', at: '2026-02-25T10:00:00Z', status: 'OPEN' });
        const on = (d: string) => avail.find((a) => a.date === d);
        assert(isBookable(on('2026-03-10'), 0) === true, 'OPEN must be bookable');
        assert(isBookable(on('2026-04-01'), 0) === false, 'BLOCKED must not be bookable');
        assert(isBookable(on('2026-03-11'), 1) === true, 'LIMITED under capacity must be bookable');
        assert(isBookable(on('2026-03-11'), 2) === false, 'LIMITED at capacity must not be bookable');
        assert(isBookable(undefined, 0) === false, 'unset date must not be bookable');
        const march = availabilityCalendar(avail, SUPPLIER_ID, '2026-03');
        assert(march.map((d) => d.date).join(',') === '2026-03-10,2026-03-11', 'calendar wrong');
        assert(march[1].status === 'OPEN', 'latest-wins fold wrong');
      },
    ],
    [
      'comms: opening message mandatory (subject prefixed), desk-opened thread awaits the SUPPLIER, reply flips it, dup thread refused',
      () => {
        comms = openThread(comms, {
          at: '2026-03-02T10:00:00Z',
          threadId: 'TH-E2E-1',
          supplierId: SUPPLIER_ID,
          from: 'DESK',
          subject: 'Booking BK-E2E-01 assignment',
          body: 'You are booked for 2026-03-20 in Sialkot.',
        });
        assert(threadView(comms, 'TH-E2E-1').awaiting === 'SUPPLIER', 'desk-opened thread must await supplier');
        comms = appendCommsMessage(comms, {
          at: '2026-03-02T10:30:00Z',
          threadId: 'TH-E2E-1',
          supplierId: SUPPLIER_ID,
          from: 'SUPPLIER',
          body: 'Confirmed.',
        });
        assert(threadView(comms, 'TH-E2E-1').awaiting === 'DESK', 'supplier reply must await desk');
        assertThrows(
          () =>
            openThread(comms, {
              at: '2026-03-02T11:00:00Z',
              threadId: 'TH-E2E-1',
              supplierId: SUPPLIER_ID,
              from: 'DESK',
              subject: 'again',
              body: 'x',
            }),
          'already exists',
        );
      },
    ],
    [
      'reporting dashboard: ledger anchors + releases + fees + checklist + availability + comms fold per supplier',
      () => {
        const r = buildSupplierReport(supplierLedger(), eng, avail, comms, SUPPLIER_ID);
        assert(r.supplierId === SUPPLIER_ID, 'supplierId wrong');
        assert(r.totals.orders === 2, `orders ${r.totals.orders}`);
        const bk1 = r.orders.find((o) => o.bookingId === 'BK-E2E-01');
        assert(!!bk1, 'BK-E2E-01 row missing');
        assert(bk1!.anchorsRecorded.join(',') === 'SHIFT_END', 'anchors wrong');
        assert(bk1!.releasedPkr === 40000 && bk1!.stipulatedFeesPkr === 15000, 'money fold wrong');
        assert(bk1!.outstanding.length === 0, 'BK-E2E-01 must be cleared');
        const bk2 = r.orders.find((o) => o.bookingId === 'BK-E2E-02');
        assert(!!bk2 && bk2!.outstanding.length === 2, 'engagement-only booking must appear');
        assert(r.availability.openDays === 2 && r.availability.limitedDays === 0 && r.availability.blockedDays === 1, 'availability counts wrong');
        assert(r.comms.threads === 1 && r.comms.awaitingDesk === 1, 'comms summary wrong');
        assert(r.comms.lastMessageAt === '2026-03-02T10:30:00Z', 'comms lastMessageAt wrong');
      },
    ],
  ]);
}

/* ---------------- post-event journey ---------------- */

const REFUND_LAW = {
  collectedPkr: 200000,
  initialDepositPkr: 50000,
  quoteInForcePkr: 200000,
  receiptedSunkCostsPkr: 0,
  supplierFeesPkr: 0,
  bookingPaymentAt: '2026-03-01T10:00:00Z',
  t14Iso: '2026-03-27',
} as const;

function postEventJourney(): JourneyResult {
  return runJourney('postevent-journey', [
    [
      'post-purchase support: request opens (dup refused), desk transition recorded, case exposes first response + actor',
      () => {
        let requests: SupportRequestStore = Object.freeze([]);
        const req = {
          at: '2026-03-02T10:40:00Z',
          bookingId: 'BK-E2E-01',
          clientRef: 'Client A. (BK-E2E-01)',
          category: 'DELIVERY_ISSUE',
          subject: 'Gallery set incomplete',
          details: 'Baraat gallery has 40 of 120 files.',
        } as const;
        requests = openSupportRequest(requests, { ...req, requestId: 'SR-E2E-1' });
        assertThrows(() => openSupportRequest(requests, { ...req, requestId: 'SR-E2E-1' }), 'already open');
        requests = openSupportRequest(requests, { ...req, requestId: 'SR-E2E-2', at: '2026-03-02T10:00:00Z', category: 'QUALITY_CONCERN', subject: 'Grade mismatch' });
        const transitions: SupportTransitionStore = recordSupportTransition(requests, Object.freeze([]), {
          requestId: 'SR-E2E-2',
          at: '2026-03-02T11:30:00Z',
          actor: 'DEPUTY',
          from: 'OPEN',
          to: 'IN_REVIEW',
          note: 'Deputy acknowledged; grading review opened.',
        });
        const c = supportCase(requests, transitions, 'SR-E2E-2');
        assert(c.firstDeskResponseAt === '2026-03-02T11:30:00Z' && c.respondedBy === 'DEPUTY', 'case wrong');
        assert(c.state === 'IN_REVIEW', 'state wrong');
        const unanswered = supportCase(requests, transitions, 'SR-E2E-1');
        assert(unanswered.firstDeskResponseAt === null, 'unanswered must be null');
        assertThrows(
          () =>
            recordSupportTransition(requests, transitions, {
              requestId: 'SR-E2E-9',
              at: '2026-03-02T12:00:00Z',
              actor: 'DEPUTY',
              from: 'OPEN',
              to: 'IN_REVIEW',
              note: 'unknown request',
            }),
          'unknown',
        );
      },
    ],
    [
      'SLA: unanswered request inside the 2h window stays pending; answered request shows responded',
      () => {
        let requests: SupportRequestStore = Object.freeze([]);
        requests = openSupportRequest(requests, {
          requestId: 'SR-E2E-1',
          at: '2026-03-02T10:40:00Z',
          bookingId: 'BK-E2E-01',
          clientRef: 'Client A.',
          category: 'DELIVERY_ISSUE',
          subject: 'Gallery set incomplete',
          details: 'Baraat gallery has 40 of 120 files.',
        });
        requests = openSupportRequest(requests, {
          requestId: 'SR-E2E-2',
          at: '2026-03-02T10:00:00Z',
          bookingId: 'BK-E2E-01',
          clientRef: 'Client A.',
          category: 'QUALITY_CONCERN',
          subject: 'Grade mismatch',
          details: 'd',
        });
        const transitions = recordSupportTransition(requests, Object.freeze([]), {
          requestId: 'SR-E2E-2',
          at: '2026-03-02T11:30:00Z',
          actor: 'DEPUTY',
          from: 'OPEN',
          to: 'IN_REVIEW',
          note: 'acknowledged',
        });
        const report = buildSlaReport(supportSlaRecords(requests, transitions), '2026-03-02T12:30:00Z');
        assert(report.pending.length === 1, 'SR-E2E-1 must be pending at 12:30 (deadline 12:40)');
        assert(report.responded.length === 1 && report.responded[0].record.respondedBy === 'DEPUTY', 'responded wrong');
      },
    ],
    [
      'return/refund: 48h window refunds in full; inside T-14 under the pool with sunk costs emits NOTHING (R-08)',
      () => {
        const within48 = {
          refundId: 'RF-E2E-1',
          at: '2026-03-02T09:00:00Z',
          bookingId: 'BK-E2E-01',
          clientRef: 'Client A.',
          reason: 'change of plans',
          note: 'full refund expected per §1.4',
        } as const;
        let store = openRefundRequest(Object.freeze([]), within48);
        const out48 = refundOutcomeFor(within48, REFUND_LAW);
        assert(out48.window === 'WITHIN_48H' && out48.refundPkr === 200000, '48h law math wrong');
        const entries48 = refundLedgerEntries(within48, out48, { at: within48.at, recordedBy: 'DESK' });
        assert(entries48.length === 1 && entries48[0].kind === 'CANCELLATION_REFUND', '48h emission wrong');
        const ledger = appendEntry(createLedger(), entries48[0]);
        assert(ledger.entries.length === 1 && ledger.entries[0].seq === 1, 'record-only append failed');

        const inside14: RefundRequest = {
          refundId: 'RF-E2E-2',
          at: '2026-04-01T10:00:00Z',
          bookingId: 'BK-E2E-02',
          clientRef: 'Client D.',
          reason: 'cancelled inside T-14, under the pool',
          note: 'n',
        };
        store = openRefundRequest(store, inside14);
        assert(store.length === 2, 'refund store wrong');
        const outZero = refundOutcomeFor(inside14, {
          ...REFUND_LAW,
          collectedPkr: 100000,
          receiptedSunkCostsPkr: 200000,
        });
        assert(outZero.refundPkr === 0 && !outZero.creditIssued, 'expected a zero-amount outcome');
        assert(refundLedgerEntries(inside14, outZero, { at: inside14.at, recordedBy: 'DESK' }).length === 0, 'zero outcome must emit nothing');
      },
    ],
    [
      'feedback: G7 refuses consent without evidence; public view shows consented only, attributed to booking, client refs stripped; amendment flips an entry public',
      () => {
        let store: FeedbackStore = Object.freeze([]);
        assertThrows(
          () =>
            submitFeedback(Object.freeze([]), {
              feedbackId: 'FB-E2E-X',
              at: '2026-03-21T10:00:00Z',
              bookingId: 'BK-E2E-01',
              clientRef: 'Client A.',
              rating: 5,
              body: 'Wonderful.',
              channel: 'SURVEY',
              publishConsent: true,
              publishConsentEvidence: '   ',
            }),
          'verifiable evidence artifact (G7)',
        );
        store = submitFeedback(store, {
          feedbackId: 'FB-E2E-1',
          at: '2026-03-21T10:00:00Z',
          bookingId: 'BK-E2E-01',
          clientRef: 'Client A.',
          rating: 5,
          body: 'Natural-light coverage was exactly the brief.',
          channel: 'SURVEY',
          publishConsent: false,
        });
        store = submitFeedback(store, {
          feedbackId: 'FB-E2E-2',
          at: '2026-03-22T10:00:00Z',
          bookingId: 'BK-E2E-02',
          clientRef: 'Client B.',
          rating: 4,
          body: 'Album delivery took a week longer than hoped.',
          channel: 'DIRECT_MESSAGE',
          publishConsent: true,
          publishConsentEvidence: 'waiver-signed-scan-001',
        });
        const pub = publicTestimonialView(store);
        assert(pub.length === 1 && pub[0].attributedTo === 'BK-E2E-02', 'public view wrong');
        assert(!('clientRef' in pub[0]), 'client refs must be stripped (R-11)');
        const sum = ratingSummary(store);
        assert(sum.count === 2 && sum.average === 4.5, `rating summary ${sum.count}/${sum.average}`);
        const { store: store2, amendments } = amendPublishConsent(store, Object.freeze([]), {
          kind: 'PUBLISH_CONSENT',
          feedbackId: 'FB-E2E-1',
          at: '2026-03-24T10:00:00Z',
          evidence: 'waiver-signed-scan-002',
        });
        assert(amendments.length === 1 && publicTestimonialView(store2).length === 2, 'amendment must publish FB-E2E-1');
        assertThrows(
          () =>
            amendPublishConsent(store2, amendments, {
              kind: 'PUBLISH_CONSENT',
              feedbackId: 'FB-E2E-1',
              at: '2026-03-25T10:00:00Z',
              evidence: 'waiver-signed-scan-003',
            }),
          'consent is append-only',
        );
      },
    ],
    [
      'issue resolution: escalation ladder DESK_REVIEW → DEPUTY_REVIEW → PRINCIPAL; regression refused; PRINCIPAL ceiling fires FIRST',
      () => {
        let trail: EscalationTrail = Object.freeze([]);
        trail = appendEscalation(trail, {
          escalationId: 'ESC-E2E-1',
          at: '2026-03-02T13:00:00Z',
          requestId: 'SR-E2E-1',
          stage: 'DESK_REVIEW',
          reason: 'SLA_BREACH',
          actor: 'DEPUTY',
          note: '2h window missed.',
        });
        trail = appendEscalation(trail, {
          escalationId: 'ESC-E2E-2',
          at: '2026-03-03T10:00:00Z',
          requestId: 'SR-E2E-1',
          stage: 'DEPUTY_REVIEW',
          reason: 'CLIENT_REQUEST',
          actor: 'DEPUTY',
          note: 'Client asked for higher review.',
        });
        trail = appendEscalation(trail, {
          escalationId: 'ESC-E2E-3',
          at: '2026-03-03T15:00:00Z',
          requestId: 'SR-E2E-1',
          stage: 'PRINCIPAL',
          reason: 'CONDUCT',
          actor: 'ALVEENA',
          note: 'Principal takes the conduct concern.',
        });
        assert(escalationState(trail, 'SR-E2E-1') === 'PRINCIPAL', 'ladder wrong');
        assertThrows(
          () =>
            appendEscalation(trail, {
              escalationId: 'ESC-E2E-4',
              at: '2026-03-03T16:00:00Z',
              requestId: 'SR-E2E-1',
              stage: 'DESK_REVIEW',
              reason: 'SLA_BREACH',
              actor: 'DEPUTY',
              note: 'regression',
            }),
          'ceiling reached',
        );
        const report = buildEscalationReport(trail);
        assert(report.byStage.PRINCIPAL === 1, 'byStage wrong');
        assert(report.byReason.CONDUCT === 1, 'byReason wrong');
        assert(report.atCeiling.join(',') === 'SR-E2E-1', 'atCeiling wrong');
      },
    ],
  ]);
}

/* ---------------- exports ---------------- */

const slugs = () => ({
  longTail: buildLongTailLandings().slice(0, 3).map((d) => d.slug),
});

(window as unknown as { __e2e: unknown }).__e2e = {
  slugs,
  deskJourney,
  supplierJourney,
  postEventJourney,
};
