/**
 * Wave 4 POST-EVENT resolution verification — runnable assertion script.
 *
 * Run via: npm.cmd run verify:wave4-postevent
 * (esbuild-bundled to CJS with RELATIVE imports, then executed by node.)
 *
 * Asserts, per the post-event customer experience work order (post-purchase
 * support, return/refund processing, feedback submission, issue resolution):
 *  1. W4-PE-1 — support requests: dup-id refusal, derived state, transition
 *     laws (RESOLVED terminal, stale from-state, no-op, unknown request),
 *     supportCase first-desk-response, SLA records feed buildSlaReport.
 *  2. W4-PE-2 — refunds: all three §1.4 windows through refundOutcomeFor;
 *     record-only ledger emission (CANCELLATION_REFUND / CREDIT_ISSUED);
 *     zero-amount outcomes emit NOTHING (R-08).
 *  3. W4-PE-3 — feedback: G7 consent-before-publish (consent without
 *     evidence refused at schema), append-only consent amendment (one per
 *     entry), publicTestimonialView (consented only, attributed to booking,
 *     client refs stripped), ratingSummary over ALL entries.
 *  4. W4-PE-4 — escalation: strictly progressive ladder
 *     DESK_REVIEW → DEPUTY_REVIEW → PRINCIPAL; regression/refit refused;
 *     PRINCIPAL ceiling refusal fires FIRST (any entry at the ceiling);
 *     buildEscalationReport folds byStage/byReason/atCeiling.
 */
import {
  SupportError,
  openSupportRequest,
  recordSupportTransition,
  supportCase,
  supportRequestState,
  supportSlaRecords,
  type SupportRequestStore,
  type SupportTransitionStore,
} from '../../src/lib/postEvent/support';
import {
  RefundError,
  openRefundRequest,
  refundLedgerEntries,
  refundOutcomeFor,
} from '../../src/lib/postEvent/refunds';
import {
  FEEDBACK_PUBLISH_DECLARATION,
  FeedbackError,
  amendPublishConsent,
  publicTestimonialView,
  ratingSummary,
  submitFeedback,
  type FeedbackStore,
} from '../../src/lib/postEvent/feedback';
import {
  EscalationError,
  appendEscalation,
  buildEscalationReport,
  escalationState,
  escalationTrailFor,
  type EscalationTrail,
} from '../../src/lib/postEvent/escalation';
import { CANCELLATION_LAW_NOTES } from '../../src/lib/desk/cancellation';
import { appendEntry, createLedger } from '../../src/lib/desk/ledger';
import { buildSlaReport } from '../../src/lib/desk/slaTracker';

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

const REQ = {
  at: '2026-03-02T10:40:00Z',
  bookingId: 'BK-PE-01',
  clientRef: 'Client A. (BK-PE-01)',
  category: 'DELIVERY_ISSUE',
  subject: 'Gallery set incomplete',
  details: 'Baraat gallery has 40 of 120 files.',
} as const;

console.log('\n[1] W4-PE-1 — support requests: trail-derived state + transition laws');

check('open request; duplicate id refused; unknown category refused', () => {
  const s = openSupportRequest(Object.freeze([]), { ...REQ, requestId: 'SR-1' });
  assert(s.length === 1, 'open failed');
  assertThrows(
    () => openSupportRequest(s, { ...REQ, requestId: 'SR-1' }),
    'already open',
  );
  assertThrows(
    () => openSupportRequest(Object.freeze([]), { ...REQ, requestId: 'SR-9', category: 'MYSTERY' }),
    'category',
  );
});

