/**
 * §A1.1 Technical Verification Checkpoint (TVC) — rubric engine (TN-003).
 *
 * Structured rubrics for the 4 OPERATOR-DECLARED domains (Spec §A1.1):
 *   1. file metadata management
 *   2. dual-slot redundancy
 *   3. RAW turnaround compliance
 *   4. proxy-generation speed
 *
 * The domain enumeration is FIXED (TVC_DOMAIN_IDS in deskConfig) — adding a
 * domain is an operator declaration (a spec amendment), not a config tweak.
 * Thresholds and weights live in the R-15 placeholder-safe config slot
 * (TVC_ASSOCIATION_CONFIG, deskConfig.ts): pass scores are the operator's
 * underwriting judgment and ship `null`; the engine REFUSES to compute
 * pass/fail against an unfilled threshold rather than guessing. The config
 * is injectable at computeTvcOutcome so a franchise association runs the
 * same engine under its own thresholds with zero code change (TN-011).
 *
 * R-11: a score without an artifact pointer is self-attestation — every
 * domain result must cite the desk-verified artifact the score was read
 * from. The registry that anchors and indexes these results is TN-004
 * (tvcRegistry.ts); the VETTED transition consumes its ids (talentCandidate).
 *
 * Checkpoint semantics: a TVC is not a beauty contest — the outcome passes
 * only when EVERY domain passes. The weighted composite is reported for the
 * record, never as a substitute for a failed domain.
 */
import { z } from 'zod';
import {
  TVC_ASSOCIATION_CONFIG,
  TVC_DOMAIN_IDS,
  type TvcAssociationConfig,
  type TvcDomainId,
} from '../../config/deskConfig';

export { TVC_DOMAIN_IDS };
export type { TvcDomainId };

// ---------------------------------------------------------------------------
// Fixed rubric (what the desk measures per operator-declared domain)
// ---------------------------------------------------------------------------

export interface TvcDomain {
  readonly id: TvcDomainId;
  readonly label: string;
  /** What the desk measures, and what artifact proves it (R-11 guidance). */
  readonly rubric: string;
}

export const TVC_DOMAINS: readonly TvcDomain[] = Object.freeze([
  {
    id: 'FILE_METADATA',
    label: 'File metadata management',
    rubric: 'Desk samples delivered files: camera/lens, capture timestamp and ordering metadata must be intact and consistent across the sample.',
  },
  {
    id: 'DUAL_SLOT_REDUNDANCY',
    label: 'Dual-slot redundancy',
    rubric: 'Desk verifies the candidate writes to dual card slots (or an equivalent redundant write path) — both copies present on the sampled card set.',
  },
  {
    id: 'RAW_TURNAROUND',
    label: 'RAW turnaround compliance',
    rubric: 'Desk measures capture-to-RAW-handover elapsed time on a real engagement artifact against the network turnaround commitment.',
  },
  {
    id: 'PROXY_SPEED',
    label: 'Proxy-generation speed',
    rubric: 'Desk times proxy generation on the candidate\u2019s own workstation against a fixed sample workload.',
  },
]);

/** Rubric text for a domain — always present (the 4 domains are fixed). */
export function tvcDomainFor(id: TvcDomainId): TvcDomain {
  const hit = TVC_DOMAINS.find((d) => d.id === id);
  if (!hit) throw new Error(`[tvc-rubric] no rubric for domain: ${id}`);
  return hit;
}

// ---------------------------------------------------------------------------
// Scored domain result (desk-graded, artifact-anchored — R-11)
// ---------------------------------------------------------------------------

export interface TvcDomainResult {
  domain: TvcDomainId;
  /** Desk-graded score, integer 0–100. Never clamped — out-of-range is refused. */
  score: number;
  /** Artifact the score was read from (R-11) — never self-attested. */
  artifactRef: string;
  note?: string;
}

const TvcDomainResultSchema = z
  .object({
    domain: z.enum(TVC_DOMAIN_IDS),
    score: z.number().int().min(0).max(100),
    artifactRef: z.string().min(1),
    note: z.string().min(1).optional(),
  })
  .strict();

/** Validate a desk-graded domain result; throws with detail on any violation. */
export function parseTvcDomainResult(input: unknown): TvcDomainResult {
  const result = TvcDomainResultSchema.safeParse(input);
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`[tvc-rubric] invalid domain result: ${detail}`);
  }
  return result.data as TvcDomainResult;
}

