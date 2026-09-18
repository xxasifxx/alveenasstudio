/**
 * §A1.2 Access-revocation flow (TN-008) — the due-process chain:
 *   violation evidence → notice → review → suspension / revocation.
 *
 * Every step is a recorded ARTIFACT on the studio record (R-11: each cites
 * desk-verifiable evidence; cross-refs bind the chain so no step can be
 * skipped or backdated). The desk (Alveena) is the enforcing authority —
 * this module is the chain the desk walks; the ledger RECORDS the outcome,
 * it never auto-executes (R-08: this module imports no ledger and mutates
 * no money path; the only state it touches is the §A1.1 candidate record).
 *
 * Decision application: the decided outcome is applied to the candidate
 * through talentCandidate.transitionCandidate, so the §A1.1 state machine
 * (and its evidence requirements) stays the single gatekeeper — a decision
 * cannot force an illegal edge, and a revoked candidate is terminal.
 */
import { z } from 'zod';
import {
  transitionCandidate,
  type TalentCandidate,
} from '../desk/talentCandidate';

export const DUE_PROCESS_STAGES = [
  'VIOLATION_RECORDED',
  'NOTICE_ISSUED',
  'REVIEW_HELD',
] as const;
export type DueProcessStage = (typeof DUE_PROCESS_STAGES)[number];

export type DueProcessDecision = 'SUSPENDED' | 'REVOKED';

export interface DueProcessArtifact {
  stage: DueProcessStage;
  /** Stable chain ref, e.g. `dueprocess:<slug>:violation:1`. */
  ref: string;
  at: string;
  /** Desk-verifiable evidence for this step (R-11) — never empty. */
  evidence: readonly string[];
  note?: string;
}

const DueProcessArtifactSchema = z
  .object({
    stage: z.enum(DUE_PROCESS_STAGES),
    ref: z.string().min(1),
    at: z.string().min(1),
    evidence: z.array(z.string().min(1)).min(1),
    note: z.string().min(1).optional(),
  })
  .strict();

export interface DueProcessChain {
  studioSlug: string;
  /** Last recorded stage — 'REVIEW_HELD' once review is on the chain. */
  stage: DueProcessStage;
  artifacts: readonly DueProcessArtifact[];
  /** Set exactly once, by decideDueProcessOutcome. */
  decision?: DueProcessDecision;
  decisionRef?: string;
}

const DueProcessChainSchema = z
  .object({
    studioSlug: z.string().min(1),
    stage: z.enum(DUE_PROCESS_STAGES),
    artifacts: z.array(DueProcessArtifactSchema),
    decision: z.enum(['SUSPENDED', 'REVOKED']).optional(),
    decisionRef: z.string().min(1).optional(),
  })
  .strict();

export function parseDueProcessChain(input: unknown): DueProcessChain {
  const result = DueProcessChainSchema.safeParse(input);
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`[due-process] invalid chain: ${detail}`);
  }
  return result.data as DueProcessChain;
}

function cleanEvidence(evidence: readonly string[]): string[] {
  const cleaned = evidence.map((e) => e.trim()).filter((e) => e.length > 0);
  if (cleaned.length === 0) {
    throw new Error('[due-process] every step requires desk-verifiable evidence (R-11)');
  }
  return cleaned;
}

function appendArtifact(
  chain: DueProcessChain,
  artifact: DueProcessArtifact,
): DueProcessChain {
  if (chain.decision) {
    throw new Error(`[due-process] ${chain.studioSlug}: chain already decided (${chain.decision}) — open a new chain for new violations`);
  }
  if (chain.artifacts.some((a) => a.ref === artifact.ref)) {
    throw new Error(`[due-process] duplicate artifact ref: ${artifact.ref}`);
  }
  return parseDueProcessChain({
    studioSlug: chain.studioSlug,
    stage: artifact.stage,
    artifacts: [...chain.artifacts, artifact],
  });
}

/** Step 1 — record the violation evidence. Opens the chain. */
export function recordViolation(params: {
  studioSlug: string;
  ref: string;
  at: string;
  evidence: readonly string[];
  note?: string;
}): DueProcessChain {
  return appendArtifact(
    { studioSlug: params.studioSlug, stage: 'VIOLATION_RECORDED', artifacts: [] },
    {
      stage: 'VIOLATION_RECORDED',
      ref: params.ref.trim(),
      at: params.at,
      evidence: cleanEvidence(params.evidence),
      ...(params.note?.trim() ? { note: params.note.trim() } : {}),
    },
  );
}

