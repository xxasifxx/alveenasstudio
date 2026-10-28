// Money semantics (semantic correction A): unknown (null) versus explicit zero.
// RM-20: a blank means unknown and is never coerced to zero. It does not
// follow that every explicitly sourced numeric zero is invalid: a zero is a
// number. These helpers keep `null` and `0` distinct through ingestion,
// recipe resolution and serialization. Zero-valued money cells are flagged
// for review when their meaning is uncertain, and rejected only where a
// specific source rule prohibits zero.

import type { CatalogEntry } from './schema'

/** The fifteen money cells carried by master-index rows. */
export const MONEY_FIELDS = [
  'map', 'msrp', 'peak',
  'oneDayHc', 'oneDayManagedWholesale', 'oneDayMap', 'oneDayMsrp', 'oneDayPeak',
  'threeDayHc', 'threeDayManagedWholesale', 'threeDayMap', 'threeDayMsrp', 'threeDayPeak',
  'rangeLow', 'rangeHigh',
] as const
export type MoneyField = (typeof MONEY_FIELDS)[number]

/** A non-fatal review flag. Issues stop the build; advisories do not. */
export interface CatalogAdvisory {
  scope: string
  message: string
}

/**
 * Register of ruled zero-money meanings and of domains where a specific
 * source rule prohibits zero outright. `id` is an exact catalog id or a
 * `PREFIX*SUFFIX` family pattern; `field` is an exact money field or '*'.
 * No zero in the current seed has a ruled meaning, so the register holds
 * prohibitions only.
 */
export interface ZeroMoneyRuling {
  id: string
  field: string
  disposition: 'accepted' | 'prohibited'
  basis: string
}

export const zeroMoneyRulings: ZeroMoneyRuling[] = [
  {
    id: 'LAB-*-L5',
    field: '*',
    disposition: 'prohibited',
    basis:
      'R-006 + RM-20 prohibit an individual L5 labor rate: the cells must remain null, and 0 is not null',
  },
]

export interface ZeroMoneyDisposition {
  disposition: 'accepted' | 'prohibited' | 'uncertain'
  /** The source-rule basis when the disposition is ruled; null when uncertain. */
  basis: string | null
}

export function zeroMoneyDisposition(id: string, field: string): ZeroMoneyDisposition {
  for (const r of zeroMoneyRulings) {
    if (r.field !== '*' && r.field !== field) continue
    if (r.id.includes('*')) {
      const star = r.id.indexOf('*')
      if (id.startsWith(r.id.slice(0, star)) && id.endsWith(r.id.slice(star + 1))) {
        return { disposition: r.disposition, basis: r.basis }
      }
    } else if (r.id === id) {
      return { disposition: r.disposition, basis: r.basis }
    }
  }
  return { disposition: 'uncertain', basis: null }
}

export interface ZeroMoneyFinding {
  id: string
  field: MoneyField
  disposition: 'accepted' | 'prohibited' | 'uncertain'
  basis: string | null
}

/** Classify every explicitly zero-valued money cell in the given rows. */
export function classifyZeroMoney(entries: CatalogEntry[]): ZeroMoneyFinding[] {
  const findings: ZeroMoneyFinding[] = []
  for (const entry of entries) {
    for (const field of MONEY_FIELDS) {
      if (entry[field] === 0) {
        const { disposition, basis } = zeroMoneyDisposition(entry.id, field)
        findings.push({ id: entry.id, field, disposition, basis })
      }
    }
  }
  return findings
}

/**
 * Guard for transforms of catalog rows (ruling merge, recipe resolution,
 * serialization round-trips): every money cell that is null before must
 * still be null after — a null must never become 0 or any other value.
 * Returns `id.field` violation descriptions; an empty array means preserved.
 */
export function moneyNullsPreserved(before: CatalogEntry[], after: CatalogEntry[]): string[] {
  const violations: string[] = []
  const afterById = new Map(after.map((e) => [e.id, e]))
  for (const b of before) {
    const a = afterById.get(b.id)
    if (!a) continue
    for (const field of MONEY_FIELDS) {
      if (b[field] === null && a[field] !== null) {
        violations.push(`${b.id}.${field} was null, became ${String(a[field])}`)
      }
    }
  }
  return violations
}
