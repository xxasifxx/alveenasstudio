/**
 * Loyalty redemption constraints — LOYAL-003 (Spec §7.7, §1.7.5, G9).
 *
 * "Redemption paths enumerated; none convert to unbacked cash promises."
 *
 * §1.7.5: referral rewards are TRANSFERABLE CREDIT. The network issues
 * credit and the network honors credit — the ONLY redemption path is
 * application against a FUTURE network booking's protected milestone payments obligation.
 * `REDEMPTION_PATHS` is the exhaustive enumeration: there is no cash-out,
 * no payout, no conversion entry kind anywhere in the rails — credit can
 * reduce what a client owes, never move money out (G9).
 *
 * Constraint law enforced here, before the desk records anything:
 *   1. future bookings only — the target ladder may not be ACCEPTED and
 *      may not sit in a failure state;
 *   2. never beyond the family's recorded credit balance (backed by
 *      CREDIT_ISSUED ledger truth, R-08);
 *   3. never beyond the booking's outstanding obligation (quote in force
 *      minus collected) — credit cannot overpay a booking, so it can never
 *      transmute into change handed back over the desk.
 *
 * R-08: this module plans and gates only. The desk records the redemption
 * by attaching `redemptionEvidenceAnchor` to the next CLIENT_MILESTONE_COLLECTION
 * entry and collecting only the cash remainder — the shortfall on the receipt
 * carries its own provenance (R-11).
 */
import type { DeskLedger } from './ledger';
import { milestoneStateForBooking, updatedQuotePkr } from './milestoneLadder';

/** The exhaustive redemption path enumeration — one path, by law. */
export const REDEMPTION_PATHS = ['FUTURE_BOOKING_CREDIT'] as const;

export type RedemptionPath = (typeof REDEMPTION_PATHS)[number];

export interface CreditRedemption {
  path: RedemptionPath;
  familyId: string;
  bookingId: string;
  /** Credit consumed by this application — bounded by balance AND obligation. */
  appliedPkr: number;
  /** Cash the client still owes on the booking (≥ 0 — never a payout). */
  cashDuePkr: number;
}

/** Evidence anchor proving the collection shortfall is credit redemption (R-11). */
export function redemptionEvidenceAnchor(redemption: CreditRedemption): string {
  return `CREDIT_REDEMPTION:${redemption.familyId}:${redemption.bookingId}:${redemption.appliedPkr}`;
}

/** Total credit ISSUED to a family: referral + Vault + cancellation buckets (§1.7.5). */
export function creditIssuedForFamily(ledger: DeskLedger, familyId: string): number {
  return ledger.entries
    .filter(
      (e) =>
        e.kind === 'CREDIT_ISSUED' &&
        e.familyId === familyId &&
        (e.chainEvent === 'REFERRAL_CREDIT' || e.chainEvent === 'VAULT_REWARD' || e.chainEvent === undefined),
    )
    .reduce((total, e) => total + (e.amountPkr ?? 0), 0);
}

/** Credit already APPLIED by a family — fold of recorded redemption anchors. */
export function appliedCreditForFamily(ledger: DeskLedger, familyId: string): number {
  const prefix = `CREDIT_REDEMPTION:${familyId}:`;
  let applied = 0;
  for (const e of ledger.entries) {
    if (e.kind !== 'CLIENT_MILESTONE_COLLECTION') continue;
    for (const ev of e.evidence ?? []) {
      if (ev.startsWith(prefix)) {
        const amount = Number(ev.split(':')[3]);
        if (Number.isInteger(amount) && amount > 0) applied += amount;
      }
    }
  }
  return applied;
}

/** Backed credit available for redemption: issued minus recorded applications. */
export function availableCreditForFamily(ledger: DeskLedger, familyId: string): number {
  return creditIssuedForFamily(ledger, familyId) - appliedCreditForFamily(ledger, familyId);
}

export interface RedemptionPlanParams {
  ledger: DeskLedger;
  familyId: string;
  /** The FUTURE booking the credit is applied against. */
  bookingId: string;
  requestedPkr: number;
}

/**
 * Plan a credit redemption against a future booking. Throws on every
 * constraint breach — the desk cannot record an unbacked application.
 */
export function planCreditRedemption(params: RedemptionPlanParams): CreditRedemption {
  if (!Number.isInteger(params.requestedPkr) || params.requestedPkr <= 0) {
    throw new Error(
      `[loyalty] requestedPkr must be a positive integer, got ${params.requestedPkr}`,
    );
  }
  const state = milestoneStateForBooking(params.ledger, params.bookingId);
  if (state.stage === 'ACCEPTED') {
    throw new Error(
      `[loyalty] redemption refused for ${params.bookingId}: booking is ACCEPTED — credit applies to FUTURE bookings only (§1.7.5)`,
    );
  }
  if (state.stage === 'T14_MISSED' || state.stage === 'GRACE_72H' || state.stage === 'CREW_RELEASED') {
    throw new Error(
      `[loyalty] redemption refused for ${params.bookingId}: ladder is in failure state ${state.stage} — redemption is not a failure rescue path`,
    );
  }

  const quoteInForce = updatedQuotePkr(params.ledger, params.bookingId);
  if (quoteInForce === undefined) {
    throw new Error(
      `[loyalty] redemption refused for ${params.bookingId}: no quote in force — record QUOTE_UPDATED before applying credit (§A3.1)`,
    );
  }
  // Stipulated fees ride INSIDE the collected pool (§A3.1), so collectedPkr
  // already counts toward the quote-based obligation; at acceptance the
  // obligation is the full quote in force.
  const outstanding = quoteInForce - state.collectedPkr;
  if (outstanding <= 0) {
    throw new Error(
      `[loyalty] redemption refused for ${params.bookingId}: no outstanding obligation (quote ${quoteInForce}, collected ${state.collectedPkr})`,
    );
  }

  const available = availableCreditForFamily(params.ledger, params.familyId);
  if (params.requestedPkr > available) {
    throw new Error(
      `[loyalty] redemption refused for ${params.familyId}: requested ${params.requestedPkr} exceeds backed balance ${available} — never issue unbacked credit (G9)`,
    );
  }
  if (params.requestedPkr > outstanding) {
    throw new Error(
      `[loyalty] redemption refused for ${params.bookingId}: requested ${params.requestedPkr} exceeds outstanding obligation ${outstanding} — credit cannot overpay a booking (G9)`,
    );
  }

  return {
    path: 'FUTURE_BOOKING_CREDIT',
    familyId: params.familyId,
    bookingId: params.bookingId,
    appliedPkr: params.requestedPkr,
    cashDuePkr: outstanding - params.requestedPkr,
  };
}
