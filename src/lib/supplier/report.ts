import type { DeskLedger } from '../desk/ledger';
import type { SupplierEngagementStore } from './engagements';
import { engagementChecklist } from './engagements';
import type { AvailabilityStore } from './availability';
import { availabilityCalendar } from './availability';
import type { CommsStore } from './comms';
import { commsSummary } from './comms';

// Supplier reporting dashboard (Wave-4, supplier-facing).
//
// Every number is folded from ledger truth (R-08: the ledger is the record;
// nothing here computes money the desk has not recorded) plus the supplier's
// own engagement/availability/comms stores. No calendar-derived payouts
// (MI4): released PKR appears only where SUPPLIER_PAYOUT_RELEASE entries
// exist; anchors only where SUPPLIER_ANCHOR_RECORDED entries exist.

export interface SupplierOrderRow {
  bookingId: string;
  /** Anchor moments recorded for this supplier on this booking (§5.5). */
  anchorsRecorded: string[];
  /** Payout releases recorded — record-only truth, never an auto-pay promise. */
  releasedPkr: number;
  /** Supplier-stipulated nonrefundable fees (C-16) on this booking. */
  stipulatedFeesPkr: number;
  acknowledged: boolean;
  shiftLogged: boolean;
  completionConfirmed: boolean;
  outstanding: readonly string[];
}

export interface SupplierReport {
  supplierId: string;
  orders: readonly SupplierOrderRow[];
  totals: {
    orders: number;
    anchorsRecorded: number;
    releasedPkr: number;
    stipulatedFeesPkr: number;
    outstandingActions: number;
  };
  availability: {
    trackedMonths: string[];
    openDays: number;
    limitedDays: number;
    blockedDays: number;
  };
  comms: {
    threads: number;
    awaitingDesk: number;
    awaitingSupplier: number;
    lastMessageAt: string | null;
  };
}

export function buildSupplierReport(
  ledger: DeskLedger,
  engagements: SupplierEngagementStore,
  availability: AvailabilityStore,
  comms: CommsStore,
  supplierId: string,
): SupplierReport {
  const mine = ledger.entries.filter((e) => e.supplierId === supplierId);

  const bookingIds = new Set<string>();
  for (const e of mine) {
    if (e.bookingId) bookingIds.add(e.bookingId);
  }
  for (const a of engagements) {
    if (a.supplierId === supplierId) bookingIds.add(a.bookingId);
  }

  const orders: SupplierOrderRow[] = [...bookingIds].sort().map((bookingId) => {
    const bookingEntries = mine.filter((e) => e.bookingId === bookingId);
    const anchorsRecorded = [
      ...new Set(
        bookingEntries
          .filter((e) => e.kind === 'SUPPLIER_ANCHOR_RECORDED' && e.supplierGate)
          .map((e) => e.supplierGate as string),
      ),
    ];
    const releasedPkr = bookingEntries
      .filter((e) => e.kind === 'SUPPLIER_PAYOUT_RELEASE')
      .reduce((sum, e) => sum + (e.amountPkr ?? 0), 0);
    const stipulatedFeesPkr = bookingEntries
      .filter((e) => e.kind === 'SUPPLIER_FEE_STIPULATED')
      .reduce((sum, e) => sum + (e.amountPkr ?? 0), 0);
    const checklist = engagementChecklist(engagements, supplierId, bookingId);
    return {
      bookingId,
      anchorsRecorded,
      releasedPkr,
      stipulatedFeesPkr,
      acknowledged: checklist.acknowledgedAt !== null,
      shiftLogged: checklist.shiftLogAt !== null,
      completionConfirmed: checklist.completionConfirmedAt !== null,
      outstanding: checklist.outstanding,
    };
  });

  const months = [
    ...new Set(
      availability
        .filter((c) => c.supplierId === supplierId)
        .map((c) => c.date.slice(0, 7)),
    ),
  ].sort();
  let openDays = 0;
  let limitedDays = 0;
  let blockedDays = 0;
  for (const month of months) {
    for (const day of availabilityCalendar(availability, supplierId, month)) {
      if (day.status === 'OPEN') openDays += 1;
      else if (day.status === 'LIMITED') limitedDays += 1;
      else blockedDays += 1;
    }
  }

  const totals = {
    orders: orders.length,
    anchorsRecorded: orders.reduce((s, o) => s + o.anchorsRecorded.length, 0),
    releasedPkr: orders.reduce((s, o) => s + o.releasedPkr, 0),
    stipulatedFeesPkr: orders.reduce((s, o) => s + o.stipulatedFeesPkr, 0),
    outstandingActions: orders.reduce((s, o) => s + o.outstanding.length, 0),
  };

  return {
    supplierId,
    orders: Object.freeze(orders),
    totals,
    availability: {
      trackedMonths: months,
      openDays,
      limitedDays,
      blockedDays,
    },
    comms: commsSummary(comms, supplierId),
  };
}
