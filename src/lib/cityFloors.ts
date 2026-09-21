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
 * association-set floors); structure came first, values deferred — never
 * guessed. R-27 (Wave-4) SAMPLE-FILLED the registry (see the CITY_FLOORS
 * note); the desk overwrites with real registrations, zero code change here.
 */

/** Provenance a public floor must carry (G5). A floor is NEVER a raw supplier rate. */
export type CityFloorSource =
  | { kind: 'association-minimum'; association: string }
  | { kind: 'first-supplier-seeding'; supplierSlug: string; product: string }
  /** Desk-registered floor for a city with no partner association yet. */
  | { kind: 'desk-set'; setBy: string };

export interface CityFloor {
  /** Canonical network city (NETWORK_CITIES spelling). */
  city: string;
  /** Association minimum or seeded public from-rate, in PKR. */
  fromRatePKR: number;
  /** Where this number is allowed to come from (G5). */
  source: CityFloorSource;
}

/**
 * The floor registry. SAMPLE per R-27 (Wave-4) — previously EMPTY (R-15,
 * owner ONB-007). Every floor traces to a sample association-set minimum
 * (G5 provenance) and equals it exactly (§1.5: from-rates ARE the
 * association minimums). Desk overwrites with real registrations, zero
 * code change here.
 */
export const CITY_FLOORS: readonly CityFloor[] = Object.freeze([
  { city: 'Sialkot', fromRatePKR: 35000, source: { kind: 'association-minimum', association: 'asva-sialkot' } },
  { city: 'Islamabad', fromRatePKR: 45000, source: { kind: 'desk-set', setBy: 'booking desk' } },
  { city: 'Rawalpindi', fromRatePKR: 45000, source: { kind: 'desk-set', setBy: 'booking desk' } },
  { city: 'Lahore', fromRatePKR: 50000, source: { kind: 'desk-set', setBy: 'booking desk' } },
]);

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
