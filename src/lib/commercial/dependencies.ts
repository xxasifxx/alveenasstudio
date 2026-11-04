import { gateOverrides, rulings } from './rulings'
import type { CommercialCatalog } from './ingest'
import type { PackageRecipe, RecipeConfiguration, RecipeLine } from './recipes'
import type { EligibilityFinding } from './qualification'

/**
 * Dependency and ruling enforcement (Slice 3, headless).
 *
 * The rule layer behind the recipe declarations: hard tier locks
 * (R-022…R-025), the per-equipment labor gates (R-015, R-018, R-019, R-028,
 * R-029), finishing upgrade prerequisites (R-035) and the Platinum
 * named-leader evidence rule (R-036). Recipe `requires` declarations stay
 * checked by the Slice 2 resolver (`eligibility.ts`); this module enforces
 * the same law from the catalog side, so a recipe that forgets to declare a
 * gate is still caught, and a declared gate that contradicts the rule layer
 * is visible to the verify suite.
 *
 * Gate-override fail-safe: an operative override that is malformed or cannot
 * be resolved (unknown equipment id, empty/unmatchable gate families,
 * unknown ruling reference) never falls back to the workbook's superseded
 * operatorDependency prose. The gate is reported unresolved, the affected
 * configuration can never be pronounced eligible, and the defect is surfaced
 * for repair. (RUL-002 is the operative correction for EQ-AUD-01; its
 * workbook text stays provenance only.)
 *
 * Laws honored here:
 * - R-010/R-029: equipment inclusion never supplies its operator; kit rental
 *   and labor remain separate lines.
 * - R-011: a hard lock is never priced around — the finding is ineligible,
 *   and the remedy is a different tier/scope or an explicitly authorized
 *   exception (no exception field exists in the recipe schema yet, so any
 *   inclusion of a locked resource is a violation in this slice).
 * - R-013: nothing here asserts availability — a satisfied gate states that
 *   the configuration assigns a qualified role, not that a person is booked.
 */

// ─── Hard tier locks (Budget) ────────────────────────────────────────────────

/** Labor role families locked out of ordinary Budget scope, by governing rule. */
const BUDGET_LOCKED_LABOR_FAMILIES: ReadonlyMap<string, string> = new Map([
  ['LAB-05', 'R-023'], // Senior Cinematographer / DOP function
  ['LAB-10', 'R-022'], // Senior Key Grip / Gaffer
  ['LAB-13', 'R-025'], // Senior VIP Producer / full-shift floor producer
  ['LAB-25', 'R-025'], // Full-shift on-site Creative Director (hourly POST-HR-03 review is a distinct service, RUL-001)
])

/** Individual labor rows locked out of ordinary Budget scope. */
const BUDGET_LOCKED_LABOR_ROWS: ReadonlyMap<string, string> = new Map([
  ['LAB-07-L4', 'R-024'], // Master Cinema Drone Pilot — a different role from the Commercial/Intro operator
])

/** Equipment locked out of ordinary Budget deployment (R-023/R-024 consequences;
 *  mirrored by the rows' own tierEligibility text). */
const BUDGET_LOCKED_EQUIPMENT: ReadonlyMap<string, string> = new Map([
  ['EQ-CAM-04', 'R-023'], // FX6 Cinema Body
  ['EQ-CAM-05', 'R-023'], // Flagship / cinema camera systems
  ['EQ-OPT-05', 'R-023'], // Premium lens set
  ['EQ-OPT-06', 'R-023'], // Cinema prime set
  ['EQ-LGT-03', 'R-023'], // Heavy Strobe / LED Array
  ['EQ-DRN-02', 'R-024'], // Master Cinema Drone Kit
])

// ─── Per-equipment labor gates (rule layer, any package) ────────────────────

export interface EquipmentLaborGate {
  /** Labor family root ('LAB-09') or exact row ('LAB-07-L3') required. */
  labor: string
  rules: string[]
  /** What satisfies the gate, for the actionable message. */
  expects: string
}

/** The operative labor gate for an equipment row as the scheduler sees it:
 *  labor specs that must be covered on every day the equipment is required. */
export interface ResolvedEquipmentGate {
  /** Family roots ('LAB-11') or exact rows ('LAB-07-L3'). */
  laborSpecs: string[]
  rules: string[]
  expects: string
  /** The ruling supplying an overridden gate, when applicable. */
  rulingRef?: string
}