function fixtureSupport(): { requests: SupportRequestStore; transitions: SupportTransitionStore } {
  let requests: SupportRequestStore = Object.freeze([]);
  requests = openSupportRequest(requests, { ...REQ, requestId: 'SR-1' });
  requests = openSupportRequest(requests, {
    ...REQ,
    requestId: 'SR-2',
    at: '2026-03-02T09:30:00Z',
    category: 'QUALITY_CONCERN',
    subject: 'Grade mismatch',
  });
  requests = openSupportRequest(requests, {
    ...REQ,
    requestId: 'SR-3',
    at: '2026-03-02T10:00:00Z',
    category: 'SCHEDULE_CONFLICT',
    subject: 'Album pickup slot',
  });
  const transitions = recordSupportTransition(requests, Object.freeze([]), {
    requestId: 'SR-3',
    at: '2026-03-02T11:30:00Z',
    actor: 'DEPUTY',
    from: 'OPEN',
    to: 'IN_REVIEW',
    note: 'Deputy acknowledged; pickup options sent to client.',
  });
  return { requests, transitions };
}

check('state derives from the trail: no transitions ⇒ OPEN, last to wins', () => {
  const { requests, transitions } = fixtureSupport();
  assert(supportRequestState(transitions, 'SR-1') === 'OPEN', 'no transitions must be OPEN');
  assert(supportRequestState(transitions, 'SR-3') === 'IN_REVIEW', 'last to must win');
});

check('transition laws: RESOLVED terminal, stale from-state, no-op, unknown request', () => {
  const { requests, transitions } = fixtureSupport();
  assertThrows(
    () =>
      recordSupportTransition(requests, transitions, {
        requestId: 'SR-404',
        at: '2026-03-02T12:00:00Z',
        actor: 'DEPUTY',
        from: 'OPEN',
        to: 'IN_REVIEW',
        note: 'x',
      }),
    'unknown request',
  );
  assertThrows(
    () =>
      recordSupportTransition(requests, transitions, {
        requestId: 'SR-1',
        at: '2026-03-02T12:00:00Z',
        actor: 'DEPUTY',
        from: 'IN_REVIEW', // stale — SR-1 is OPEN
        to: 'ESCALATED',
        note: 'x',
      }),
    'stale from-state',
  );
  assertThrows(
    () =>
      recordSupportTransition(requests, transitions, {
        requestId: 'SR-1',
        at: '2026-03-02T12:00:00Z',
        actor: 'DEPUTY',
        from: 'OPEN',
        to: 'OPEN',
        note: 'x',
      }),
    'no-op transition',
  );
  let t2: SupportTransitionStore = recordSupportTransition(requests, transitions, {
    requestId: 'SR-3',
    at: '2026-03-02T14:00:00Z',
    actor: 'ALVEENA',
    from: 'IN_REVIEW',
    to: 'ESCALATED',
    note: 'Client asked for principal review of pickup options.',
  });
  t2 = recordSupportTransition(requests, t2, {
    requestId: 'SR-3',
    at: '2026-03-03T10:00:00Z',
    actor: 'ALVEENA',
    from: 'ESCALATED',
    to: 'RESOLVED',
    note: 'Pickup rescheduled; client confirmed in writing.',
  });
  assert(supportRequestState(t2, 'SR-3') === 'RESOLVED', 'happy path must land RESOLVED');
  assertThrows(
    () =>
      recordSupportTransition(requests, t2, {
        requestId: 'SR-3',
        at: '2026-03-03T11:00:00Z',
        actor: 'DEPUTY',
        from: 'RESOLVED',
        to: 'IN_REVIEW',
        note: 'x',
      }),
    'terminal',
  );
});

check('supportCase: first desk transition = SLA outbound moment + actor', () => {
  const { requests, transitions } = fixtureSupport();
  const c3 = supportCase(requests, transitions, 'SR-3');
  assert(c3.firstDeskResponseAt === '2026-03-02T11:30:00Z', 'first response wrong');
  assert(c3.respondedBy === 'DEPUTY', 'respondedBy wrong');
  assert(c3.state === 'IN_REVIEW', 'state wrong');
  const c1 = supportCase(requests, transitions, 'SR-1');
  assert(c1.firstDeskResponseAt === null && c1.respondedBy === null, 'unanswered must be null');
});

