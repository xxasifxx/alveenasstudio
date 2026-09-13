/**
 * Association-set registry — coverage routing when the own roster cannot floor
 * a city (Spec §1.5, §1.6 verification registry, §6 G5; MATCH-008).
 *
 * Spec §1.5: "Public from-rates = association-set minimum prices. Partner
 * associations publish organization-wide minimums; those minimums ARE the
 * public floor." The registry is extensible (§1.6) — new associations join
 * over time.
 *
 * R-15 / A-1: the partner list is a blocked desk input owned by ONB-008
 * (Wave 2). The registry is an EMPTY placeholder; MATCH-008 is rescoped to the
 * consumption point and proceeds without waiting. Values are deferred, never
 * guessed.
 *
 * NEVER under-fill silently: when no association set covers a city, the route
 * is an explicit DESK_HANDOFF result, and the matcher renders it as an honest
 * "the desk confirms coverage personally" notice — never as fake coverage.
 */

export interface AssociationSet {
  /** Stable partner id (ledger reference). */
  id: string;
  /** Association display name, e.g. "All Sialkot Videography & Photography Association". */
  name: string;
  /** Cities whose public floor this association underwrites. */
  cities: string[];
  /** Organization-wide minimum price in PKR — the public floor (§1.5). */
  minimumFromPKR: number;
}

/**
 * Partner association sets. EMPTY placeholder (R-15) — owner ONB-008, Wave 2.
 */
export const ASSOCIATION_SETS: readonly AssociationSet[] = Object.freeze([]);

/** Routing outcome for a city the own roster cannot floor. */
export type UnderfloorRoute =
  | { kind: 'ASSOCIATION_SET'; city: string; set: AssociationSet }
  | { kind: 'DESK_HANDOFF'; city: string };

/**
 * Route an under-floor city to its association set. Never throws, never
 * invents coverage: an unregistered city yields an explicit DESK_HANDOFF so
 * the desk (Alveena) confirms coverage personally — the under-fill is never
 * silent (MATCH-008 verification column).
 *
 * `sets` is injectable for verification; production callers use the default.
 */
export function routeUnderfloorCity(
  city: string,
  sets: readonly AssociationSet[] = ASSOCIATION_SETS,
): UnderfloorRoute {
  const needle = city.trim().toLowerCase();
  const hit = sets.find((s) => s.cities.some((c) => c.toLowerCase() === needle));
  return hit ? { kind: 'ASSOCIATION_SET', city, set: hit } : { kind: 'DESK_HANDOFF', city };
}
