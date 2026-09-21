/**
 * Loyalty accrual gate — LOYAL-002 (Spec §7.7, §1.7.5 loyalty, §3.4 MI1).
 *
 * "Accrual rules wired to completed events only."
 *
 * §1.7.5: referral rewards are transferable credit with desk-discretionary
 * issuance — "amount set after full project resolution" — and Vault-class
 * rewards are funded by the higher Dignitas margin. Neither may accrue one
 * rupee before the booking has actually RESOLVED: the §3.2 protected milestone payments ladder
 * must stand at ACCEPTED. Incomplete ladders (NONE…PRODUCTION_PAID) and
 * failed ladders (T14_MISSED / GRACE_72H / CREW_RELEASED) never pass this
 * gate, so no accrual can fire on incomplete or cancelled bookings.
 *
 * G1: the desk only ever issues credit the booking has earned.
 * R-08: this module builds the entry input; `appendEntry` records it.
 * The ledger stays the single recording instrument.
 */
import type { DeskLedger, LedgerEntryInput } from './ledger';
import { milestoneStateForBooking } from './milestoneLadder';

/**
 * Hard completion gate: throws unless the booking's ladder is at ACCEPTED.
 * Every credit accrual in the network passes through here (MI1).
 */
export function assertBookingCompleted(ledger: DeskLedger, bookingId: string): void {
  const state = milestoneStateForBooking(ledger, bookingId);
  if (state.stage !== 'ACCEPTED') {
    throw new Error(
      `[loyalty] accrual refused for ${bookingId}: protected milestone payments stage is ${state.stage} — accrual fires on ACCEPTED only (LOYAL-002/§1.7.5: amount set after full project resolution)`,
    );
  }
}

export interface CreditIssuanceParams {
  ledger: DeskLedger;
  /** The resolved booking the credit was earned by (gate basis). */
  bookingId: string;
  /** The family unit RECEIVING the credit (chain primary key, §3.5). */
  familyId: string;
  amountPkr: number;
  at: string;
  /**
   * Desk-discretion / funding evidence recorded WITH the issuance (R-11):
   * the desk memo for a referral credit; the Dignitas-margin anchor for a
   * Vault reward (§1.7.5: the premium margin is the reward's funding
   * mechanism). Never empty.
   */
  evidence: readonly string[];
  note?: string;
  recordedBy?: 'DESK' | 'DEPUTY';
}

function gatedIssuance(
  params: CreditIssuanceParams,
  chainEvent: 'REFERRAL_CREDIT' | 'VAULT_REWARD',
): LedgerEntryInput {
  assertBookingCompleted(params.ledger, params.bookingId);
  if (!Number.isInteger(params.amountPkr) || params.amountPkr <= 0) {
    throw new Error(
      `[loyalty] ${chainEvent} amountPkr must be a positive integer, got ${params.amountPkr}`,
    );
  }
  if (params.evidence.length === 0) {
    throw new Error(
      `[loyalty] ${chainEvent} issuance requires desk-discretion evidence recorded with the entry (R-11)`,
    );
  }
  return {
    at: params.at,
    kind: 'CREDIT_ISSUED',
    bookingId: params.bookingId,
    familyId: params.familyId,
    chainEvent,
    amountPkr: params.amountPkr,
    evidence: [...params.evidence],
    note: params.note,
    recordedBy: params.recordedBy ?? 'DESK',
  };
}

/**
 * Referral credit issuance (§1.7.5: transferable, desk-discretionary,
 * amount set after full project resolution). Refused outright unless the
 * booking's protected milestone payments ladder stands at ACCEPTED.
 */
export function referralCreditIssuance(params: CreditIssuanceParams): LedgerEntryInput {
  return gatedIssuance(params, 'REFERRAL_CREDIT');
}

/**
 * Vault-class reward issuance (§1.7.5: funded by the higher Dignitas
 * margin). Same completion gate — a Vault reward is an accrual too.
 */
export function vaultRewardIssuance(params: CreditIssuanceParams): LedgerEntryInput {
  return gatedIssuance(params, 'VAULT_REWARD');
}