check('supportSlaRecords feed buildSlaReport (pending / responded / breached)', () => {
  const { requests, transitions } = fixtureSupport();
  const records = supportSlaRecords(requests, transitions);
  assert(records.length === 3, 'one record per request');
  // Desk clock: business hours 10:00–19:00; 2h window. now = 12:30.
  const report = buildSlaReport(records, '2026-03-02T12:30:00Z');
  // SR-1: inbound 10:40 → deadline 12:40, unanswered → pending.
  // SR-2: inbound 09:30 (pre-open) → deadline 12:00, unanswered at 12:30 → breached.
  // SR-3: inbound 10:00, deputy replied 11:30 → responded.
  assert(report.pending.length === 1 && report.pending[0].record.bookingId === 'BK-PE-01', 'pending wrong');
  assert(report.breached.length === 1, 'unanswered past deadline must breach');
  assert(report.responded.length === 1 && report.responded[0].record.respondedBy === 'DEPUTY', 'responded wrong');
});

console.log('\n[2] W4-PE-2 — refunds: §1.4 windows + record-only emission (R-08)');

const LAW = {
  collectedPkr: 200000,
  initialDepositPkr: 50000,
  quoteInForcePkr: 200000,
  receiptedSunkCostsPkr: 0,
  supplierFeesPkr: 0,
  bookingPaymentAt: '2026-03-01T10:00:00Z',
  t14Iso: '2026-03-27',
};

check('refund request store: dup id refused; bad timestamp refused', () => {
  let store = openRefundRequest(Object.freeze([]), {
    refundId: 'RF-1',
    at: '2026-03-02T09:00:00Z',
    bookingId: 'BK-PE-01',
    clientRef: 'Client A.',
    reason: 'client cancelled within 48h',
    note: 'full refund expected per §1.4',
  });
  assert(store.length === 1, 'open failed');
  assertThrows(
    () =>
      openRefundRequest(store, {
        refundId: 'RF-1',
        at: '2026-03-03T09:00:00Z',
        bookingId: 'BK-PE-01',
        clientRef: 'Client A.',
        reason: 'again',
        note: 'x',
      }),
    'already recorded',
  );
  assertThrows(
    () =>
      openRefundRequest(Object.freeze([]), {
        refundId: 'RF-2',
        at: 'nope',
        bookingId: 'BK-PE-01',
        clientRef: 'C',
        reason: 'r',
        note: 'n',
      }),
    'parseable ISO-8601',
  );
});

check('WITHIN_48H: 100% refund, one CANCELLATION_REFUND, no credit', () => {
  const request = {
    refundId: 'RF-48',
    at: '2026-03-02T09:00:00Z', // 23h after payment — inside the 48h rule even though far from T-14
    bookingId: 'BK-PE-01',
    clientRef: 'Client A.',
    reason: 'change of plans',
    note: 'n',
  };
  const out = refundOutcomeFor(request, LAW);
  assert(out.window === 'WITHIN_48H', `window ${out.window}`);
  assert(out.refundPkr === 200000 && out.retainedPkr === 0, '48h law math wrong');
  assert(out.creditIssued === false, 'no credit on full refund');
  assert(out.checklist[0] === CANCELLATION_LAW_NOTES.WITHIN_48H, 'checklist must quote the law');
  const entries = refundLedgerEntries(request, out, { at: request.at, recordedBy: 'DESK' });
  assert(entries.length === 1 && entries[0].kind === 'CANCELLATION_REFUND', '48h emission wrong');
  assert(entries[0].amountPkr === 200000, 'refund amount wrong');
});

