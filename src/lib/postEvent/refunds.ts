import { z } from 'zod';
import {
  computeCancellationOutcome,
  CANCELLATION_LAW_NOTES,
  type CancellationInput,
  type CancellationOutcome,
} from '../desk/cancellation';
import type { LedgerEntryInput } from '../desk/ledger';

// Post-event refund processing (Wave-4) — thin, pure wrapper over the
// published cancellation law (Spec §1.4, cancellation.ts). No new money
// math here: this module records the REQUEST, computes the outcome with
// the §1.4 machinery exactly, and prepares RECORD-ONLY ledger entry
// inputs (R-08: the system records what humans dictate — the desk appends
// these to the real ledger; nothing moves money by itself).
//
// Zero-amount outcomes are NOT written to the ledger (ledger = money
// record); the decision itself lives in the operator journal (POST_EVENT).

export const refundRequestSchema = z.strictObject({
  refundId: z.string().min(1),
  at: isoTimestamp(),
  bookingId: z.string().min(1),
  clientRef: z.string().min(1),
  reason: z.string().min(1),
  note: z.string().min(1),
});

function isoTimestamp() {
  return z
    .string()
    .min(1)
    .refine((v) => !Number.isNaN(Date.parse(v)), {
      message: 'at must be a parseable ISO-8601 timestamp',
    });
}

export type RefundRequest = z.infer<typeof refundRequestSchema>;
export type RefundRequestStore = readonly RefundRequest[];

export class RefundError extends Error {
  constructor(message: string) {
    super(`Refund refusal: ${message}`);
    this.name = 'RefundError';
  }
}

export function openRefundRequest(
  store: RefundRequestStore,
  input: RefundRequest,
): RefundRequestStore {
  const parsed = refundRequestSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues
      .map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('; ');
    throw new RefundError(`invalid refund request (${issue})`);
  }
  if (store.some((r) => r.refundId === input.refundId)) {
    throw new RefundError(`refund ${input.refundId} already recorded — ids are append-only`);
  }
  return Object.freeze([...store, parsed.data]);
}

/**
 * §1.4 outcome for a refund request: the cancellation moment IS the
 * request moment. All law inputs come from ledger truth (collected,
 * initial deposit, quote in force, sunk costs, stipulated fees).
 */
export function refundOutcomeFor(
  request: RefundRequest,
  lawInputs: CancellationInput & { bookingPaymentAt: string; t14Iso: string },
): CancellationOutcome {
  return computeCancellationOutcome({
    ...lawInputs,
    cancelledAt: request.at,
  });
}

/**
 * Record-only ledger entry inputs for an outcome (R-08). Emits:
 * - CANCELLATION_REFUND when refundPkr > 0
 * - CREDIT_ISSUED when the §1.4 credit reconciliation issues credit
 * Zero amounts emit NOTHING — the desk journals the zero decision instead.
 */
export function refundLedgerEntries(
  request: RefundRequest,
  outcome: CancellationOutcome,
  params: { at: string; recordedBy: 'DESK' | 'DEPUTY' },
): readonly LedgerEntryInput[] {
  const entries: LedgerEntryInput[] = [];
  const evidence = [
    `refund:${request.refundId}`,
    `window:${outcome.window}`,
    CANCELLATION_LAW_NOTES[outcome.window],
  ];
  if (outcome.refundPkr > 0) {
    entries.push({
      at: params.at,
      kind: 'CANCELLATION_REFUND',
      bookingId: request.bookingId,
      amountPkr: outcome.refundPkr,
      evidence,
      note: `Refund per §1.4 (${outcome.window}) on request ${request.refundId} — ${request.reason}`,
      recordedBy: params.recordedBy,
    });
  }
  if (outcome.creditIssued && outcome.creditPkr > 0) {
    entries.push({
      at: params.at,
      kind: 'CREDIT_ISSUED',
      bookingId: request.bookingId,
      amountPkr: outcome.creditPkr,
      evidence,
      note: `Transferable credit per §1.4/§3.4 on request ${request.refundId} (net of receipted sunk costs, 50% cap)`,
      recordedBy: params.recordedBy,
    });
  }
  return Object.freeze(entries);
}
