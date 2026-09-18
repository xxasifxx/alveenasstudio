/**
 * §A1.1 TVC evidence capture + results registry (TN-004).
 *
 * Every TVC outcome (TN-003) is recorded HERE as a registry result anchored
 * to desk-verified artifacts (R-11) — a pass is never self-attested. Result
 * ids are `tvc:<candidateSlug>:<attempt>`; the `tvc:` prefix is exactly what
 * the §A1.1 candidate machine requires as VETTED evidence (see
 * talentCandidate.transitionCandidate), so a VETTED step cites a registry
 * result, not a claim.
 *
 * Retest policy (recorded, fixed): a candidate gets TVC_RETEST_MAX_ATTEMPTS
 * attempts; every attempt INCLUDING failures is registered (failures are
 * evidence too); a retest must cite the failed result it retries and is only
 * possible after a FAILED attempt — a pass is never retested by the engine.
 *
 * The registry is an immutable list: recordTvcResult returns a NEW frozen
 * registry; resultsForCandidate makes per-candidate retrieval greppable.
 * R-08: this module records verification evidence; nothing here touches
 * money movement.
 */
import { z } from 'zod';
import { parseTvcOutcome, type TvcOutcome } from './tvcRubric';

/** Fixed retest policy — attempts per candidate, including the first. */
export const TVC_RETEST_MAX_ATTEMPTS = 3;

export interface TvcResult {
  /** `tvc:<candidateSlug>:<attempt>` — the VETTED evidence format. */
  resultId: string;
  candidateId: string;
  /** 1-based attempt number, derived from the registry (never caller-set). */
  attempt: number;
  at: string;
  outcome: TvcOutcome;
  /** Desk-verified artifacts the outcome is read from (R-11) — never empty. */
  artifacts: readonly string[];
  /** Required from attempt 2: the failed resultId this attempt retries. */
  retestOf?: string;
}

const TvcResultSchema = z
  .object({
    resultId: z.string().min(1),
    candidateId: z.string().min(1),
    attempt: z.number().int().min(1),
    at: z.string().min(1),
    outcome: z.unknown(), // parsed through parseTvcOutcome below
    artifacts: z.array(z.string().min(1)).min(1),
    retestOf: z.string().min(1).optional(),
  })
  .strict();

function slugOfCandidateId(candidateId: string): string {
  if (!candidateId.startsWith('candidate:')) {
    throw new Error(`[tvc-registry] candidateId must be \`candidate:<slug>\`: ${candidateId}`);
  }
  return candidateId.slice('candidate:'.length);
}

/** Validate one registry result (shape + id format + outcome contract). */
export function parseTvcResult(input: unknown): TvcResult {
  const result = TvcResultSchema.safeParse(input);
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`[tvc-registry] invalid result: ${detail}`);
  }
  const r = result.data as TvcResult;
  const slug = slugOfCandidateId(r.candidateId);
  const expectedId = `tvc:${slug}:${r.attempt}`;
  if (r.resultId !== expectedId) {
    throw new Error(`[tvc-registry] resultId must be \`${expectedId}\` (got ${r.resultId})`);
  }
  parseTvcOutcome(r.outcome); // outcome shape is the TN-003 contract
  return r;
}

export interface TvcRegistry {
  results: readonly TvcResult[];
}

export const EMPTY_TVC_REGISTRY: TvcRegistry = Object.freeze({ results: Object.freeze([]) });

/** Per-candidate slice — the greppable registry read (verification column). */
export function resultsForCandidate(
  registry: TvcRegistry,
  candidateId: string,
): readonly TvcResult[] {
  return registry.results.filter((r) => r.candidateId === candidateId);
}

function cleanArtifacts(artifacts: readonly string[]): string[] {
  const cleaned = artifacts.map((a) => a.trim()).filter((a) => a.length > 0);
  if (cleaned.length === 0) {
    throw new Error('[tvc-registry] a TVC result requires desk-verified artifact ref(s) (R-11) — a pass is never self-attested');
  }
  return cleaned;
}

/**
 * Record one TVC attempt in the registry. The attempt number is DERIVED from
 * the registry (count of prior results for the candidate + 1). Throws on:
 *   - the retest budget being exhausted (fixed policy);
 *   - attempt > 1 without `retestOf` citing the immediately previous result;
 *   - a retest following anything but a FAILED attempt;
 *   - blank/absent artifact refs (R-11).
 */
export function recordTvcResult(
  registry: TvcRegistry,
  params: {
    candidateId: string;
    at: string;
    outcome: TvcOutcome;
    artifacts: readonly string[];
    retestOf?: string;
  },
): TvcRegistry {
  const prior = resultsForCandidate(registry, params.candidateId);
  if (prior.length >= TVC_RETEST_MAX_ATTEMPTS) {
    throw new Error(
      `[tvc-registry] ${params.candidateId}: retest policy exhausted (${TVC_RETEST_MAX_ATTEMPTS} attempts) — further attempts are a desk decision outside the registry`,
    );
  }
  const attempt = prior.length + 1;
  const artifacts = cleanArtifacts(params.artifacts);
  const base: TvcResult = {
    resultId: `tvc:${slugOfCandidateId(params.candidateId)}:${attempt}`,
    candidateId: params.candidateId,
    attempt,
    at: params.at,
    outcome: params.outcome,
    artifacts,
  };
  if (attempt > 1) {
    const last = prior[prior.length - 1];
    if (!params.retestOf || params.retestOf !== last.resultId) {
      throw new Error(
        `[tvc-registry] ${params.candidateId}: attempt ${attempt} must cite the previous resultId (${last.resultId}) as retestOf`,
      );
    }
    if (last.outcome.passed) {
      throw new Error(`[tvc-registry] ${params.candidateId}: a passed TVC is never retested`);
    }
  }
  const recorded = parseTvcResult(base);
  return Object.freeze({
    results: Object.freeze([...registry.results, recorded]),
  });
}

/**
 * Registry result ids a candidate can present as VETTED evidence — only
 * PASSED outcomes (a failed TVC never vouches a candidate). Each id carries
 * the `tvc:` prefix the §A1.1 machine gates on.
 */
export function vettingRefsFor(registry: TvcRegistry, candidateId: string): readonly string[] {
  return resultsForCandidate(registry, candidateId)
    .filter((r) => r.outcome.passed)
    .map((r) => r.resultId);
}