check('AFTER_48H_BEFORE_T14: 50% initial + above-deposit retained with stipulated fees', () => {
  const request = {
    refundId: 'RF-MID',
    at: '2026-03-10T10:00:00Z',
    bookingId: 'BK-PE-02',
    clientRef: 'Client B.',
    reason: 'date moved out of family',
    note: 'n',
  };
  const out = refundOutcomeFor(request, {
    ...LAW,
    supplierFeesPkr: 15000, // C-16: stipulated fees never come back
  });
  assert(out.window === 'AFTER_48H_BEFORE_T14', `window ${out.window}`);
  // retained = 50% initial (25,000) + fees (15,000) = 40,000; refund = 160,000.
  assert(out.retainedPkr === 40000 && out.refundPkr === 160000, `mid-window math ${out.retainedPkr}/${out.refundPkr}`);
  assert(out.forfeitedFacePkr === 40000, 'forfeited face must equal retained');
  // Credit: 50% of net (40,000 − 0 sunk) = 20,000, capped at 50% face = 20,000.
  assert(out.creditIssued && out.creditPkr === 20000, `credit ${out.creditPkr}`);
  assert(out.creditTransferable === true, 'issued credit is transferable per §1.4');
  const entries = refundLedgerEntries(request, out, { at: request.at, recordedBy: 'DESK' });
  assert(entries.length === 2, 'mid window must emit refund + credit');
  assert(entries[0].kind === 'CANCELLATION_REFUND' && entries[0].amountPkr === 160000, 'refund entry wrong');
  assert(entries[1].kind === 'CREDIT_ISSUED' && entries[1].amountPkr === 20000, 'credit entry wrong');
  // Record-only: the emitted inputs append cleanly to a real ledger (seq auto).
  let ledger = createLedger();
  ledger = appendEntry(ledger, entries[0]);
  ledger = appendEntry(ledger, entries[1]);
  assert(ledger.entries.length === 2, 'ledger append failed');
  assert(ledger.entries.map((e) => e.seq).join(',') === '1,2', 'seq must be ledger-assigned');
  assert(
    ledger.entries[0].evidence?.some((ev) => ev.includes('RF-MID')),
    'evidence must anchor the refundId (R-11)',
  );
});

check('INSIDE_T14: excess above 70% pool refunded; sunk-costs pool kills credit', () => {
  const request = {
    refundId: 'RF-T14',
    at: '2026-04-01T10:00:00Z',
    bookingId: 'BK-PE-03',
    clientRef: 'Client C.',
    reason: 'cancelled inside T-14',
    note: 'n',
  };
  const out = refundOutcomeFor(request, {
    ...LAW,
    collectedPkr: 150000,
    receiptedSunkCostsPkr: 200000, // documented commitments consume any credit pool
  });
  assert(out.window === 'INSIDE_T14', `window ${out.window}`);
  const pool = Math.round(0.7 * 200000);
  assert(pool === 140000, 'pool sanity');
  assert(out.refundPkr === 10000 && out.retainedPkr === 140000, `T14 math ${out.refundPkr}/${out.retainedPkr}`);
  assert(out.creditIssued === false && out.creditPkr === 0, 'sunk costs consume the pool — no credit');
  const entries = refundLedgerEntries(request, out, { at: request.at, recordedBy: 'DESK' });
  assert(entries.length === 1 && entries[0].kind === 'CANCELLATION_REFUND', 'T14 emission wrong');
});

check('zero-amount outcome emits NOTHING (R-08 — the journal carries the zero decision)', () => {
  const request = {
    refundId: 'RF-ZERO',
    at: '2026-04-01T10:00:00Z',
    bookingId: 'BK-PE-04',
    clientRef: 'Client D.',
    reason: 'cancelled inside T-14, under the pool',
    note: 'desk journals the zero decision (POST_EVENT)',
  };
  const out = refundOutcomeFor(request, {
    ...LAW,
    collectedPkr: 100000, // under the 140,000 pool → no refund
    receiptedSunkCostsPkr: 200000, // sunk costs consume any credit pool → no credit
  });
  assert(out.refundPkr === 0 && !out.creditIssued, 'expected a zero-amount outcome');
  const entries = refundLedgerEntries(request, out, { at: request.at, recordedBy: 'DESK' });
  assert(entries.length === 0, `zero outcome must emit nothing, got ${entries.length}`);
});

