// Slice 4 — deterministic resource costing (Builder Authorization §1–§8).
//
// What this module does: turns a validated RecipeConfiguration into an
// inspectable resource-cost estimate — line by line, unit by unit — and
// compares it with the workbook's proposed package benchmarks (HC, managed
// wholesale, MAP, MSRP, Peak), each kept individually identified.
//
// What it never does:
//   - It never reverse-engineers a resource cost from the historical package
//     price. PKG-0n rows appear only as benchmark references, never as rates.
//   - It never substitutes MAP / MSRP / Peak as an acquisition cost (RM-03):
//     every benchmark-fed line stays labeled 'proposed-benchmark'.
//   - It never coerces a blank to zero (RM-20) and never invents an upper
//     bound for an open-ended reference (RM-19; C-17).
//   - It never charges one person's shift twice because the recipe lists
//     compatible functions (§3 shared-person rule) and never invents
//     fractional specialist shifts (RM-02): the five-active-hour standard
//     shift is the normal unit.
//   - It never alters crew, rates or scope to fit a corridor: discrepancies
//     are reported, not repaired.
//
// Dimension separation (§2): resource cost, proposed benchmark, customer
// price and allocation/payout are distinct treatments on every line. A
// customer-facing rate is not the studio's acquisition cost.

import type { CommercialCatalog } from './ingest'
import type { CatalogEntry } from './schema'
import type { InclusionMode, PackageRecipe, RecipeConfiguration, RecipeLine } from './recipes'
import { consolidateSharedShift, resolveRate } from './rates'
import type { AcceptedRateRegister, RateResolution, SharedShiftMember } from './rates'

// ─── Public types ───────────────────────────────────────────────────────────

export type CostCategory =
  | 'labor'
  | 'house-service'
  | 'equipment'
  | 'finishing'
  | 'post-production'
  | 'print'
  | 'session'
  | 'program'
  | 'platinum'
  | 'adjustment'

/** §2 dimension separation: what kind of money this line carries. */
export type CostTreatment =
  | 'resource-cost'
  | 'house-service'
  | 'allocation-payout'
  | 'customer-price-reference'

export type CostLineStatus = 'costed' | 'house-service' | 'range-only' | 'open-ended' | 'unresolved'

export interface CostLine {
  /** Stable within one estimate: `${catalogId}#${index}[-d${day}]`. */
  id: string
  catalogId: string
  category: CostCategory
  treatment: CostTreatment
  inclusion: InclusionMode
  /** Assigned function, craft or service label. */
  label: string
  assignedFunctions: string[]
  /** Headcount / asset count — distinct from every duration unit. */
  quantity: number
  /** The billing unit the line is denominated in (verbatim from the recipe). */
  billingUnit: string
  /** quantity × duration under the matching unit (C-18); null when unresolved. */
  billableUnits: number | null
  rate: RateResolution
  /** rate.amount × billableUnits, when the rate is a usable point. */
  extendedCost: number | null
  /** Where the units sit in the schedule (days, sessions, package). */
  scheduledAllocation: string
  status: CostLineStatus
  note?: string
}

export interface SharedShiftDeclaration {
  personId: string
  day: number
  members: SharedShiftMember[]
}

export interface SharedShiftOutcome {
  personId: string
  day: number
  /** The highest-paid required function, charged once for the shift. */
  charged?: { catalogId: string; functionLabel: string; amount: number }
  absorbed: Array<{ catalogId: string; functionLabel: string }>
  /** Unresolved members block the consolidation — nothing is assumed. */
  blocked: Array<{ catalogId: string; functionLabel: string; reason: string }>
  /** charged.amount − Σ(one person's member rates for that day); negative. */
  adjustment: number | null
}

export interface PlatinumAccounting {
  catalogId: string
  selectedDays: number
  feePerDay: number
  totalFee: number
  /** 95% of the fee, allocated to the attending leader (PROG-PLAT terms). */
  leaderAllocation: number
  /** The platform's retained 5% — never merged into the leader payout. */
  platformRetention: number
  allocationBasis: string
  lineIds: string[]
}

export type BenchmarkPeakTreatment =
  | 'proposed-upper-reference'
  | 'open-ended-indicative-not-a-ceiling'

export interface PackageBenchmarks {
  ref: string
  item: string | null
  durationDays: number
  /** Individually identified columns; null = blank in source (RM-20). */
  hc: number | null
  managedWholesale: number | null
  map: number | null
  msrp: number | null
  peak: number | null
  /** 'both' when the duration has no workbook corridor (any day ≠ 1, 3). */
  columnSet: 'one-day' | 'three-day' | 'both'
  /** Extra context for durations the workbook does not define. */
  durationNote: string | null
  peakTreatment: BenchmarkPeakTreatment
  peakTreatmentBasis: string
}

