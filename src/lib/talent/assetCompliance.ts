/**
 * §A1.2 / §1.2 / §6 G2 — Asset-handling compliance standard (TN-007).
 *
 * The dual-slot/backup obligations a pool deployment carries, stated ONCE
 * and linked to the payout-gate evidence they feed: the §1.2 20% release
 * anchor (ALL_SHIFTS_DONE_COMPLETE_BACKUP) requires BOTH
 * `ALL_SHIFTS_DONE` and `COMPLETE_BACKUP_REDUNDANT_CUSTODY` — physical +
 * redundant custody of the full capture before any 20% tranche moves
 * (§1.2, §3.2; G2: a takeover desk can resume from the backup set).
 *
 * Single source of truth: the required anchors are READ from
 * REQUIRED_GATE_EVIDENCE (desk/payouts.ts) — this module never restates
 * them, so the standard and the payout gate cannot drift apart. The gate
 * machine (assertGateRelease) still enforces the anchors at release time;
 * this module adds the deployment-time standard + pre-check, so a
 * non-compliant deployment is caught before (and cannot pass) the 20%
 * anchor.
 *
 * R-08: declaring standards and checking evidence records nothing and moves
 * no money; releases stay in desk/payouts.ts.
 */
import { REQUIRED_GATE_EVIDENCE, type SupplierGate } from '../desk/payouts';

/** The §1.2 gate this standard feeds — the 20% release anchor. */
export const TWENTY_PERCENT_GATE: SupplierGate = 'ALL_SHIFTS_DONE_COMPLETE_BACKUP';

export interface AssetHandlingObligation {
  readonly id: string;
  readonly obligation: string;
  readonly specAnchor: string;
  /** Gate-evidence anchors this obligation produces (read from the gate table). */
  readonly evidenceAnchors: readonly string[];
}

const GATE_ANCHORS = REQUIRED_GATE_EVIDENCE[TWENTY_PERCENT_GATE];

export const ASSET_HANDLING_STANDARD: readonly AssetHandlingObligation[] = Object.freeze([
  {
    id: 'DUAL_SLOT_WRITE',
    obligation:
      'Capture is written to dual card slots (or an equivalent redundant write path) for the whole engagement — the TVC dual-slot rubric (TN-003) verifies the capability before pool entry.',
    specAnchor: '§A1.2; §A1.1',
    evidenceAnchors: [GATE_ANCHORS[0]],
  },
  {
    id: 'REDUNDANT_CUSTODY',
    obligation:
      'Before the 20% release anchor, the full capture exists in redundant custody — on-site copy plus network/verified cloud copy — so a takeover desk can resume (G2).',
    specAnchor: '§1.2; §3.2; §6 G2',
    evidenceAnchors: [GATE_ANCHORS[1]],
  },
  {
    id: 'NO_SOLE_COPY_HANDOVER',
    obligation:
      'No original media leaves redundant custody until the client handover confirmation; raws and edited content hand over per the §1.2 handover gate.',
    specAnchor: '§1.2',
    evidenceAnchors: REQUIRED_GATE_EVIDENCE.FINAL_HANDOVER_CONFIRMED,
  },
]);

/** The exact anchors the 20% gate requires (single source of truth). */
export function twentyPercentAnchorEvidence(): readonly string[] {
  return REQUIRED_GATE_EVIDENCE[TWENTY_PERCENT_GATE];
}

export interface AssetComplianceResult {
  compliant: boolean;
  missingAnchors: readonly string[];
}

/** Read-side pre-check — what is missing for the 20% anchor, without throwing. */
export function assetComplianceFor(evidence: readonly string[]): AssetComplianceResult {
  const missingAnchors = twentyPercentAnchorEvidence().filter((a) => !evidence.includes(a));
  return { compliant: missingAnchors.length === 0, missingAnchors };
}

/**
 * Deployment-time assertion: a deployment may only be treated as
 * 20%-anchor-ready when BOTH required anchors are present in its evidence
 * set. A non-compliant deployment cannot pass the 20% anchor — this throws
 * naming the missing anchors (the release-time gate in desk/payouts.ts
 * enforces the same set independently at tranche time).
 */
export function assertTwentyPercentAnchorReady(evidence: readonly string[]): void {
  const result = assetComplianceFor(evidence);
  if (!result.compliant) {
    throw new Error(
      `[asset-compliance] non-compliant deployment — cannot pass the ${TWENTY_PERCENT_GATE} anchor; missing evidence: ${result.missingAnchors.join(', ')} (§1.2; §A1.2; G2)`,
    );
  }
}
