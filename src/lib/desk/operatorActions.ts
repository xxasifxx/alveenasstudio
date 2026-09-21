import { z } from 'zod';

// Operator action journal (Wave-4).
//
// Operator work order (2026-09-18), core assumption for E2E flows:
//   "all operator actions are properly logged in the system with accurate
//    timestamps, user identifiers, and action details."
//
// This module makes that assumption a system property. Every journaled desk
// decision carries an ISO-8601 timestamp (at), an actor identifier (actor),
// and required action details. The journal is append-only and frozen, in the
// same spirit as the booking ledger (R-08: the system records; the desk
// dictates). The journal is the WHO/WHEN/WHY layer above the ledger's WHAT.

export const OPERATOR_ACTORS = Object.freeze(['ALVEENA', 'DEPUTY'] as const);
export type OperatorActor = (typeof OPERATOR_ACTORS)[number];

export const OPERATOR_ACTION_CATEGORIES = Object.freeze([
  'BRIEF', // brief intake / desk completion
  'MILESTONE', // ladder advances, stage holds
  'PAYOUT', // supplier anchors, desk-discretion distribution, releases
  'PLATFORM_CUT', // T-14 spread cut
  'CANCELLATION', // cancellation law decisions
  'SLA', // inbound responses, breach handling
  'CONTINUITY', // kit compilation, takeover
  'CONFIG_FILL', // desk slots (R-15 consumption points)
  'SUPPLIER', // supplier-facing desk actions (engagements, availability, comms)
  'POST_EVENT', // post-event resolution (support, refunds, feedback, issues)
] as const);
export type OperatorActionCategory = (typeof OPERATOR_ACTION_CATEGORIES)[number];

export const OPERATOR_SUBJECT_TYPES = Object.freeze([
  'BOOKING',
  'SUPPLIER',
  'CONFIG',
  'QUOTE',
  'SUPPORT_REQUEST',
  'FEEDBACK',
] as const);
export type OperatorSubjectType = (typeof OPERATOR_SUBJECT_TYPES)[number];

const isoTimestamp = z
  .string()
  .min(1)
  .refine((v) => !Number.isNaN(Date.parse(v)), {
    message: 'at must be a parseable ISO-8601 timestamp',
  });

export const operatorActionSchema = z.strictObject({
  at: isoTimestamp,
  actor: z.enum(OPERATOR_ACTORS),
  category: z.enum(OPERATOR_ACTION_CATEGORIES),
  /** Verb phrase naming the decision, e.g. 'advanced protected milestone payments to FUNDED_70'. */
  action: z.string().min(3),
  subjectType: z.enum(OPERATOR_SUBJECT_TYPES),
  subjectId: z.string().min(1),
  /** Required human-readable action details — never optional, never blank. */
  details: z.string().trim().min(1),
  /** Optional cross-reference to the ledger entry this decision produced. */
  ledgerSeq: z.number().int().positive().optional(),
});

export type OperatorAction = z.infer<typeof operatorActionSchema>;
export type OperatorActionInput = Omit<OperatorAction, 'journalSeq'>;
export type JournalEntry = OperatorAction & {
  /** Auto-assigned, strictly monotonic. Never caller-supplied. */
  readonly journalSeq: number;
};
export type OperatorJournal = readonly JournalEntry[];

export class OperatorJournalError extends Error {
  constructor(message: string) {
    super(`Operator journal refusal: ${message}`);
    this.name = 'OperatorJournalError';
  }
}

function parseInput(input: OperatorActionInput): OperatorAction {
  const parsed = operatorActionSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues
      .map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('; ');
    throw new OperatorJournalError(`invalid action (${issue})`);
  }
  return parsed.data;
}

/**
 * Append one journaled operator action. Returns a NEW frozen journal;
 * the original is untouched. Seq is assigned by the journal, never the caller.
 */
export function journalOperatorAction(
  journal: OperatorJournal,
  input: OperatorActionInput,
): OperatorJournal {
  const action = parseInput(input);
  const last = journal[journal.length - 1];
  const nextSeq = last ? last.journalSeq + 1 : 1;
  const entry: JournalEntry = Object.freeze({ ...action, journalSeq: nextSeq });
  return Object.freeze([...journal, entry]);
}

export function actionsForBooking(
  journal: OperatorJournal,
  bookingId: string,
): OperatorJournal {
  return Object.freeze(
    journal.filter((e) => e.subjectType === 'BOOKING' && e.subjectId === bookingId),
  );
}

export function actionsByActor(
  journal: OperatorJournal,
  actor: OperatorActor,
): OperatorJournal {
  return Object.freeze(journal.filter((e) => e.actor === actor));
}

/**
 * The work order's core assumption, machine-checked: for a given booking, the
 * journal must contain every expected decision category in the order given,
 * each with a parseable timestamp, a known actor, and non-empty details.
 * Throws (citing the assumption) on the first gap — this is what the E2E
 * operator-decision flows assert at the end of every desk scenario.
 */
export function assertBookingTrail(
  journal: OperatorJournal,
  bookingId: string,
  expectedCategories: readonly OperatorActionCategory[],
): void {
  const trail = actionsForBooking(journal, bookingId);
  for (let i = 0; i < expectedCategories.length; i += 1) {
    const entry = trail[i];
    if (!entry) {
      throw new OperatorJournalError(
        `booking ${bookingId} is missing journal entry ${i + 1} of ` +
          `${expectedCategories.length} (expected ${expectedCategories[i]}) — ` +
          'work order assumption violated: every operator action must be logged',
      );
    }
    if (entry.category !== expectedCategories[i]) {
      throw new OperatorJournalError(
        `booking ${bookingId} journal out of order at position ${i + 1}: ` +
          `expected ${expectedCategories[i]}, found ${entry.category}`,
      );
    }
    if (Number.isNaN(Date.parse(entry.at))) {
      throw new OperatorJournalError(
        `booking ${bookingId} journal entry ${entry.journalSeq} has a bad timestamp`,
      );
    }
    if (!entry.details.trim()) {
      throw new OperatorJournalError(
        `booking ${bookingId} journal entry ${entry.journalSeq} lacks action details`,
      );
    }
  }
}

export interface JournalReport {
  total: number;
  byActor: Record<OperatorActor, number>;
  byCategory: Record<OperatorActionCategory, number>;
  bookingsCovered: number;
  lastAt: string | null;
}

export function buildJournalReport(journal: OperatorJournal): JournalReport {
  const byActor = Object.fromEntries(OPERATOR_ACTORS.map((a) => [a, 0])) as Record<
    OperatorActor,
    number
  >;
  const byCategory = Object.fromEntries(
    OPERATOR_ACTION_CATEGORIES.map((c) => [c, 0]),
  ) as Record<OperatorActionCategory, number>;
  const bookings = new Set<string>();
  for (const e of journal) {
    byActor[e.actor] += 1;
    byCategory[e.category] += 1;
    if (e.subjectType === 'BOOKING') bookings.add(e.subjectId);
  }
  const last = journal[journal.length - 1];
  return {
    total: journal.length,
    byActor,
    byCategory,
    bookingsCovered: bookings.size,
    lastAt: last ? last.at : null,
  };
}