export interface CostComparison {
  kind: 'cost-vs-hc' | 'cost-vs-managed-wholesale' | 'indicative-margin'
  /** Which customer-price or cost reference this compares against. */
  referenceLabel: string
  reference: number | null
  cost: number
  /** cost − reference (cost comparisons) or price − cost (margins). */
  delta: number | null
  /** delta / reference, percent, for margins. */
  marginPct: number | null
  validity: 'valid' | 'indeterminate'
  note: string
}

export type ViabilityStatus = 'within-reference' | 'above-reference' | 'below-reference' | 'indeterminate'

export interface CostCompleteness {
  status: 'costed' | 'partially-costed' | 'uncosted'
  /** Lines that must resolve for the estimate to count as costed. */
  requiredLines: number
  resolvedLines: number
}

export type UnresolvedKind =
  | 'rate'
  | 'house-service'
  | 'range-only'
  | 'open-ended'
  | 'unit-mismatch'
  | 'missing-session-assignment'
  | 'provisional-bom'
  | 'not-in-catalog'

export interface UnresolvedInput {
  kind: UnresolvedKind
  subject: string
  message: string
  catalogId?: string
}

export type EstimateStatus = 'estimate-complete' | 'conditional-estimate' | 'no-reliable-estimate'

export interface ConfigurationCosting {
  recipeId: string
  configurationLabel: string
  configurationDurationDays: number
  benchmarkRef: string
  lines: CostLine[]
  unresolvedInputs: UnresolvedInput[]
  /** Σ of resource-cost line extensions minus shared-shift adjustments. */
  resourceCostSubtotal: number | null
  /** Separately defined costs — currently the Platinum leader payout. */
  separatelyDefinedCosts: Array<{ label: string; amount: number; basis: string }>
  /** resourceCostSubtotal + separately defined costs, when computable. */
  totalEstimatedCost: number | null
  platinum: PlatinumAccounting | null
  sharedShifts: SharedShiftOutcome[]
  benchmarks: PackageBenchmarks | null
  comparisons: CostComparison[]
  viability: { status: ViabilityStatus; basis: string; explanation: string }
  completeness: CostCompleteness
  estimateStatus: EstimateStatus
  /** Costing-scope readiness: eligibility and scheduling are merged upstream. */
  costingReady: boolean
  blockers: string[]
  provisional: boolean
  sourceReferences: string[]
  governingRulings: string[]
  /** Referenced conflicts that remain open in the register. */
  openConflicts: Array<{ conflictId: string; topic: string | null }>
}

export interface CostingInput {
  recipe: PackageRecipe
  configuration: RecipeConfiguration
  register?: AcceptedRateRegister
  /** Explicit §3 declarations: one person, compatible functions, one shift. */
  sharedShifts?: SharedShiftDeclaration[]
}

// ─── Classification ─────────────────────────────────────────────────────────

const categoryFor = (line: RecipeLine, isSessionScoped: boolean): CostCategory => {
  if (line.catalogId.startsWith('LAB-')) return line.catalogId.endsWith('-L5') ? 'house-service' : isSessionScoped ? 'session' : 'labor'
  if (line.catalogId.startsWith('EQ-')) return isSessionScoped ? 'session' : 'equipment'
  if (line.catalogId.startsWith('POST-FIN')) return 'finishing'
  if (line.catalogId.startsWith('POST-')) return 'post-production'
  if (line.catalogId.startsWith('PRN-')) return 'print'
  if (line.catalogId.startsWith('PROG-PLAT')) return 'platinum'
  if (line.catalogId.startsWith('PROG-')) return 'program'
  return 'post-production'
}

const treatmentFor = (category: CostCategory, catalogId: string): CostTreatment => {
  if (category === 'platinum') return 'allocation-payout'
  if (category === 'house-service') return 'house-service'
  // POST-UP rows are customer-price deltas, not sourcing cost (§7).
  if (catalogId.startsWith('POST-UP') || catalogId.startsWith('PKG-')) return 'customer-price-reference'
  return 'resource-cost'
}

const durationFieldFor = (line: RecipeLine): { field: 'eventDays' | 'rentalDays' | 'serviceUnits'; days: number } => {
  if (line.eventDays !== undefined) return { field: 'eventDays', days: line.eventDays }
  if (line.rentalDays !== undefined) return { field: 'rentalDays', days: line.rentalDays }
  return { field: 'serviceUnits', days: line.serviceUnits ?? 0 }
}