console.log('\n[3] W4-PE-3 — feedback: G7 consent-before-publish + R-11 public view');

check('declaration is fixed text; consent without evidence refused at the schema', () => {
  assert(FEEDBACK_PUBLISH_DECLARATION.length > 20, 'declaration must be real text');
  assertThrows(
    () =>
      submitFeedback(Object.freeze([]), {
        feedbackId: 'FB-X',
        at: '2026-03-21T10:00:00Z',
        bookingId: 'BK-PE-01',
        clientRef: 'Client A.',
        rating: 5,
        body: 'Wonderful.',
        channel: 'SURVEY',
        publishConsent: true,
        publishConsentEvidence: '   ', // whitespace — not a verifiable artifact
      }),
    'verifiable evidence artifact (G7)',
  );
});

function fixtureFeedback(): FeedbackStore {
  let store: FeedbackStore = Object.freeze([]);
  store = submitFeedback(store, {
    feedbackId: 'FB-1',
    at: '2026-03-21T10:00:00Z',
    bookingId: 'BK-PE-01',
    clientRef: 'Client A.',
    rating: 5,
    body: 'Natural-light coverage was exactly the brief.',
    channel: 'SURVEY',
    publishConsent: false,
  });
  store = submitFeedback(store, {
    feedbackId: 'FB-2',
    at: '2026-03-22T10:00:00Z',
    bookingId: 'BK-PE-02',
    clientRef: 'Client B.',
    rating: 4,
    body: 'Album delivery took a week longer than hoped.',
    channel: 'DIRECT_MESSAGE',
    publishConsent: true,
    publishConsentEvidence: 'waiver-signed-scan-001',
  });
  store = submitFeedback(store, {
    feedbackId: 'FB-3',
    at: '2026-03-23T10:00:00Z',
    bookingId: 'BK-PE-03',
    clientRef: 'Client C.',
    rating: 5,
    body: 'Baraat gallery delivered complete after follow-up.',
    channel: 'WRITTEN',
    publishConsent: false,
  });
  return store;
}

check('publicTestimonialView: consented only, attributed to booking, client refs stripped', () => {
  const store = fixtureFeedback();
  const pub = publicTestimonialView(store);
  assert(pub.length === 1, `only consented FB-2 may publish, got ${pub.length}`);
  assert(pub[0].attributedTo === 'BK-PE-02', 'attribution must anchor to bookingId (R-11)');
  assert(pub[0].consentEvidence === 'waiver-signed-scan-001', 'consent evidence must ride the public view');
  assert(!('clientRef' in pub[0]), 'client refs must be stripped from the public view');
});

check('ratingSummary counts ALL entries (internal truth, not publish-gated)', () => {
  const sum = ratingSummary(fixtureFeedback());
  assert(sum.count === 3, `count ${sum.count}`);
  assert(sum.average === 4.7, `average ${(5 + 4 + 5) / 3} must round to 4.7`);
  assert(ratingSummary(Object.freeze([])).average === null, 'empty store average must be null');
});