const EQUIPMENT_LABOR_GATES: ReadonlyMap<string, EquipmentLaborGate> = new Map([
  ['EQ-LGT-02', { labor: 'LAB-09', rules: ['R-015'], expects: 'an Active Lighting Grip (LAB-09 family) assignment for the kit itself' }],
  ['EQ-DRN-01', { labor: 'LAB-07-L3', rules: ['R-018'], expects: 'a Commercial/Intro Drone Operator (LAB-07-L3) — a different role and kit from the Master pilot' }],
  ['EQ-DRN-02', { labor: 'LAB-07-L4', rules: ['R-029'], expects: 'a Master Cinema Drone Pilot (LAB-07-L4) plus tier eligibility' }],
  ['EQ-DIT-01', { labor: 'LAB-14', rules: ['R-019', 'R-029', 'R-010'], expects: 'DIT / Media Integrity labor (LAB-14 family) for the selected ingest workflow — the kit is not labor' }],
  ['EQ-LGT-03', { labor: 'LAB-10-L4', rules: ['R-028'], expects: 'an L4 Senior Key Grip / Gaffer (LAB-10-L4)' }],
])

// ─── Finishing upgrade prerequisites (R-035 machine layer) ──────────────────

interface FinishingPrerequisite {
  equipment: string[]
  laborFamilies: string[]
  rules: string[]
}

/** Managed Silver finishing upgrades may only be selected when their capture
 *  source and workflow prerequisites are satisfied (POST-UP-01..03 dependency
 *  texts; R-035: finishing is upgraded when requirements are met, never
 *  downgraded below the package baseline). */
export const FINISHING_UPGRADE_PREREQUISITES: ReadonlyMap<string, FinishingPrerequisite> = new Map([
  ['POST-UP-01', { equipment: ['EQ-CAM-03'], laborFamilies: ['LAB-06'], rules: ['R-035', 'R-020'] }],
  ['POST-UP-02', { equipment: ['EQ-CAM-03'], laborFamilies: ['LAB-14'], rules: ['R-035', 'R-021'] }],
  ['POST-UP-03', { equipment: [], laborFamilies: ['LAB-14'], rules: ['R-035', 'R-029'] }],
])

// ─── Helpers ────────────────────────────────────────────────────────────────

const isLaborLine = (line: RecipeLine): boolean => line.catalogId.startsWith('LAB-')

/** Non-optional labor lines: the assignments that can satisfy a gate. */
function requiredLabor(config: RecipeConfiguration): RecipeLine[] {
  return config.lines.filter((l) => isLaborLine(l) && l.inclusion !== 'optional')
}

function hasFamily(lines: RecipeLine[], familyRoot: string): boolean {
  return lines.some((l) => l.catalogId.startsWith(`${familyRoot}-`))
}

function hasRow(lines: RecipeLine[], rowId: string): boolean {
  return lines.some((l) => l.catalogId === rowId)
}

// ─── Gate-override integrity (fail-safe layer) ──────────────────────────────

/** Override ids that are malformed or cannot be resolved against the catalog.
 *  A failed override leaves its gate unresolved: the engine never applies the
 *  workbook's superseded operatorDependency prose as a fallback. */
function brokenOverrideIds(catalog: CommercialCatalog): Map<string, string[]> {
  const broken = new Map<string, string[]>()
  const laborIds = catalog.laborMatrix.map((r) => r.id)
  const rulingIds = new Set(rulings.map((r) => r.id))

  for (const override of gateOverrides) {
    const defects: string[] = []

    if (!catalog.equipment.some((e) => e.id === override.id)) {
      defects.push(`override id ${override.id} is not an equipment row in the catalog`)
    }
    if (!Array.isArray(override.gateFamilies) || override.gateFamilies.length === 0) {
      defects.push('gateFamilies is empty — the override resolves to no operative gate')
    }
    for (const family of override.gateFamilies ?? []) {
      if (!/^LAB-\d{2}$/.test(family) || !laborIds.some((id) => id.startsWith(`${family}-`))) {
        defects.push(`gate family ${family} matches no labor role family in the matrix`)
      }
    }
    if (!rulingIds.has(override.rulingRef)) {
      defects.push(`rulingRef ${override.rulingRef} does not resolve to a recorded ruling`)
    }
    if (defects.length > 0) broken.set(override.id, defects)
  }
  return broken
}

