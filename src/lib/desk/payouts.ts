/**
 * Supplier payout ladder — Spec §1.2 (70/20/10 tranche → 35/35/20/10 gates)
 * + §3.2 machine supplier side. DESK-003 (MI4) with evidence anchors.
 *
 * §3.2 machine (verbatim):
 *   Supplier side: BOOKED → SHIFT_END(35%) → DATA_WITH_GUILD(35%) →
 *                  ALL_SHIFTS_DONE + COMPLETE_BACKUP(20%) → FINAL_HANDOVER_CONFIRMED(10%)
 *
 * §1.2 basis:
 *   70% tranche: half on shift end; half when the guild receives the data.
 *   20%: after all project shifts end — only if complete backups of ALL data
 *        are with the guild (redundant custody: physical drive + cloud copy,
 *        §3.2 Data custody).
 *   10%: supplier confirms final handover of edited content + raws.
 *
 * Gate order may NEVER be skipped or reordered (MI1; §3.4 "No payout gate may
 * be skipped"; §5.5 "No payout releases without its gate evidence").
 *
 * R-08 (law): a desk-discretion release is a ledger entry, NOT auto-pay.
 * Nothing in this module moves money; it produces ledger entries the desk
 * records (§1.2: "The system records the ledger entries; the desk dictates
 * the distribution").
 */
import type { LedgerEntryInput } from './ledger';
import { entriesForBooking, type DeskLedger } from './ledger';

/** Supplier gates in machine order (§3.2). BOOKED carries no tranche. */
export const SUPPLIER_GATES = [
  'BOOKED',
  'SHIFT_END',
  'DATA_WITH_GUILD',
  'ALL_SHIFTS_DONE_COMPLETE_BACKUP',
  'FINAL_HANDOVER_CONFIRMED',
] as const;
export type SupplierGate = (typeof SUPPLIER_GATES)[number];

/** Tranche released AT each gate — G1 closure: 35+35+20+10 = 100. */
export const SUPPLIER_GATE_TRANCHES: Record<Exclude<SupplierGate, 'BOOKED'>, number> = {
  SHIFT_END: 35,
  DATA_WITH_GUILD: 35,
  ALL_SHIFTS_DONE_COMPLETE_BACKUP: 20,
  FINAL_HANDOVER_CONFIRMED: 10,
};

/**
 * Evidence anchors per gate (MI4: "Each anchor requires recorded evidence
 * moment before release"; §5.5 gate-evidence enumeration; R-11: release =
 * declared gate + recorded evidence). Anchor IDs are stable ledger strings.
 */
export const REQUIRED_GATE_EVIDENCE: Record<SupplierGate, readonly string[]> = Object.freeze({
  BOOKED: [],
  SHIFT_END: ['SHIFT_LOG'], // shift lead completion message, verified by desk (§3.2 Shift logging)
  DATA_WITH_GUILD: ['GUILD_DATA_RECEIPT'], // data receipt verified the same way (§3.2)
  ALL_SHIFTS_DONE_COMPLETE_BACKUP: ['ALL_SHIFTS_DONE', 'COMPLETE_BACKUP_REDUNDANT_CUSTODY'], // physical + cloud before 20% (§1.2, §3.2)
  FINAL_HANDOVER_CONFIRMED: ['HANDOVER_CONFIRMATION'], // supplier confirms edited content + raws to client (§1.2)
});

export function nextSupplierGate(gate: SupplierGate): SupplierGate | null {
  const idx = SUPPLIER_GATES.indexOf(gate);
  if (idx < 0) throw new Error(`[payouts] unknown gate: ${gate}`);
  return idx === SUPPLIER_GATES.length - 1 ? null : SUPPLIER_GATES[idx + 1];
}

/**
 * Enforce machine order (MI1). Only from → next(from) is legal; skips,
 * reorders, repeats and backwards moves throw.
 */
export function assertGateAdvance(from: SupplierGate, to: SupplierGate): void {
  const expected = nextSupplierGate(from);
  if (expected !== to) {
    throw new Error(
      `[payouts] gate order violation: ${from} → ${to} (machine order is BOOKED → SHIFT_END → DATA_WITH_GUILD → ALL_SHIFTS_DONE+COMPLETE_BACKUP → FINAL_HANDOVER_CONFIRMED; §3.2/MI1)`,
    );
  }
}

/** Integer-rupee tranche for a gate against the supplier contract value. */
export function gateTranchePkr(gate: Exclude<SupplierGate, 'BOOKED'>, supplierContractPkr: number): number {
  if (!Number.isInteger(supplierContractPkr) || supplierContractPkr < 0) {
    throw new Error(`[payouts] supplierContractPkr must be a non-negative integer, got ${supplierContractPkr}`);
  }
  return Math.round((SUPPLIER_GATE_TRANCHES[gate] * supplierContractPkr) / 100);
}

