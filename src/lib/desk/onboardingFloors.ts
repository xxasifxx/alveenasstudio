/**
 * Supplier whitelist vs association-set city floors — ONB-007
 * (Spec §7.4, §1 association sets, §6 G5).
 *
 * G5 (floor truth): association minimums ARE the public floor (§1.5). At
 * onboarding, every city a supplier serves that is underwritten by an
 * association set is checked against that set's minimumFromPKR:
 *   FLOOR_MET           — supplier's published from-rate ≥ the minimum.
 *   UNDER_FLOOR         — below the minimum: FLAGGED (the whitelist entry
 *                         may not publish under the association floor).
 *   UNSEEDED            — no from-rate yet: FLAGGED as desk-input pending
 *                         (R-15) — never silently OK.
 *   NO_ASSOCIATION_SET  — no set underwrites the city: rides the explicit
 *                         DESK_HANDOFF route (MATCH-008); not a violation.
 *
 * The supplier from-rate is the §3.3 whole-supplier number
 * (fromRatePkrOf: legacy fromRatePKR or min product field). The registry
 * data is an R-15 desk input (owner ONB-007/008); `sets` is injectable so
 * the check proves out before the partner list fills — zero code change on
 * fill, mirroring associationSets.ts.
 *
 * R-08: this module flags and reports; nothing here moves money.
 */
import {
  ASSOCIATION_SETS,
  routeUnderfloorCity,
  type AssociationSet,
} from '../../data/associationSets';
import { fromRatePkrOf, type SupplierRecord } from './supplierRecord';

export type CityFloorCheckStatus =
  | 'FLOOR_MET'
  | 'UNDER_FLOOR'
  | 'UNSEEDED'
  | 'NO_ASSOCIATION_SET';

export interface CityFloorCheck {
  supplierSlug: string;
  city: string;
  /** Set underwriting the city floor; null when none (desk-handoff route). */
  associationSetId: string | null;
  /** The association minimum (the public floor); null when no set covers. */
  floorPkr: number | null;
  /** The supplier's published from-rate (§3.3); null while unseeded. */
  supplierFromPkr: number | null;
  status: CityFloorCheckStatus;
}

/** Check one supplier's served cities against association-set floors. */
export function checkSupplierCityFloors(
  record: SupplierRecord,
  sets: readonly AssociationSet[] = ASSOCIATION_SETS,
): CityFloorCheck[] {
  const supplierFromPkr = fromRatePkrOf(record);
  return record.legacyProfile.citiesServed.map((city) => {
    const route = routeUnderfloorCity(city, sets);
    if (route.kind === 'DESK_HANDOFF') {
      return {
        supplierSlug: record.slug,
        city,
        associationSetId: null,
        floorPkr: null,
        supplierFromPkr,
        status: 'NO_ASSOCIATION_SET' as const,
      };
    }
    const floorPkr = route.set.minimumFromPKR;
    const status =
      supplierFromPkr === null
        ? ('UNSEEDED' as const)
        : supplierFromPkr < floorPkr
          ? ('UNDER_FLOOR' as const)
          : ('FLOOR_MET' as const);
    return {
      supplierSlug: record.slug,
      city,
      associationSetId: route.set.id,
      floorPkr,
      supplierFromPkr,
      status,
    };
  });
}

/** Whitelist report: every ACTIVE supplier × every served city. */
export function whitelistFloorReport(
  records: readonly SupplierRecord[],
  sets: readonly AssociationSet[] = ASSOCIATION_SETS,
): CityFloorCheck[] {
  return records
    .filter((r) => r.status.active !== false)
    .flatMap((r) => checkSupplierCityFloors(r, sets));
}

/** The onboarding flag list: under-floor and unseeded entries (never silent). */
export function flaggedFloorCities(report: readonly CityFloorCheck[]): CityFloorCheck[] {
  return report.filter((c) => c.status === 'UNDER_FLOOR' || c.status === 'UNSEEDED');
}