/** Catalog-level override integrity audit (used by the verify suite and the
 *  result assembler; empty when every override resolves). */
export function auditGateOverrides(catalog: CommercialCatalog): EligibilityFinding[] {
  const findings: EligibilityFinding[] = []
  for (const [id, defects] of brokenOverrideIds(catalog)) {
    findings.push({
      check: 'gate-override-unresolvable',
      severity: 'needs-review',
      subject: id,
      message:
        `Gate override for ${id} cannot be resolved: ${defects.join('; ')}. ` +
        'The operative gate is unresolved and the workbook operatorDependency text is NOT applied as a fallback; repair or retire the override before this resource can be gated.',
      rules: [],
      rulings: gateOverrides.find((o) => o.id === id)?.rulingRef ? [gateOverrides.find((o) => o.id === id)!.rulingRef] : [],
    })
  }
  return findings
}

/** Resolve the operative labor gate for an equipment row: the gate override
 *  when one exists and resolves, otherwise the static rule-layer gate.
 *  A broken or unresolvable override returns null — the dependency layer
 *  reports the defect and neither layer falls back to the superseded
 *  workbook operatorDependency prose. */
export function resolveEquipmentLaborGate(
  catalog: CommercialCatalog,
  equipmentId: string,
): ResolvedEquipmentGate | null {
  const override = gateOverrides.find((o) => o.id === equipmentId)
  if (override) {
    if (brokenOverrideIds(catalog).has(equipmentId)) return null
    return {
      laborSpecs: [...override.gateFamilies],
      rules: [],
      expects: `the operative gate resolved by ${override.rulingRef} (${override.gateFamilies.join(', ')})`,
      rulingRef: override.rulingRef,
    }
  }
  const gate = EQUIPMENT_LABOR_GATES.get(equipmentId)
  return gate ? { laborSpecs: [gate.labor], rules: gate.rules, expects: gate.expects } : null
}

// ─── Per-configuration dependency audit ─────────────────────────────────────

