import { gateOverrides } from './rulings'
import type { CommercialCatalog } from './ingest'
import type { PackageRecipe, RecipeConfiguration, RecipeLine } from './recipes'

/**
 * Eligibility resolver (Slice 2, headless).
 *
 * Consumes `gateOverrides` as the operative gate layer: for an equipment row
 * carrying an override, the resolved labor families are machine requirements
 * and the workbook row's operatorDependency prose is provenance only — never
 * a competing rule (RUL-002 / EQ-AUD-01). Explicit recipe `requires`
 * declarations are the second gate basis. Workbook prose that no ruling has
 * resolved and no recipe line declares is surfaced as a textual advisory, so
 * no unexamined prose is silently treated as operative or silently dropped.
 *
 * Laws honored here:
 * - "A role requirement is not proof of availability": the resolver states
 *   requirements and gate satisfaction within a configuration; it never
 *   asserts that a named individual is available. Roster matching is a
 *   later slice.
 * - "Equipment inclusion does not supply its operator": a satisfying line
 *   must be a labor line in the same configuration with inclusion
 *   'included' or 'required-as-dependency'; 'optional' lines never
 *   satisfy a gate.
 * - Ineligible is not infinite (R-011): an unsatisfied gate makes the
 *   configuration ineligible outright; it is not priced around.
 */

export type GateBasis = 'gate-override' | 'recipe-requires'

export interface GateCheck {
  /** The equipment (or other resource) line whose gate is resolved. */
  equipmentId: string
  basis: GateBasis
  /** Present when the basis is a gate override (e.g. 'RUL-002'). */
  rulingRef?: string
  /** Labor family roots ('LAB-11') or exact rows ('LAB-05-L4') required. */
  requiredLabor: string[]
  /** Catalog ids of the configuration lines satisfying the gate. */
  satisfiedBy: string[]
  satisfied: boolean
  note: string
}

export interface TextualGateAdvisory {
  equipmentId: string
  workbookText: string
}

export interface ConfigurationEligibility {
  recipeId: string
  configurationLabel: string
  durationDays: number
  eligible: boolean
  gateChecks: GateCheck[]
  /** Workbook operatorDependency prose with no operative resolution —
   *  provenance surfaced for review, not an active rule. */
  textualGates: TextualGateAdvisory[]
}

export interface RecipeEligibility {
  recipeId: string
  configurations: ConfigurationEligibility[]
  eligible: boolean
}

const isLaborLine = (line: RecipeLine): boolean => line.catalogId.startsWith('LAB-')

/** A gate requirement is either an exact labor row id or a family root
 *  ('LAB-11' covers LAB-11-L1…L5). Optional lines never satisfy. */
function satisfiesGate(line: RecipeLine, required: string, laborRowIds: Set<string>): boolean {
  if (!isLaborLine(line) || line.inclusion === 'optional') return false
  if (laborRowIds.has(required)) return line.catalogId === required
  return line.catalogId.startsWith(`${required}-`)
}

export function resolveConfigurationEligibility(
  catalog: CommercialCatalog,
  recipeId: string,
  config: RecipeConfiguration,
): ConfigurationEligibility {
  const laborRowIds = new Set(catalog.laborMatrix.map((r) => r.id))
  const crew = config.lines.filter(isLaborLine)
  const gateChecks: GateCheck[] = []
  const textualGates: TextualGateAdvisory[] = []

  for (const line of config.lines) {
    if (isLaborLine(line) || line.catalogId.startsWith('POST-')) continue
    const override = gateOverrides.find((g) => g.id === line.catalogId)
    const detail = catalog.equipment.find((e) => e.id === line.catalogId)

    if (override) {
      const satisfiedBy = new Set<string>()
      const missing: string[] = []
      for (const family of override.gateFamilies) {
        const hit = crew.filter((l) => satisfiesGate(l, family, laborRowIds))
        for (const l of hit) satisfiedBy.add(l.catalogId)
        if (hit.length === 0) missing.push(family)
      }
      gateChecks.push({
        equipmentId: line.catalogId,
        basis: 'gate-override',
        rulingRef: override.rulingRef,
        requiredLabor: [...override.gateFamilies],
        satisfiedBy: [...satisfiedBy].sort(),
        satisfied: missing.length === 0,
        note:
          missing.length === 0
            ? `Operative gate via gateOverrides / ${override.rulingRef}; the workbook operatorDependency text is provenance only, not a competing rule.`
            : `Operative gate via gateOverrides / ${override.rulingRef} requires ${missing.join(', ')} — no qualifying labor line in this configuration.`,
      })
    }

    for (const req of line.requires) {
      const satisfiedBy = crew.filter((l) => satisfiesGate(l, req, laborRowIds)).map((l) => l.catalogId)
      gateChecks.push({
        equipmentId: line.catalogId,
        basis: 'recipe-requires',
        requiredLabor: [req],
        satisfiedBy: [...satisfiedBy].sort(),
        satisfied: satisfiedBy.length > 0,
        note:
          satisfiedBy.length > 0
            ? `Declared dependency satisfied by ${satisfiedBy.sort().join(', ')}.`
            : `Declared dependency ${req} has no qualifying labor line in this configuration (equipment inclusion does not supply its operator).`,
      })
    }

    if (!override && line.requires.length === 0 && detail?.operatorDependency) {
      textualGates.push({ equipmentId: line.catalogId, workbookText: detail.operatorDependency })
    }
  }

  return {
    recipeId,
    configurationLabel: config.label,
    durationDays: config.durationDays,
    eligible: gateChecks.every((g) => g.satisfied),
    gateChecks,
    textualGates,
  }
}

export function resolveRecipeEligibility(catalog: CommercialCatalog, recipe: PackageRecipe): RecipeEligibility {
  const configurations = recipe.configurations.map((c) => resolveConfigurationEligibility(catalog, recipe.id, c))
  return { recipeId: recipe.id, configurations, eligible: configurations.every((c) => c.eligible) }
}

export function resolveCatalogEligibility(catalog: CommercialCatalog, recipes: PackageRecipe[]): RecipeEligibility[] {
  return recipes.map((r) => resolveRecipeEligibility(catalog, r))
}
