// Slice 4 — traceable rate resolution (Builder Authorization §3).
//
// Policy, in order:
//   1. An explicitly accepted rate for the selected resource, assignment and
//      unit. RM-17 keeps benchmark rate, studio-sourced rate, agreed actual
//      rate, source, effective date, assigned role, day and unit distinct —
//      the register below mirrors those fields. The register starts EMPTY:
//      RM-01 makes every workbook rate a proposed benchmark until accepted
//      terms are actually recorded.
//   2. Otherwise a compatible proposed sourcing benchmark, only where its
//      meaning and unit are defined. RM-03: MAP / MSRP / Peak are benchmark
//      columns (low / recommended-standard / upper-reference), not market
//      quotes; RM-09 bases the standard on MSRP, so MSRP is the default
//      column and MAP is the labeled floor fallback.
//   3. Otherwise an unresolved rate. RM-20: blank is not zero — quote by
//      specification.
//
// Hard constraints:
//   - MAP / MSRP / Peak are never resource acquisition costs. Tier-2 results
//     stay labeled 'proposed-benchmark'; §3.4 of the authorization.
//   - A blank never coerces to zero. An explicit zero survives only where a
//     ruling accepts it; an unruled zero is reported unresolved, not dropped.
//   - Open-ended '+' expressions preserve their openness (RM-19): the numeric
//     column carries the number before '+', and a resolution touching a
//     declared open-ended field is flagged — never a number-turned-cap.
//   - Unit matching is strict (C-18): a rate multiplies a quantity only under
//     its own billing unit.
//   - L5 is house-delivered capability (RM-08, R-006, C-08): house economics,
//     never a fabricated individual labor rate.
//   - Superseded rules (RUL-001's retired POST-SUR surcharges) are never a
//     cost basis.
//   - Qualification decides who CAN take an assignment; it never sets the
//     accepted rate of a particular person (§3).

import type { CatalogEntry, MoneyValue } from './schema'
import { L5_HOUSE_BILLING_UNIT } from './schema'
import { zeroMoneyDisposition } from './money'
import type { MoneyField } from './money'

// ─── Money-cell parsing ─────────────────────────────────────────────────────

export interface ParsedMoney {
  kind: 'empty' | 'zero' | 'number' | 'open-ended' | 'range' | 'text'
  raw: MoneyValue
  /** Point amount; for 'open-ended' this is the number before the '+'. */
  amount?: number
  low?: number
  high?: number
}

const PLAIN_NUMBER = /^\d+(?:\.\d+)?$/

/** Parse a catalog money cell without ever inventing a value. */
export function parseMoneyValue(raw: MoneyValue): ParsedMoney {
  if (raw === null) return { kind: 'empty', raw }
  if (typeof raw === 'number') return { kind: raw === 0 ? 'zero' : 'number', raw, amount: raw }
  const text = raw.replace(/,/g, '').replace(/PKR/gi, '').replace(/\s+/g, '')
  const open = /^(\d+(?:\.\d+)?)\+$/.exec(text)
  if (open) return { kind: 'open-ended', raw, amount: Number(open[1]) }
  const range = /^(\d+(?:\.\d+)?)[–—-](\d+(?:\.\d+)?)$/.exec(text)
  if (range) return { kind: 'range', raw, low: Number(range[1]), high: Number(range[2]) }
  if (PLAIN_NUMBER.test(text)) return { kind: 'number', raw, amount: Number(text) }
  return { kind: 'text', raw }
}

// ─── Unit matching (C-18) ───────────────────────────────────────────────────

const normalizeUnit = (u: string) => u.trim().toLowerCase().replace(/\s+/g, ' ')

export function unitsCompatible(a: string, b: string): boolean {
  return normalizeUnit(a) === normalizeUnit(b)
}

// ─── Accepted-rate register (RM-17; tier 1) ─────────────────────────────────

