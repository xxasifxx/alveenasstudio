import type { CommercialCatalog } from './ingest'
import type { PackageRecipe, RecipeConfiguration, RecipeLine } from './recipes'
import type { EligibilityFinding } from './qualification'
import { resolveEquipmentLaborGate } from './dependencies'

/**
 * Scheduling validation (Slice 3, headless).
 *
 * Validates a configuration's internal resource schedule — the declared
 * shift-days, rental-days and service units — without claiming that any real
 * supplier or asset is available (R-013). Recipe scheduling and live
 * availability are separate checks; nothing here books, holds or asserts a
 * roster.
 *
 * What is checked, per the Slice 3 authorization:
 * - Unit separation: labor schedules shift-days, equipment rental-days,
 *   services service units — never mixed (R-001, R-010, R-012). Defense in
 *   depth: the recipe schema also enforces this at parse time, and hand-built
 *   configurations must not slip past it.
 * - Event-coverage days against the selected configuration: no line may be
 *   scheduled beyond the covered days, and every covered day must carry
 *   non-optional crew.
 * - Mandatory equipment rented for every day it is required: the rental span
 *   must cover the engaged days of its operative operator (the line's
 *   `requires` plus the rule-layer gate, overrides resolved first via
 *   `resolveEquipmentLaborGate`). Kit rental and operator labor stay separate
 *   lines (R-010) — the kit never supplies the operator.
 * - C-05 governing Master Drone allocation (Cinematic only): Silver = one
 *   selected production day; Gold = three days. The Blueprint's two-day
 *   Silver reading is preserved as superseded history, never an active
 *   option.
 * - Incompatible simultaneous work: the same qualified row committed twice on
 *   overlapping days to disjoint non-empty function sets is flagged for
 *   review (R-002) — one holder cannot fill both commitments.
 * - R-001 shift law: each engaged day of a partial-period specialist is a
 *   full five-active-hour portal-to-portal standard shift; a required
 *   specialist shift is never prorated implicitly (advisory, so Slice 4
 *   costing inherits the law).
 * - Pre-event sessions (R-034): a mandatory session whose timing places it
 *   outside booked event days must be scheduled as a distinct unit, not
 *   absorbed into event-day coverage.
 * - R-030 stays a commercial dimension: engaging designated Cinematic
 *   resources in Standard Gold surfaces an advisory only; commercial scope
 *   validation belongs to Slice 4.
 *
 * Deliberately absent: any day-count hard-coding beyond the governing C-05
 * allocations. `durationDays` is any positive integer — the 1-day and 3-day
 * snapshots are examples, not an enumeration; a three-day configuration is a
 * resource schedule, not an automatic three-times multiplier, and nothing
 * here multiplies. Peak values are never read: an open-ended Peak (C-17) is
 * not a ceiling and cannot block a schedule.
 */

// ─── Helpers ────────────────────────────────────────────────────────────────

const isLaborLine = (line: RecipeLine): boolean => line.catalogId.startsWith('LAB-')
const isEquipmentLine = (line: RecipeLine): boolean => line.catalogId.startsWith('EQ-')

/** Non-optional lines: the commitments the schedule actually makes. */
function mandatoryLines(config: RecipeConfiguration): RecipeLine[] {
  return config.lines.filter((l) => l.inclusion !== 'optional')
}

/** The days a line schedules. Service units are counts, not days. */
function scheduledDays(line: RecipeLine): number | undefined {
  return line.eventDays ?? line.rentalDays
}

/** Non-optional labor lines matching a family root ('LAB-11') or an exact
 *  row ('LAB-07-L3'). Equipment ids in `requires` simply match nothing here. */
function matchingLabor(lines: RecipeLine[], spec: string): RecipeLine[] {
  return /^LAB-\d{2}$/.test(spec)
    ? lines.filter((l) => isLaborLine(l) && l.catalogId.startsWith(`${spec}-`))
    : lines.filter((l) => isLaborLine(l) && l.catalogId === spec)
}

