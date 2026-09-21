/**
 * §A2.2 conditional supplier-securitizing deposit (PW-002, Wave 2).
 *
 * When a supplier withholds binding confirmation pending a financial
 * guarantee (peak high-demand months), the desk formally notifies the client
 * of a cumulative deposit target on a sliding scale between 25% and 70% of
 * the total booking cost — desk-set per booking, peak-demand basis recorded.
 * Upon receipt the supplier's commitment becomes binding; withdrawal
 * thereafter is supplier-side breach under §1.3 (B3: continuity, never
 * compensation).
 *
 * R-08: this module RECORDS the notice as a ledger artifact — nothing moves
 * money. The §A2.3 ladder interaction is untouched: an interim deposit is an
 * early partial application of the FUNDED_70 tranche; protected milestone payments receipts are
 * recorded via the §3.2 ladder (milestoneLadder.ts), never here.
 *
 * R-15: default sliding factors live in deskConfig (DEPOSIT_SLIDING_FACTORS)
 * and are `null` until the desk fills them — the calculator never guesses a
 * target. The desk supplies the percent per booking; the calculator clamps
 * to [25, 70], and the LEDGER REFUSES out-of-band targets at the recording
 * boundary (LedgerEntrySchema.depositTargetPercent).
 */
import type { DeskLedger, LedgerEntryInput } from './ledger';
import { entriesForBooking } from './ledger';
import {
  DEPOSIT_TARGET_CEILING_PERCENT,
  DEPOSIT_TARGET_FLOOR_PERCENT,
} from '../../config/deskConfig';

/** Spec-pinned sliding-scale bounds (§A2.2) — exported for desk surfaces. */
export const DEPOSIT_TARGET_BOUNDS = {
  floorPercent: DEPOSIT_TARGET_FLOOR_PERCENT,
  ceilingPercent: DEPOSIT_TARGET_CEILING_PERCENT,
} as const;

/**
 * Clamp a desk-supplied target onto the §A2.2 sliding scale [25, 70]
 * (whole percents). Non-finite input is refused, not silently clamped.
 */
export function clampDepositTargetPercent(percent: number): number {
  if (!Number.isFinite(percent)) {
    throw new Error(`[deposit-notice] target percent must be finite, got ${percent}`);
  }
  return Math.min(
    DEPOSIT_TARGET_CEILING_PERCENT,
    Math.max(DEPOSIT_TARGET_FLOOR_PERCENT, Math.round(percent)),
  );
}

export interface DepositNoticeArtifact {
  bookingId: string;
  /** The supplier whose binding confirmation is pending the guarantee. */
  supplierId: string;
  /** Clamped cumulative target — always inside [25, 70] (§A2.2). */
  targetPercent: number;
  /** Whole-rupee amount the target percent represents. */
  targetPkr: number;
  /** Peak-demand basis recorded on the notice (§A2.2). */
  peakBasis: string;
  issuedAtIso: string;
  /** The formal client notice — the ledger-referenced artifact text. */
  noticeText: string;
}

/** Whole-rupee amount a clamped target percent represents of the total. */
export function computeDepositTargetPkr(totalBookingPkr: number, targetPercent: number): number {
  if (!Number.isInteger(totalBookingPkr) || totalBookingPkr <= 0) {
    throw new Error(`[deposit-notice] totalBookingPkr must be a positive integer, got ${totalBookingPkr}`);
  }
  return Math.round((totalBookingPkr * clampDepositTargetPercent(targetPercent)) / 100);
}

/**
 * Build the formal client notice. The artifact links booking + supplier +
 * target + peak basis (PW-002 verification column); the percent is clamped
 * to [25, 70] by construction.
 */
export function buildDepositNotice(params: {
  bookingId: string;
  supplierId: string;
  totalBookingPkr: number;
  targetPercent: number;
  peakBasis: string;
  issuedAtIso: string;
}): DepositNoticeArtifact {
  const bookingId = params.bookingId.trim();
  const supplierId = params.supplierId.trim();
  const peakBasis = params.peakBasis.trim();
  if (!bookingId || !supplierId) {
    throw new Error('[deposit-notice] bookingId and supplierId are required');
  }
  if (!peakBasis) {
    throw new Error('[deposit-notice] peak-demand basis must be recorded (§A2.2)');
  }
  const targetPercent = clampDepositTargetPercent(params.targetPercent);
  const targetPkr = computeDepositTargetPkr(params.totalBookingPkr, targetPercent);
  const noticeText = [
    'FORMAL NOTICE — CONDITIONAL SUPPLIER-SECURITIZING DEPOSIT (§A2.2)',
    `Booking: ${bookingId}`,
    `Supplier commitment pending: ${supplierId}`,
    `Peak-demand basis: ${peakBasis}`,
    `Required cumulative deposit: ${targetPercent}% of the total booking cost (PKR ${targetPkr.toLocaleString('en-PK')}).`,
    'This deposit counts toward the 70% cumulative due by T-14 and is governed by the standard cancellation law. Upon receipt, your supplier\'s commitment becomes binding.',
  ].join('\n');
  return { bookingId, supplierId, targetPercent, targetPkr, peakBasis, issuedAtIso: params.issuedAtIso, noticeText };
}

/**
 * Ledger artifact for an issued notice — RECORD ONLY (R-08). No amountPkr:
 * a notice is not money; receipts are §3.2 ladder entries.
 */
export function depositNoticeEntry(notice: DepositNoticeArtifact): LedgerEntryInput {
  return {
    at: notice.issuedAtIso,
    kind: 'DEPOSIT_NOTICE',
    bookingId: notice.bookingId,
    supplierId: notice.supplierId,
    depositTargetPercent: notice.targetPercent,
    evidence: [`deposit-notice:${notice.bookingId}:${notice.supplierId}`],
    note: notice.noticeText,
    recordedBy: 'DESK',
  };
}

export interface DepositNoticeRecord {
  seq: number;
  at: string;
  bookingId: string;
  supplierId: string;
  targetPercent: number;
  noticeText: string;
}

/** Fold the ledger into issued notices for a booking — all ledger-referenced. */
export function depositNoticesForBooking(ledger: DeskLedger, bookingId: string): DepositNoticeRecord[] {
  return entriesForBooking(ledger, bookingId)
    .filter((e) => e.kind === 'DEPOSIT_NOTICE' && e.depositTargetPercent !== undefined)
    .map((e) => ({
      seq: e.seq,
      at: e.at,
      bookingId: e.bookingId as string,
      supplierId: e.supplierId as string,
      targetPercent: e.depositTargetPercent as number,
      noticeText: e.note ?? '',
    }));
}
