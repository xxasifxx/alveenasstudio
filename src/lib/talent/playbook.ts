/**
 * §A1.3 Workforce Deployment Playbook — bundle export (TN-010).
 *
 * The modular, licensable playbook: the five §A1.3 bundle parts assembled
 * as ONE export, each part citing its spec anchor and its implementing
 * module. This module is ASSEMBLY ONLY — it re-exports the existing
 * contracts and adds no logic, so nothing exported can contradict §1–§7:
 * the candidate schema is the §3.3 record (ONB-001) extended per §A1.1
 * (TN-001); money mechanics stay the wave-1 protected milestone payments/payout rails (the bundle
 * references the standard, never re-implements money); the MSA is tripartite
 * per R-17; floors stay floors (B10/R-18); revocation stays record-only
 * (R-08).
 *
 * A licensee (TN-011) consumes exactly this bundle; the franchise boot adds
 * parameterization ON TOP — the bundle itself is association-neutral.
 */

export interface PlaybookPart {
  readonly part: string;
  readonly specAnchor: string;
  readonly module: string;
}

/** The §A1.3 bundle manifest — the parts a licensee licenses. */
export const PLAYBOOK_PARTS: readonly PlaybookPart[] = Object.freeze([
  {
    part: 'candidate-tracking-schema',
    specAnchor: '§A1.1; §3.3 (TN-001, TN-002)',
    module: 'src/lib/desk/talentCandidate.ts + src/lib/talent/gateway.ts',
  },
  {
    part: 'tvc-rubrics-and-harness',
    specAnchor: '§A1.1; R-11; R-15 slot (TN-003, TN-004)',
    module: 'src/lib/talent/tvcRubric.ts + src/lib/talent/tvcRegistry.ts',
  },
  {
    part: 'msa-contract-templates',
    specAnchor: '§A1.2; §A3.3; R-17 (TN-005)',
    module: 'src/lib/talent/msaTemplates.ts',
  },
  {
    part: 'per-city-rate-card-structure',
    specAnchor: '§A1.2; §A3.2; §1.5; R-18; B10 (TN-006)',
    module: 'src/lib/talent/deploymentRates.ts + deskConfig TALENT_RATE_CARD slot',
  },
  {
    part: 'deployment-and-revocation-runbook',
    specAnchor: '§A1.2; §1.2; §6 G2; R-08 (TN-007, TN-008, TN-009)',
    module: 'src/lib/talent/assetCompliance.ts + src/lib/talent/accessRevocation.ts + src/lib/talent/roster.ts',
  },
]);

// ---------------------------------------------------------------------------
// The bundle — plain re-exports, one block per implementing module.
// ---------------------------------------------------------------------------

// (1) candidate-tracking schema (TN-001) — §A1.1 machine on the §3.3 record
export {
  CANDIDATE_STATUSES,
  openCandidate,
  transitionCandidate,
  parseCandidate,
  serializeCandidate,
  type CandidateStatus,
  type TalentCandidate,
} from '../desk/talentCandidate';

// (1b) unified intake gateway (TN-002) — the one application surface
export {
  TALENT_APPLICATION_SCHEMA,
  parseTalentApplication,
  submitTalentApplication,
  type TalentApplication,
} from './gateway';

// (2) TVC rubrics + automated harness definitions (TN-003/TN-004)
export {
  TVC_DOMAINS,
  TVC_DOMAIN_IDS,
  tvcDomainFor,
  recordTvcDomainResult,
  computeTvcOutcome,
  parseTvcOutcome,
  type TvcDomain,
  type TvcOutcome,
} from './tvcRubric';
export {
  EMPTY_TVC_REGISTRY,
  TVC_RETEST_MAX_ATTEMPTS,
  recordTvcResult,
  resultsForCandidate,
  vettingRefsFor,
  type TvcRegistry,
  type TvcResult,
} from './tvcRegistry';

// (3) MSA + addendum contract templates (TN-005)
export {
  MSA_TEMPLATES,
  MSA_PARTIES,
  activeMsaTemplate,
  signStudioMsa,
  parseStudioMsa,
  msaGateFor,
  hasActiveMsa,
  assertDeploymentMsaGate,
  type MsaTemplate,
  type StudioMsa,
} from './msaTemplates';

// (4) per-city rate-card structure (TN-006) — floors, never quotes (B10)
export {
  TALENT_RATE_CARD,
  deploymentFloorFor,
  assertDeploymentFloor,
  traceCardFloorToSchedule,
  assertCardFloorTraceable,
  type TalentRateCardEntry,
  type CardFloorTrace,
} from './deploymentRates';

// (5) deployment + revocation ops runbook (TN-007/TN-008/TN-009)
export {
  ASSET_HANDLING_STANDARD,
  TWENTY_PERCENT_GATE,
  twentyPercentAnchorEvidence,
  assetComplianceFor,
  assertTwentyPercentAnchorReady,
  type AssetHandlingObligation,
} from './assetCompliance';
export {
  DUE_PROCESS_STAGES,
  recordViolation,
  issueNotice,
  holdReview,
  decideDueProcessOutcome,
  applyDueProcessDecision,
  parseDueProcessChain,
  type DueProcessChain,
  type DueProcessDecision,
} from './accessRevocation';
export {
  deploymentReadyRoster,
  toRosterEntry,
  type RosterEntry,
  type RosterExclusion,
  type RosterView,
} from './roster';