export interface GateRelease {
  /** RECORD-ONLY ledger entry (R-08: this is not money movement). */
  entry: LedgerEntryInput;
  amountPkr: number;
  gate: SupplierGate;
}

/**
 * Assert order + evidence, then produce the SUPPLIER_PAYOUT_RELEASE ledger
 * entry. Throws if `toGate` is not the immediate next gate (skip/reorder) or
 * if any required evidence anchor for `toGate` is missing (§5.5; R-11).
 */
export function assertGateRelease(params: {
  fromGate: SupplierGate;
  toGate: Exclude<SupplierGate, 'BOOKED'>;
  evidence: readonly string[];
  bookingId: string;
  supplierId: string;
  supplierContractPkr: number;
  at: string;
  recordedBy?: 'DESK' | 'DEPUTY';
  note?: string;
}): GateRelease {
  assertGateAdvance(params.fromGate, params.toGate);
  const required = REQUIRED_GATE_EVIDENCE[params.toGate];
  const missing = required.filter((anchor) => !params.evidence.includes(anchor));
  if (missing.length > 0) {
    throw new Error(
      `[payouts] gate ${params.toGate} missing required evidence anchor(s): ${missing.join(', ')} (§5.5, R-11)`,
    );
  }
  const amountPkr = gateTranchePkr(params.toGate, params.supplierContractPkr);
  return {
    gate: params.toGate,
    amountPkr,
    entry: {
      at: params.at,
      kind: 'SUPPLIER_PAYOUT_RELEASE',
      bookingId: params.bookingId,
      supplierId: params.supplierId,
      supplierGate: params.toGate,
      amountPkr,
      evidence: [...params.evidence],
      note: params.note ?? `Payout ${SUPPLIER_GATE_TRANCHES[params.toGate]}% at ${params.toGate} — recorded, not auto-paid (R-08)`,
      recordedBy: params.recordedBy ?? 'DESK',
    },
  };
}

export interface ShiftEndAllocation {
  /** Day the allocation covers (YYYY-MM-DD) — desk dictates, day-wise. */
  dayDate: string;
  amountPkr: number;
}

/**
 * Desk-discretion distribution of the initial 35% (shift-end portion) across
 * individual days/crews (§1.2: the desk exercises full discretion in how the
 * initial 35% is released; the system records, the desk dictates — R-08).
 * Produces a DESK_DISTRIBUTION entry; allocations must sum to the portion
 * being distributed.
 */
export function recordShiftEndDistribution(params: {
  bookingId: string;
  supplierId: string;
  allocations: readonly ShiftEndAllocation[];
  portionTotalPkr: number;
  at: string;
  note?: string;
}): LedgerEntryInput {
  const allocated = params.allocations.reduce((t, a) => t + a.amountPkr, 0);
  if (allocated !== params.portionTotalPkr) {
    throw new Error(
      `[payouts] DESK_DISTRIBUTION allocations (${allocated}) must sum exactly to the portion total (${params.portionTotalPkr})`,
    );
  }
  return {
    at: params.at,
    kind: 'DESK_DISTRIBUTION',
    bookingId: params.bookingId,
    supplierId: params.supplierId,
    amountPkr: allocated,
    note:
      params.note ??
      `Desk-discretion distribution of the 35% shift-end portion across days: ${params.allocations
        .map((a) => `${a.dayDate}=${a.amountPkr}`)
        .join(', ')} (§1.2 — system records; desk dictates; R-08)`,
    recordedBy: 'DESK',
  };
}

export interface SupplierPayoutReadModel {
  gate: SupplierGate;
  releasedPkr: number;
}

/**
 * Read model (DESK-002/003 desk rails): fold ledger entries into the current
 * supplier gate + released total for a booking (optionally per supplier).
 */
export function supplierPayoutStateForBooking(
  ledger: DeskLedger,
  bookingId: string,
  supplierId?: string,
): SupplierPayoutReadModel {
  const entries = entriesForBooking(ledger, bookingId).filter(
    (e) => e.kind === 'SUPPLIER_PAYOUT_RELEASE' && (supplierId === undefined || e.supplierId === supplierId),
  );
  let gate: SupplierGate = 'BOOKED';
  for (const e of entries) {
    const g = SUPPLIER_GATES.find((x) => x === e.supplierGate);
    if (g) gate = g;
  }
  const releasedPkr = entries.reduce((t, e) => t + (e.amountPkr ?? 0), 0);
  return { gate, releasedPkr };
}