const sessionNamesOf = (recipe: PackageRecipe): string[] =>
  recipe.preEventSessions.map((s) => s.name)

const lineSessionScope = (line: RecipeLine, sessionNames: string[]): string[] =>
  line.functions.filter((f) => sessionNames.some((s) => s.toLowerCase() === f.toLowerCase()))

// ─── Line costing ───────────────────────────────────────────────────────────

interface LineCostInput {
  line: RecipeLine
  index: number
  entry: CatalogEntry
  isSessionScoped: boolean
  sessionAllocation: string | null
  register: AcceptedRateRegister
  totalDays: number
}

const UNRESOLVED_STATUS: Record<string, CostLineStatus> = {
  unresolved: 'unresolved',
  'range-only': 'range-only',
  'house-service': 'house-service',
}

function statusForResolution(resolution: RateResolution): CostLineStatus {
  if (resolution.state === 'accepted' || resolution.state === 'proposed-benchmark') {
    return resolution.openEnded ? 'open-ended' : 'costed'
  }
  return UNRESOLVED_STATUS[resolution.state] ?? 'unresolved'
}

/**
 * Cost one recipe line. Where the accepted register carries day-specific
 * terms for this catalog row, the line is split into per-day lines so
 * different accepted rates across days stay visible (§3); otherwise one
 * resolution covers quantity × duration under the matching unit (C-18).
 */
function costLine(input: LineCostInput): { lines: CostLine[]; rateResolutions: RateResolution[] } {
  const { line, index, entry, isSessionScoped, sessionAllocation, register } = input
  const { field, days } = durationFieldFor(line)
  const category = categoryFor(line, isSessionScoped)
  const treatment = treatmentFor(category, line.catalogId)
  const baseLabel =
    line.craft ?? entry.item ?? entry.rateDomain ?? line.catalogId
  const scheduledBase =
    sessionAllocation ??
    (field === 'eventDays'
      ? `${days} production shift-day(s) of ${input.totalDays}`
      : field === 'rentalDays'
        ? `${days} rental day(s)`
        : `${days} service unit(s)`)
  const role = line.functions[0] ?? line.craft

  const daySpecific = register.some((t) => t.catalogId === line.catalogId && t.day !== undefined)
  const splitDays = daySpecific && field !== 'serviceUnits' ? days : null

  const makeLine = (day: number | null): CostLine => {
    const resolution = resolveRate({
      entry,
      unit: line.billingUnit,
      day: day ?? undefined,
      role,
      register,
    })
    const units = day === null ? line.quantity * days : line.quantity
    const usable =
      (resolution.state === 'accepted' || resolution.state === 'proposed-benchmark') &&
      !resolution.openEnded &&
      resolution.amount !== undefined
    const daySuffix = day === null ? '' : `-d${day}`
    return {
      id: `${line.catalogId}#${index}${daySuffix}`,
      catalogId: line.catalogId,
      category,
      treatment,
      inclusion: line.inclusion,
      label: baseLabel,
      assignedFunctions: line.functions,
      quantity: line.quantity,
      billingUnit: line.billingUnit,
      billableUnits: usable || resolution.state === 'house-service' ? units : null,
      rate: resolution,
      extendedCost: usable ? Math.round(resolution.amount * units) : null,
      scheduledAllocation: day === null ? scheduledBase : `production day ${day} of ${input.totalDays}`,
      status: statusForResolution(resolution),
      note: line.dependencyNote,
    }
  }

  if (splitDays !== null) {
    const perDay = Array.from({ length: splitDays }, (_, i) => makeLine(i + 1))
    return { lines: perDay, rateResolutions: perDay.map((l) => l.rate) }
  }
  const single = makeLine(null)
  return { lines: [single], rateResolutions: [single.rate] }
}

// ─── Shared-shift consolidation (§3) ────────────────────────────────────────

/**
 * Apply the explicit shared-shift declarations: the agreed highest-paid
 * required function is charged once per person-day; compatible functions are
 * absorbed. Emitted as negative adjustment lines so the roll-up stays fully
 * inspectable — nothing is hidden inside a rate.
 */
