import { z } from 'zod'
import {
  catalogEntrySchema,
  conflictSchema,
  laborMatrixSchema,
  equipmentDetailSchema,
  postDetailSchema,
  printDetailSchema,
  packageDetailSchema,
  programDetailSchema,
  ruleSchema,
  rateModelSchema,
  rulingSchema,
  sourceRefSchema,
  L5_HOUSE_BILLING_UNIT,
  type CatalogEntry,
  type ConflictRow,
  type EquipmentDetailRow,
  type LaborMatrixRow,
  type PackageDetailRow,
  type PostDetailRow,
  type PrintDetailRow,
  type ProgramDetailRow,
  type RateModelRow,
  type RuleRow,
  type SourceRefRow,
} from './schema'
import { applyRulings, gateOverrides, openEndedAnnotations, ruleApplicabilityOverrides, rulings } from './rulings'
import {
  MONEY_FIELDS,
  classifyZeroMoney,
  moneyNullsPreserved,
  zeroMoneyRulings,
  type CatalogAdvisory,
} from './money'
import {
  guildQualificationRoutes,
  guildRegistrationTiers,
  guildRosterCredits,
} from './guild'

import { masterIndexRows } from './data/master-index'
import { laborMatrixRows } from './data/labor-matrix'
import { equipmentDetailRows } from './data/equipment-detail'
import { postDetailRows } from './data/post-detail'
import { printDetailRows } from './data/print-detail'
import { packageDetailRows } from './data/package-detail'
import { programDetailRows } from './data/program-detail'
import { ruleRows } from './data/rules'
import { rateModelRows } from './data/rate-models'
import { conflictRows } from './data/conflicts'
import { sourceRefRows } from './data/source-register'

// Expected manifest counts from the workbook (Dignitas_Complete_Master_Rate_Card_
// Working_Benchmark.xlsx). Ingestion reports any discrepancy rather than dropping
// or inventing records.

export const EXPECTED_COUNTS = {
  master: 215,
  laborMatrix: 135,
  equipment: 30,
  post: 18,
  print: 10,
  packages: 9,
  programs: 13,
  rules: 40,
  rateModels: 20,
  conflicts: 18,
  sources: 10,
} as const

export interface CatalogIssue {
  scope: string
  message: string
}

export class CatalogValidationError extends Error {
  readonly issues: CatalogIssue[]
  constructor(issues: CatalogIssue[]) {
    super(
      `Commercial catalog validation failed with ${issues.length} issue(s):\n` +
        issues.map((i) => `  - [${i.scope}] ${i.message}`).join('\n'),
    )
    this.name = 'CatalogValidationError'
    this.issues = issues
  }
}

export interface CommercialCatalog {
  entries: CatalogEntry[]
  entryById: Map<string, CatalogEntry>
  laborMatrix: LaborMatrixRow[]
  equipment: EquipmentDetailRow[]
  post: PostDetailRow[]
  print: PrintDetailRow[]
  packages: PackageDetailRow[]
  programs: ProgramDetailRow[]
  rules: RuleRow[]
  rateModels: RateModelRow[]
  conflicts: ConflictRow[]
  sources: SourceRefRow[]
  counts: Record<keyof typeof EXPECTED_COUNTS, number>
  /** Non-fatal review flags (e.g. zero-valued money cells). */
  advisories: CatalogAdvisory[]
}

function collectParseIssues<T>(scope: string, rows: unknown[], schema: z.ZodType<T>, issues: CatalogIssue[]): T[] {
  const parsed: T[] = []
  for (let i = 0; i < rows.length; i++) {
    const result = schema.safeParse(rows[i])
    if (!result.success) {
      issues.push({ scope, message: `row ${i}: ${result.error.message}` })
    } else {
      parsed.push(result.data)
    }
  }
  return parsed
}

function assertUnique(scope: string, ids: string[], issues: CatalogIssue[]): void {
  const seen = new Set<string>()
  for (const id of ids) {
    if (seen.has(id)) issues.push({ scope, message: `duplicate id ${id}` })
    seen.add(id)
  }
}

function requireSameSet(scope: string, detailIds: string[], masterIds: Set<string>, issues: CatalogIssue[]): void {
  for (const id of detailIds) {
    if (!masterIds.has(id)) {
      issues.push({ scope, message: `id ${id} is not present in the master index` })
    }
  }
}

/**
 * Parse, validate and assemble the commercial catalog.
 * Throws CatalogValidationError listing every violation; it never silently
 * drops or invents records.
 */