check('consent amendment: evidence required, one per entry, append-only consent', () => {
  const store = fixtureFeedback();
  assertThrows(
    () =>
      amendPublishConsent(store, Object.freeze([]), {
        kind: 'PUBLISH_CONSENT',
        feedbackId: 'FB-1',
        at: '2026-03-24T10:00:00Z',
        evidence: '  ',
      }),
    'requires verifiable evidence',
  );
  assertThrows(
    () =>
      amendPublishConsent(store, Object.freeze([]), {
        kind: 'PUBLISH_CONSENT',
        feedbackId: 'FB-404',
        at: '2026-03-24T10:00:00Z',
        evidence: 'waiver-signed-scan-009',
      }),
    'unknown feedback',
  );
  const { store: store2, amendments } = amendPublishConsent(store, Object.freeze([]), {
    kind: 'PUBLISH_CONSENT',
    feedbackId: 'FB-1',
    at: '2026-03-24T10:00:00Z',
    evidence: 'waiver-signed-scan-002',
  });
  assert(amendments.length === 1, 'amendment must be recorded');
  assert(publicTestimonialView(store2).length === 2, 'FB-1 must now publish');
  assertThrows(
    () =>
      amendPublishConsent(store2, amendments, {
        kind: 'PUBLISH_CONSENT',
        feedbackId: 'FB-1',
        at: '2026-03-25T10:00:00Z',
        evidence: 'waiver-signed-scan-003',
      }),
    'consent is append-only',
  );
  assertThrows(
    () =>
      amendPublishConsent(store, Object.freeze([]), {
        kind: 'PUBLISH_CONSENT',
        feedbackId: 'FB-2', // submitted WITH consent
        at: '2026-03-25T10:00:00Z',
        evidence: 'waiver-signed-scan-004',
      }),
    'already carries publish consent',
  );
});

console.log('\n[4] W4-PE-4 — escalation: strictly progressive ladder, ceiling FIRST');

check('ladder climbs DESK_REVIEW → DEPUTY_REVIEW → PRINCIPAL in order', () => {
  let trail: EscalationTrail = Object.freeze([]);
  trail = appendEscalation(trail, {
    escalationId: 'ESC-1',
    at: '2026-03-02T13:00:00Z',
    requestId: 'SR-E',
    stage: 'DESK_REVIEW',
    reason: 'SLA_BREACH',
    actor: 'DEPUTY',
    note: '2h window missed on SR-E.',
  });
  assert(escalationState(trail, 'SR-E') === 'DESK_REVIEW', 'stage 1 wrong');
  trail = appendEscalation(trail, {
    escalationId: 'ESC-2',
    at: '2026-03-03T10:00:00Z',
    requestId: 'SR-E',
    stage: 'DEPUTY_REVIEW',
    reason: 'CLIENT_REQUEST',
    actor: 'DEPUTY',
    note: 'Client asked for higher review.',
  });
  assert(escalationState(trail, 'SR-E') === 'DEPUTY_REVIEW', 'stage 2 wrong');
  trail = appendEscalation(trail, {
    escalationId: 'ESC-3',
    at: '2026-03-03T15:00:00Z',
    requestId: 'SR-E',
    stage: 'PRINCIPAL',
    reason: 'CONDUCT',
    actor: 'ALVEENA',
    note: 'Principal takes the conduct concern.',
  });
  assert(escalationState(trail, 'SR-E') === 'PRINCIPAL', 'stage 3 wrong');
  const ordered = escalationTrailFor(trail, 'SR-E');
  assert(ordered.map((e) => e.stage).join(',') === 'DESK_REVIEW,DEPUTY_REVIEW,PRINCIPAL', 'trail order wrong');
});

check('regression and same-stage refit refused', () => {
  const trail = appendEscalation(Object.freeze([]), {
    escalationId: 'ESC-10',
    at: '2026-03-02T13:00:00Z',
    requestId: 'SR-F',
    stage: 'DEPUTY_REVIEW',
    reason: 'UNRESOLVED_72H',
    actor: 'DEPUTY',
    note: 'Direct to deputy.',
  });
  assertThrows(
    () =>
      appendEscalation(trail, {
        escalationId: 'ESC-11',
        at: '2026-03-02T14:00:00Z',
        requestId: 'SR-F',
        stage: 'DESK_REVIEW',
        reason: 'SLA_BREACH',
        actor: 'DEPUTY',
        note: 'try to go back down',
      }),
    'regression/refit refused',
  );
  assertThrows(
    () =>
      appendEscalation(trail, {
        escalationId: 'ESC-12',
        at: '2026-03-02T14:00:00Z',
        requestId: 'SR-F',
        stage: 'DEPUTY_REVIEW',
        reason: 'SLA_BREACH',
        actor: 'DEPUTY',
        note: 'same-stage rewrite',
      }),
    'regression/refit refused',
  );
});