export interface AcceptedRateTerm {
  catalogId: string
  /** Unit the accepted amount is denominated in — matched strictly. */
  unit: string
  amount: number
  /** RM-17 keeps these two distinct from each other and from benchmarks. */
  kind: 'agreed-actual' | 'studio-sourced'
  source: string
  /** Assigned role, when the acceptance is role-specific. */
  role?: string
  /** Assigned function label, when the acceptance is function-specific. */
  functionLabel?: string
  /** Production day (1-based) when the acceptance is day-specific. */
  day?: number
  effectiveDate?: string
  note?: string
}

export type AcceptedRateRegister = AcceptedRateTerm[]

// ─── Resolution result ──────────────────────────────────────────────────────

export type RateState =
  | 'accepted' // tier 1 — explicitly accepted terms
  | 'proposed-benchmark' // tier 2 — labeled benchmark / declared point
  | 'range-only' // tier 2 data that cannot extend: low–high, no point
  | 'house-service' // L5 — defined house economics, not an individual rate
  | 'unresolved' // tier 3 — no suitable rate

export interface RateResolution {
  catalogId: string
  /** Which money field (or 'accepted-register') supplied the rate. */
  field: string
  /** Unit the resolved rate is denominated in. */
  unit: string
  state: RateState
  /** Point amount in PKR; present only for point-bearing states. */
  amount?: number
  /** True when the source expression is open-ended ('+', RM-19). */
  openEnded: boolean
  /** Labeled basis — what the amount claims to be, commercially. */
  basis: string
  /** Present for 'range-only'. */
  range?: { low: number | null; high: number | null }
  /** Why the rate is not usable; non-null for non-point states. */
  reason: string | null
  provenance: {
    rateDomain: string | null
    sourceBasis: string | null
    rateExpression: string | null
    rulingRefs: string[]
    supersededBy: string | null
  }
}

export interface RateRequest {
  entry: CatalogEntry
  /** The billing unit the costing line is denominated in (strict match). */
  unit: string
  /** Production day (1-based) for day-specific accepted terms. */
  day?: number
  /** Assigned role / function label for role-specific accepted terms. */
  role?: string
  register?: AcceptedRateRegister
  /** Tier-2 column preference. Default 'msrp' (RM-09 Rbase). */
  benchmark?: 'map' | 'msrp' | 'peak'
}

const BENCHMARK_FIELD: Record<'map' | 'msrp' | 'peak', MoneyField> = {
  map: 'map',
  msrp: 'msrp',
  peak: 'peak',
}

const BENCHMARK_ROLE: Record<'map' | 'msrp' | 'peak', string> = {
  map: 'low',
  msrp: 'recommended-standard',
  peak: 'upper-reference',
}

const provenanceOf = (entry: CatalogEntry): RateResolution['provenance'] => ({
  rateDomain: entry.rateDomain ?? null,
  sourceBasis: entry.sourceBasis ?? null,
  rateExpression: entry.rateExpression ?? null,
  rulingRefs: entry.rulingRefs ?? [],
  supersededBy: entry.supersededBy ?? null,
})

const unresolved = (
  entry: CatalogEntry,
  unit: string,
  basis: string,
  reason: string,
): RateResolution => ({
  catalogId: entry.id,
  field: 'none',
  unit,
  state: 'unresolved',
  openEnded: false,
  basis,
  reason,
  provenance: provenanceOf(entry),
})

const labelMatches = (termLabel: string | undefined, reqLabel: string | undefined) =>
  termLabel === undefined ||
  (reqLabel !== undefined && normalizeUnit(termLabel) === normalizeUnit(reqLabel))

const dayMatches = (termDay: number | undefined, reqDay: number | undefined) =>
  termDay === undefined || (reqDay !== undefined && termDay === reqDay)

/**
 * Resolve the applicable rate for one catalog row under one billing unit,
 * following the §3 order: accepted register → labeled benchmark → unresolved.
 */