function requireStageArtifact(
  chain: DueProcessChain,
  stage: DueProcessStage,
  ref: string,
): DueProcessArtifact {
  const hit = chain.artifacts.find((a) => a.stage === stage && a.ref === ref.trim());
  if (!hit) {
    throw new Error(`[due-process] ${chain.studioSlug}: ${ref} is not a recorded ${stage} artifact on this chain — due process cannot skip steps (§A1.2)`);
  }
  return hit;
}

/** Step 2 — issue the notice; must cite the violation it answers. */
export function issueNotice(params: {
  chain: DueProcessChain;
  ref: string;
  violationRef: string;
  at: string;
  evidence: readonly string[];
  note?: string;
}): DueProcessChain {
  if (params.chain.stage !== 'VIOLATION_RECORDED') {
    throw new Error(`[due-process] ${params.chain.studioSlug}: notice requires a recorded violation (chain stage: ${params.chain.stage})`);
  }
  requireStageArtifact(params.chain, 'VIOLATION_RECORDED', params.violationRef);
  return appendArtifact(params.chain, {
    stage: 'NOTICE_ISSUED',
    ref: params.ref.trim(),
    at: params.at,
    evidence: cleanEvidence([...params.evidence, params.violationRef.trim()]),
    ...(params.note?.trim() ? { note: params.note.trim() } : {}),
  });
}

/** Step 3 — hold the review; must cite the notice it reviews. */
export function holdReview(params: {
  chain: DueProcessChain;
  ref: string;
  noticeRef: string;
  at: string;
  evidence: readonly string[];
  note?: string;
}): DueProcessChain {
  if (params.chain.stage !== 'NOTICE_ISSUED') {
    throw new Error(`[due-process] ${params.chain.studioSlug}: review requires an issued notice (chain stage: ${params.chain.stage})`);
  }
  requireStageArtifact(params.chain, 'NOTICE_ISSUED', params.noticeRef);
  return appendArtifact(params.chain, {
    stage: 'REVIEW_HELD',
    ref: params.ref.trim(),
    at: params.at,
    evidence: cleanEvidence([...params.evidence, params.noticeRef.trim()]),
    ...(params.note?.trim() ? { note: params.note.trim() } : {}),
  });
}

/**
 * Step 4 — the desk's decision after review; must cite the review artifact.
 * Records the decision on the chain; it does NOT touch the candidate until
 * applyDueProcessDecision is called.
 */
export function decideDueProcessOutcome(params: {
  chain: DueProcessChain;
  reviewRef: string;
  decision: DueProcessDecision;
  at: string;
  evidence: readonly string[];
  note?: string;
}): DueProcessChain {
  if (params.chain.stage !== 'REVIEW_HELD') {
    throw new Error(`[due-process] ${params.chain.studioSlug}: decision requires a held review (chain stage: ${params.chain.stage})`);
  }
  const review = requireStageArtifact(params.chain, 'REVIEW_HELD', params.reviewRef);
  const decisionRef = `dueprocess:${params.chain.studioSlug}:decision:${params.chain.artifacts.length + 1}`;
  const withArtifact = appendArtifact(params.chain, {
    stage: 'REVIEW_HELD',
    ref: decisionRef,
    at: params.at,
    evidence: cleanEvidence([...params.evidence, review.ref]),
    ...(params.note?.trim() ? { note: params.note.trim() } : {}),
  });
  return parseDueProcessChain({
    ...withArtifact,
    decision: params.decision,
    decisionRef,
  });
}

/**
 * Apply a decided outcome to the §A1.1 candidate record — THROUGH the state
 * machine (transitionCandidate), which enforces the legal edges and its own
 * evidence rules. Evidence presented: the chain's decision + review refs.
 * Throws (from the machine) if the candidate is not in a state that permits
 * suspension/revocation. R-08: no ledger call here — recording the outcome
 * on the ledger is a separate, desk-initiated act.
 */
export function applyDueProcessDecision(
  chain: DueProcessChain,
  candidate: TalentCandidate,
  at: string,
): TalentCandidate {
  if (!chain.decision || !chain.decisionRef) {
    throw new Error(`[due-process] ${chain.studioSlug}: no decided outcome on the chain to apply`);
  }
  const review = chain.artifacts.filter((a) => a.stage === 'REVIEW_HELD');
  const reviewRef = review.length > 0 ? review[review.length - 1].ref : chain.decisionRef;
  return transitionCandidate(candidate, chain.decision, {
    at,
    evidence: [chain.decisionRef, reviewRef],
    note: `due-process outcome for ${chain.studioSlug} (§A1.2)`,
  });
}
