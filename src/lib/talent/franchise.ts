/**
 * §A1.3 / §A1.4 Franchise parameterization + licensee onboarding kit (TN-011).
 *
 * Per-association CONFIG SEAMS — city floors (association sets), rate card,
 * TVC thresholds, registry anchor — so another photography association can
 * license and operate the SAME network under its OWN anchor with ZERO code
 * change. bootFranchiseNetwork validates a fresh FranchiseConfig and binds
 * the EXISTING engines (routing, floors, G5 trace, TVC outcome) to it —
 * there is no association-identity branch anywhere in the code; a licensee
 * is pure injected configuration.
 *
 * Client-facing surfaces stay brand-neutral and shared (§A1.3): the boot
 * touches only the four config seams; it never forks a surface or a money
 * mechanic (protected milestone payments ladder, payout anchors, platform-cut timing remain the
 * wave-1 rails).
 *
 * §A1.4 COMPETITION-LAW ANNOTATION — recorded, unadjudicated, non-blocking
 * (surface at Wave-2 sign-off via TN-012; migrated per R-23). Final legal
 * position is the operator's; NO CODE DEPENDS ON IT (see
 * COMPETITION_LAW_ANNOTATION below).
 */
import {
  TVC_DOMAIN_IDS,
  type TvcAssociationConfig,
  type TvcDomainId,
} from '../../config/deskConfig';
import type { AssociationSet } from '../../data/associationSets';
import { routeUnderfloorCity, type UnderfloorRoute } from '../../data/associationSets';
import {
  assertCardFloorTraceable,
  deploymentFloorFor,
  traceCardFloorToSchedule,
  type CardFloorTrace,
  type DeploymentFloor,
  type TalentRateCardEntry,
} from './deploymentRates';
import { computeTvcOutcome, type TvcOutcome } from './tvcRubric';

/**
 * §A1.4, recorded verbatim-anchored: enforced cross-market day-rate
 * standardization plus collective access denial can attract scrutiny under
 * Pakistan's Competition Act 2010 (price coordination; group boycott).
 * Mitigations adopted by the amendment: rates bind only network-internal
 * deployment pricing — public floors stay floors/quotes (B10); access rules
 * attach to objective, published quality/compliance criteria with due
 * process — never to outsiders' prices or refusal to deal beyond the
 * network. Final legal position is the operator's; no code depends on it.
 */
export const COMPETITION_LAW_ANNOTATION = Object.freeze({
  specAnchor: '§A1.4',
  jurisdiction: 'Pakistan — Competition Act 2010',
  risk: 'price coordination; group boycott (cross-market day-rate standardization + collective access denial)',
  mitigations: Object.freeze([
    'rates bind only network-internal deployment pricing; public floors stay floors/quotes (B10)',
    'access rules attach to objective, published quality/compliance criteria with due process (§A1.2 chain, TN-008)',
    'never keyed to outsiders\u2019 prices or refusal to deal beyond the network',
  ]),
  status: 'recorded, unadjudicated, non-blocking — final legal position is the operator\u2019s; no code depends on it',
} as const);

/** The four §A1.3 config seams a licensee fills. */
export const FRANCHISE_SEAMS = [
  'CITY_FLOORS_ASSOCIATION_SETS',
  'RATE_CARD',
  'TVC_THRESHOLDS',
  'REGISTRY_ANCHOR',
] as const;
export type FranchiseSeam = (typeof FRANCHISE_SEAMS)[number];

export interface FranchiseConfig {
  /** Stable licensee id (ledger reference). */
  readonly associationId: string;
  /** Association display name — config only; surfaces stay brand-neutral. */
  readonly associationName: string;
  /** THE registry anchor the licensee operates the network under. */
  readonly registryAnchor: string;
  /** Seam 1 — city floors: association sets + their public minimums (§1.5). */
  readonly associationSets: readonly AssociationSet[];
  /** Seam 2 — the licensee's per-city/tier underwriting card (§A3.2). */
  readonly rateCard: readonly TalentRateCardEntry[];
  /** Seam 3 — the licensee's TVC pass thresholds + weights (§A1.1). */
  readonly tvcConfig: readonly TvcAssociationConfig[];
}

export interface FranchiseNetwork {
  readonly config: FranchiseConfig;
  /** §1.5 routing under the licensee's association sets (MATCH-008 shape). */
  routeCity: (city: string) => UnderfloorRoute;
  /** §A3.2 underwriting floor under the licensee's card (R-15 refusals kept). */
  deploymentFloor: (city: string, tier: string) => DeploymentFloor;
  /** G5 trace of a card floor to the licensee's association schedule. */
  traceCardFloor: (city: string, tier: string) => CardFloorTrace;
  /** §A1.1 TVC outcome under the licensee's thresholds (R-15 refusals kept). */
  tvcOutcome: (results: Parameters<typeof computeTvcOutcome>[0]) => TvcOutcome;
}

