/**
 * §A1.2 / §A3.3 MSA template system (TN-005) — versioned master service
 * agreement templates, TRIPARTITE per engagement:
 * Network ↔ Studio ↔ Client (R-17).
 *
 * R-17 anchors baked into the template registry (clause summaries cite the
 * spec — they are contract ANCHORS for the desk-executed instrument, not
 * legal text; the desk (Alveena) executes MSAs and owns final wording):
 *   - the network holds merchant-of-record LEGAL IDENTITY ONLY;
 *   - supplier talent is PAID DIRECTLY BY THE NETWORK (never via the studio,
 *     never via the client);
 *   - money mechanics stay the wave-1 protected milestone payments ladder, payout anchors and
 *     platform-cut timing (§1.1/§1.2, MI3/MI4) — the MSA adds no new money
 *     path (R-08).
 *
 * The ACTIVE-MSA GATE: pool deployment requests are rejected at the contract
 * layer unless the studio record carries a signed, unexpired, active MSA
 * (§A1.2). Template versioning is visible (registry + supersedes chain), so
 * an operator can see exactly which instrument version a studio signed.
 */
import { z } from 'zod';

export const MSA_PARTIES = ['NETWORK', 'STUDIO', 'CLIENT'] as const;
export type MsaParty = (typeof MSA_PARTIES)[number];

export interface MsaClause {
  readonly id: string;
  readonly title: string;
  /** Spec-derived anchor summary — final legal wording is desk-owned. */
  readonly summary: string;
  readonly specAnchor: string;
}

export interface MsaTemplate {
  /** Visible template version, e.g. `MSA-v1`. */
  readonly version: string;
  readonly effectiveFrom: string;
  /** Fixed tripartite party order (§A3.3; R-17). */
  readonly parties: readonly MsaParty[];
  readonly clauses: readonly MsaClause[];
  /** Version this template replaces (versioning chain). */
  readonly supersedes?: string;
}

const BASE_CLAUSES: readonly MsaClause[] = Object.freeze([
  {
    id: 'PARTIES-MOR',
    title: 'Tripartite parties; merchant-of-record identity',
    summary: 'The agreement binds Network, Studio and Client for the engagement. The network holds merchant-of-record legal identity only; it is not the employer or partner of the studio or its talent.',
    specAnchor: '§A3.3; R-17',
  },
  {
    id: 'TALENT-PAYMENT',
    title: 'Direct payment of supplier talent by the network',
    summary: 'Supplier talent is paid directly by the network under the protected milestone payments ladder and payout anchors; no party may reroute talent payment through the studio or the client, and the MSA creates no new money mechanics.',
    specAnchor: '§A3.3; §1.1; §1.2; R-17; R-08',
  },
  {
    id: 'STANDARDS',
    title: 'Network standards and asset-handling adherence',
    summary: 'The studio accepts the network\u2019s published quality and compliance standards (including asset-handling obligations feeding the 20% release anchor) and the due-process consequences of violation — notice, review, suspension or revocation.',
    specAnchor: '§A1.2; §1.2; §6 G2',
  },
  {
    id: 'RATE-FLOORS',
    title: 'Rate floors — minimum underwriting rates, not quotes',
    summary: 'Association rate floors are minimum underwriting rates for network-internal deployment pricing; public floors remain floors and quotes are issued by the desk per booking.',
    specAnchor: '§A3.2; §1.5; R-18; B10',
  },
  {
    id: 'TERM-RECORD',
    title: 'Term, expiry and record-only enforcement',
    summary: 'The MSA carries an explicit term (or runs until revoked); access enforcement is executed by the desk and RECORDED on the ledger — the ledger never auto-executes.',
    specAnchor: '§A1.2; R-08',
  },
]);

/** Template registry — versioned; newest template supersedes explicitly. */
export const MSA_TEMPLATES: readonly MsaTemplate[] = Object.freeze([
  Object.freeze({
    version: 'MSA-v1',
    effectiveFrom: '2026-09-16',
    parties: Object.freeze([...MSA_PARTIES]) as readonly MsaParty[],
    clauses: BASE_CLAUSES,
  }),
]);

function templateFor(version: string): MsaTemplate | undefined {
  return MSA_TEMPLATES.find((t) => t.version === version);
}

