/**
 * Interim deposit guard — PW-003 (Spec §A2.3, reconciled by §A3.1; §1.1,
 * §1.4, §3.2).
 *
 * "Ladder accepts pre-T-14 top-ups without exceeding 70% pre-PRODUCTION_PAID."
 *
 * The early partial fill of the FUNDED_70 tranche: while the ladder stands
 * between RESERVED and FUNDED_70 (before PRODUCTION_PAID), the desk may
 * record additional client collections toward the cumulative pool. The
 * ceiling is the machine's OWN 70% target — cumulativeTargetPkr('FUNDED_70',
 * quote in force), stipulated fees counted inside the pool (§A3.1) — and no
 * top-up may push the cumulative past it.
 *
 * Out of scope by law:
 *   - PRODUCTION_PAID / ACCEPTED bookings: post-70% collections ride the
 *     normal ladder targets, not interim top-ups;
 *   - failure states (T14_MISSED / GRACE_72H / CREW_RELEASED): the R-19
 *     chase path governs, top-ups are not a rescue lane;
 *   - supplier payouts: this module records client money only — zero
 *     auto-payouts (R-08, MI4);
 *   - "non-refundable" labeling: interim deposits are governed exclusively
 *     by the §1.4 cancellation matrix (invariant refund + retained ===
 *     collected holds on every branch — proven over these ledgers in the
 *     wave verification).
 *
 * MI ordering untouched: T-14 full-70 remains DUE for all bookings (MI3);
 * interim top-ups only fill early, they never waive the deadline.
 */
import type { DeskLedger, LedgerEntryInput } from './ledger';
import {
  cumulativeTargetPkr,
  milestoneCollectionEntry,
  milestoneStateForBooking,
  updatedQuotePkr,
} from './milestoneLadder';

const INTERIM_STAGES = ['RESERVED', 'SECURED', 'FUNDED_70'] as const;

export interface InterimDepositGuard {
  bookingId: string;
  stageBefore: (typeof INTERIM_STAGES)[number];
  collectedBeforePkr: number;
  additionalPkr: number;
  newCumulativePkr: number;
  /** Machine-pinned FUNDED_70 pool target for the quote in force. */
  capPkr: number;
  headroomPkr: number;
}

/**
 * Gate a pre-T-14 top-up. Throws on every breach: unknown ladder position,
 * missing quote basis, or a top-up that would exceed the 70% pool.
 */
export function guardInterimDeposit(
  ledger: DeskLedger,
  bookingId: string,
  additionalPkr: number,
): InterimDepositGuard {
  if (!Number.isInteger(additionalPkr) || additionalPkr <= 0) {
    throw new Error(`[interim-deposit] additionalPkr must be a positive integer, got ${additionalPkr}`);
  }
  const state = milestoneStateForBooking(ledger, bookingId);
  if (!(INTERIM_STAGES as readonly string[]).includes(state.stage)) {
    throw new Error(
      `[interim-deposit] ${bookingId}: ladder stage is ${state.stage} — interim top-ups apply between RESERVED and FUNDED_70 only (§A2.3)`,
    );
  }
  const quoteInForce = updatedQuotePkr(ledger, bookingId);
  if (quoteInForce === undefined) {
    throw new Error(
      `[interim-deposit] ${bookingId}: no quote in force — record QUOTE_UPDATED before interim top-ups (§A3.1)`,
    );
  }
  const capPkr = cumulativeTargetPkr('FUNDED_70', quoteInForce);
  const newCumulativePkr = state.collectedPkr + additionalPkr;
  if (newCumulativePkr > capPkr) {
    throw new Error(
      `[interim-deposit] ${bookingId}: top-up ${additionalPkr} would take the cumulative to ${newCumulativePkr}, past the 70% pool cap ${capPkr} pre-PRODUCTION_PAID (§A2.3)`,
    );
  }
  return {
    bookingId,
    stageBefore: state.stage as (typeof INTERIM_STAGES)[number],
    collectedBeforePkr: state.collectedPkr,
    additionalPkr,
    newCumulativePkr,
    capPkr,
    headroomPkr: capPkr - newCumulativePkr,
  };
}

/**
 * Build the collection entry for a gated top-up (R-08: builds only — the
 * desk appends it via appendEntry; nothing auto-fires anywhere).
 */
export function interimDepositEntry(
  guard: InterimDepositGuard,
  params: { familyId?: string; evidence?: string[]; note?: string; at: string },
): LedgerEntryInput {
  return milestoneCollectionEntry({
    bookingId: guard.bookingId,
    familyId: params.familyId,
    stage: guard.stageBefore,
    amountPkr: guard.additionalPkr,
    at: params.at,
    evidence: params.evidence,
    note: params.note ?? `interim deposit top-up toward the 70% pool (§A2.3) — cumulative ${guard.newCumulativePkr}/${guard.capPkr}`,
  });
}