function applySharedShifts(
  declarations: SharedShiftDeclaration[],
  register: AcceptedRateRegister,
  entryById: Map<string, CatalogEntry>,
  lineBillingUnits: Map<string, string>,
): { outcomes: SharedShiftOutcome[]; adjustments: CostLine[]; unresolved: UnresolvedInput[] } {
  if (declarations.length === 0) return { outcomes: [], adjustments: [], unresolved: [] }

  const resolveMember = (member: SharedShiftMember): RateResolution => {
    const entry = entryById.get(member.catalogId)
    if (!entry) {
      return {
        catalogId: member.catalogId,
        field: 'none',
        unit: member.unit,
        state: 'unresolved',
        openEnded: false,
        basis: 'not in catalog',
        reason: `${member.catalogId} is not in the catalog.`,
        provenance: { rateDomain: null, sourceBasis: null, rateExpression: null, rulingRefs: [], supersededBy: null },
      }
    }
    return resolveRate({ entry, unit: member.unit, day: undefined, register })
  }

  const groups = consolidateSharedShift(declarations, resolveMember)
  const outcomes: SharedShiftOutcome[] = []
  const adjustments: CostLine[] = []
  const unresolved: UnresolvedInput[] = []

  for (const group of groups) {
    const declaration = declarations.find((d) => d.personId === group.personId && d.day === group.day)
    const memberSum = declaration
      ? declaration.members.reduce((sum, m) => {
          const resolution = resolveMember(m)
          return sum + (resolution.amount ?? 0)
        }, 0)
      : 0
    const chargedAmount = group.charged?.resolution.amount
    const adjustment = group.charged && group.blocked.length === 0 ? Math.round(chargedAmount - memberSum) : null
    outcomes.push({
      personId: group.personId,
      day: group.day,
      charged: group.charged
        ? { catalogId: group.charged.catalogId, functionLabel: group.charged.functionLabel, amount: group.charged.resolution.amount ?? 0 }
        : undefined,
      absorbed: group.absorbed,
      blocked: group.blocked,
      adjustment,
    })
    for (const b of group.blocked) {
      unresolved.push({
        kind: 'rate',
        subject: `shared shift — ${group.personId}, day ${group.day}, ${b.functionLabel} (${b.catalogId})`,
        message: `Shared-shift consolidation blocked: ${b.reason} The highest-paid required function cannot be assumed to cost no more than a resolved lower one, so nothing is charged for this person-day until every required function's rate resolves.`,
        catalogId: b.catalogId,
      })
    }
    if (adjustment !== null && adjustment !== 0) {
      const unit = group.charged ? (lineBillingUnits.get(group.charged.catalogId) ?? 'per standard shift') : 'per standard shift'
      adjustments.push({
        id: `shared-shift#${group.personId}#d${group.day}`,
        catalogId: group.charged?.catalogId ?? 'LAB-00-L1',
        category: 'adjustment',
        treatment: 'resource-cost',
        inclusion: 'included',
        label: `Shared-shift consolidation — ${group.personId}, day ${group.day}`,
        assignedFunctions: [group.charged?.functionLabel ?? ''],
        quantity: 1,
        billingUnit: unit,
        billableUnits: 1,
        rate: group.charged
          ? resolveMember({ catalogId: group.charged.catalogId, functionLabel: group.charged.functionLabel, unit })
          : {
              catalogId: 'LAB-00-L1',
              field: 'none',
              unit,
              state: 'unresolved',
              openEnded: false,
              basis: 'no charged function',
              reason: 'Shared shift without a charged function.',
              provenance: { rateDomain: null, sourceBasis: null, rateExpression: null, rulingRefs: [], supersededBy: null },
            },
        extendedCost: adjustment,
        scheduledAllocation: `one shared shift — day ${group.day}; highest-paid required function charged once`,
        status: 'costed',
        note:
          `§3 shared-person rule: ${group.absorbed.length} compatible function(s) absorbed ` +
          `(${group.absorbed.map((a) => `${a.catalogId} ${a.functionLabel}`).join(', ') || 'none'}); ` +
          'the person\'s shift is charged once at the agreed highest-paid required function.',
      })
    }
  }
  return { outcomes, adjustments, unresolved }
}

// ─── Benchmarks, comparisons, viability (§5) ────────────────────────────────

