/* Supplied Dignitas rulepack, imported verbatim from dignitas-builder-rules.v1.json.
 * All prices are WORKING PUBLIC BENCHMARKS, not a confirmed studio offer.
 * Confidential internal cost tables stay in scripts/internal/ and never reach this module.
 */
import raw from './dignitas-builder-rules.v1.json';
import type { Rulepack } from './dignitas-rule-engine';

export type Tier = 'Budget' | 'Standard' | 'Cinematic';
export type PackageRule = {
  id: string;
  tier: Tier;
  band: string;
  roles: Array<{ family: string; min_level: number; count?: number }>;
  equipment: Array<{ rate_id: string; quantity: number; min_days: number }>;
  restrictions: string[];
  physical: string[];
  finishing: Tier;
  notes: string[];
  pricing: Record<string, number>;
  commercial_status: string;
  mandatory_sessions?: string[];
};
export type PhysicalProduct = { name: string; map_pkr: number | null; msrp_pkr: number | null };
export type FinishingBenchmark = {
  rate_id: string;
  map_pkr: number;
  msrp_pkr: number;
  included_outputs: string;
};

const data = raw as unknown as {
  version: string;
  status: string;
  qualification_labels: Record<string, string>;
  package_rules: PackageRule[];
  public_labor_benchmarks: Record<string, { family_id: string; family: string; level: number; map_pkr: number | null; msrp_pkr: number | null; unit: string }>;
  public_equipment_benchmarks: Record<string, { name: string; map_pkr: number | null; unit: string }>;
  physical_products: Record<string, PhysicalProduct>;
  finishing_benchmarks: Record<string, FinishingBenchmark>;
  finishing_matrix: Record<string, { status: string; indicative_delta_map_pkr: number | null; confirmed_package_delta_only_for: string | null }>;
  constraints: {
    shift_active_hours: number;
    platinum_attendance_per_unique_calendar_day: Record<Tier, number>;
    same_person_same_shift: string;
    equipment_per_day: boolean;
  };
};

/** The rulepack object consumed by the supplied evaluator functions. */
export const rulepack: Rulepack = {
  package_rules: data.package_rules,
  public_labor_benchmarks: data.public_labor_benchmarks,
  public_equipment_benchmarks: data.public_equipment_benchmarks,
  finishing_benchmarks: data.finishing_benchmarks,
  finishing_matrix: data.finishing_matrix,
  resource_pairings: (raw as any).resource_pairings,
};

export const RULEPACK_VERSION = data.version;
export const RULEPACK_STATUS = data.status;
export const qualificationLabels = data.qualification_labels;
export const packages = data.package_rules;
export const laborBenchmarks = data.public_labor_benchmarks;
export const equipmentBenchmarks = data.public_equipment_benchmarks;
export const physicalProducts = data.physical_products;
export const finishingBenchmarks = data.finishing_benchmarks;
export const finishingMatrix = data.finishing_matrix;
export const constraints = data.constraints;

export function packageById(id: string): PackageRule | undefined {
  return packages.find(p => p.id === id);
}

/** True when a physical token exists in the public product catalog and can be priced. */
export function pricedPhysical(token: string): PhysicalProduct | null {
  return physicalProducts[token] ?? null;
}

/** Public craft label such as "Associate" for a benchmark rate id like "LAB-01-L2". */
export function craftLabel(rateId: string): string {
  const row = laborBenchmarks[rateId];
  if (!row) return rateId;
  return `${row.family} (${qualificationLabels[`L${row.level}`] ?? `L${row.level}`})`;
}
