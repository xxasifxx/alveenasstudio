/**
 * §A1.1 Centralized Talent Pool — candidate record (TN-001, Wave 2).
 *
 * EXTENDS the §3.3 supplier record by composition (schema diff cited per
 * GOV-002 — every extension serves §A1.1):
 *   record         ← the full §3.3 SupplierRecord (supplierRecord.ts),
 *                    parsed through the ONB-001 gate — candidates descend
 *                    from the same field contract, never a parallel shape.
 *   candidateId    ← stable pool identity: `candidate:<slug>`.
 *   status         ← the §A1.1 state machine:
 *                    APPLIED → TESTING → VETTED → POOL_ACTIVE →
 *                    DEPLOYED / SUSPENDED / REVOKED.
 *   gatewayRef     ← reference to the unified intake gateway application
 *                    artifact (TN-002) — every candidate entered through
 *                    the one gateway.
 *   tvcResultIds   ← TVC result references (TN-003/004 registry ids,
 *                    `tvc:...`) — the VETTED transition consumes them
 *                    (never self-attested, R-11).
 *   statusHistory  ← append-only transition audit; every step carries
 *                    desk-verifiable evidence (R-11).
 *
 * Machine edges (§A1.1 + cited desk realities):
 *   APPLIED → TESTING; TESTING → VETTED (requires a TVC artifact ref);
 *   VETTED → POOL_ACTIVE; POOL_ACTIVE → DEPLOYED | SUSPENDED | REVOKED.
 *   DEPLOYED → POOL_ACTIVE is the deployment-completion return (desk
 *   action, evidence-anchored — the pool is reusable by design, §A1.1).
 *   SUSPENDED → POOL_ACTIVE is the due-process review-clear outcome
 *   (TN-008); SUSPENDED → REVOKED escalates. REVOKED is terminal.
 *
 * R-08: statuses ride the candidate record; nothing here touches money.
 */
import { z } from 'zod';
import { SupplierRecordSchema, parseSupplierRecord, type SupplierRecord } from './supplierRecord';

export const CANDIDATE_STATUSES = [
  'APPLIED',
  'TESTING',
  'VETTED',
  'POOL_ACTIVE',
  'DEPLOYED',
  'SUSPENDED',
  'REVOKED',
] as const;
export type CandidateStatus = (typeof CANDIDATE_STATUSES)[number];

const ALLOWED_TRANSITIONS: Record<CandidateStatus, readonly CandidateStatus[]> = {
  APPLIED: ['TESTING'],
  TESTING: ['VETTED'],
  VETTED: ['POOL_ACTIVE'],
  POOL_ACTIVE: ['DEPLOYED', 'SUSPENDED', 'REVOKED'],
  DEPLOYED: ['POOL_ACTIVE', 'SUSPENDED', 'REVOKED'],
  SUSPENDED: ['POOL_ACTIVE', 'REVOKED'],
  REVOKED: [],
};

export interface CandidateStatusEvent {
  from: CandidateStatus;
  to: CandidateStatus;
  at: string;
  /** Desk-verifiable evidence for the transition (R-11) — never empty. */
  evidence: readonly string[];
  note?: string;
}

export interface TalentCandidate {
  record: SupplierRecord;
  candidateId: string;
  status: CandidateStatus;
  /** Unified gateway application artifact reference (TN-002). */
  gatewayRef: string;
  /** TVC result ids consumed from the registry (TN-004), e.g. `tvc:x:1`. */
  tvcResultIds: readonly string[];
  statusHistory: readonly CandidateStatusEvent[];
}

const CandidateStatusEventSchema = z
  .object({
    from: z.enum(CANDIDATE_STATUSES),
    to: z.enum(CANDIDATE_STATUSES),
    at: z.string().min(1),
    evidence: z.array(z.string().min(1)).min(1),
    note: z.string().min(1).optional(),
  })
  .strict();

export const TalentCandidateSchema = z
  .object({
    record: SupplierRecordSchema,
    candidateId: z.string().min(1),
    status: z.enum(CANDIDATE_STATUSES),
    gatewayRef: z.string().min(1),
    tvcResultIds: z.array(z.string().min(1)),
    statusHistory: z.array(CandidateStatusEventSchema),
  })
  .strict();

/** Validate unknown JSON against the candidate contract; throws with detail. */
export function parseCandidate(json: unknown): TalentCandidate {
  const result = TalentCandidateSchema.safeParse(json);
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`[talent-candidate] invalid candidate: ${detail}`);
  }
  return result.data as TalentCandidate;
}

export function serializeCandidate(candidate: TalentCandidate): string {
  parseCandidate(candidate); // never emit an invalid candidate
  return JSON.stringify(candidate, null, 2);
}

/**
 * Open a pool candidate from a §3.3 record + its gateway application
 * artifact reference. Enters the machine at APPLIED.
 */
export function openCandidate(params: {
  record: SupplierRecord;
  gatewayRef: string;
  at: string;
}): TalentCandidate {
  const gatewayRef = params.gatewayRef.trim();
  if (gatewayRef.length === 0) {
    throw new Error('[talent-candidate] gatewayRef is required — every candidate entered through the unified gateway (TN-002)');
  }
  const record = parseSupplierRecord(params.record);
  return Object.freeze({
    record,
    candidateId: `candidate:${record.slug}`,
    status: 'APPLIED',
    gatewayRef,
    tvcResultIds: Object.freeze([]) as readonly string[],
    statusHistory: Object.freeze([]) as readonly CandidateStatusEvent[],
  });
}

function cleanEvidence(evidence: readonly string[], label: string): string[] {
  const cleaned = evidence.map((e) => e.trim()).filter((e) => e.length > 0);
  if (cleaned.length === 0) {
    throw new Error(`[talent-candidate] ${label}: transition requires desk-verifiable evidence (R-11)`);
  }
  return cleaned;
}

/**
 * Enforced §A1.1 transition — returns a NEW validated candidate; the source
 * is never mutated. Throws on: unknown edge, empty evidence, and (for
 * VETTED) a missing TVC result artifact reference.
 */
export function transitionCandidate(
  candidate: TalentCandidate,
  to: CandidateStatus,
  params: { at: string; evidence: readonly string[]; note?: string },
): TalentCandidate {
  const from = candidate.status;
  if (!(ALLOWED_TRANSITIONS[from] as readonly string[]).includes(to)) {
    throw new Error(
      `[talent-candidate] ${candidate.candidateId}: illegal transition ${from} → ${to} (§A1.1 machine; REVOKED is terminal)`,
    );
  }
  const evidence = cleanEvidence(params.evidence, `${from} → ${to}`);
  const tvcResultIds = [...candidate.tvcResultIds];
  if (to === 'VETTED') {
    const tvcRefs = evidence.filter((e) => e.startsWith('tvc:'));
    if (tvcRefs.length === 0) {
      throw new Error(
        `[talent-candidate] ${candidate.candidateId}: VETTED requires a TVC result artifact ref (tvc:...) in evidence — pass is never self-attested (R-11, TN-004)`,
      );
    }
    for (const ref of tvcRefs) {
      if (!tvcResultIds.includes(ref)) tvcResultIds.push(ref);
    }
  }
  const event: CandidateStatusEvent = {
    from,
    to,
    at: params.at,
    evidence: Object.freeze(evidence),
    ...(params.note?.trim() ? { note: params.note.trim() } : {}),
  };
  return parseCandidate({
    ...candidate,
    status: to,
    tvcResultIds: Object.freeze(tvcResultIds),
    statusHistory: [...candidate.statusHistory, event],
  });
}
