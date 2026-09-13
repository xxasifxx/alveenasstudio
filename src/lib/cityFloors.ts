/**
 * City floor registry — contract path (Spec §1.5, §4.2, §6 G5; MATCH-007).
 *
 * G5 (Floor truth): every public from-rate must trace to an association-set
 * minimum or a first-supplier product seeding (§1.5) — never to a raw supplier
 * rate, never to an invented number. The CityFloor model therefore carries its
 * provenance in the type itself; there is deliberately no "raw rate" variant.
 *
 * Matcher consumption (§4.2): from-rates appear as the absolute city floor with
 * the explicit framing "bare minimum; any actual quote will be higher". No
 * estimates are computed in the matcher. When no floor is registered for a
 * city, getCityFloor returns null and the matcher must show neutral
 * no-estimates copy — never a guessed number.
 *
 * R-15: the registry data is owned by ONB-007 (Wave 2, supplier whitelist vs
 * association-set floors). It is an EMPTY placeholder today; structure now,
 * values deferred — never guessed. Filling it needs no code change here.
 */

/** Provenance a public floor must carry (G5). A floor is NEVER a raw supplier rate. */
export type CityFloorSource =
  | { kind: 'association-minimum'; association: string }
  | { kind: 'first-supplier-seeding'; supplierSlug: string; product: string };

export interface CityFloor {
  /** Canonical network city (NETWORK_CITIES spelling). */
  city: string;
  /** Association minimum or seeded public from-rate, in PKR. */
  fromRatePKR: number;
  /** Where this number is allowed to come from (G5). */
  source: CityFloorSource;
}

/**
 * The floor registry. EMPTY placeholder (R-15) — owner ONB-007, Wave 2.
 * Values are deferred, never guessed.
 */
export const CITY_FLOORS: readonly CityFloor[] = Object.freeze([]);

/**
 * Contract-path reader for the matcher (MATCH-007). Case-insensitive city
 * lookup. Returns null when no floor is registered for the city — callers
 * must render neutral copy, never invent a floor.
 */
export function getCityFloor(city: string): CityFloor | null {
  const needle = city.trim().toLowerCase();
  if (!needle) return null;
  const hit = CITY_FLOORS.find((f) => f.city.toLowerCase() === needle);
  return hit ?? null;
}