/** Latest template in force at `at` (visible versioning). */
export function activeMsaTemplate(at: string): MsaTemplate {
  const inForce = MSA_TEMPLATES.filter((t) => Date.parse(t.effectiveFrom) <= Date.parse(at));
  if (inForce.length === 0) {
    throw new Error(`[msa] no MSA template is in force at ${at}`);
  }
  return inForce[inForce.length - 1];
}

// ---------------------------------------------------------------------------
// Studio MSA record + the active-MSA gate
// ---------------------------------------------------------------------------

export interface StudioMsa {
  studioSlug: string;
  templateVersion: string;
  signedAt: string;
  /** Desk-verifiable signing evidence (R-11) — never empty. */
  evidence: readonly string[];
  /** `null` = runs until revoked (TERM-RECORD clause). */
  expiresAt: string | null;
  active: boolean;
}

const StudioMsaSchema = z
  .object({
    studioSlug: z.string().min(1),
    templateVersion: z.string().min(1),
    signedAt: z.string().min(1),
    evidence: z.array(z.string().min(1)).min(1),
    expiresAt: z.string().min(1).nullable(),
    active: z.boolean(),
  })
  .strict();

export function parseStudioMsa(input: unknown): StudioMsa {
  const result = StudioMsaSchema.safeParse(input);
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`[msa] invalid studio MSA: ${detail}`);
  }
  return result.data as StudioMsa;
}

/** Sign a studio MSA under a registry version — refuses unknown versions. */
export function signStudioMsa(params: {
  studioSlug: string;
  templateVersion: string;
  signedAt: string;
  evidence: readonly string[];
  expiresAt?: string | null;
}): StudioMsa {
  if (!templateFor(params.templateVersion)) {
    throw new Error(`[msa] unknown template version: ${params.templateVersion} (registry: ${MSA_TEMPLATES.map((t) => t.version).join(', ')})`);
  }
  const evidence = params.evidence.map((e) => e.trim()).filter((e) => e.length > 0);
  if (evidence.length === 0) {
    throw new Error('[msa] signing requires desk-verifiable evidence (R-11)');
  }
  return parseStudioMsa({
    studioSlug: params.studioSlug,
    templateVersion: params.templateVersion,
    signedAt: params.signedAt,
    evidence,
    expiresAt: params.expiresAt ?? null,
    active: true,
  });
}

export type MsaGateRejection =
  | 'MISSING'
  | 'INACTIVE'
  | 'UNKNOWN_TEMPLATE_VERSION'
  | 'EXPIRED';

export interface MsaGateResult {
  ok: boolean;
  rejection?: MsaGateRejection;
}

/** Read-side gate — why (or that) an MSA fails, without throwing. */
export function msaGateFor(msa: StudioMsa | null | undefined, at: string): MsaGateResult {
  if (!msa) return { ok: false, rejection: 'MISSING' };
  if (!msa.active) return { ok: false, rejection: 'INACTIVE' };
  if (!templateFor(msa.templateVersion)) {
    return { ok: false, rejection: 'UNKNOWN_TEMPLATE_VERSION' };
  }
  if (msa.expiresAt !== null && Date.parse(msa.expiresAt) <= Date.parse(at)) {
    return { ok: false, rejection: 'EXPIRED' };
  }
  return { ok: true };
}

/** Boolean vantage for roster joins (TN-009). */
export function hasActiveMsa(msa: StudioMsa | null | undefined, at: string): boolean {
  return msaGateFor(msa, at).ok;
}

/**
 * THE contract-layer gate: a pool deployment request without an active MSA
 * is rejected HERE, before any operational step. Throws with the specific
 * rejection reason.
 */
export function assertDeploymentMsaGate(params: {
  studioSlug: string;
  msa: StudioMsa | null | undefined;
  at: string;
}): StudioMsa {
  const gate = msaGateFor(params.msa, params.at);
  if (!gate.ok) {
    throw new Error(
      `[msa] deployment request for ${params.studioSlug} rejected at the contract layer: ${gate.rejection} — pool deployments require an active MSA (§A1.2, TN-005)`,
    );
  }
  return params.msa as StudioMsa;
}
