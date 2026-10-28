import type { CommercialCatalog } from './ingest'
import type { ConflictRow, ConflictStatus } from './schema'
import type { PackageRecipe, RecipeConfiguration } from './recipes'
import type { EligibilityFinding, FindingSeverity } from './qualification'
import { auditQualification } from './qualification'
import { auditDependencies } from './dependencies'
import { auditScheduling } from './scheduling'
import { costConfiguration } from './costing'
import type { ConfigurationCosting } from './costing'
import { resolveConfigurationEligibility } from './eligibility'
import type { GateCheck, TextualGateAdvisory } from './eligibility'

/**
 * Outcome assembly (Slice 3, headless).
 *
 * Merges the three rule layers — qualification, dependencies, scheduling —
 * plus the Slice 2 operative-gate resolution into one structured verdict per
 * configuration: `eligible`, `needs-review` or `ineligible`, with rule and
 * source references carried on every finding and actionable reasons on the
 * outcome.
 *
 * Dimension separation (the Slice 3 disposition law): the eligibility
 * outcome, recipe confidence (provisional flags), source-conflict state,
 * price completeness and commercial viability are five separate dimensions.
 * A configuration may be structurally eligible while its benchmark economics
 * remain provisional (C-03, C-04, C-06, C-07) or its Peak reference stays
 * open-ended (C-17). Slice 4 costing now runs inside assembly: price
 * completeness and commercial viability come from the deterministic costing
 * engine, and an eligible package is never silently treated as commercially
 * viable.
 *
 * Fail-safe consistency: if the Slice 2 gate resolution reports an
 * unsatisfied operative gate that no rule layer surfaced as a finding, a
 * bridge finding is injected so the layers can never disagree silently.
 */

export type OutcomeStatus = 'eligible' | 'needs-review' | 'ineligible'

/** C-03/C-04/C-06/C-07: a provisional recipe remains evaluable; the flag
 *  stays visible until costing validates viability (Slice 4). */
export type RecipeConfidence = 'settled' | 'provisional'

/** Slice 4 price completeness, mirrored from the costing engine: assembly
 *  always costs, so no deferred member exists. */
export type PriceCompleteness = 'costed' | 'partially-costed' | 'uncosted'

/** Slice 4 commercial viability against the proposed corridor. */
export type CommercialViability = 'within-reference' | 'above-reference' | 'below-reference' | 'indeterminate'

/** How a register conflict bears on this configuration in Slice 3. */
export type ConflictBearing =
  /** The ruling-backed allocation is enforced by the rule layers. */
  | 'governing'
  /** Provisional recipe/BOM scope: visible until costing validates. */
  | 'provisional-until-costing'
  /** Package economics: deferred to Slice 4, not an eligibility failure. */
  | 'commercial-deferred'
  /** An open-ended reference (e.g. Peak) is not a ceiling. */
  | 'open-ended-reference'
  /** Carried from the register with no additional bearing invented. */
  | 'recorded'

export interface ConflictDisposition {
  conflictId: string
  topic: string | null
  /** Register status as ingested; 'open' unless a ruling declares otherwise. */
  status: ConflictStatus
  bearing: ConflictBearing
  note: string
}

export interface ConfigurationOutcome {
  recipeId: string
  configurationLabel: string
  durationDays: number
  outcome: OutcomeStatus
  /** Merged findings from qualification, dependencies and scheduling
   *  (plus any fail-safe bridge finding), in that order. */
  findings: EligibilityFinding[]
  /** Operative-gate resolution from the Slice 2 resolver. */
  gateChecks: GateCheck[]
  textualGates: TextualGateAdvisory[]
  dimensions: {
    eligibility: OutcomeStatus
    recipeConfidence: RecipeConfidence
    provisionalReason?: string
    sourceConflicts: ConflictDisposition[]
    priceCompleteness: PriceCompleteness
    commercialViability: CommercialViability
  }
  /** The Slice 4 deterministic costing result for this configuration. */
  costing: ConfigurationCosting
  /** Actionable reasons: one line per finding, the provisional notice, the
   *  costing blockers and the estimate summary — nothing a builder must
   *  infer. */
  actionable: string[]
}

