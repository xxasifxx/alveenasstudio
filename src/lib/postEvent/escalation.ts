import { z } from 'zod';

// Post-event issue escalation (Wave-4) — the workflow ladder for support
// cases that outgrow the desk: DESK_REVIEW → DEPUTY_REVIEW → PRINCIPAL.
//
// The trail is append-only and strictly progressive: a new entry's stage
// must be strictly higher than the current stage (no regressions, no
// same-stage rewrites). Reaching PRINCIPAL is the ceiling. The operator
// journal (operatorActions.ts, category POST_EVENT) carries the parallel
// operator-action record; this module carries the workflow STATE.

export const ESCALATION_STAGES = Object.freeze(['DESK_REVIEW', 'DEPUTY_REVIEW', 'PRINCIPAL'] as const);
export type EscalationStage = (typeof ESCALATION_STAGES)[number];

export const ESCALATION_REASONS = Object.freeze([
  'SLA_BREACH', // §4.3 2h window missed
  'UNRESOLVED_72H', // open past 72h without resolution
  'CLIENT_REQUEST', // the client asked for higher review
  'REFUND_DISPUTE', // client disputes the §1.4 outcome
  'CONDUCT', // conduct concern — straight attention
] as const);
export type EscalationReason = (typeof ESCALATION_REASONS)[number];

export const ESCALATION_ACTORS = Object.freeze(['DEPUTY', 'ALVEENA'] as const);
export type EscalationActor = (typeof ESCALATION_ACTORS)[number];

const isoTimestamp = z
  .string()
  .min(1)
  .refine((v) => !Number.isNaN(Date.parse(v)), {
    message: 'at must be a parseable ISO-8601 timestamp',
  });

export const escalationEntrySchema = z.strictObject({
  escalationId: z.string().min(1),
  at: isoTimestamp,
  requestId: z.string().min(1),
  stage: z.enum(ESCALATION_STAGES),
  reason: z.enum(ESCALATION_REASONS),
  actor: z.enum(ESCALATION_ACTORS),
  note: z.string().min(1),
});

export type EscalationEntry = z.infer<typeof escalationEntrySchema>;
export type EscalationTrail = readonly EscalationEntry[];

export class EscalationError extends Error {
  constructor(message: string) {
    super(`Escalation refusal: ${message}`);
    this.name = 'EscalationError';
  }
}

function stageIndex(stage: EscalationStage): number {
  return ESCALATION_STAGES.indexOf(stage);
}

/** Current stage = LAST entry for the request; null when never escalated. */
export function escalationState(
  trail: EscalationTrail,
  requestId: string,
): EscalationStage | null {
  const mine = trail.filter((e) => e.requestId === requestId);
  if (mine.length === 0) return null;
  return mine[mine.length - 1].stage;
}

export function appendEscalation(
  trail: EscalationTrail,
  input: EscalationEntry,
): EscalationTrail {
  const parsed = escalationEntrySchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues
      .map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('; ');
    throw new EscalationError(`invalid escalation entry (${issue})`);
  }
  if (trail.some((e) => e.escalationId === input.escalationId)) {
    throw new EscalationError(`escalation ${input.escalationId} already recorded — ids are append-only`);
  }
  const current = escalationState(trail, input.requestId);
  if (current === 'PRINCIPAL') {
    // Checked FIRST: at the ceiling, ANY new entry is a ceiling refusal —
    // otherwise the regression branch below would shadow this message
    // (every stage index is <= PRINCIPAL's).
    throw new EscalationError(`request ${input.requestId} already at PRINCIPAL — ceiling reached`);
  }
  if (current !== null && stageIndex(input.stage) <= stageIndex(current)) {
    throw new EscalationError(
      `stage regression/refit refused: ${input.requestId} is at ${current}, entry claims ${input.stage}`,
    );
  }
  return Object.freeze([...trail, parsed.data]);
}

/** Ordered trail for one request (append order is truth). */
export function escalationTrailFor(trail: EscalationTrail, requestId: string): EscalationTrail {
  return Object.freeze(trail.filter((e) => e.requestId === requestId));
}

export interface EscalationReport {
  byStage: Record<EscalationStage, number>;
  byReason: Record<EscalationReason, number>;
  atCeiling: readonly string[]; // requestIds at PRINCIPAL
}

export function buildEscalationReport(trail: EscalationTrail): EscalationReport {
  const byStage = Object.fromEntries(ESCALATION_STAGES.map((s) => [s, 0])) as Record<EscalationStage, number>;
  const byReason = Object.fromEntries(ESCALATION_REASONS.map((r) => [r, 0])) as Record<EscalationReason, number>;
  const latestPerRequest = new Map<string, EscalationEntry>();
  for (const e of trail) latestPerRequest.set(e.requestId, e);
  for (const e of trail) {
    byStage[e.stage] += 1;
    byReason[e.reason] += 1;
  }
  const atCeiling = [...latestPerRequest.entries()]
    .filter(([, e]) => e.stage === 'PRINCIPAL')
    .map(([requestId]) => requestId);
  return { byStage, byReason, atCeiling: Object.freeze(atCeiling) };
}