/** A mandatory pre-event session allocation signal in builder options. */
function sessionUnitsAllocated(config: RecipeConfiguration): boolean {
  return Object.entries(config.options).some(([key, value]) => {
    if (!/session|lifestyle|grwm/i.test(key)) return false
    return value === true || (typeof value === 'number' && value > 0)
  })
}

// ─── Per-configuration scheduling audit ─────────────────────────────────────

export function auditScheduling(
  catalog: CommercialCatalog,
  recipe: PackageRecipe,
  config: RecipeConfiguration,
): EligibilityFinding[] {
  const findings: EligibilityFinding[] = []
  const coveredDays = config.durationDays
  const mand = mandatoryLines(config)

  // ── Catalog integrity: every scheduled id must exist ─────────────────────
  for (const line of config.lines) {
    if (!catalog.entryById.has(line.catalogId)) {
      findings.push({
        check: 'sched-unknown-catalog-ref',
        severity: 'ineligible',
        subject: line.catalogId,
        message:
          `This configuration schedules ${line.catalogId}, which does not exist in the catalog. ` +
          'A schedule referencing an unknown resource cannot be validated or costed.',
        rules: [],
      })
    }
  }

  // ── Unit separation: shifts / rental days / service units ────────────────
  for (const line of config.lines) {
    if (isLaborLine(line)) {
      if (line.rentalDays !== undefined || line.serviceUnits !== undefined) {
        findings.push({
          check: 'sched-unit-separation',
          severity: 'ineligible',
          subject: line.catalogId,
          message:
            `${line.catalogId} is a labor line but declares ${line.rentalDays !== undefined ? 'rentalDays' : 'serviceUnits'}; ` +
            'labor is scheduled per standard shift as eventDays — keep shift-days distinct from rental days and service units (R-001, R-010).',
          rules: ['R-001', 'R-010'],
        })
      }
      continue
    }
    if (isEquipmentLine(line)) {
      if (line.eventDays !== undefined) {
        findings.push({
          check: 'sched-unit-separation',
          severity: 'ineligible',
          subject: line.catalogId,
          message:
            `${line.catalogId} is an equipment line but declares eventDays; equipment schedules rentalDays (or serviceUnits for trip/route units) — ` +
            'labor and rental stay separate unless the package explicitly bundles them (R-010).',
          rules: ['R-010'],
        })
      }
      continue
    }
    if (line.eventDays !== undefined || line.rentalDays !== undefined) {
      findings.push({
        check: 'sched-unit-separation',
        severity: 'ineligible',
        subject: line.catalogId,
        message:
          `${line.catalogId} is a service line but declares ${line.eventDays !== undefined ? 'eventDays' : 'rentalDays'}; ` +
          'services schedule serviceUnits — the configuration must represent its quantities, units and durations distinctly (R-012).',
        rules: ['R-012'],
      })
    }
  }

  // ── Day bounds against the covered days ──────────────────────────────────
  for (const line of mand) {
    const days = scheduledDays(line)
    if (days === undefined || days <= coveredDays) continue
    findings.push({
      check: 'sched-day-outside-coverage',
      severity: 'ineligible',
      subject: line.catalogId,
      message:
        `${line.catalogId} is scheduled for ${days} day(s) but this configuration covers ${coveredDays} day(s); ` +
        'no resource may be committed beyond the covered event days.',
      rules: [isLaborLine(line) ? 'R-001' : 'R-010'],
    })
  }

  // ── Coverage: every covered day carries non-optional crew ────────────────
  const maxCrewDays = Math.max(0, ...mand.filter(isLaborLine).map((l) => l.eventDays ?? 0))
  if (maxCrewDays < coveredDays) {
    findings.push({
      check: 'sched-coverage-gap',
      severity: 'ineligible',
      subject: config.label ?? recipe.id,
      message:
        `Covered day ${maxCrewDays + 1} carries no assigned non-optional crew: the deepest labor commitment reaches day ${maxCrewDays} of ${coveredDays}. ` +
        'Every covered event day must have crew assigned for it to be a covered day (R-001).',
      rules: ['R-001'],
    })
  }

  // ── Mandatory equipment rented for every day it is required ──────────────
  for (const line of mand) {
    if (!isEquipmentLine(line) || line.rentalDays === undefined) continue
    const gate = resolveEquipmentLaborGate(catalog, line.catalogId)
    const specs = [...line.requires, ...(gate?.laborSpecs ?? [])]
    let maxOperatorDays = 0
    const operators: string[] = []
    for (const spec of specs) {
      for (const crew of matchingLabor(mand, spec)) {
        maxOperatorDays = Math.max(maxOperatorDays, crew.eventDays ?? 0)
        if (!operators.includes(crew.catalogId)) operators.push(crew.catalogId)
      }
    }
    // Missing operators are the dependency layer's finding; here the schedule
    // is only wrong when the operator IS assigned for more days than the kit.
    if (operators.length === 0 || line.rentalDays >= maxOperatorDays) continue
    findings.push({
      check: 'sched-equipment-rental-coverage',
      severity: 'ineligible',
      subject: line.catalogId,
      message:
        `${line.catalogId} is rented for ${line.rentalDays} rental day(s) but ${operators.join(', ')} ${operators.length > 1 ? 'are' : 'is'} engaged for ${maxOperatorDays} day(s); ` +
        'mandatory equipment must be rented for every day it is required. Kit rental and operator labor remain separate lines (R-010).',
      rules: gate && gate.rules.length > 0 ? gate.rules : ['R-010'],
      rulings: gate?.rulingRef ? [gate.rulingRef] : undefined,
    })
  }

  // ── C-05: governing Master Drone allocation (Cinematic only) ─────────────
  if (recipe.objective === 'cinematic') {
    for (const line of mand) {
      if (line.catalogId !== 'EQ-DRN-02' && line.catalogId !== 'LAB-07-L4') continue
      const days = scheduledDays(line)
      if (days === undefined) continue
      if (recipe.band === 'silver' && days !== 1) {
        findings.push({
          check: 'sched-C05-drone-allocation',
          severity: 'ineligible',
          subject: line.catalogId,
          message:
            `Governing allocation (C-05): in Cinematic Silver the Master Cinema Drone pilot and kit are engaged on one selected production day; ` +
            `this configuration allocates ${days} day(s). The Blueprint's two-day Silver reading is preserved as superseded history, not an active option.`,
          rules: ['R-033'],
          conflicts: ['C-05'],
        })
      }
      if (recipe.band === 'gold' && days > 3) {
        findings.push({
          check: 'sched-C05-drone-allocation',
          severity: 'ineligible',
          subject: line.catalogId,
          message:
            `Governing allocation (C-05): Cinematic Gold engages the Master Cinema Drone pilot and kit for three days; ` +
            `this configuration allocates ${days} day(s).`,
          rules: ['R-033'],
          conflicts: ['C-05'],
        })
      }
      if (recipe.band === 'gold' && days < 3 && coveredDays >= 3) {
        findings.push({
          check: 'sched-C05-drone-allocation',
          severity: 'advisory',
          subject: line.catalogId,
          message:
            `Governing allocation (C-05): Cinematic Gold engages the Master Cinema Drone pilot and kit for three days; ` +
            `this ${coveredDays}-day configuration allocates ${days}. Confirm the reduced allocation is intended.`,
          rules: ['R-033'],
          conflicts: ['C-05'],
        })
      }
    }
  }

  // ── Incompatible simultaneous commitments of the same row ────────────────
  const byId = new Map<string, RecipeLine[]>()
  for (const line of mand) {
    if (scheduledDays(line) === undefined) continue
    const group = byId.get(line.catalogId) ?? []
    group.push(line)
    byId.set(line.catalogId, group)
  }
  for (const [id, group] of byId) {
    if (group.length < 2) continue
    let flagged = false
    for (let i = 0; i < group.length && !flagged; i++) {
      for (let j = i + 1; j < group.length && !flagged; j++) {
        const a = group[i]
        const b = group[j]
        const shared = a.functions.filter((f) => b.functions.includes(f))
        if (a.functions.length > 0 && b.functions.length > 0 && shared.length === 0) {
          flagged = true
          findings.push({
            check: 'sched-simultaneous-commitment',
            severity: 'needs-review',
            subject: id,
            message:
              `The schedule commits ${id} to two incompatible function sets on overlapping day(s) ` +
              `(${a.functions.join(' / ')} vs ${b.functions.join(' / ')}): one qualified holder or asset cannot fill both simultaneously. ` +
              'Separate the days, add a qualified second holder/asset, or declare the functions compatible (R-002).',
            rules: ['R-002'],
          })
        }
      }
    }
  }

  // ── R-001: partial-period specialists still consume full shifts ──────────
  for (const line of mand) {
    if (!isLaborLine(line)) continue
    const days = line.eventDays ?? 0
    if (days === 0 || days >= coveredDays) continue
    findings.push({
      check: 'sched-specialist-full-shift',
      severity: 'advisory',
      subject: line.catalogId,
      message:
        `Engaged ${days} of ${coveredDays} covered day(s). Each engaged day is a full standard shift of five active hours, portal-to-portal — ` +
        'a required specialist shift is never prorated implicitly (R-001); accepted assignments may differ per day (R-002, R-004).',
      rules: ['R-001', 'R-002', 'R-004'],
      conflicts: line.provenance.conflicts.length > 0 ? [...line.provenance.conflicts] : undefined,
    })
  }

  // ── Mandatory pre-event sessions as distinct units (R-034) ───────────────
  for (const session of recipe.preEventSessions) {
    if (!session.mandatory) continue
    const outside = /before the first covered function day/i.test(session.timing)
    const inside = /on the first covered function day/i.test(session.timing)
    if (!outside && !inside) {
      findings.push({
        check: 'sched-pre-event-session-units',
        severity: 'needs-review',
        subject: session.name,
        message:
          `Mandatory pre-event session timing is not classifiable ("${session.timing}"): ` +
          'state whether the session falls outside booked event days, and schedule it as a distinct unit when it does (R-034).',
        rules: ['R-034'],
      })
      continue
    }
    if (outside && !sessionUnitsAllocated(config)) {
      findings.push({
        check: 'sched-pre-event-session-units',
        severity: 'needs-review',
        subject: session.name,
        message:
          `Mandatory pre-event session "${session.name}" falls outside booked event days; it must be scheduled as a distinct unit — ` +
          'its own shift/service allocation, not absorbed into event-day coverage. No distinct unit allocation is recorded in this configuration; ' +
          'costing it separately belongs to Slice 4 (R-034).',
        rules: ['R-034'],
      })
    }
    // Inside-day sessions (e.g. GRWM before the first call time) are absorbed
    // into the first covered day; the coverage check above already guarantees
    // crew on that day.
  }

  // ── R-030: commercial dimension, advisory only ───────────────────────────
  if (recipe.objective === 'standard' && recipe.band === 'gold') {
    const designated = config.lines.some((l) =>
      ['EQ-CAM-04', 'EQ-OPT-06', 'EQ-LGT-03', 'EQ-DRN-02'].includes(l.catalogId),
    )
    if (designated) {
      findings.push({
        check: 'sched-R030-commercial-gate-note',
        severity: 'advisory',
        subject: 'R-030',
        message:
          'This configuration engages designated Cinematic resources; R-030 access additionally requires the Standard Gold three-day commercial scope. ' +
          'That is a commercial eligibility gate (Slice 4) — a separate dimension from this resource-schedule validation, and not an eligibility failure here.',
        rules: ['R-030'],
      })
    }
  }

  return findings
}