function extractBenchmarks(
  catalog: CommercialCatalog,
  benchmarkRef: string,
  durationDays: number,
  c17Referenced: boolean,
): PackageBenchmarks | null {
  const entry = catalog.entryById.get(benchmarkRef)
  if (!entry || !benchmarkRef.startsWith('PKG-')) return null
  const num = (v: unknown): number | null => (typeof v === 'number' ? v : null)
  const oneDay = durationDays === 1
  const threeDay = durationDays === 3
  const columnSet: PackageBenchmarks['columnSet'] = oneDay ? 'one-day' : threeDay ? 'three-day' : 'both'
  const pick = (one: number | null, three: number | null): number | null =>
    oneDay ? one : threeDay ? three : null
  return {
    ref: entry.id,
    item: entry.item,
    durationDays,
    hc: pick(num(entry.oneDayHc), num(entry.threeDayHc)),
    managedWholesale: pick(num(entry.oneDayManagedWholesale), num(entry.threeDayManagedWholesale)),
    map: pick(num(entry.oneDayMap), num(entry.threeDayMap)),
    msrp: pick(num(entry.oneDayMsrp), num(entry.threeDayMsrp)),
    peak: pick(num(entry.oneDayPeak), num(entry.threeDayPeak)),
    columnSet,
    durationNote:
      columnSet === 'both'
        ? `The workbook defines only 1-day and 3-day corridors; both are reported for this ${durationDays}-day configuration and no comparison is interpolated.`
        : null,
    peakTreatment: c17Referenced ? 'open-ended-indicative-not-a-ceiling' : 'proposed-upper-reference',
    peakTreatmentBasis: c17Referenced
      ? 'C-17: the listed Peak is indicative and open-ended (RM-19) — no hard maximum selling price is calculated from it.'
      : 'RM-03: Peak is the proposed upper-reference benchmark column.',
  }
}

function buildComparisons(
  benchmarks: PackageBenchmarks | null,
  cost: number | null,
  costComplete: boolean,
): CostComparison[] {
  if (!benchmarks || cost === null) return []
  const comparisons: CostComparison[] = []
  const costBasis = (label: string, reference: number | null, kind: CostComparison['kind']): void => {
    if (reference === null) {
      comparisons.push({
        kind,
        referenceLabel: label,
        reference: null,
        cost,
        delta: null,
        marginPct: null,
        validity: 'indeterminate',
        note: `The ${label} column is blank in the source workbook (RM-20: blank ≠ zero) — no comparison is invented.`,
      })
      return
    }
    comparisons.push({
      kind,
      referenceLabel: label,
      reference,
      cost,
      delta: Math.round(cost - reference),
      marginPct: null,
      validity: costComplete ? 'valid' : 'indeterminate',
      note:
        costComplete
          ? `Estimated resource cost ${cost.toLocaleString('en-PK')} PKR against the proposed ${label} ${reference.toLocaleString('en-PK')} PKR.`
          : 'The cost estimate is incomplete; the comparison is indicative only.',
    })
  }
  costBasis('proposed hard cost (HC)', benchmarks.hc, 'cost-vs-hc')
  costBasis('managed wholesale', benchmarks.managedWholesale, 'cost-vs-managed-wholesale')

  const marginAt = (label: string, price: number | null): void => {
    if (price === null) {
      comparisons.push({
        kind: 'indicative-margin',
        referenceLabel: label,
        reference: null,
        cost,
        delta: null,
        marginPct: null,
        validity: 'indeterminate',
        note: `The ${label} price reference is blank in the source workbook — no indicative margin is invented (RM-20).`,
      })
      return
    }
    const delta = price - cost
    comparisons.push({
      kind: 'indicative-margin',
      referenceLabel: label,
      reference: price,
      cost,
      delta,
      marginPct: price === 0 ? null : Math.round((delta / price) * 1000) / 10,
      validity: costComplete ? 'valid' : 'indeterminate',
      note:
        `Indicative margin at the ${label} customer-price reference — a proposed benchmark, not a commitment` +
        (benchmarks.peakTreatment === 'open-ended-indicative-not-a-ceiling' && label.startsWith('Peak')
          ? '; the open-ended Peak reference is not a ceiling (RM-19, C-17).'
          : '.'),
    })
  }
  marginAt('MAP', benchmarks.map)
  marginAt('MSRP', benchmarks.msrp)
  marginAt('Peak', benchmarks.peak)
  return comparisons
}

