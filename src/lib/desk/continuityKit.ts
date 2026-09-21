/**
 * Takeover continuity kit — DESK-006 (B3) per Spec §1.3 and §3.2.
 *
 * B3 (law): takeover is CONTINUITY, NEVER COMPENSATION. §1.3: "backup
 * suppliers take over the work, billed to the slow supplier … Not
 * compensation — continuity." §1.3 is also why the 20% gate (data with
 * guild) and redundant custody exist: "guild-held data + held 10% IS the
 * takeover mechanism."
 *
 * Accordingly, this module contains NO compensation calculation anywhere —
 * not for lateness, not for cancellation, not for takeover. The old promise
 * "Late = automatic compensation" is a quarantined trap (§2.2) and is not
 * resurrected here. The kit exports facts (briefs, schedules, shot lists,
 * vendor contacts, ledger state) so a deputy can reconstruct any booking in
 * one cold read (W1 verification: cold-read test, one pass, zero system
 * knowledge loss).
 *
 * DESK-007 (Blocked – desk input, R-15): deputy identity comes from
 * deskConfig.DESK_DEPUTY (placeholder 'PENDING-DESK-FILL'); the kit states
 * the deputy is NOT a guarantee of compensation.
 */
import type { BookingLedgerRow, DeskLedger } from './ledger';
import { entriesForBooking, sumPkr } from './ledger';
import type { EventDayTable } from './dayTable';
import { milestoneStateForBooking } from './milestoneLadder';
import { supplierPayoutStateForBooking } from './payouts';
import { DESK_DEPUTY } from '../../config/deskConfig';

/** Vendor contacts for the desk directory (§3.2 manual artifacts spirit). */
export interface VendorContact {
  supplierId: string;
  displayName: string;
  role?: string;
  phone?: string;
  city?: string;
}

export interface BookingContinuitySnapshot {
  bookingId: string;
  familyId?: string;
  occasion: EventDayTable['occasion'];
  /** Briefs + schedules: the full day-table, round-trip safe (DESK-001). */
  dayTable: EventDayTable;
  /** Desk-maintained shot lists per booking (desk fills; empty = none yet). */
  shotLists: readonly string[];
  vendorContacts: readonly VendorContact[];
  /** Current client ladder stage + collected total, folded from ledger (DESK-002). */
  milestone protection: { stage: string; collectedPkr: number };
  /** Current supplier gates + released totals, folded from ledger (DESK-003). */
  payouts: ReadonlyArray<{ supplierId: string; gate: string; releasedPkr: number }>;
  /** Cancellation money events, if any, folded from ledger (§1.4). */
  cancellation: { refundPkr: number; retainedPkr: number; creditIssuedPkr: number } | null;
}

export interface ContinuityKit {
  generatedAt: string;
  basis: 'CONTINUITY-NOT-COMPENSATION';
  basisNote: string;
  deputy: {
    name: string;
    authority: string;
    /** DESK-007 verification: kit states deputy is NOT a guarantee of compensation. */
    compensationNote: string;
  };
  bookings: readonly BookingContinuitySnapshot[];
}

function cancellationTotals(ledger: DeskLedger, bookingId: string) {
  const entries = entriesForBooking(ledger, bookingId).filter((e) =>
    e.kind === 'CANCELLATION_REFUND' || e.kind === 'RETENTION' || e.kind === 'CREDIT_ISSUED',
  );
  if (entries.length === 0) return null;
  return {
    refundPkr: sumPkr(entries.filter((e) => e.kind === 'CANCELLATION_REFUND')),
    retainedPkr: sumPkr(entries.filter((e) => e.kind === 'RETENTION')),
    creditIssuedPkr: sumPkr(entries.filter((e) => e.kind === 'CREDIT_ISSUED')),
  };
}

/**
 * Build the one-pass cold-read bundle: briefs / schedules / shot lists /
 * vendor contacts + ledger-folded ladder state per booking (§1 takeover, §3.2).
 */
export function buildContinuityKit(params: {
  bookings: readonly BookingLedgerRow[];
  ledger: DeskLedger;
  vendorContacts: readonly VendorContact[];
  shotListsByBooking?: Readonly<Record<string, readonly string[]>>;
  generatedAt: string;
}): ContinuityKit {
  const contactsBySupplier = new Map(params.vendorContacts.map((c) => [c.supplierId, c]));

  const bookings = params.bookings.map((row) => {
    const shotLists = params.shotListsByBooking?.[row.bookingId] ?? [];
    const milestone protection = milestoneStateForBooking(params.ledger, row.bookingId);
    const payouts = row.supplierIds.map((supplierId) => {
      const state = supplierPayoutStateForBooking(params.ledger, row.bookingId, supplierId);
      return { supplierId, gate: state.gate, releasedPkr: state.releasedPkr };
    });
    return {
      bookingId: row.bookingId,
      familyId: row.familyId,
      occasion: row.event.occasion,
      dayTable: row.event,
      shotLists,
      vendorContacts: row.supplierIds
        .map((id) => contactsBySupplier.get(id))
        .filter((c): c is VendorContact => c !== undefined),
      milestone protection: { stage: milestone protection.stage, collectedPkr: milestone protection.collectedPkr },
      payouts,
      cancellation: cancellationTotals(params.ledger, row.bookingId),
    };
  });

  return {
    generatedAt: params.generatedAt,
    basis: 'CONTINUITY-NOT-COMPENSATION',
    basisNote:
      'Takeover is continuity, never compensation (Spec §1.3 / ruling B3): backup suppliers execute on guild-held data, funded by the held 10%. This kit exports operational facts only — it contains no compensation calculation by design.',
    deputy: {
      name: DESK_DEPUTY.name,
      authority: DESK_DEPUTY.authority,
      compensationNote: DESK_DEPUTY.compensationNote,
    },
    bookings,
  };
}
