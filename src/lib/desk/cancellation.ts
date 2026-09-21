/**
 * Cancellation law — Spec §1.4 (published, verbatim intent). DESK-005
 * (MI5; B6). Pure functions only: classification + math + checklist text.
 * G8 (cancellation replay): the three windows replay with correct
 * refund/retention/credit math including sunk-cost netting.
 *
 * §1.4 VERBATIM:
 * - "≤ 48h after booking payment: 100% full refund."
 * - "48h → T-14: refund of 50% of the initial deposit + 100% of everything
 *    collected above it. Network retains 50% of initial deposit for calendar
 *    lock + setup."
 * - "Inside T-14: refund only the excess above 70%. The 70% pool clears
 *    committed shift labor, equipment lease locks, and documented
 *    non-recoverable supplier preparations."
 * - "Credit reconciliation: forfeited remainder converts to transferable
 *    platform credit at 50% of face value, net of receipted sunk costs
 *    (shift retainers, gear deposits, studio labor). If sunk costs consume
 *    the pool, no credit is issued. Credit is fully transferable to
 *    family/friends."
 *
 * OPERATOR LAW (C-16, 2026-09-13) integration: stipulated supplier fees are
 * NONREFUNDABLE per stipulation. Mid-window (48h → T-14) they are retained
 * in full alongside 50% of the initial deposit; inside T-14 they sit INSIDE
 * the 70% pool (fees are invoice money); for credit reconciliation they
 * count as receipted sunk costs — pass them inside receiptedSunkCostsPkr.
 *
 * §3.4 invariant: credit issuance is always net of receipted sunk costs and
 * capped at 50% of forfeited face value. §5.6: no refund inside T-14 touches
 * the 70% pool beyond documented commitments.
 *
 * All amounts are integer PKR. All clock comparisons use the desk clock
 * frame consistently (ISO datetimes parse with Date.parse; T-14 is the
 * YYYY-MM-DD date from milestoneLadder.tMinus14Iso).
 */

export type CancellationWindow = 'WITHIN_48H' | 'AFTER_48H_BEFORE_T14' | 'INSIDE_T14';

export const CANCELLATION_LAW_NOTES: Record<CancellationWindow, string> = Object.freeze({
  WITHIN_48H: '≤ 48h after booking payment: 100% full refund.',
  AFTER_48H_BEFORE_T14:
    '48h → T-14: refund of 50% of the initial deposit + 100% of everything collected above it. Network retains 50% of initial deposit for calendar lock + setup.',
  INSIDE_T14:
    'Inside T-14: refund only the excess above 70%. The 70% pool clears committed shift labor, equipment lease locks, and documented non-recoverable supplier preparations.',
});

export const CREDIT_LAW_NOTE =
  'Credit reconciliation: forfeited remainder converts to transferable platform credit at 50% of face value, net of receipted sunk costs (shift retainers, gear deposits, studio labor). If sunk costs consume the pool, no credit is issued. Credit is fully transferable to family/friends.';

/** Operator law, C-16: stipulated supplier fees never come back. */
export const SUPPLIER_FEE_NOTE =
  'Stipulated supplier fees are nonrefundable per stipulation (operator law, C-16): retained in full on cancellation after 48h; inside T-14 they sit within the 70% pool.';

const FORTY_EIGHT_HOURS_MS = 48 * 60 * 60 * 1000;

/**
 * Window classification (§1.4, rules applied in the spec's declared order):
 * 1. cancelled ≤ 48h after the booking payment → WITHIN_48H (even if the
 *    event is close — the 48h rule is stated first and is the specific,
 *    most client-favorable rule).
 * 2. otherwise, cancelled strictly before the T-14 date begins →
 *    AFTER_48H_BEFORE_T14.
 * 3. otherwise (on/after T-14) → INSIDE_T14.
 */
export function classifyCancellationWindow(params: {
  bookingPaymentAt: string;
  t14Iso: string; // YYYY-MM-DD; the clock starts at T-14 00:00
  cancelledAt: string;
}): CancellationWindow {
  const paymentMs = Date.parse(params.bookingPaymentAt);
  const cancelledMs = Date.parse(params.cancelledAt);
  const t14StartMs = Date.parse(`${params.t14Iso}T00:00:00Z`);
  if (Number.isNaN(paymentMs) || Number.isNaN(cancelledMs) || Number.isNaN(t14StartMs)) {
    throw new Error('[cancellation] timestamps must be parseable ISO strings');
  }
  if (cancelledMs - paymentMs <= FORTY_EIGHT_HOURS_MS) return 'WITHIN_48H';
  if (cancelledMs < t14StartMs) return 'AFTER_48H_BEFORE_T14';
  return 'INSIDE_T14';
}

export interface CancellationInput {
  /** Total client protected milestone payments collected so far (integer PKR). */
  collectedPkr: number;
  /** The initial 25% reservation payment (received-side ladder, C-16). */
  initialDepositPkr: number;
  /**
   * Quote in force = latest updated quote, else the estimate (C-16). The
   * 70% pool is computed from it.
   */
  quoteInForcePkr: number;
  /**
   * Receipted sunk costs: shift retainers, gear deposits, studio labor,
   * stipulated supplier fees (§1.4 + C-16).
   */
  receiptedSunkCostsPkr: number;
  /**
   * Stipulated nonrefundable supplier fees collected so far (C-16) —
   * nonrefundable per stipulation.
   */
  supplierFeesPkr: number;
}