export function resolveRate(req: RateRequest): RateResolution {
  const { entry } = req
  const unit = req.unit

  // 0. Superseded rules are never a cost basis (RUL-001).
  if (entry.ruleApplicability === 'superseded' || entry.status === 'superseded') {
    return unresolved(
      entry,
      unit,
      'superseded rule',
      `Row rule superseded by ${entry.supersededBy ?? 'a later ruling'} — a retired rule is not a cost basis. Use the operative replacement rows.`,
    )
  }

  // 1. Accepted terms — most specific match wins (day > role/function).
  const matching = (req.register ?? []).filter(
    (t) =>
      t.catalogId === entry.id &&
      unitsCompatible(t.unit, unit) &&
      dayMatches(t.day, req.day) &&
      labelMatches(t.role, req.role) &&
      labelMatches(t.functionLabel, req.role),
  )
  if (matching.length > 0) {
    const specificity = (t: AcceptedRateTerm) =>
      (t.day !== undefined ? 2 : 0) + (t.role !== undefined || t.functionLabel !== undefined ? 1 : 0)
    const best = [...matching].sort((a, b) => specificity(b) - specificity(a))[0]
    return {
      catalogId: entry.id,
      field: 'accepted-register',
      unit: best.unit,
      state: 'accepted',
      amount: best.amount,
      openEnded: false,
      basis: `accepted register — ${best.kind} (${best.source}${best.effectiveDate ? `, effective ${best.effectiveDate}` : ''})`,
      reason: null,
      provenance: provenanceOf(entry),
    }
  }

  // 2. House-delivered capability: defined economics, never an invented rate.
  if (entry.billingUnit === L5_HOUSE_BILLING_UNIT) {
    return {
      catalogId: entry.id,
      field: 'none',
      unit: entry.billingUnit,
      state: 'house-service',
      openEnded: false,
      basis: 'house-delivered capability',
      reason:
        'L5 is a house-delivered capability (RM-08, R-006, C-08): cost runs through house margin / package economics, not an individual labor rate. No generic L5 rate exists; zero is prohibited (R-006) and blank cells stay null (RM-20).',
      provenance: provenanceOf(entry),
    }
  }

  // 3. Unit mismatch blocks the benchmark tier (C-18).
  if (!unitsCompatible(unit, entry.billingUnit)) {
    return unresolved(
      entry,
      unit,
      'unit mismatch',
      `The costing line is denominated "${unit}" but row ${entry.id} is priced "${entry.billingUnit}" (C-18: a rate multiplies a quantity only under its own unit).`,
    )
  }

  // 4. Proposed sourcing benchmarks, in labeled order.
  const primary = req.benchmark ?? 'msrp'
  const order: Array<'map' | 'msrp' | 'peak'> =
    primary === 'msrp' ? ['msrp', 'map', 'peak'] : primary === 'map' ? ['map', 'msrp', 'peak'] : ['peak', 'msrp', 'map']
  for (const col of order) {
    const field = BENCHMARK_FIELD[col]
    const parsed = parseMoneyValue(entry[field])
    if ((parsed.kind === 'number' || parsed.kind === 'open-ended') && parsed.amount !== undefined) {
      if (parsed.amount === 0) {
        // Explicit zero: valid only where a ruling accepts it. An unruled or
        // prohibited zero is neither a rate nor a missing value — report it.
        const zd = zeroMoneyDisposition(entry.id, field)
        if (zd.disposition === 'accepted') {
          return {
            catalogId: entry.id,
            field,
            unit: entry.billingUnit,
            state: 'proposed-benchmark',
            amount: 0,
            openEnded: false,
            basis: `${col.toUpperCase()} benchmark — explicit zero, ruled accepted (${zd.basis})`,
            reason: null,
            provenance: provenanceOf(entry),
          }
        }
        continue
      }
      const declaredOpen = (entry.openEnded ?? []).some((o) => o.field === field)
      const fallback =
        col !== primary
          ? ` — ${primary.toUpperCase()} is blank; ${col.toUpperCase()} used as the labeled fallback`
          : ''
      return {
        catalogId: entry.id,
        field,
        unit: entry.billingUnit,
        state: 'proposed-benchmark',
        amount: parsed.amount,
        openEnded: parsed.kind === 'open-ended' || declaredOpen,
        basis: `${col.toUpperCase()} benchmark (RM-03: proposed ${BENCHMARK_ROLE[col]} — not an acquisition cost)${fallback}`,
        reason: null,
        provenance: provenanceOf(entry),
      }
    }
  }

  // 5. Range columns: a declared point resolves; a true range does not extend.
  const lowP = parseMoneyValue(entry.rangeLow)
  const highP = parseMoneyValue(entry.rangeHigh)
  const low = lowP.kind === 'number' || lowP.kind === 'open-ended' ? (lowP.amount ?? null) : null
  const high = highP.kind === 'number' || highP.kind === 'open-ended' ? (highP.amount ?? null) : null
  if (low !== null && high !== null && low === high) {
    return {
      catalogId: entry.id,
      field: 'rangeLow=rangeHigh',
      unit: entry.billingUnit,
      state: 'proposed-benchmark',
      amount: low,
      openEnded: false,
      basis: 'declared point (rangeLow = rangeHigh) — proposed, not an acquisition cost',
      reason: null,
      provenance: provenanceOf(entry),
    }
  }
  if (low !== null || high !== null) {
    return {
      catalogId: entry.id,
      field: 'rangeLow/rangeHigh',
      unit: entry.billingUnit,
      state: 'range-only',
      openEnded: false,
      basis: 'benchmark range only',
      range: { low, high },
      reason:
        'Only a low–high benchmark range exists; no point rate is declared, so the line cannot be extended (RM-03: ranges are not quotes). Declare a point benchmark or accept the range explicitly before costing.',
      provenance: provenanceOf(entry),
    }
  }

  // 6. Unresolved (RM-20).
  const hint = [entry.rateExpression, entry.dependencies].filter(Boolean).join(' ')
  return unresolved(
    entry,
    unit,
    'no rate',
    `No accepted rate and no numeric benchmark for ${entry.id} (RM-20: blank ≠ zero — quote by specification). ${hint}`.trim(),
  )
}

