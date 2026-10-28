import {
  budgetRecipes,
  standardRecipes,
  cinematicRecipes,
  packageRecipeSchema,
  PACKAGE_OBJECTIVES,
  PACKAGE_BANDS,
  type PackageRecipe,
  type RecipeConfiguration,
  type RecipeLine,
  type RecipeProvenance,
} from './recipes'
import { rulings, gateOverrides } from './rulings'
import type { CommercialCatalog } from './ingest'

/**
 * Recipe assembly (Slice 2, headless).
 *
 * `buildRecipes` is the single consumption point for the nine package
 * recipes. It validates each recipe against its zod schema, then
 * cross-references the shared commercial catalog: every referenced id
 * (package, finishing baseline, resource row, source, rule, conflict,
 * ruling) must resolve, every craft must match the shared role & level
 * matrix, and every dependency must close within its configuration.
 *
 * Gate overrides are never resolved here: a line whose catalog id carries
 * a `gateOverrides` entry must declare no hard-coded `requires` — the
 * operative gate belongs to the eligibility engine (RUL-002 / EQ-AUD-01).
 *
 * No money appears at this layer. Costing follows in Slice 4 under C-18
 * unit matching; the recipes carry requirement structure only.
 */

export interface RecipeIssue {
  scope: string
  message: string
}

export class RecipeValidationError extends Error {
  readonly issues: RecipeIssue[]
  constructor(issues: RecipeIssue[]) {
    super(
      `Package recipe validation failed with ${issues.length} issue(s):\n` +
        issues.map((i) => `  - [${i.scope}] ${i.message}`).join('\n'),
    )
    this.name = 'RecipeValidationError'
    this.issues = issues
  }
}

const seedRecipeBatches: Array<{ scope: string; recipes: PackageRecipe[] }> = [
  { scope: 'budget', recipes: budgetRecipes },
  { scope: 'standard', recipes: standardRecipes },
  { scope: 'cinematic', recipes: cinematicRecipes },
]