export interface CancellationOutcome {
  window: CancellationWindow;
  refundPkr: number;
  retainedPkr: number;
  /** Forfeited face value = what the client gives up = basis for credit. */
  forfeitedFacePkr: number;
  creditPkr: number;
  creditIssued: boolean;
  /** §1.4: credit is fully transferable to family/friends. */
  creditTransferable: boolean;
  /** Verbatim law text for the desk checklist (DESK-005). */
  checklist: string[];
}

/**
 * Credit from the forfeited remainder — §1.4 + §3.4, net-of-sunk-costs made
 * explicit: base = forfeitedFace − receiptedSunkCosts (sunk costs consume the
 * pool first); credit = 50% of the base, additionally capped at 50% of the
 * forfeited face (§3.4 cap — satisfied by construction, asserted literally).
 * If sunk costs consume the pool (base ≤ 0), NO credit is issued.
 */
export function creditFromForfeited(forfeitedFacePkr: number, receiptedSunkCostsPkr: number): {
  creditPkr: number;
  creditIssued: boolean;
} {
  if (!Number.isInteger(forfeitedFacePkr) || !Number.isInteger(receiptedSunkCostsPkr)) {
    throw new Error('[cancellation] amounts must be integer PKR');
  }
  const netOfSunk = forfeitedFacePkr - receiptedSunkCostsPkr;
  if (netOfSunk <= 0) return { creditPkr: 0, creditIssued: false };
  const fiftyPercentOfNet = Math.round(netOfSunk / 2);
  const capAt50OfFace = Math.round(forfeitedFacePkr / 2); // §3.4 cap
  const creditPkr = Math.min(fiftyPercentOfNet, capAt50OfFace);
  return { creditPkr, creditIssued: creditPkr > 0 };
}

/** The 70% pool = 70% of the quote in force (C-16 basis). */
export function seventyPercentPoolPkr(quoteInForcePkr: number): number {
  if (!Number.isInteger(quoteInForcePkr) || quoteInForcePkr < 0) {
    throw new Error(`[cancellation] quoteInForcePkr must be a non-negative integer, got ${quoteInForcePkr}`);
  }
  return Math.round((70 * quoteInForcePkr) / 100);
}

/**
 * Full cancellation outcome for one booking (DESK-005 checklist output).
 * Closure invariant: refund + retained === collected in every window.
 */
export function computeCancellationOutcome(params: CancellationInput & {
  bookingPaymentAt: string;
  t14Iso: string;
  cancelledAt: string;
}): CancellationOutcome {
  const { collectedPkr, initialDepositPkr, quoteInForcePkr, receiptedSunkCostsPkr, supplierFeesPkr } = params;
  for (const [name, v] of [
    ['collectedPkr', collectedPkr],
    ['initialDepositPkr', initialDepositPkr],
    ['quoteInForcePkr', quoteInForcePkr],
    ['receiptedSunkCostsPkr', receiptedSunkCostsPkr],
    ['supplierFeesPkr', supplierFeesPkr],
  ] as const) {
    if (!Number.isInteger(v) || v < 0) {
      throw new Error(`[cancellation] ${name} must be a non-negative integer, got ${v}`);
    }
  }
  const window = classifyCancellationWindow(params);

  let refundPkr = 0;
  let retainedPkr = 0;
  let forfeitedFacePkr = 0;

  if (window === 'WITHIN_48H') {
    // §1.4: 100% full refund.
    refundPkr = collectedPkr;
    retainedPkr = 0;
    forfeitedFacePkr = 0;
  } else if (window === 'AFTER_48H_BEFORE_T14') {
    // §1.4: refund of 50% of the initial deposit + 100% of everything
    // collected above it; network retains 50% of the initial deposit.
    // C-16: stipulated supplier fees are nonrefundable per stipulation and
    // are retained in full alongside the 50% initial.
    const fiftyOfInitial = Math.round(initialDepositPkr / 2);
    retainedPkr = Math.min(collectedPkr, fiftyOfInitial + supplierFeesPkr);
    refundPkr = collectedPkr - retainedPkr;
    forfeitedFacePkr = retainedPkr;
  } else {
    // INSIDE_T14 — §1.4: refund only the excess above 70%; §5.6: no refund
    // touches the 70% pool beyond documented commitments. C-16: stipulated
    // fees are invoice money — they sit INSIDE the 70% pool.
    const pool = seventyPercentPoolPkr(quoteInForcePkr);
    refundPkr = Math.max(0, collectedPkr - pool);
    retainedPkr = collectedPkr - refundPkr;
    forfeitedFacePkr = retainedPkr;
  }

  const { creditPkr, creditIssued } = creditFromForfeited(forfeitedFacePkr, receiptedSunkCostsPkr);

  return {
    window,
    refundPkr,
    retainedPkr,
    forfeitedFacePkr,
    creditPkr,
    creditIssued,
    creditTransferable: creditIssued, // §1.4: issued credit is fully transferable
    checklist: [
      CANCELLATION_LAW_NOTES[window],
      ...(supplierFeesPkr > 0 ? [SUPPLIER_FEE_NOTE] : []),
      CREDIT_LAW_NOTE,
    ],
  };
}