function assessViability(
  benchmarks: PackageBenchmarks | null,
  cost: number | null,
  costComplete: boolean,
): ConfigurationCosting['viability'] {
  if (cost === null || !costComplete) {
    return {
      status: 'indeterminate',
      basis: 'estimated resource cost vs the proposed cost corridor',
      explanation:
        'Commercial viability is indeterminate: the resource-cost estimate is incomplete, so no corridor comparison is reliable (§5).',
    }
  }
  if (!benchmarks) {
    return {
      status: 'indeterminate',
      basis: 'estimated resource cost vs the proposed cost corridor',
      explanation: 'No package benchmark corridor is referenced for this configuration.',
    }
  }
  if (benchmarks.columnSet === 'both') {
    return {
      status: 'indeterminate',
      basis: 'estimated resource cost vs the proposed cost corridor',
      explanation: `No workbook corridor exists for a ${benchmarks.durationDays}-day configuration; viability is indeterminate rather than interpolated (§5).`,
    }
  }
  const { hc, managedWholesale } = benchmarks
  const corridor =
    hc !== null && managedWholesale !== null
      ? `the proposed ${benchmarks.ref} ${benchmarks.durationDays}-day cost corridor (HC ${hc.toLocaleString('en-PK')} → managed wholesale ${managedWholesale.toLocaleString('en-PK')} PKR)`
      : 'the proposed cost corridor'
  if (hc === null || managedWholesale === null) {
    return {
      status: 'indeterminate',
      basis: `estimated resource cost vs ${corridor}`,
      explanation: 'The HC or managed-wholesale column is blank in the source workbook; viability is indeterminate (RM-20).',
    }
  }
  if (cost > managedWholesale) {
    return {
      status: 'above-reference',
      basis: `estimated resource cost vs ${corridor}`,
      explanation: `Estimated resource cost exceeds the managed-wholesale reference by ${(cost - managedWholesale).toLocaleString('en-PK')} PKR — above the proposed corridor. The discrepancy is reported, not concealed (§6).`,
    }
  }
  if (cost > hc) {
    return {
      status: 'within-reference',
      basis: `estimated resource cost vs ${corridor}`,
      explanation: 'Estimated resource cost sits inside the proposed HC → managed-wholesale corridor.',
    }
  }
  return {
    status: 'below-reference',
    basis: `estimated resource cost vs ${corridor}`,
    explanation: 'Estimated resource cost comes in at or below the proposed hard-cost reference — verify the BOM is not under-scoped.',
  }
}

// ─── Platinum (§7) ──────────────────────────────────────────────────────────

/**
 * Program rows (PROG-*) are published in the program register, not the master
 * rate index. They are bridged here as rate sources only: equal bounds are a
 * declared point, true ranges stay range-only, blanks stay unresolved (RM-20).
 * A program option never becomes a MAP/MSRP/Peak acquisition benchmark, and
 * Platinum leader fees stay allocation/payout money, never crew cost (§7).
 */
function programAsEntry(catalog: CommercialCatalog, id: string): CatalogEntry | undefined {
  if (!id.startsWith('PROG-')) return undefined
  const program = catalog.programs.find((p) => p.id === id)
  if (!program) return undefined
  return {
    id: program.id,
    billingUnit: program.billingUnit,
    map: null,
    msrp: null,
    peak: null,
    rangeLow: program.priceLow,
    rangeHigh: program.priceHigh,
    rateExpression: null,
    dependencies: program.scope,
  } as unknown as CatalogEntry
}

function accountPlatinum(lines: CostLine[]): PlatinumAccounting | null {
  const platinumLines = lines.filter((l) => l.category === 'platinum')
  if (platinumLines.length === 0) return null
  const first = platinumLines[0]
  const usable = platinumLines.every(
    (l) => (l.rate.state === 'accepted' || l.rate.state === 'proposed-benchmark') && !l.rate.openEnded && l.rate.amount !== undefined,
  )
  if (!usable || first.rate.amount === undefined) return null
  const feePerDay = first.rate.amount
  const selectedDays = platinumLines.reduce((sum, l) => sum + (l.billableUnits ?? 0), 0)
  const totalFee = Math.round(feePerDay * selectedDays)
  const leaderAllocation = Math.round(totalFee * 0.95)
  return {
    catalogId: first.catalogId,
    selectedDays,
    feePerDay,
    totalFee,
    leaderAllocation,
    platformRetention: totalFee - leaderAllocation,
    allocationBasis:
      'PROG-PLAT terms: 95% of the fee is allocated to the attending leader; the retained 5% is the platform\'s. The allocation is a payout, distinct from package labor cost (§7).',
    lineIds: platinumLines.map((l) => l.id),
  }
}

// ─── Main entry point ───────────────────────────────────────────────────────

const harvestConflicts = (recipe: PackageRecipe, config: RecipeConfiguration): Set<string> => {
  const ids = new Set<string>()
  const harvest = (text: string): void => {
    for (const match of text.matchAll(/C-\d{2}/g)) ids.add(match[0])
  }
  for (const line of config.lines) for (const id of line.provenance.conflicts) ids.add(id)
  for (const value of Object.values(config.options)) if (typeof value === 'string') harvest(value)
  if (config.provisionalReason) harvest(config.provisionalReason)
  for (const note of recipe.eligibilityNotes) harvest(note)
  return ids
}