export function buildRecipes(catalog: CommercialCatalog): PackageRecipe[] {
  const issues: RecipeIssue[] = []

  // 1. Schema parse — structural drift fails here, never downstream.
  const parsed: PackageRecipe[] = []
  for (const batch of seedRecipeBatches) {
    for (const recipe of batch.recipes) {
      const result = packageRecipeSchema.safeParse(recipe)
      if (result.success) {
        parsed.push(result.data)
      } else {
        issues.push({ scope: batch.scope, message: `${recipe.id}: ${result.error.message}` })
      }
    }
  }

  // 2. Nine-recipe grid: every objective × band exactly once.
  if (parsed.length !== PACKAGE_OBJECTIVES.length * PACKAGE_BANDS.length) {
    issues.push({ scope: 'grid', message: `expected 9 recipes, found ${parsed.length}` })
  }
  const seenGrid = new Set<string>()
  const seenIds = new Set<string>()
  for (const recipe of parsed) {
    const cell = `${recipe.objective}/${recipe.band}`
    if (seenGrid.has(cell)) issues.push({ scope: 'grid', message: `duplicate objective/band cell ${cell}` })
    seenGrid.add(cell)
    if (seenIds.has(recipe.id)) issues.push({ scope: 'grid', message: `duplicate recipe id ${recipe.id}` })
    seenIds.add(recipe.id)
  }

  // Lookup maps from the shared catalog.
  const packageIds = new Set(catalog.packages.map((p) => p.id))
  const postIds = new Set(catalog.post.map((p) => p.id))
  const sourceIds = new Set(catalog.sources.map((s) => s.id))
  const ruleIds = new Set(catalog.rules.map((r) => r.id))
  const conflictIds = new Set(catalog.conflicts.map((c) => c.id))
  const rulingIds = new Set(rulings.map((r) => r.id))
  const roleFamilyById = new Map(catalog.laborMatrix.map((row) => [row.id, row.roleFamily]))
  const gateOverrideById = new Map(gateOverrides.map((g) => [g.id, g]))

  const checkProvenance = (scope: string, provenance: RecipeProvenance): void => {
    for (const s of provenance.sources ?? []) {
      if (!sourceIds.has(s)) issues.push({ scope, message: `unknown source ${s}` })
    }
    for (const r of provenance.rules ?? []) {
      if (!ruleIds.has(r)) issues.push({ scope, message: `unknown rule ${r}` })
    }
    for (const c of provenance.conflicts ?? []) {
      if (!conflictIds.has(c)) issues.push({ scope, message: `unknown conflict ${c}` })
    }
    for (const r of provenance.rulings ?? []) {
      if (!rulingIds.has(r)) issues.push({ scope, message: `unknown ruling ${r}` })
    }
  }

  const checkLine = (scope: string, line: RecipeLine, lineIds: Set<string>): void => {
    const entry = catalog.entryById.get(line.catalogId)
    if (!entry) {
      issues.push({ scope, message: `${line.catalogId} is not a catalog row` })
      return
    }
    if (line.catalogId.startsWith('LAB-')) {
      const roleFamily = roleFamilyById.get(line.catalogId)
      if (line.craft === undefined) {
        issues.push({ scope, message: `${line.catalogId} is a labor line and must carry its craft` })
      } else if (roleFamily !== line.craft) {
        issues.push({
          scope,
          message: `${line.catalogId} craft '${line.craft}' does not match the shared matrix role family '${roleFamily}'`,
        })
      }
    } else if (line.craft !== undefined) {
      issues.push({ scope, message: `${line.catalogId} is not a labor row and must not carry a craft` })
    }
    for (const req of line.requires) {
      if (!lineIds.has(req)) {
        issues.push({ scope, message: `${line.catalogId} requires ${req}, which is not a line of this configuration` })
      } else if (!req.startsWith('LAB-')) {
        issues.push({ scope, message: `${line.catalogId} requires ${req}; dependencies resolve to labor rows` })
      }
    }
    // A gated row's operative gate lives in gateOverrides (consumed by the
    // eligibility engine); a recipe line must not hard-code a competing one.
    const override = gateOverrideById.get(line.catalogId)
    if (override) {
      if (line.requires.length > 0) {
        issues.push({
          scope,
          message: `${line.catalogId} carries a gate override (${override.rulingRef}); the line must not hard-code requires`,
        })
      }
      if (!(line.provenance.rulings ?? []).includes(override.rulingRef)) {
        issues.push({ scope, message: `${line.catalogId} must cite its governing ruling ${override.rulingRef}` })
      }
    }
    checkProvenance(`${scope}:${line.catalogId}`, line.provenance)
  }

  const checkConfiguration = (scope: string, recipe: PackageRecipe, config: RecipeConfiguration): void => {
    const lineIds = new Set(config.lines.map((l) => l.catalogId))
    for (const line of config.lines) {
      checkLine(`${scope}/${config.label}`, line, lineIds)
    }
    // R-035 floor: exactly one finishing line per configuration, equal to the
    // recipe's declared baseline — never below it.
    const finishing = config.lines.filter((l) => l.catalogId.startsWith('POST-'))
    if (finishing.length !== 1) {
      issues.push({ scope: `${scope}/${config.label}`, message: `expected exactly one finishing line, found ${finishing.length}` })
    } else if (finishing[0].catalogId !== recipe.finishingBaseline) {
      issues.push({
        scope: `${scope}/${config.label}`,
        message: `finishing line ${finishing[0].catalogId} is below the declared baseline ${recipe.finishingBaseline}`,
      })
    }
  }

  for (const recipe of parsed) {
    const scope = recipe.id
    if (!packageIds.has(recipe.packageRef)) {
      issues.push({ scope, message: `packageRef ${recipe.packageRef} is not a package-detail row` })
    }
    if (!postIds.has(recipe.finishingBaseline)) {
      issues.push({ scope, message: `finishingBaseline ${recipe.finishingBaseline} is not a post-detail row` })
    }
    checkProvenance(scope, recipe.provenance)
    for (const session of recipe.preEventSessions) {
      checkProvenance(`${scope}:${session.name}`, session.provenance)
    }
    for (const config of recipe.configurations) {
      checkConfiguration(scope, recipe, config)
    }
  }

  if (issues.length > 0) {
    throw new RecipeValidationError(issues)
  }
  return parsed
}
