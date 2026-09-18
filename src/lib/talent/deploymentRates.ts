/**
 * §A1.2 / §A3.2 / §1.5 Deployment rate schedule (TN-006).
 *
 * The per-city/tier day-rate card EXTENDS the §1.5 association-minimum
 * structure: card floors are consumed end-to-end from the placeholder-safe
 * config slot (TALENT_RATE_CARD / rateCardFloorFor, deskConfig.ts — shipped
 * frozen-empty, R-15; numbers fill post hoc with zero code change).
 *
 * R-18: a card floor is a MINIMUM UNDERWRITING RATE — the least rate the
 * desk underwrites a deployment at, never a price the desk must quote
 * (B10: floors, not quotes — this module produces floors and traces only,
 * never a quote). G5: every filled card value must trace to its association
 * schedule — the floor a card sets for a city may not undercut the
 * association-set minimum that underwrites that city's public floor
 * (§1.5). Cities with no covering association set are explicit desk-handoff
 * underwrites (MATCH-008 semantics), never silently unanchored.
 *
 * The association sets are injectable at trace time (routeUnderfloorCity
 * pattern) so a franchise association traces its own card against its own
 * schedule with zero code change (TN-011).
 */
import {
  TALENT_RATE_CARD,
  type TalentRateCardEntry,
} from '../../config/deskConfig';
import {
  ASSOCIATION_SETS,
  routeUnderfloorCity,
  type AssociationSet,
} from '../../data/associationSets';

export { TALENT_RATE_CARD };
export type { TalentRateCardEntry };

/**
 * The underwriting floor for a city/tier — or a refusal. R-15/B10: an
 * unfilled card slot is an explicit PENDING refusal, never a guessed number.
 * `card` is injectable (production default = the desk slot) so a franchise
 * association binds its own card with zero code change (TN-011).
 */
export type DeploymentFloor =
  | { kind: 'FLOOR'; city: string; tier: string; entry: TalentRateCardEntry }
  | { kind: 'PENDING'; city: string; tier: string };

export function deploymentFloorFor(
  city: string,
  tier: string,
  card: readonly TalentRateCardEntry[] = TALENT_RATE_CARD,
): DeploymentFloor {
  const needle = city.trim().toLowerCase();
  const entry = card.find((r) => r.city.toLowerCase() === needle && r.tier === tier);
  return entry
    ? { kind: 'FLOOR', city, tier, entry }
    : { kind: 'PENDING', city, tier };
}

/**
 * Assert the underwriting floor exists for a city/tier (deployment pricing
 * path). Throws the R-15 refusal when the card slot is still desk-pending.
 */
export function assertDeploymentFloor(city: string, tier: string): TalentRateCardEntry {
  const floor = deploymentFloorFor(city, tier);
  if (floor.kind === 'PENDING') {
    throw new Error(
      `[deployment-rates] no card floor for ${city}/${tier} yet (R-15) — floors are never guessed; the desk fills TALENT_RATE_CARD post hoc`,
    );
  }
  return floor.entry;
}

// ---------------------------------------------------------------------------
// G5 trace: every card value traces to the association schedule
// ---------------------------------------------------------------------------

export type CardFloorTrace =
  | {
      kind: 'TRACED';
      city: string;
      tier: string;
      floorDayRatePkr: number;
      associationSetId: string;
      associationMinimumFromPKR: number;
      /** floor >= association minimum (R-18/G5 — false means a card defect). */
      underwritesMinimum: boolean;
    }
  | { kind: 'DESK_HANDOFF'; city: string; tier: string; floorDayRatePkr: number }
  | { kind: 'PENDING'; city: string; tier: string };

/**
 * Trace a card floor to its association schedule (G5). `sets` is injectable
 * (production callers use the default registry). A city no association set
 * covers yields DESK_HANDOFF — the desk underwrites personally; the trace
 * still cites the floor so the value is never silently unanchored.
 */
export function traceCardFloorToSchedule(
  city: string,
  tier: string,
  sets: readonly AssociationSet[] = ASSOCIATION_SETS,
  card: readonly TalentRateCardEntry[] = TALENT_RATE_CARD,
): CardFloorTrace {
  const needle = city.trim().toLowerCase();
  const entry = card.find((r) => r.city.toLowerCase() === needle && r.tier === tier);
  if (!entry) return { kind: 'PENDING', city, tier };
  const route = routeUnderfloorCity(city, sets);
  if (route.kind === 'DESK_HANDOFF') {
    return { kind: 'DESK_HANDOFF', city, tier, floorDayRatePkr: entry.floorDayRatePkr };
  }
  return {
    kind: 'TRACED',
    city,
    tier,
    floorDayRatePkr: entry.floorDayRatePkr,
    associationSetId: route.set.id,
    associationMinimumFromPKR: route.set.minimumFromPKR,
    underwritesMinimum: entry.floorDayRatePkr >= route.set.minimumFromPKR,
  };
}

/**
 * Assert a traced card floor does not undercut its association minimum
 * (R-18/G5). Throws on a TRACED value below the association floor; PENDING
 * and DESK_HANDOFF pass (pending is R-15, handoff is personal underwriting).
 */
export function assertCardFloorTraceable(
  trace: CardFloorTrace,
): CardFloorTrace {
  if (trace.kind === 'TRACED' && !trace.underwritesMinimum) {
    throw new Error(
      `[deployment-rates] ${trace.city}/${trace.tier}: card floor ${trace.floorDayRatePkr} undercuts association minimum ${trace.associationMinimumFromPKR} (§1.5/G5; R-18 — floors are minimum underwriting rates)`,
    );
  }
  return trace;
}
