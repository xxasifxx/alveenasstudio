/**
 * Internal matcher routing — tier classification + lead eligibility.
 * (Spec §1.6 taxonomy, §5 B1/B2; MATCH-013, MATCH-010.)
 *
 * INTERNAL ONLY. Raw tier codes (T1/T2/T3) and TalentTier values are never
 * rendered on any client-visible surface (B2). This module is desk-side
 * routing intelligence: it classifies bookings against the taxonomy and picks
 * an eligible lead crew. The client only ever sees neutral descriptors and
 * the WhatsApp handoff.
 *
 * Taxonomy (§1.6): T1 = multi-crew studio operators dispatching multiple field
 * teams ("Fields multiple crews"); T2 = freelance collectives, informal
 * studios ("Studio network"); T3 = solo talent + guild-fed apprentices
 * (seat-only; NEVER lead on escrowed events — §5 B1).
 */
// Relative imports only: this module is bundled by the Wave-1 verify script
// (plain esbuild, no alias flags) — keep it alias-free.
import { activeSuppliers, type Supplier, type TalentTier } from '../data/suppliers';
import { routeUnderfloorCity, type UnderfloorRoute } from '../data/associationSets';

/** Operational taxonomy class. INTERNAL — never rendered (B2). */
export type TierClass = 'T1' | 'T2' | 'T3';

/** Internal mapping TalentTier → §1.6 taxonomy class. Never leaves the desk. */
const TIER_CLASS: Record<TalentTier, TierClass> = {
  'lead-auteur': 'T1',
  'certified-professional': 'T2',
  'guild-apprentice': 'T3',
};

/** Desk-side classification of a supplier onto the §1.6 taxonomy. */
export function classifyTier(tier: TalentTier): TierClass {
  return TIER_CLASS[tier];
}

/** Lead strength order for routing (higher wins). T3 is absent: seat-only (B1). */
const LEAD_RANK: Partial<Record<TierClass, number>> = { T1: 3, T2: 2 };

/** Neutral, client-safe operational descriptors (§1.6 "Public language"). */
export const TIER_PUBLIC_DESCRIPTOR: Record<TalentTier, string> = {
  'lead-auteur': 'Fields multiple crews',
  'certified-professional': 'Studio network',
  'guild-apprentice': 'Solo practitioner',
};

export interface RoutingInput {
  city: string;
  /** Any portion flagged women-only → prefer women-only-capable crews (§1.6, G4). */
  womenOnlyDesired?: boolean;
}

export interface RoutingOutcome {
  /** Eligible lead crew (never T3 — B1). Undefined when the desk must route externally. */
  lead?: Supplier;
  /** Seat-worthy support crews (§1.6: T3 is seat-only). */
  support: Supplier[];
  /** True when a women-only-capable crew leads (G4-supporting). */
  womenOnlyCapableLead: boolean;
  /** Association-set coverage route when the own roster can't floor the city (G5, MATCH-008). */
  underfloor: UnderfloorRoute;
}

/**
 * Route a booking internally: rank eligible suppliers in the city, never let a
 * T3/apprentice lead (B1), prefer women-only-capable crews when a portion is
 * flagged (G4), and hand un-covered cities explicitly to the desk via the
 * association-set route (MATCH-008 — never under-fill silently).
 */
export function routeBooking(input: RoutingInput): RoutingOutcome {
  const city = input.city.trim().toLowerCase();
  const inCity = activeSuppliers().filter((s) =>
    s.citiesServed.some((c) => c.toLowerCase() === city),
  );

  const leadEligible = inCity.filter((s) => LEAD_RANK[classifyTier(s.tier)] !== undefined);
  const preferred = input.womenOnlyDesired
    ? [...leadEligible].sort((a, b) => {
        const womenDelta = Number(b.womenOnlyCrew) - Number(a.womenOnlyCrew);
        if (womenDelta !== 0) return womenDelta;
        return LEAD_RANK[classifyTier(b.tier)]! - LEAD_RANK[classifyTier(a.tier)]!;
      })
    : [...leadEligible].sort(
        (a, b) => LEAD_RANK[classifyTier(b.tier)]! - LEAD_RANK[classifyTier(a.tier)]!,
      );

  const lead = preferred[0];
  const leadSlug = lead?.slug;
  const support = inCity.filter((s) => s.slug !== leadSlug);

  return {
    lead,
    support,
    womenOnlyCapableLead: lead?.womenOnlyCrew ?? false,
    underfloor: routeUnderfloorCity(input.city),
  };
}