export interface RecipeOutcome {
  recipeId: string
  objective: PackageRecipe['objective']
  band: PackageRecipe['band']
  configurations: ConfigurationOutcome[]
  outcome: OutcomeStatus
}

export interface CatalogOutcome {
  recipes: RecipeOutcome[]
  outcome: OutcomeStatus
}

const SEVERITY_ORDER: Record<OutcomeStatus | FindingSeverity, number> = {
  eligible: 0,
  advisory: 1,
  'needs-review': 2,
  ineligible: 3,
}

function worstStatus(statuses: OutcomeStatus[]): OutcomeStatus {
  return statuses.reduce<OutcomeStatus>(
    (worst, s) => (SEVERITY_ORDER[s] > SEVERITY_ORDER[worst] ? s : worst),
    'eligible',
  )
}

/** Conflict ids referenced by a configuration or its recipe: structured
 *  provenance first, then the free-text layers (options keys/values,
 *  provisional reason, eligibility notes) harvested by pattern. */
function referencedConflictIds(recipe: PackageRecipe, config: RecipeConfiguration): string[] {
  const ids = new Set<string>()
  const harvest = (text: string): void => {
    for (const match of text.matchAll(/C-\d{2}/g)) ids.add(match[0])
  }
  for (const line of config.lines) for (const id of line.provenance.conflicts) ids.add(id)
  for (const value of Object.values(config.options)) if (typeof value === 'string') harvest(value)
  if (config.provisionalReason) harvest(config.provisionalReason)
  for (const note of recipe.eligibilityNotes) harvest(note)
  return [...ids].sort()
}

function dispositionFor(catalog: CommercialCatalog, conflictId: string): ConflictDisposition {
  const row: ConflictRow | undefined = catalog.conflicts.find((c) => c.id === conflictId)
  const base = {
    conflictId,
    topic: row?.topic ?? null,
    status: row?.status ?? 'open',
  }
  switch (conflictId) {
    case 'C-03':
      return {
        ...base,
        bearing: 'provisional-until-costing',
        note:
          'Provisional recipe: the working-minimum resource counts are eligibility-evaluable; costing reports the estimate and corridor gaps, and the provisional status stays visible until the source settles the BOM.',
      }
    case 'C-04':
      return {
        ...base,
        bearing: 'provisional-until-costing',
        note:
          'Remaining provisional BOM scope stays visible; the agreed working minimum is enforced and the explicit equipment gates (R-028 conditions, R-030 commercial scope) remain operative.',
      }
    case 'C-05':
      return {
        ...base,
        bearing: 'governing',
        note:
          'The governing allocation is enforced: Cinematic Silver engages the Master Cinema Drone pilot and kit on one selected production day; Cinematic Gold for three days. The historical two-day Silver reading is preserved as superseded history, not an active contradiction.',
      }
    case 'C-06':
    case 'C-07':
      return {
        ...base,
        bearing: 'commercial-deferred',
        note:
          'Cinematic package economics are costed by Slice 4: the actual roll-up and corridor discrepancies are reported in the costing result, not repaired. The source-costing questions are not, by themselves, eligibility failures.',
      }
    case 'C-17':
      return {
        ...base,
        bearing: 'open-ended-reference',
        note:
          'The open-ended Peak declaration is preserved: an indicative reference is not a hard ceiling and does not block resource eligibility.',
      }
    default:
      return {
        ...base,
        bearing: 'recorded',
        note: row?.treatment ?? 'Referenced conflict is not in the register; carried with no bearing invented.',
      }
  }
}

function bridgeFinding(gateCheck: GateCheck): EligibilityFinding {
  return {
    check: 'gate-bridge-unsatisfied',
    severity: 'ineligible',
    subject: gateCheck.equipmentId,
    message:
      `The operative gate for ${gateCheck.equipmentId} (${gateCheck.requiredLabor.join(', ')}) is unsatisfied` +
      `${gateCheck.rulingRef ? ` via ${gateCheck.rulingRef}` : ''}, but no rule layer reported it — bridged as ineligible ` +
      'so the gate resolution and the rule layers cannot disagree silently.',
    rules: [],
    rulings: gateCheck.rulingRef ? [gateCheck.rulingRef] : [],
  }
}

