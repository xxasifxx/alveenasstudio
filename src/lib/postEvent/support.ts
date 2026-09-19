import { z } from 'zod';
import type { SlaRecord } from '../desk/slaTracker';

// Post-event support requests (Wave-4, post-event customer experience).
//
// A client raises a request after the event (delivery issue, quality
// concern, refund request…). The store is append-only and strict-schema;
// state is DERIVED from the transition trail — never mutated in place.
// The §4.3 desk SLA (2h business-hours response, deputy keeps it alive)
// is reused verbatim: the desk's first transition on a request is the
// outbound response for SLA purposes (DESK-010 machinery, no new SLA
// numbers invented — operator law R-27 constraint 1).

export const SUPPORT_REQUEST_CATEGORIES = Object.freeze([
  'DELIVERY_ISSUE', // files not delivered / late delivery / wrong set
  'QUALITY_CONCERN', // coverage quality, album, grade
  'REFUND_REQUEST', // money-path — resolution flows through refunds.ts
  'SCHEDULE_CONFLICT', // post-event schedule disputes (reshoot, pickup)
  'OTHER',
] as const);
export type SupportRequestCategory = (typeof SUPPORT_REQUEST_CATEGORIES)[number];

export const SUPPORT_REQUEST_STATES = Object.freeze([
  'OPEN',
  'IN_REVIEW',
  'ESCALATED',
  'RESOLVED',
] as const);
export type SupportRequestState = (typeof SUPPORT_REQUEST_STATES)[number];

export const SUPPORT_DESK_ACTORS = Object.freeze(['DEPUTY', 'ALVEENA'] as const);
export type SupportDeskActor = (typeof SUPPORT_DESK_ACTORS)[number];

const isoTimestamp = z
  .string()
  .min(1)
  .refine((v) => !Number.isNaN(Date.parse(v)), {
    message: 'at must be a parseable ISO-8601 timestamp',
  });

export const supportRequestSchema = z.strictObject({
  requestId: z.string().min(1),
  at: isoTimestamp,
  bookingId: z.string().min(1),
  /** Client-side reference (name/handle on the desk clock frame). */
  clientRef: z.string().min(1),
  category: z.enum(SUPPORT_REQUEST_CATEGORIES),
  subject: z.string().min(1),
  details: z.string().min(1),
});

export type SupportRequest = z.infer<typeof supportRequestSchema>;
export type SupportRequestStore = readonly SupportRequest[];

export const supportTransitionSchema = z.strictObject({
  requestId: z.string().min(1),
  at: isoTimestamp,
  actor: z.enum(SUPPORT_DESK_ACTORS),
  from: z.enum(SUPPORT_REQUEST_STATES),
  to: z.enum(SUPPORT_REQUEST_STATES),
  /** Every desk move is explained — the trail must read like the work order's logging assumption. */
  note: z.string().min(1),
});

export type SupportTransition = z.infer<typeof supportTransitionSchema>;
export type SupportTransitionStore = readonly SupportTransition[];

export class SupportError extends Error {
  constructor(message: string) {
    super(`Support refusal: ${message}`);
    this.name = 'SupportError';
  }
}

export function openSupportRequest(
  store: SupportRequestStore,
  input: SupportRequest,
): SupportRequestStore {
  const parsed = supportRequestSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues
      .map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('; ');
    throw new SupportError(`invalid request (${issue})`);
  }
  if (store.some((r) => r.requestId === input.requestId)) {
    throw new SupportError(`request ${input.requestId} already open — request ids are append-only`);
  }
  return Object.freeze([...store, parsed.data]);
}

/** Current state = the LAST transition's `to`; no transitions ⇒ OPEN. */
export function supportRequestState(
  transitions: SupportTransitionStore,
  requestId: string,
): SupportRequestState {
  const mine = transitions.filter((t) => t.requestId === requestId);
  if (mine.length === 0) return 'OPEN';
  return mine[mine.length - 1].to;
}

export function recordSupportTransition(
  requests: SupportRequestStore,
  transitions: SupportTransitionStore,
  input: SupportTransition,
): SupportTransitionStore {
  const parsed = supportTransitionSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues
      .map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('; ');
    throw new SupportError(`invalid transition (${issue})`);
  }
  if (!requests.some((r) => r.requestId === input.requestId)) {
    throw new SupportError(`unknown request ${input.requestId}`);
  }
  const current = supportRequestState(transitions, input.requestId);
  if (current === 'RESOLVED') {
    throw new SupportError(`request ${input.requestId} is RESOLVED — terminal, no further transitions`);
  }
  if (input.from !== current) {
    throw new SupportError(
      `stale from-state: request ${input.requestId} is ${current}, transition claims ${input.from}`,
    );
  }
  if (input.to === input.from) {
    throw new SupportError(`no-op transition ${input.from} → ${input.to} on ${input.requestId}`);
  }
  return Object.freeze([...transitions, parsed.data]);
}

export interface SupportCase {
  request: SupportRequest;
  state: SupportRequestState;
  /** Desk's first move — the SLA outbound moment, if any. */
  firstDeskResponseAt: string | null;
  respondedBy: SupportDeskActor | null;
}

export function supportCase(
  requests: SupportRequestStore,
  transitions: SupportTransitionStore,
  requestId: string,
): SupportCase {
  const request = requests.find((r) => r.requestId === requestId);
  if (!request) throw new SupportError(`unknown request ${requestId}`);
  const mine = transitions.filter((t) => t.requestId === requestId);
  const first = mine[0] ?? null;
  return {
    request,
    state: supportRequestState(transitions, requestId),
    firstDeskResponseAt: first?.at ?? null,
    respondedBy: first?.actor ?? null,
  };
}

/** §4.3 SLA records derived from the trail — feed into buildSlaReport. */
export function supportSlaRecords(
  requests: SupportRequestStore,
  transitions: SupportTransitionStore,
): readonly SlaRecord[] {
  return Object.freeze(
    requests.map((r): SlaRecord => {
      const first = transitions.find((t) => t.requestId === r.requestId);
      return {
        inboundAt: r.at,
        outboundAt: first?.at,
        respondedBy: first?.actor,
        bookingId: r.bookingId,
      };
    }),
  );
}