/**
 * Cost one validated configuration. Deterministic: the same catalog, recipe,
 * configuration and register always produce the same estimate. Every rate
 * passes through resolveRate (§3 policy); every extension is
 * rate × quantity × matching-unit count (C-18).
 */
export function costConfiguration(catalog: CommercialCatalog, input: CostingInput): ConfigurationCosting {
  const { recipe, configuration } = input
  const register = input.register ?? []
  const sessionNames = sessionNamesOf(recipe)
  const conflicts = harvestConflicts(recipe, configuration)

  const lines: CostLine[] = []
  const unresolvedInputs: UnresolvedInput[] = []
  const sources = new Set<string>(recipe.provenance.sources)
  const rulings = new Set<string>(recipe.provenance.rulings)
  const billingUnits = new Map<string, string>()

  configuration.lines.forEach((line, index) => {
    for (const s of line.provenance.sources) sources.add(s)
    for (const r of line.provenance.rulings) rulings.add(r)
    billingUnits.set(line.catalogId, line.billingUnit)

    // Benchmark corridors are references, never BOM resources (spec §5).
    if (line.catalogId.startsWith('PKG-')) {
      unresolvedInputs.push({
        kind: 'not-in-catalog',
        subject: line.catalogId,
        catalogId: line.catalogId,
        message: 'A PKG corridor row appears as a BOM line. Package benchmarks are comparison references only and are never consumed as a resource (spec §5).',
      })
      return
    }
    const entry = catalog.entryById.get(line.catalogId) ?? programAsEntry(catalog, line.catalogId)
    if (!entry) {
      unresolvedInputs.push({
        kind: 'not-in-catalog',
        subject: line.catalogId,
        catalogId: line.catalogId,
        message: `${line.catalogId} is not present in the catalog; no rate can be resolved without inventing one.`,
      })
      return
    }
    const scoped = lineSessionScope(line, sessionNames)
    const sessionAllocation =
      scoped.length > 0
        ? `pre-event session "${scoped.join('", "')}" — scheduled outside event coverage when its timing requires a distinct unit (R-034)`
        : null

    const { lines: costed } = costLine({
      line,
      index,
      entry,
      isSessionScoped: scoped.length > 0,
      sessionAllocation,
      register,
      totalDays: configuration.durationDays,
    })
    lines.push(...costed)

    for (const costedLine of costed) {
      if (costedLine.status === 'unresolved') {
        const reason = costedLine.rate.reason ?? 'no suitable rate'
        unresolvedInputs.push({
          kind: costedLine.rate.basis === 'unit mismatch' ? 'unit-mismatch' : 'rate',
          subject: `${costedLine.catalogId} — ${costedLine.label}`,
          catalogId: costedLine.catalogId,
          message: reason,
        })
      } else if (costedLine.status === 'range-only') {
        unresolvedInputs.push({
          kind: 'range-only',
          subject: `${costedLine.catalogId} — ${costedLine.label}`,
          catalogId: costedLine.catalogId,
          message:
            `Only a low–high benchmark range exists (${costedLine.rate.range?.low ?? 'blank'}–${costedLine.rate.range?.high ?? 'blank'} PKR); ` +
            'no point rate is declared, so the line is not extended (RM-03).',
        })
      } else if (costedLine.status === 'open-ended') {
        unresolvedInputs.push({
          kind: 'open-ended',
          subject: `${costedLine.catalogId} — ${costedLine.label}`,
          catalogId: costedLine.catalogId,
          message:
            'The applicable benchmark is open-ended (RM-19): the number before "+" is indicative, never a rate or a cap, so no extension is computed.',
        })
      } else if (costedLine.status === 'house-service') {
        unresolvedInputs.push({
          kind: 'house-service',
          subject: `${costedLine.catalogId} — ${costedLine.label}`,
          catalogId: costedLine.catalogId,
          message: costedLine.rate.reason ?? 'House-service economics apply.',
        })
      }
    }
  })

  // Mandatory pre-event sessions must have explicit resource commitments (§6).
  for (const session of recipe.preEventSessions) {
    if (!session.mandatory) continue
    const signaled = Object.keys(configuration.options).some((k) =>
      /session|lifestyle|grwm/i.test(k),
    )
    const scopedLines = configuration.lines.some((l) => lineSessionScope(l, sessionNames).length > 0)
    if (!signaled && !scopedLines) {
      unresolvedInputs.push({
        kind: 'missing-session-assignment',
        subject: session.name,
        message: `Mandatory pre-event session "${session.name}" (${session.timing}) has no scheduled resource commitment in this configuration; it remains explicit and blocks a quotation (R-034, §6).`,
      })
    }
  }

  // Shared-shift consolidation (§3).
  const shared = applySharedShifts(input.sharedShifts ?? [], register, catalog.entryById, billingUnits)
  lines.push(...shared.adjustments)
  unresolvedInputs.push(...shared.unresolved)

  // Platinum accounting (§7) — payout split, kept out of the resource subtotal.
  const platinum = accountPlatinum(lines)

  // Subtotals.
  const resourceLines = lines.filter((l) => l.treatment === 'resource-cost')
  const subtotalRaw = resourceLines.reduce((sum, l) => sum + (l.extendedCost ?? 0), 0)
  const anyResourceUnresolved = resourceLines.some((l) => l.extendedCost === null)
  const resourceCostSubtotal = anyResourceUnresolved || resourceLines.length === 0 ? null : subtotalRaw
  const separatelyDefinedCosts: ConfigurationCosting['separatelyDefinedCosts'] = []
  if (platinum) {
    separatelyDefinedCosts.push({
      label: `Platinum leader allocation — 95% of ${platinum.totalFee.toLocaleString('en-PK')} PKR across ${platinum.selectedDays} selected day(s)`,
      amount: platinum.leaderAllocation,
      basis: platinum.allocationBasis,
    })
  }
  const totalEstimatedCost =
    resourceCostSubtotal === null
      ? null
      : resourceCostSubtotal + separatelyDefinedCosts.reduce((sum, c) => sum + c.amount, 0)

  // Completeness (§5): every declared BOM line that is a resource-cost line
  // must resolve for the estimate to count as costed.
  const requiredLines = resourceLines.length
  const resolvedLines = resourceLines.filter((l) => l.extendedCost !== null).length
  const completeness: CostCompleteness = {
    requiredLines,
    resolvedLines,
    status:
      requiredLines === 0
        ? 'uncosted'
        : resolvedLines === requiredLines
          ? 'costed'
          : resolvedLines === 0
            ? 'uncosted'
            : 'partially-costed',
  }
  const costComplete = completeness.status === 'costed'

  // Benchmarks, comparisons, viability (§5).
  const benchmarks = extractBenchmarks(catalog, configuration.benchmarkRef, configuration.durationDays, conflicts.has('C-17'))
  const comparisons = buildComparisons(benchmarks, resourceCostSubtotal, costComplete)
  const viability = assessViability(benchmarks, resourceCostSubtotal, costComplete)

  // Readiness (§6, §8): a conditional estimate is never a quote-ready one.
  if (configuration.provisional) {
    unresolvedInputs.push({
      kind: 'provisional-bom',
      subject: configuration.label ?? recipe.id,
      message: `Provisional configuration: ${configuration.provisionalReason ?? 'no reason recorded'} The estimate is conditional, not quote-ready (§6).`,
    })
  }
  const blockers = unresolvedInputs.map((u) => `${u.kind}: ${u.subject} — ${u.message}`)
  const estimateStatus: EstimateStatus =
    completeness.status === 'uncosted'
      ? 'no-reliable-estimate'
      : unresolvedInputs.length === 0 && !configuration.provisional
        ? 'estimate-complete'
        : 'conditional-estimate'

  const openConflicts = [...conflicts]
    .sort()
    .map((conflictId) => {
      const row = catalog.conflicts.find((c) => c.id === conflictId)
      return { conflictId, topic: row?.topic ?? null, status: row?.status ?? ('open' as const) }
    })
    .filter((c) => c.status === 'open')
    .map(({ conflictId, topic }) => ({ conflictId, topic }))

  return {
    recipeId: recipe.id,
    configurationLabel: configuration.label,
    configurationDurationDays: configuration.durationDays,
    benchmarkRef: configuration.benchmarkRef,
    lines,
    unresolvedInputs,
    resourceCostSubtotal,
    separatelyDefinedCosts,
    totalEstimatedCost,
    platinum,
    sharedShifts: shared.outcomes,
    benchmarks,
    comparisons,
    viability,
    completeness,
    estimateStatus,
    costingReady: estimateStatus === 'estimate-complete',
    blockers,
    provisional: configuration.provisional,
    sourceReferences: [...sources].sort(),
    governingRulings: [...rulings].sort(),
    openConflicts,
  }
}