// ─── Shared-person shift consolidation (§3) ─────────────────────────────────

export interface SharedShiftMember {
  catalogId: string
  functionLabel: string
  unit: string
}

export interface SharedShiftGroup {
  personId: string
  day: number
  /** The single function charged for the shift: the highest-paid required one. */
  charged?: { catalogId: string; functionLabel: string; resolution: RateResolution }
  /** Compatible functions absorbed into the charged shift, never re-charged. */
  absorbed: Array<{ catalogId: string; functionLabel: string }>
  /** Members whose rate could not be resolved; they block a clean shift cost. */
  blocked: Array<{ catalogId: string; functionLabel: string; reason: string }>
}

/**
 * Consolidate one person's compatible functions within one shift: cost the
 * agreed highest-paid required function once; absorb the rest. Where any
 * required function's rate is unresolved, nothing is charged — the highest
 * paid function cannot be assumed to cost no more than a lower resolved one.
 * The caller supplies resolution so register context stays at the call site.
 */
export function consolidateSharedShift(
  groups: Array<{ personId: string; day: number; members: SharedShiftMember[] }>,
  resolve: (member: SharedShiftMember) => RateResolution,
): SharedShiftGroup[] {
  return groups.map((group) => {
    const blocked: SharedShiftGroup['blocked'] = []
    const resolvable: Array<{ member: SharedShiftMember; resolution: RateResolution }> = []
    for (const member of group.members) {
      const resolution = resolve(member)
      if (resolution.state === 'accepted' || resolution.state === 'proposed-benchmark') {
        resolvable.push({ member, resolution })
      } else {
        blocked.push({ catalogId: member.catalogId, functionLabel: member.functionLabel, reason: resolution.reason ?? resolution.basis })
      }
    }
    if (blocked.length > 0) {
      return { personId: group.personId, day: group.day, absorbed: [], blocked }
    }
    resolvable.sort((a, b) => (b.resolution.amount ?? 0) - (a.resolution.amount ?? 0))
    const [top, ...rest] = resolvable
    return {
      personId: group.personId,
      day: group.day,
      charged: { catalogId: top.member.catalogId, functionLabel: top.member.functionLabel, resolution: top.resolution },
      absorbed: rest.map((r) => ({ catalogId: r.member.catalogId, functionLabel: r.member.functionLabel })),
      blocked: [],
    }
  })
}