check('PRINCIPAL ceiling refusal fires FIRST — any entry at the ceiling is a ceiling refusal', () => {
  const ceiling = appendEscalation(
    appendEscalation(
      appendEscalation(Object.freeze([]), {
        escalationId: 'ESC-20',
        at: '2026-03-02T13:00:00Z',
        requestId: 'SR-G',
        stage: 'DESK_REVIEW',
        reason: 'SLA_BREACH',
        actor: 'DEPUTY',
        note: 'in',
      }),
      {
        escalationId: 'ESC-21',
        at: '2026-03-02T14:00:00Z',
        requestId: 'SR-G',
        stage: 'DEPUTY_REVIEW',
        reason: 'CLIENT_REQUEST',
        actor: 'DEPUTY',
        note: 'up',
      },
    ),
    {
      escalationId: 'ESC-22',
      at: '2026-03-02T15:00:00Z',
      requestId: 'SR-G',
      stage: 'PRINCIPAL',
      reason: 'CONDUCT',
      actor: 'ALVEENA',
      note: 'ceiling',
    },
  );
  // A DEPUTY_REVIEW entry at PRINCIPAL is ALSO a regression — under the old
  // guard order the regression message would shadow the ceiling message.
  assertThrows(
    () =>
      appendEscalation(ceiling, {
        escalationId: 'ESC-23',
        at: '2026-03-02T16:00:00Z',
        requestId: 'SR-G',
        stage: 'DEPUTY_REVIEW',
        reason: 'CLIENT_REQUEST',
        actor: 'DEPUTY',
        note: 'must say ceiling, not regression',
      }),
    'ceiling reached',
  );
  assertThrows(
    () =>
      appendEscalation(ceiling, {
        escalationId: 'ESC-24',
        at: '2026-03-02T16:30:00Z',
        requestId: 'SR-G',
        stage: 'DESK_REVIEW',
        reason: 'SLA_BREACH',
        actor: 'DEPUTY',
        note: 'down at ceiling',
      }),
    'ceiling reached',
  );
});

check('duplicate escalationId refused; report folds byStage/byReason/atCeiling', () => {
  const trail = appendEscalation(Object.freeze([]), {
    escalationId: 'ESC-30',
    at: '2026-03-02T13:00:00Z',
    requestId: 'SR-H',
    stage: 'PRINCIPAL',
    reason: 'REFUND_DISPUTE',
    actor: 'ALVEENA',
    note: 'straight to principal — §1.4 dispute',
  });
  assertThrows(
    () =>
      appendEscalation(trail, {
        escalationId: 'ESC-30',
        at: '2026-03-02T14:00:00Z',
        requestId: 'SR-I',
        stage: 'DESK_REVIEW',
        reason: 'SLA_BREACH',
        actor: 'DEPUTY',
        note: 'id reuse',
      }),
    'already recorded',
  );
  const report = buildEscalationReport(trail);
  assert(report.byStage.PRINCIPAL === 1 && report.byStage.DESK_REVIEW === 0, 'byStage wrong');
  assert(report.byReason.REFUND_DISPUTE === 1, 'byReason wrong');
  assert(report.atCeiling.join(',') === 'SR-H', 'atCeiling wrong');
});

console.log(`\n=== wave4-postevent verification: ${passed} passed, ${failed.length} failed ===`);
if (failed.length > 0) {
  console.log(`Failed checks:\n - ${failed.join('\n - ')}`);
  process.exitCode = 1;
}