function filledTvcConfig(config: readonly TvcAssociationConfig[]): readonly TvcAssociationConfig[] {
  const domains = new Set<TvcDomainId>(TVC_DOMAIN_IDS);
  const seen = new Set<TvcDomainId>();
  for (const entry of config) {
    if (!domains.has(entry.domain)) {
      throw new Error(`[franchise] unknown TVC domain in config: ${entry.domain}`);
    }
    if (seen.has(entry.domain)) {
      throw new Error(`[franchise] duplicate TVC config entry: ${entry.domain}`);
    }
    seen.add(entry.domain);
    if (entry.passScore === null || entry.passScore === undefined || !Number.isInteger(entry.passScore) || entry.passScore < 0 || entry.passScore > 100) {
      throw new Error(
        `[franchise] ${entry.domain}: a licensee must boot with a FILLED pass threshold (integer 0–100) — null is the production pre-fill only (R-15)`,
      );
    }
    if (!Number.isInteger(entry.weight) || entry.weight <= 0) {
      throw new Error(`[franchise] ${entry.domain}: weight must be a positive integer`);
    }
  }
  const missing = [...domains].filter((d) => !seen.has(d));
  if (missing.length > 0) {
    throw new Error(`[franchise] TVC config must cover all ${TVC_DOMAIN_IDS.length} fixed domains; missing: ${missing.join(', ')}`);
  }
  return config;
}

/**
 * Boot a licensee network from a fresh association config. Throws on any
 * malformed seam (empty identity, overlapping city coverage, a card row
 * without a positive floor, duplicate card rows, an unfilled/invalid TVC
 * threshold, or a card value that undercuts its own association minimum —
 * G5 holds inside a franchise too).
 */
export function bootFranchiseNetwork(config: FranchiseConfig): FranchiseNetwork {
  if (!config.associationId.trim() || !config.associationName.trim() || !config.registryAnchor.trim()) {
    throw new Error('[franchise] associationId, associationName and registryAnchor are required — a licensee boots under its own anchor (§A1.3)');
  }
  const seenSetIds = new Set<string>();
  const seenCities = new Set<string>();
  for (const set of config.associationSets) {
    if (!set.id.trim() || seenSetIds.has(set.id)) {
      throw new Error(`[franchise] association set id must be non-empty and unique: ${set.id}`);
    }
    seenSetIds.add(set.id);
    if (!Number.isInteger(set.minimumFromPKR) || set.minimumFromPKR <= 0) {
      throw new Error(`[franchise] ${set.id}: minimumFromPKR must be a positive integer (§1.5)`);
    }
    if (set.cities.length === 0) {
      throw new Error(`[franchise] ${set.id}: an association set must cover at least one city`);
    }
    for (const city of set.cities) {
      const key = city.trim().toLowerCase();
      if (seenCities.has(key)) {
        throw new Error(`[franchise] city covered by more than one association set: ${city}`);
      }
      seenCities.add(key);
    }
  }
  const seenRows = new Set<string>();
  for (const row of config.rateCard) {
    const key = `${row.city.trim().toLowerCase()}/${row.tier}`;
    if (seenRows.has(key)) {
      throw new Error(`[franchise] duplicate rate-card row: ${key}`);
    }
    seenRows.add(key);
    if (!Number.isInteger(row.floorDayRatePkr) || row.floorDayRatePkr <= 0) {
      throw new Error(`[franchise] ${key}: floorDayRatePkr must be a positive integer — a licensee card is filled, not placeholder (R-15)`);
    }
  }
  filledTvcConfig(config.tvcConfig);

  // G5 inside the franchise: no card row may undercut its own schedule.
  for (const row of config.rateCard) {
    assertCardFloorTraceable(traceCardFloorToSchedule(row.city, row.tier, config.associationSets, config.rateCard));
  }

  return Object.freeze({
    config: Object.freeze({ ...config }),
    routeCity: (city: string) => routeUnderfloorCity(city, config.associationSets),
    deploymentFloor: (city: string, tier: string) => deploymentFloorFor(city, tier, config.rateCard),
    traceCardFloor: (city: string, tier: string) =>
      traceCardFloorToSchedule(city, tier, config.associationSets, config.rateCard),
    tvcOutcome: (results: Parameters<typeof computeTvcOutcome>[0]) =>
      computeTvcOutcome(results, config.tvcConfig),
  });
}
