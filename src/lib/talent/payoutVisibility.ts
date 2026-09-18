/**
 * Talent-facing payout visibility — TALENT-002 (Spec §7.5, §3.4 MI4).
 *
 * "Talent sees anchor states + evidence status; no projected-pay exaggeration."
 *
 * The view is a READ-MODEL over ledger truth (R-08): an anchor is shown as
 * recorded only when a SUPPLIER_ANCHOR_RECORDED moment exists (ONB-003), and
 * a gate is shown as released only when a SUPPLIER_PAYOUT_RELEASE entry
 * exists (DESK-003). `releasedPkr` sums RECORDED releases — actuals only.
 *
 * No projected pay: the view carries the published tranche SCHEDULE percents
 * (35/35/20/10, §1.2) but deliberately exposes NO projected PKR figure —
 * the supplier contract value is a desk-side fact, and guessing it would
 * exaggerate pay (R-15/A-1: values deferred, never guessed).
 */
import type { DeskLedger } from '../desk/ledger';
import { entriesForBooking } from '../desk/ledger';
import { SUPPLIER_ANCHORS, gateForAnchor } from '../desk/payoutAnchors';
import {
  SUPPLIER_GATES,
  SUPPLIER_GATE_TRANCHES,
  supplierPayoutStateForBooking,
  type SupplierGate,
} from '../desk/payouts';

export interface PayoutAnchorView {
  anchor: string;
  gate: SupplierGate;
  /** Position of the anchor's gate in the machine order (BOOKED = 0). */
  gateOrder: number;
  /** Published schedule percent (§1.2); BOOKED carries no tranche. */
  tranchePercent: number | null;
  anchorRecorded: boolean;
  /** Desk clock of the FIRST recorded moment for this anchor. */
  anchorRecordedAt: string | null;
  gateReleased: boolean;
  /** Desk clock of the release entry for this anchor's gate. */
  gateReleasedAt: string | null;
}

export interface PayoutVisibility {
  bookingId: string;
  supplierId: string;
  currentGate: SupplierGate;
  /** Sum of RECORDED SUPPLIER_PAYOUT_RELEASE amounts — actuals only. */
  releasedPkr: number;
  /** Every §5.5 anchor, in machine gate order. */
  anchors: readonly PayoutAnchorView[];
}

/**
 * Fold the ledger into the per-anchor payout view for one booking+supplier.
 * Memory-independent: every flag is a fact of a recorded entry.
 */
export function payoutVisibilityForBooking(
  ledger: DeskLedger,
  bookingId: string,
  supplierId: string,
): PayoutVisibility {
  const recordedAt = new Map<string, string>();
  const releasedAt = new Map<SupplierGate, string>();

  for (const e of entriesForBooking(ledger, bookingId)) {
    if (e.supplierId !== supplierId) continue;
    if (e.kind === 'SUPPLIER_ANCHOR_RECORDED') {
      for (const ev of e.evidence ?? []) {
        if (gateForAnchor(ev) !== null && !recordedAt.has(ev)) recordedAt.set(ev, e.at);
      }
    } else if (e.kind === 'SUPPLIER_PAYOUT_RELEASE') {
      const g = SUPPLIER_GATES.find((x) => x === e.supplierGate);
      if (g && !releasedAt.has(g)) releasedAt.set(g, e.at);
    }
  }

  const state = supplierPayoutStateForBooking(ledger, bookingId, supplierId);

  const anchors: PayoutAnchorView[] = [];
  for (const anchor of SUPPLIER_ANCHORS) {
    const gate = gateForAnchor(anchor);
    if (!gate) continue; // unreachable: SUPPLIER_ANCHORS derive from the gate map
    const release = releasedAt.get(gate);
    const rec = recordedAt.get(anchor);
    anchors.push({
      anchor,
      gate,
      gateOrder: SUPPLIER_GATES.indexOf(gate),
      tranchePercent:
        gate === 'BOOKED' ? null : SUPPLIER_GATE_TRANCHES[gate as Exclude<SupplierGate, 'BOOKED'>],
      anchorRecorded: rec !== undefined,
      anchorRecordedAt: rec ?? null,
      gateReleased: release !== undefined,
      gateReleasedAt: release ?? null,
    });
  }

  return {
    bookingId,
    supplierId,
    currentGate: state.gate,
    releasedPkr: state.releasedPkr,
    anchors,
  };
}