export function assembleConfigurationOutcome(
  catalog: CommercialCatalog,
  recipe: PackageRecipe,
  config: RecipeConfiguration,
): ConfigurationOutcome {
  const findings: EligibilityFinding[] = [
    ...auditQualification(catalog, recipe, config),
    ...auditDependencies(catalog, recipe, config),
    ...auditScheduling(catalog, recipe, config),
  ]

  const gateResolution = resolveConfigurationEligibility(catalog, recipe.id, config)
  const unsatisfied = gateResolution.gateChecks.filter((g) => !g.satisfied)
  for (const gate of unsatisfied) {
    // An unsatisfied operative gate must be cited as a finding unless a rule
    // layer already cited the same equipment as ineligible — the layers may
    // reinforce each other, but they may never disagree silently.
    const cited = findings.some((f) => f.severity === 'ineligible' && f.subject === gate.equipmentId)
    if (!cited) findings.push(bridgeFinding(gate))
  }

  const eligibility = worstStatus([
    findings.some((f) => f.severity === 'ineligible')
      ? 'ineligible'
      : findings.some((f) => f.severity === 'needs-review')
        ? 'needs-review'
        : 'eligible',
  ])

  const sourceConflicts = referencedConflictIds(recipe, config).map((id) => dispositionFor(catalog, id))

  // Slice 4 costing runs for every configuration: eligibility never suppresses
  // it, and neither an ineligible outcome nor a provisional BOM can become
  // quote-ready through an attractive estimated margin.
  const costing = costConfiguration(catalog, { recipe, configuration: config })

  const actionable: string[] = findings.map(
    (f) => `${f.check} [${f.severity}] ${f.subject}: ${f.message}` +
      (f.rules.length ? ` Rules: ${f.rules.join(', ')}.` : '') +
      (f.rulings?.length ? ` Rulings: ${f.rulings.join(', ')}.` : ''),
  )
  if (config.provisional) {
    actionable.push(`Provisional recipe — ${config.provisionalReason ?? 'no reason recorded'}`)
  }
  for (const blocker of costing.blockers) actionable.push(`Costing blocker — ${blocker}`)
  const costText = costing.totalEstimatedCost !== null
    ? `PKR ${costing.totalEstimatedCost.toLocaleString('en-US')}`
    : 'not computable'
  actionable.push(
    `Cost estimate ${costing.completeness.status} — total estimated cost ${costText}; ` +
    `commercial viability ${costing.viability.status} (${costing.viability.basis}).`,
  )

  return {
    recipeId: recipe.id,
    configurationLabel: config.label,
    durationDays: config.durationDays,
    outcome: eligibility,
    findings,
    gateChecks: gateResolution.gateChecks,
    textualGates: gateResolution.textualGates,
    dimensions: {
      eligibility,
      recipeConfidence: config.provisional ? 'provisional' : 'settled',
      provisionalReason: config.provisionalReason,
      sourceConflicts,
      priceCompleteness: costing.completeness.status,
      commercialViability: costing.viability.status,
    },
    costing,
    actionable,
  }
}

export function assembleRecipeOutcome(catalog: CommercialCatalog, recipe: PackageRecipe): RecipeOutcome {
  const configurations = recipe.configurations.map((c) => assembleConfigurationOutcome(catalog, recipe, c))
  return {
    recipeId: recipe.id,
    objective: recipe.objective,
    band: recipe.band,
    configurations,
    outcome: worstStatus(configurations.map((c) => c.outcome)),
  }
}

export function assembleCatalogOutcome(catalog: CommercialCatalog, recipes: PackageRecipe[]): CatalogOutcome {
  const recipesOut = recipes.map((r) => assembleRecipeOutcome(catalog, r))
  return { recipes: recipesOut, outcome: worstStatus(recipesOut.map((r) => r.outcome)) }
}
