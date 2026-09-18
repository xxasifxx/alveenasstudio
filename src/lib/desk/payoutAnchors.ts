/**
 * Payout-gate evidence moments — ONB-003 (Spec §3.4 MI4, §5.5, §7.4).
 *
 * MI4: "Each anchor requires recorded evidence moment before release." The
 * gates and their tranches (35/35/20/10) live in payouts.ts (DESK-003, Wave
 * 1); that machine accepts an evidence ARRAY at release time. ONB-003 encodes
 * the anchors as EVIDENCE MOMENTS in the ledger: the desk records the moment
 * the evidence event happens (shift log verified, data receipt confirmed…),
 * and release then consumes the RECORDED moments — never a calendar date,
 * never a caller-asserted array.
 *
 * Anchor IDs are the fixed §5.5 enumeration (stable ledger strings, reused
 * from REQUIRED_GATE_EVIDENCE). A record attempt with anything else — e.g. a
 * date-shaped string — is refused: anchors are semantic events, not dates.
 *
 * R-08 (law): an anchor moment is a ledger entry, NOT money. The moment
 * carries no amountPkr; the tranche moves only at the gate release, which
 * stays a record-only SUPPLIER_PAYOUT_RELEASE entry (payouts.ts).
 */
import type { LedgerEntryInput } from './ledger';
import { entriesForBooking, type DeskLedger } from './ledger';
import {
  REQUIRED_GATE_EVIDENCE,
  SUPPLIER_GATES,
  assertGateRelease,
  type SupplierGate,
} from './payouts';

/** The fixed MI4 anchor enumeration, derived from the §5.5 gate-evidence map. */
export const SUPPLIER_ANCHORS: readonly string[] = Object.freeze(
  SUPPLIER_GATES.flatMap((g) => REQUIRED_GATE_EVIDENCE[g]),
);

/** Which gate an anchor belongs to (null for unknown anchors). */
export function gateForAnchor(anchor: string): SupplierGate | null {
  for (const g of SUPPLIER_GATES) {
    if (REQUIRED_GATE_EVIDENCE[g].includes(anchor)) return g;
  }
  return null;
}

/**
 * Record one evidence moment. The anchor id rides the entry's evidence set
 * (R-11: evidence anchors are recorded WITH the entry); any additional desk
 * artifacts (WhatsApp refs, file ids) append after it.
 */
export function anchorMomentEntry(params: {
  bookingId: string;
  supplierId: string;
  anchor: string;
  /** Verifiable desk artifacts beyond the anchor id itself (R-11). */
  evidence?: readonly string[];
  at: string;
  note?: string;
  recordedBy?: 'DESK' | 'DEPUTY';
}): LedgerEntryInput {
  const gate = gateForAnchor(params.anchor);
  if (!gate) {
    throw new Error(
      `[payout-anchors] unknown anchor: ${params.anchor} — MI4 anchors are the fixed §5.5 enumeration (${SUPPLIER_ANCHORS.join(', ')}); calendar dates are not anchors`,
    );
  }
  return {
    at: params.at,
    kind: 'SUPPLIER_ANCHOR_RECORDED',
    bookingId: params.bookingId,
    supplierId: params.supplierId,
    supplierGate: gate,
    evidence: [params.anchor, ...(params.evidence ?? [])],
    note:
      params.note ??
      `Evidence moment recorded: ${params.anchor} (gate ${gate}) — release consumes recorded moments, never calendar dates (MI4, §5.5)`,
    recordedBy: params.recordedBy ?? 'DESK',
  };
}

/** All evidence strings recorded as anchor moments for this booking+supplier. */
function recordedEvidence(ledger: DeskLedger, bookingId: string, supplierId: string): string[] {
  return entriesForBooking(ledger, bookingId)
    .filter((e) => e.kind === 'SUPPLIER_ANCHOR_RECORDED' && e.supplierId === supplierId)
    .flatMap((e) => e.evidence ?? []);
}

/**
 * Gate release driven by the LEDGER: the required §5.5 anchors for `toGate`
 * must already be RECORDED as evidence moments for this booking+supplier —
 * missing anchors throw (release blocked, §5.5/R-11). Delegates to the
 * Wave-1 machine (order enforcement + record-only release entry).
 */
export function assertGateReleaseFromLedger(params: {
  ledger: DeskLedger;
  bookingId: string;
  supplierId: string;
  fromGate: SupplierGate;
  toGate: Exclude<SupplierGate, 'BOOKED'>;
  supplierContractPkr: number;
  at: string;
  recordedBy?: 'DESK' | 'DEPUTY';
  note?: string;
}) {
  return assertGateRelease({
    fromGate: params.fromGate,
    toGate: params.toGate,
    evidence: recordedEvidence(params.ledger, params.bookingId, params.supplierId),
    bookingId: params.bookingId,
    supplierId: params.supplierId,
    supplierContractPkr: params.supplierContractPkr,
    at: params.at,
    recordedBy: params.recordedBy,
    note: params.note,
  });
}
