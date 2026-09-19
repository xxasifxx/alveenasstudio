import { z } from 'zod';

// Supplier order management (Wave-4, supplier-facing).
//
// The supplier's orders are bookings where the ledger records their
// supplierId (anchors, stipulated fees, payout releases). On top of ledger
// truth, the supplier drives their own action checklist — acknowledge the
// assignment, log the shift, confirm completion. These actions are recorded
// in an append-only, strict-schema store; the desk can see the same
// checklist (R-08 spirit: the system records, humans dictate).

export const ENGAGEMENT_ACTION_KINDS = Object.freeze([
  'ACKNOWLEDGEMENT', // supplier accepts the assignment
  'SHIFT_LOG', // supplier logs the shift (feeds the SHIFT_LOG anchor evidence)
  'COMPLETION_CONFIRM', // supplier confirms handover-complete
] as const);
export type EngagementActionKind = (typeof ENGAGEMENT_ACTION_KINDS)[number];

const isoTimestamp = z
  .string()
  .min(1)
  .refine((v) => !Number.isNaN(Date.parse(v)), {
    message: 'at must be a parseable ISO-8601 timestamp',
  });

export const supplierEngagementActionSchema = z.strictObject({
  at: isoTimestamp,
  supplierId: z.string().min(1),
  bookingId: z.string().min(1),
  kind: z.enum(ENGAGEMENT_ACTION_KINDS),
  /** Required details — a shift log without details is not a shift log. */
  note: z.string().trim().min(1),
});

export type SupplierEngagementAction = z.infer<typeof supplierEngagementActionSchema>;
export type SupplierEngagementStore = readonly SupplierEngagementAction[];

export class SupplierEngagementError extends Error {
  constructor(message: string) {
    super(`Supplier engagement refusal: ${message}`);
    this.name = 'SupplierEngagementError';
  }
}

export function appendEngagementAction(
  store: SupplierEngagementStore,
  input: SupplierEngagementAction,
): SupplierEngagementStore {
  const parsed = supplierEngagementActionSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues
      .map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('; ');
    throw new SupplierEngagementError(`invalid action (${issue})`);
  }
  const duplicate = store.some(
    (a) =>
      a.supplierId === input.supplierId &&
      a.bookingId === input.bookingId &&
      a.kind === input.kind,
  );
  if (duplicate) {
    throw new SupplierEngagementError(
      `${input.kind} already recorded for booking ${input.bookingId}`,
    );
  }
  return Object.freeze([...store, parsed.data]);
}

export function engagementActionsFor(
  store: SupplierEngagementStore,
  supplierId: string,
): SupplierEngagementStore {
  return Object.freeze(store.filter((a) => a.supplierId === supplierId));
}

export interface EngagementChecklist {
  bookingId: string;
  acknowledgedAt: string | null;
  shiftLogAt: string | null;
  completionConfirmedAt: string | null;
  /** Kinds still outstanding, in journey order. */
  outstanding: readonly EngagementActionKind[];
}

export function engagementChecklist(
  store: SupplierEngagementStore,
  supplierId: string,
  bookingId: string,
): EngagementChecklist {
  const mine = store.filter((a) => a.supplierId === supplierId && a.bookingId === bookingId);
  const at = (kind: EngagementActionKind) =>
    mine.find((a) => a.kind === kind)?.at ?? null;
  const outstanding = ENGAGEMENT_ACTION_KINDS.filter((k) => !mine.some((a) => a.kind === k));
  return {
    bookingId,
    acknowledgedAt: at('ACKNOWLEDGEMENT'),
    shiftLogAt: at('SHIFT_LOG'),
    completionConfirmedAt: at('COMPLETION_CONFIRM'),
    outstanding: Object.freeze([...outstanding]),
  };
}

/** Every booking the supplier touches, with its checklist state. */
export function supplierOrderBook(
  store: SupplierEngagementStore,
  supplierId: string,
): readonly EngagementChecklist[] {
  const bookingIds = [
    ...new Set(
      store.filter((a) => a.supplierId === supplierId).map((a) => a.bookingId),
    ),
  ];
  return Object.freeze(
    bookingIds.map((b) => engagementChecklist(store, supplierId, b)),
  );
}
