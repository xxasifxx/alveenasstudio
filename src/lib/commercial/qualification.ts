import type { CommercialCatalog } from './ingest'
import type { LaborMatrixRow } from './schema'
import type { PackageRecipe, RecipeConfiguration, RecipeLine } from './recipes'

/**
 * Qualification and crew-ratio engine (Slice 3, headless).
 *
 * Deterministic per-line validation over `buildCatalog()` and the recipe
 * definitions. It states what a configuration requires of its people; it
 * never asserts that a named individual is available (R-013), and it never
 * derives a crew member's qualification from the studio tier or package
 * band (R-007) or from title text (R-008) — only from the labor matrix row
 * the line references.
 *
 * Operative qualification law encoded here:
 *
 * - R-014 (Budget Bronze): the operator must be L2 or higher in every craft
 *   required by the assignment — no L1 solo operator because the package is
 *   small.
 * - R-014 (Budget Silver): the all-L1 crew is permitted for bounded work
 *   supported by the studio's supervision and quality-control workflow.
 *   Surfaced as an advisory; roster-level supervision evidence is a later
 *   slice, never silently assumed.
 * - R-014 (Budget Gold): L1 resources may perform bounded supporting work
 *   only — the Junior Video Operator (LAB-04-L1) and Junior Runner/Grip
 *   (LAB-08-L1) baseline roles. Independent assignments and specialist
 *   functions keep their applicable qualification requirements.
 * - R-026 (Standard, camera-team ratio per the user's ruling): no more than
 *   one junior camera operator per two professional camera operators,
 *   counted within camera crafts from actual matrix levels and quantities.
 *   Support juniors (e.g. the runner) are outside this ratio and answer to
 *   their own supervision rules.
 * - R-031 (Cinematic): the core crew is senior-led. No L1 resources in
 *   core; the Junior Runner/Grip may appear only as a non-core equipment
 *   porter with a Senior Key Grip/Gaffer (LAB-10-L4) present. Associate
 *   General Photographer (LAB-01-L2), Junior Video Operator (LAB-04-L1)
 *   and Commercial/Intro Drone Operator (LAB-07-L3) are never permitted in
 *   the core crew.
 * - Cross-function assignments: every labor line is validated independently
 *   against its own craft row — craft must match the matrix roleFamily
 *   verbatim and the id's level suffix must match levelNumber. Whether the
 *   schedule commits one person to incompatible simultaneous work is a
 *   scheduling check (Slice 3 scheduling validator), not a qualification
 *   check.
 */

export type FindingSeverity = 'ineligible' | 'needs-review' | 'advisory'

export interface EligibilityFinding {
  /** Machine-readable check id (e.g. 'R-026-standard-camera-ratio'). */
  check: string
  severity: FindingSeverity
  /** The configuration line or aggregate the finding is about. */
  subject: string
  /** Actionable reason, citing the governing rule. */
  message: string
  /** Governing rule ids (R-0nn). */
  rules: string[]
  /** Source-conflict ids surfacing with the finding. Conflict disposition
   *  itself is a separate dimension resolved by the result assembly. */
  conflicts?: string[]
  /** Ruling ids referenced by the finding. */
  rulings?: string[]
}

/**
 * Camera crafts for the R-026 ratio — roleFamily values verbatim from the
 * labor matrix. Drone / Aerial Operations is camera work; its separate
 * operator and tier gates are dependency checks, not ratio checks.
 */
const CAMERA_CRAFTS: ReadonlySet<string> = new Set([
  'Event & General Photography',
  'Video Capture / Camera Operation',
  'Portrait / Bridal / Couple Photography',
  'Gimbal / Stabilized Camera Operation',
  'Drone / Aerial Operations',
  'Cinematography / Director of Photography',
])

/** R-014's bounded-supporting L1 roles for Budget Silver/Gold. */
const BUDGET_L1_SUPPORT_ROWS: ReadonlySet<string> = new Set(['LAB-04-L1', 'LAB-08-L1'])

/** R-031: role rows never permitted in the Cinematic core crew. */
const CINEMATIC_CORE_BANS: ReadonlyMap<string, string> = new Map([
  ['LAB-01-L2', 'Associate General Photographer'],
  ['LAB-04-L1', 'Junior Video Operator'],
  ['LAB-07-L3', 'Commercial/Intro Drone Operator'],
])

const CINEMATIC_PORTER_ROW = 'LAB-08-L1'
const CINEMATIC_GAFFER_ROW = 'LAB-10-L4'