/** Record one graded domain — refuses unknown domains and blank artifact refs. */
export function recordTvcDomainResult(params: {
  domain: TvcDomainId;
  score: number;
  artifactRef: string;
  note?: string;
}): TvcDomainResult {
  const artifactRef = params.artifactRef.trim();
  return parseTvcDomainResult({
    domain: params.domain,
    score: params.score,
    artifactRef,
    ...(params.note?.trim() ? { note: params.note.trim() } : {}),
  });
}

// ---------------------------------------------------------------------------
// Outcome (pass/fail + per-domain scores against association config)
// ---------------------------------------------------------------------------

export interface TvcDomainOutcome {
  domain: TvcDomainId;
  score: number;
  passScore: number;
  passed: boolean;
}

export interface TvcOutcome {
  perDomain: readonly TvcDomainOutcome[];
  /** Weighted composite 0–100 (informational — never overrides a failed domain). */
  compositeScore: number;
  /** True only when EVERY domain passed (checkpoint semantics). */
  passed: boolean;
}

const TvcOutcomeSchema = z
  .object({
    perDomain: z
      .array(
        z
          .object({
            domain: z.enum(TVC_DOMAIN_IDS),
            score: z.number().int().min(0).max(100),
            passScore: z.number().int().min(0).max(100),
            passed: z.boolean(),
          })
          .strict(),
      )
      .refine((rows) => rows.length === TVC_DOMAIN_IDS.length, {
        message: 'a TVC outcome covers every fixed domain exactly once',
      })
      .refine(
        (rows) => new Set(rows.map((r) => r.domain)).size === rows.length,
        { message: 'duplicate domain in outcome' },
      ),
    compositeScore: z.number().int().min(0).max(100),
    passed: z.boolean(),
  })
  .strict();

/** Validate an outcome object (registry storage gate — TN-004). */
export function parseTvcOutcome(input: unknown): TvcOutcome {
  const result = TvcOutcomeSchema.safeParse(input);
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`[tvc-rubric] invalid outcome: ${detail}`);
  }
  return result.data as TvcOutcome;
}

/**
 * Compute the TVC outcome from graded domain results against an association
 * config. Throws on:
 *   - a missing or duplicated domain (all 4 fixed domains, exactly once);
 *   - any unfilled pass threshold (R-15 — the desk has not set the bar yet;
 *     the engine never guesses a passing grade);
 *   - a non-positive weight.
 * `config` is injectable: production callers use the default
 * (TVC_ASSOCIATION_CONFIG); a franchise association passes its own (TN-011).
 */
export function computeTvcOutcome(
  results: readonly TvcDomainResult[],
  config: readonly TvcAssociationConfig[] = TVC_ASSOCIATION_CONFIG,
): TvcOutcome {
  const byDomain = new Map<TvcDomainId, TvcDomainResult>();
  for (const raw of results) {
    const r = parseTvcDomainResult(raw);
    if (byDomain.has(r.domain)) {
      throw new Error(`[tvc-rubric] duplicate domain result: ${r.domain}`);
    }
    byDomain.set(r.domain, r);
  }
  const missing = TVC_DOMAIN_IDS.filter((id) => !byDomain.has(id));
  if (missing.length > 0) {
    throw new Error(`[tvc-rubric] outcome requires all ${TVC_DOMAIN_IDS.length} fixed domains; missing: ${missing.join(', ')}`);
  }

  let weighted = 0;
  let weightSum = 0;
  const perDomain: TvcDomainOutcome[] = [];
  for (const id of TVC_DOMAIN_IDS) {
    const entry = config.find((c) => c.domain === id);
    if (!entry) {
      throw new Error(`[tvc-rubric] association config has no entry for domain: ${id}`);
    }
    if (entry.passScore === null || entry.passScore === undefined) {
      throw new Error(
        `[tvc-rubric] pass threshold for ${id} is not desk-filled yet (R-15) — TVC pass/fail is never computed against a guessed threshold`,
      );
    }
    if (!Number.isInteger(entry.weight) || entry.weight <= 0) {
      throw new Error(`[tvc-rubric] weight for ${id} must be a positive integer`);
    }
    const score = byDomain.get(id)!.score;
    const passed = score >= entry.passScore;
    perDomain.push({ domain: id, score, passScore: entry.passScore, passed });
    weighted += score * entry.weight;
    weightSum += entry.weight;
  }

  return parseTvcOutcome({
    perDomain,
    compositeScore: Math.round(weighted / weightSum),
    passed: perDomain.every((d) => d.passed),
  });
}