export type InternalCosts = Record<string, Partial<Record<'oneDayHc' | 'oneDayManagedWholesale' | 'threeDayHc' | 'threeDayManagedWholesale', number>>>

// Public builds carry no hard-cost or wholesale figures. Internal tooling may
// pass them in from outside src/ so they never reach the browser bundle.
export function buildCatalog(options: { internalCosts?: InternalCosts } = {}): CommercialCatalog {
  const issues: CatalogIssue[] = []
  const advisories: CatalogAdvisory[] = []
  const withCosts = <T extends { id: string }>(rows: readonly T[]): T[] =>
    rows.map((r) => (options.internalCosts?.[r.id] ? { ...r, ...options.internalCosts[r.id] } : r))

  const entries = collectParseIssues('master-index', withCosts(masterIndexRows), catalogEntrySchema, issues)
  const laborMatrix = collectParseIssues('labor-matrix', laborMatrixRows, laborMatrixSchema, issues)
  const equipment = collectParseIssues('equipment-detail', equipmentDetailRows, equipmentDetailSchema, issues)
  const post = collectParseIssues('post-detail', postDetailRows, postDetailSchema, issues)
  const print = collectParseIssues('print-detail', printDetailRows, printDetailSchema, issues)
  const packages = collectParseIssues('package-detail', withCosts(packageDetailRows), packageDetailSchema, issues)
  const programs = collectParseIssues('program-detail', programDetailRows, programDetailSchema, issues)
  const rules = collectParseIssues('rules', ruleRows, ruleSchema, issues)
  const rateModels = collectParseIssues('rate-models', rateModelRows, rateModelSchema, issues)
  const conflicts = collectParseIssues('conflicts', conflictRows, conflictSchema, issues)
  const sources = collectParseIssues('source-register', sourceRefRows, sourceRefSchema, issues)
  const parsedRulings = rulingSchema.array().safeParse(rulings)
  if (!parsedRulings.success) {
    issues.push({ scope: 'rulings', message: parsedRulings.error.message })
  }

  // Manifest counts.
  const counts = {
    master: entries.length,
    laborMatrix: laborMatrix.length,
    equipment: equipment.length,
    post: post.length,
    print: print.length,
    packages: packages.length,
    programs: programs.length,
    rules: rules.length,
    rateModels: rateModels.length,
    conflicts: conflicts.length,
    sources: sources.length,
  }
  for (const key of Object.keys(EXPECTED_COUNTS) as Array<keyof typeof EXPECTED_COUNTS>) {
    if (counts[key] !== EXPECTED_COUNTS[key]) {
      issues.push({ scope: 'counts', message: `${key}: expected ${EXPECTED_COUNTS[key]} rows, ingested ${counts[key]}` })
    }
  }

  // Unique identifiers.
  assertUnique('master-index', entries.map((e) => e.id), issues)
  assertUnique('labor-matrix', laborMatrix.map((e) => e.id), issues)
  assertUnique('equipment-detail', equipment.map((e) => e.id), issues)
  assertUnique('post-detail', post.map((e) => e.id), issues)
  assertUnique('print-detail', print.map((e) => e.id), issues)
  assertUnique('package-detail', packages.map((e) => e.id), issues)
  assertUnique('program-detail', programs.map((e) => e.id), issues)
  assertUnique('rules', rules.map((e) => e.id), issues)
  assertUnique('rate-models', rateModels.map((e) => e.id), issues)
  assertUnique('conflicts', conflicts.map((e) => e.id), issues)
  assertUnique('source-register', sources.map((e) => e.id), issues)

  // Master/detail containment: the six domain detail sets partition the master.
  const masterIds = new Set(entries.map((e) => e.id))
  const domainParts: Array<{ scope: string; prefix: string; ids: string[]; expected: number }> = [
    { scope: 'labor-matrix', prefix: 'LAB-', ids: laborMatrix.map((e) => e.id), expected: EXPECTED_COUNTS.laborMatrix },
    { scope: 'equipment-detail', prefix: 'EQ-', ids: equipment.map((e) => e.id), expected: EXPECTED_COUNTS.equipment },
    { scope: 'post-detail', prefix: 'POST-', ids: post.map((e) => e.id), expected: EXPECTED_COUNTS.post },
    { scope: 'print-detail', prefix: 'PRN-', ids: print.map((e) => e.id), expected: EXPECTED_COUNTS.print },
    { scope: 'package-detail', prefix: 'PKG-', ids: packages.map((e) => e.id), expected: EXPECTED_COUNTS.packages },
    { scope: 'program-detail', prefix: 'PROG-', ids: programs.map((e) => e.id), expected: EXPECTED_COUNTS.programs },
  ]
  for (const part of domainParts) {
    requireSameSet(part.scope, part.ids, masterIds, issues)
    const masterWithPrefix = entries.filter((e) => e.id.startsWith(part.prefix))
    if (masterWithPrefix.length !== part.expected) {
      issues.push({
        scope: part.scope,
        message: `master holds ${masterWithPrefix.length} ${part.prefix}* ids, expected ${part.expected}`,
      })
    }
    if (part.ids.length !== masterWithPrefix.length) {
      issues.push({
        scope: part.scope,
        message: `detail sheet holds ${part.ids.length} rows but master holds ${masterWithPrefix.length} ${part.prefix}* ids`,
      })
    }
  }

  // Catalog laws (semantic correction A). `null` (blank, unknown) and numeric
  // 0 are distinct values. An explicit 0 is rejected only where a specific
  // source rule prohibits zero; otherwise it is flagged for review.
  for (const f of classifyZeroMoney(entries)) {
    if (f.disposition === 'prohibited') {
      issues.push({ scope: 'money-law', message: `${f.id}.${f.field} is 0; ${f.basis}` })
    } else if (f.disposition === 'uncertain') {
      advisories.push({
        scope: 'money-law-review',
        message: `${f.id}.${f.field} is an explicitly zero-valued money cell; its meaning is uncertain — review before costing (Slice 4). Blank cells remain null.`,
      })
    }
  }
  // The zero-money register must reference known rows or row families.
  for (const r of zeroMoneyRulings) {
    if (r.id.includes('*')) {
      const star = r.id.indexOf('*')
      const hits = entries.some(
        (e) => e.id.startsWith(r.id.slice(0, star)) && e.id.endsWith(r.id.slice(star + 1)),
      )
      if (!hits) {
        issues.push({ scope: 'money-law', message: `zero-money ruling pattern ${r.id} matches no catalog row` })
      }
    } else if (!entries.some((e) => e.id === r.id)) {
      issues.push({ scope: 'money-law', message: `zero-money ruling targets unknown id ${r.id}` })
    }
  }

  // L5 law: house-delivered capability, no individual labor rate.
  for (const entry of entries) {
    const isL5 = entry.id.endsWith('-L5')
    if (isL5) {
      if (entry.billingUnit !== L5_HOUSE_BILLING_UNIT) {
        issues.push({ scope: 'l5-law', message: `${entry.id} must carry the house billing unit marker` })
      }
      for (const field of MONEY_FIELDS) {
        if (entry[field] !== null) {
          issues.push({ scope: 'l5-law', message: `${entry.id}.${field} must be null (no individual L5 labor rate)` })
        }
      }
    } else if (entry.billingUnit === L5_HOUSE_BILLING_UNIT) {
      issues.push({ scope: 'l5-law', message: `${entry.id} is not an L5 row but carries the house billing unit marker` })
    }
  }
  const laborL1toL4 = entries.filter((e) => /^LAB-/.test(e.id) && !e.id.endsWith('-L5'))
  for (const entry of laborL1toL4) {
    if (typeof entry.map !== 'number') {
      issues.push({ scope: 'labor-law', message: `${entry.id} has no numeric MAP benchmark` })
    }
  }

  // Annotation targets must exist; open-ended fields must exist on the row.
  const entryById = new Map(entries.map((e) => [e.id, e]))
  for (const a of openEndedAnnotations) {
    const entry = entryById.get(a.id)
    if (!entry) {
      issues.push({ scope: 'open-ended', message: `annotation targets unknown id ${a.id}` })
      continue
    }
    for (const decl of a.openEnded) {
      if (!(decl.field in entry) || !(MONEY_FIELDS as readonly string[]).includes(decl.field)) {
        issues.push({ scope: 'open-ended', message: `${a.id}: annotation field ${decl.field} is not a money field` })
      }
    }
  }
  for (const g of gateOverrides) {
    if (!entryById.has(g.id)) {
      issues.push({ scope: 'rulings', message: `override targets unknown id ${g.id}` })
    }
  }
  for (const r of rulings) {
    for (const target of r.targets) {
      const known =
        entryById.has(target) ||
        target.startsWith('GUILD-') ||
        conflicts.some((c) => c.id === target)
      if (!known) {
        issues.push({ scope: 'rulings', message: `${r.id} targets unknown record ${target}` })
      }
    }
  }

  // Guild cross-references (RUL-004): registration tiers link to PROG-REG rows
  // and agree with the workbook benchmark amounts.
  const programById = new Map(programs.map((p) => [p.id, p]))
  for (const tier of guildRegistrationTiers) {
    const prog = programById.get(tier.catalogRef)
    if (!prog) {
      issues.push({ scope: 'guild', message: `${tier.id} references missing ${tier.catalogRef}` })
      continue
    }
    if (prog.priceLow !== tier.amount || prog.priceHigh !== tier.amount) {
      issues.push({
        scope: 'guild',
        message: `${tier.id} amount ${tier.amount} disagrees with ${tier.catalogRef} benchmark ${prog.priceLow}/${prog.priceHigh}`,
      })
    }
  }
  const expectedQualificationFees: Record<string, number> = {
    'GUILD-QUAL-SINGLE': 2000,
    'GUILD-QUAL-MULTI': 5000,
    'GUILD-QUAL-LEADER': 10000,
  }
  for (const route of guildQualificationRoutes) {
    const expected = expectedQualificationFees[route.id]
    if (route.fee !== expected) {
      issues.push({ scope: 'guild', message: `${route.id} fee ${route.fee} disagrees with the ruling schedule (${expected})` })
    }
  }
  if (guildRosterCredits.length !== 1) {
    issues.push({ scope: 'guild', message: `expected exactly one roster-credit mechanism, found ${guildRosterCredits.length}` })
  }

  // Effective entries carry ruling annotations (rule applicability, ruling
  // refs, open-ended declarations). Seed arrays remain verbatim.
  const effectiveEntries = entries.map(applyRulings)

  // Semantic correction B: value status and rule applicability are separate
  // dimensions. A value does not cease to be a proposed benchmark because the
  // rule consuming it was superseded; the supersession history must stay
  // traceable in both directions.
  const rulingsById = new Map(rulings.map((r) => [r.id, r]))
  for (const o of ruleApplicabilityOverrides) {
    if (!entryById.has(o.id)) {
      issues.push({ scope: 'rule-applicability', message: `override targets unknown id ${o.id}` })
    }
    if (!rulingsById.has(o.supersededBy)) {
      issues.push({ scope: 'rule-applicability', message: `${o.id}: supersededBy ${o.supersededBy} is not a recorded ruling` })
    }
  }
  for (const entry of effectiveEntries) {
    if (entry.ruleApplicability === 'superseded') {
      if (!entry.supersededBy) {
        issues.push({ scope: 'rule-applicability', message: `${entry.id} is rule-superseded without a supersededBy ruling` })
        continue
      }
      const ruling = rulingsById.get(entry.supersededBy)
      if (!ruling) {
        issues.push({ scope: 'rule-applicability', message: `${entry.id}: supersededBy ${entry.supersededBy} is not a recorded ruling` })
      } else if (!ruling.targets.includes(entry.id)) {
        issues.push({ scope: 'rule-applicability', message: `${entry.id}: ruling ${ruling.id} does not target it` })
      }
      if (!entry.rulingRefs.includes(entry.supersededBy)) {
        issues.push({ scope: 'rule-applicability', message: `${entry.id}: supersession history not preserved in rulingRefs` })
      }
      if (entry.status !== 'proposed-benchmark') {
        issues.push({
          scope: 'rule-applicability',
          message: `${entry.id}: a superseded rule must not change the value's benchmark status (found '${entry.status}')`,
        })
      }
    }
    if (entry.status === 'superseded' && entry.rulingRefs.length === 0) {
      // Value-level supersession is allowed only through a value-replacing
      // ruling and must stay traceable.
      issues.push({ scope: 'value-status', message: `${entry.id}: value status 'superseded' requires a ruling reference` })
    }
  }

  // Null preservation through ingestion (semantic correction A): the ruling
  // merge must not turn any blank (null) money cell into a number.
  for (const v of moneyNullsPreserved(entries, effectiveEntries)) {
    issues.push({ scope: 'money-law', message: `null not preserved through ingestion: ${v}` })
  }

  if (issues.length > 0) {
    throw new CatalogValidationError(issues)
  }

  return {
    entries: effectiveEntries,
    entryById: new Map(effectiveEntries.map((e) => [e.id, e])),
    laborMatrix,
    equipment,
    post,
    print,
    packages,
    programs,
    rules,
    rateModels,
    conflicts,
    sources,
    counts,
    advisories,
  }
}