interface ResolvedCrewLine {
  line: RecipeLine
  row: LaborMatrixRow
  level: number
}

/**
 * Qualification audit of one recipe configuration. Returns findings only —
 * the eligible / ineligible / needs-review outcome is assembled once all
 * dimensions (qualification, dependencies, scheduling) have reported, so a
 * structurally qualified configuration is never pronounced eligible while
 * another dimension still owes evidence.
 */
export function auditQualification(
  catalog: CommercialCatalog,
  recipe: PackageRecipe,
  config: RecipeConfiguration,
): EligibilityFinding[] {
  const findings: EligibilityFinding[] = []
  const laborById = new Map(catalog.laborMatrix.map((r) => [r.id, r]))
  const push = (f: EligibilityFinding): void => {
    findings.push(f)
  }

  // ── Selected objective and package band ───────────────────────────────────
  // A configuration audits against the package corridor it declares; a
  // mismatched benchmark or package row invalidates the selection itself.

  if (config.benchmarkRef !== recipe.packageRef) {
    push({
      check: 'config-benchmark-ref',
      severity: 'ineligible',
      subject: config.benchmarkRef,
      message: `Configuration benchmark ${config.benchmarkRef} does not match the recipe package reference ${recipe.packageRef}; the selected package band must match the audited recipe.`,
      rules: [],
    })
  }
  const pkg = catalog.packages.find((p) => p.id === recipe.packageRef)
  if (!pkg) {
    push({
      check: 'package-ref',
      severity: 'ineligible',
      subject: recipe.packageRef,
      message: `Recipe package reference ${recipe.packageRef} is not a catalog package row.`,
      rules: [],
    })
  } else if (
    (pkg.studioTier ?? '').toLowerCase() !== recipe.objective ||
    (pkg.band ?? '').toLowerCase() !== recipe.band
  ) {
    push({
      check: 'package-band-match',
      severity: 'ineligible',
      subject: recipe.packageRef,
      message: `Catalog package ${pkg.id} is ${pkg.studioTier}/${pkg.band}; the recipe declares ${recipe.objective}/${recipe.band}. The selected studio objective and package band must match.`,
      rules: [],
    })
  }

  // ── Catalog references (every line) ──────────────────────────────────────

  for (const line of config.lines) {
    if (!catalog.entryById.has(line.catalogId)) {
      push({
        check: 'catalog-ref',
        severity: 'ineligible',
        subject: line.catalogId,
        message: `${line.catalogId} is not defined in the commercial catalog; the configuration references a resource the catalog does not carry.`,
        rules: [],
      })
    }
  }

  // ── Labor assignments: catalog row, craft verbatim, recorded level ───────

  const crew = config.lines.filter((l) => l.catalogId.startsWith('LAB-'))
  const resolved: ResolvedCrewLine[] = []
  for (const line of crew) {
    const row = laborById.get(line.catalogId)
    if (!row) {
      push({
        check: 'labor-catalog-ref',
        severity: 'ineligible',
        subject: line.catalogId,
        message: `${line.catalogId} is not in the labor matrix; the assignment cannot carry any qualification.`,
        rules: [],
      })
      continue
    }
    if (line.craft !== row.roleFamily) {
      push({
        check: 'labor-craft-match',
        severity: 'ineligible',
        subject: line.catalogId,
        message: `Line declares craft "${line.craft}" but the matrix roleFamily is "${row.roleFamily}"; the assignment does not carry the qualification its craft claims.`,
        rules: ['R-007'],
      })
    }
    if (row.levelNumber === null) {
      push({
        check: 'labor-level-recorded',
        severity: 'needs-review',
        subject: line.catalogId,
        message: `${line.catalogId} has no recorded qualification level. Missing evidence is never silently treated as eligible; record the level before staffing (R-007).`,
        rules: ['R-007'],
      })
      continue
    }
    resolved.push({ line, row, level: row.levelNumber })
  }

  // ── R-014: Budget ─────────────────────────────────────────────────────────

  if (recipe.objective === 'budget' && recipe.band === 'bronze') {
    for (const c of resolved) {
      if (c.level < 2) {
        push({
          check: 'R-014-budget-bronze-level',
          severity: 'ineligible',
          subject: c.line.catalogId,
          message: `Budget Bronze requires a Level 2 operator in every craft required by the assignment; ${c.line.catalogId} is L${c.level}. Do not use a Level 1 operator just because the package is small (R-014).`,
          rules: ['R-014'],
        })
      }
    }
  }

  if (recipe.objective === 'budget' && recipe.band === 'silver') {
    const l1 = resolved.filter((c) => c.level === 1)
    if (l1.length > 0) {
      push({
        check: 'R-014-budget-silver-bounded-l1',
        severity: 'advisory',
        subject: 'configuration',
        message: `Budget Silver permits an all-L1 crew for bounded work (${[...new Set(l1.map((c) => c.line.catalogId))].join(', ')}) supported by the studio's supervision and quality-control workflow; supervision evidence is confirmed when the assignment is staffed, not by this audit.`,
        rules: ['R-014'],
      })
    }
  }

  if (recipe.objective === 'budget' && recipe.band === 'gold') {
    for (const c of resolved) {
      if (c.level === 1 && !BUDGET_L1_SUPPORT_ROWS.has(c.line.catalogId)) {
        push({
          check: 'R-014-budget-gold-l1-support-only',
          severity: 'ineligible',
          subject: c.line.catalogId,
          message: `Budget Gold confines L1 resources to bounded supporting work — the Junior Video Operator (LAB-04-L1) and Junior Runner/Grip (LAB-08-L1) baseline roles; ${c.line.catalogId} is an independent assignment or specialist function and keeps its applicable qualification requirement (R-014).`,
          rules: ['R-014', 'R-007'],
        })
      }
    }
  }

  // ── R-026: Standard junior camera-operator ratio (camera-team scope) ─────

  if (recipe.objective === 'standard') {
    let juniorCamera = 0
    let professionalCamera = 0
    for (const c of resolved) {
      if (!CAMERA_CRAFTS.has(c.row.roleFamily ?? '')) continue
      if (c.level === 1) juniorCamera += c.line.quantity
      else professionalCamera += c.line.quantity
    }
    if (juniorCamera * 2 > professionalCamera) {
      const bound = Math.floor(professionalCamera / 2)
      push({
        check: 'R-026-standard-camera-ratio',
        severity: 'ineligible',
        subject: 'configuration',
        message: `R-026 (camera-team ratio): ${juniorCamera} junior camera operator(s) exceed the bound of one per two professional camera operators — ${professionalCamera} professional(s) allow at most ${bound}. Reduce junior camera assignments or add professional camera operators. Levels are counted from the matrix, not titles; support juniors outside camera crafts answer to their own supervision rules.`,
        rules: ['R-026'],
      })
    }
  }

  // ── R-031: Cinematic core crew ────────────────────────────────────────────

  if (recipe.objective === 'cinematic') {
    const gafferPresent = resolved.some(
      (c) => c.line.catalogId === CINEMATIC_GAFFER_ROW && c.line.inclusion !== 'optional',
    )
    for (const c of resolved) {
      const ban = CINEMATIC_CORE_BANS.get(c.line.catalogId)
      if (ban) {
        push({
          check: 'R-031-cinematic-core-ban',
          severity: 'ineligible',
          subject: c.line.catalogId,
          message: `${c.line.catalogId} ("${ban}") is not permitted in the Cinematic core crew per R-031; staff the applicable lead/specialist role instead.`,
          rules: ['R-031'],
        })
        continue
      }
      if (c.line.catalogId === CINEMATIC_PORTER_ROW) {
        if (!gafferPresent) {
          push({
            check: 'R-031-cinematic-porter-unsupervised',
            severity: 'ineligible',
            subject: c.line.catalogId,
            message: `${CINEMATIC_PORTER_ROW} (Junior Runner/Grip) may enter a Cinematic configuration only as a non-core equipment porter under the Gaffer; no ${CINEMATIC_GAFFER_ROW} (Senior Key Grip/Gaffer) line is present (R-031).`,
            rules: ['R-031'],
          })
        } else {
          push({
            check: 'R-031-cinematic-porter-exception',
            severity: 'advisory',
            subject: c.line.catalogId,
            message: `${CINEMATIC_PORTER_ROW} performs non-core equipment portering under Gaffer (${CINEMATIC_GAFFER_ROW}) supervision — the one R-031 junior exception; it must not be scheduled into core-crew functions.`,
            rules: ['R-031'],
          })
        }
        continue
      }
      if (c.level === 1) {
        push({
          check: 'R-031-cinematic-core-junior',
          severity: 'ineligible',
          subject: c.line.catalogId,
          message: `${c.line.catalogId} is a junior (L1) resource in the Cinematic core crew; R-031 requires a senior-led core. Only the Junior Runner/Grip may appear, and only as a non-core equipment porter under the Gaffer.`,
          rules: ['R-031'],
        })
      }
    }
  }

  return findings
}