export function auditDependencies(
  catalog: CommercialCatalog,
  recipe: PackageRecipe,
  config: RecipeConfiguration,
): EligibilityFinding[] {
  const findings: EligibilityFinding[] = []
  const labor = requiredLabor(config)
  const brokenOverrides = brokenOverrideIds(catalog)

  // ── Gate-override fail-safe, scoped to this configuration ─────────────────
  for (const line of config.lines) {
    if (isLaborLine(line) || line.catalogId.startsWith('POST-')) continue
    if (!brokenOverrides.has(line.catalogId)) continue
    findings.push({
      check: 'gate-override-unresolvable',
      severity: 'needs-review',
      subject: line.catalogId,
      message:
        `This configuration carries ${line.catalogId}, whose operative gate override is malformed or unresolvable ` +
        `(${(brokenOverrides.get(line.catalogId) ?? []).join('; ')}). The configuration cannot be pronounced eligible; ` +
        'the superseded workbook dependency is not applied as a fallback.',
      rules: [],
      rulings: gateOverrides.find((o) => o.id === line.catalogId)?.rulingRef ? [gateOverrides.find((o) => o.id === line.catalogId)!.rulingRef] : [],
    })
  }

  // ── Budget hard tier locks (R-022…R-025 via R-011) ─────────────────────────
  if (recipe.objective === 'budget') {
    for (const line of config.lines) {
      if (isLaborLine(line)) {
        const familyRule = BUDGET_LOCKED_LABOR_FAMILIES.get(line.catalogId.replace(/-L[1-5]$/, ''))
        const rowRule = BUDGET_LOCKED_LABOR_ROWS.get(line.catalogId)
        const rule = rowRule ?? familyRule
        if (rule) {
          findings.push({
            check: 'budget-hard-lock',
            severity: 'ineligible',
            subject: line.catalogId,
            message:
              `${line.catalogId} is hard-locked for ordinary Budget deployment (${rule}); a finite price never overrides a hard resource lock (R-011). ` +
              'Return ineligible: change the production tier/scope or document an explicitly authorized exception.',
            rules: [rule, 'R-011'],
          })
        }
        continue
      }
      const rule = BUDGET_LOCKED_EQUIPMENT.get(line.catalogId)
      if (rule) {
        findings.push({
          check: 'budget-hard-lock',
          severity: 'ineligible',
          subject: line.catalogId,
          message:
            `${line.catalogId} is hard-locked for ordinary Budget deployment (${rule}); a finite price never overrides a hard resource lock (R-011). ` +
            'Return ineligible: change the production tier/scope or document an explicitly authorized exception.',
          rules: [rule, 'R-011'],
        })
      }
    }
  }

  // ── Per-equipment labor gates (rule layer) ─────────────────────────────────
  for (const line of config.lines) {
    if (isLaborLine(line) || line.catalogId.startsWith('POST-')) continue
    const gate = EQUIPMENT_LABOR_GATES.get(line.catalogId)
    if (!gate) continue
    const ok = /^LAB-\d{2}$/.test(gate.labor) ? hasFamily(labor, gate.labor) : hasRow(labor, gate.labor)
    if (!ok) {
      findings.push({
        check: `equipment-gate-${line.catalogId}`,
        severity: 'ineligible',
        subject: line.catalogId,
        message:
          `${line.catalogId} requires ${gate.expects}; no qualifying non-optional labor line is assigned in this configuration ` +
          `(${gate.labor}). Equipment inclusion never supplies its operator (R-010).`,
        rules: gate.rules,
      })
    }
  }

  // ── Standard equipment gates (R-028) ───────────────────────────────────────
  if (recipe.objective === 'standard') {
    if (recipe.band === 'gold' && !hasFamily(labor, 'LAB-10')) {
      findings.push({
        check: 'R-028-standard-gold-gaffer',
        severity: 'ineligible',
        subject: config.label,
        message:
          'Standard Gold requires a Senior Key Grip / Gaffer (LAB-10 family) in every configuration (R-028); none is assigned.',
        rules: ['R-028'],
      })
    }
    if (recipe.band === 'gold') {
      const cinemaSource = config.lines.filter(
        (l) => !isLaborLine(l) && (l.catalogId === 'EQ-CAM-04' || l.catalogId === 'EQ-OPT-06'),
      )
      if (cinemaSource.length > 0 && !hasRow(labor, 'LAB-05-L4')) {
        findings.push({
          check: 'R-028-cinema-source-dop',
          severity: 'ineligible',
          subject: cinemaSource.map((l) => l.catalogId).join(' + '),
          message:
            'Selecting the FX6 Cinema Body or the Cinema Prime Set in Standard Gold requires an L4 Senior Cinematographer / DOP (LAB-05-L4); none is assigned (R-028).',
          rules: ['R-028'],
        })
      }
    }
  }

  // ── Finishing upgrade prerequisites (R-035) ────────────────────────────────
  for (const line of config.lines) {
    const prereq = FINISHING_UPGRADE_PREREQUISITES.get(line.catalogId)
    if (!prereq) continue
    const missingEquipment = prereq.equipment.filter(
      (eq) => !config.lines.some((l) => l.catalogId === eq && l.inclusion !== 'optional'),
    )
    const missingLabor = prereq.laborFamilies.filter((f) => !hasFamily(labor, f))
    if (missingEquipment.length > 0 || missingLabor.length > 0) {
      const parts: string[] = []
      if (missingEquipment.length > 0) parts.push(`capture source ${missingEquipment.join(', ')}`)
      if (missingLabor.length > 0) parts.push(`labor ${missingLabor.join(', ')}`)
      findings.push({
        check: `R-035-finishing-prerequisites-${line.catalogId}`,
        severity: 'ineligible',
        subject: line.catalogId,
        message:
          `${line.catalogId} cannot be selected: its capture-source and workflow prerequisites are unsatisfied (missing ${parts.join(' and ')}). ` +
          'Finishing may be upgraded only when requirements are met, never downgraded below the package baseline (R-035).',
        rules: prereq.rules,
      })
    }
  }

  // ── Platinum named-leader evidence (R-036) ─────────────────────────────────
  for (const line of config.lines) {
    if (!line.catalogId.startsWith('PROG-PLAT-')) continue
    findings.push({
      check: 'R-036-platinum-named-leader-evidence',
      severity: 'needs-review',
      subject: line.catalogId,
      message:
        'Platinum attendance requires a named, appropriately qualified attending leader with dates for the selected day(s); ' +
        'no named-leader evidence is recorded in this configuration, so it is not treated as eligible. ' +
        'Substitution approval remains a separate commercial requirement (R-036).',
      rules: ['R-036'],
    })
  }

  return findings
}
