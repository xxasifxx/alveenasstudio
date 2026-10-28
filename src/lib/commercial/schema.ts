import { z } from 'zod'

// ─── Catalog laws (Slice 1) ─────────────────────────────────────────────────
// 1. Verbatim preservation. Every workbook cell is seeded as printed:
//      blank  → null   (unknown, never zero — RM-20)
//      number → PKR amount as printed
//      text   → preserved string (open-ended ranges, 'quoted',
//               house-service markers, notes) — never parsed into an
//               invented number.
// 2. Proposed benchmark. Every catalog row's VALUE defaults to status
//    'proposed-benchmark'. A value's status changes only when a ruling
//    replaces the value itself; workbook data is never silently edited or
//    deleted.
// 3. Open-ended. '+' means open-ended, not infinity (RM-19). Open-ended
//    values are declared per row via `openEnded` with their basis and are
//    never modeled as a number or a cap.
// 4. L5 is a house-delivered capability (R-006, C-08). No generic L5 labor
//    rate exists or may be invented: L5 labor rows carry null money cells
//    and the house-service billing-unit marker. A missing rate is unknown,
//    not zero.
// 5. Conflicts are preserved, never silently repaired. The conflict register
//    keeps every entry; per-row state stays 'open' unless the source or a
//    ruling declares otherwise.
// 6. Ineligible is not infinite (R-011); availability is not inclusion
//    (R-013). These are rule-layer semantics carried by rules.ts, not by
//    the price fields.
// 7. Null is unknown; zero is a number (semantic correction A). A blank
//    money cell stays null through ingestion, recipe resolution and
//    serialization — never coerced to 0. An explicitly sourced 0 is a
//    number: it is flagged for review when its meaning is uncertain and is
//    rejected only where a specific source rule prohibits zero (money.ts).
// 8. Value status is not rule applicability (semantic correction B). The
//    provenance status of a source value and the current applicability of
//    the commercial rule consuming it are separate dimensions. Retiring a
//    rule (e.g. RUL-001 retiring the POST-SUR percentage surcharges)
//    supersedes the RULE and leaves the printed values as historical
//    proposed benchmarks.

export const BENCHMARK_STATUSES = ['proposed-benchmark', 'superseded'] as const
export type BenchmarkStatus = (typeof BENCHMARK_STATUSES)[number]

/** Whether the commercial rule consuming a row's value(s) is currently
 * applicable. Superseding a rule never changes the value's benchmark status. */
export const RULE_APPLICABILITY = ['operative', 'superseded'] as const
export type RuleApplicability = (typeof RULE_APPLICABILITY)[number]

export const QUALIFICATION_LEVELS = ['L1', 'L2', 'L3', 'L4', 'L5'] as const
export type QualificationLevel = (typeof QUALIFICATION_LEVELS)[number]

/** A workbook price cell. null = blank in source (unknown); string = verbatim non-numeric cell. */
export const moneyValue = z.union([z.number(), z.string(), z.null()])
export type MoneyValue = z.infer<typeof moneyValue>

export const L5_HOUSE_BILLING_UNIT = 'House service/package, not labor shift'

const nullableString = z.string().nullable()

export const openEndedDeclarationSchema = z.object({
  /** Field name on the row, e.g. 'peak', 'oneDayPeak'. */
  field: z.string(),
  /** Why this value is open-ended, citing the source or rate-model rule. */
  basis: z.string(),
})
export type OpenEndedDeclaration = z.infer<typeof openEndedDeclarationSchema>

// ─── Master rate card (Sheet 2 — the canonical index, 215 rows) ────────────

export const catalogEntryIdPattern =
  /^(LAB-\d{2}-L[1-5]|EQ-(CAM|OPT|LGT|AUD|STB|DRN|DIT|FAC|LOG)-\d{2}|POST-(FIN|HR|SVC|SUR|UP|RULE)-\d{2}|PRN-\d{2}|PKG-\d{2}|PROG-(OOH|DIG|MEDIA|REG|PLAT)-\d{2})$/

export const catalogEntrySchema = z.object({
  id: z.string().regex(catalogEntryIdPattern),
  rateDomain: z.string(),
  vertical: nullableString,
  item: nullableString,
  qualificationLevel: nullableString,
  billingUnit: nullableString,
  map: moneyValue,
  msrp: moneyValue,
  peak: moneyValue,
  oneDayHc: moneyValue,
  oneDayManagedWholesale: moneyValue,
  oneDayMap: moneyValue,
  oneDayMsrp: moneyValue,
  oneDayPeak: moneyValue,
  threeDayHc: moneyValue,
  threeDayManagedWholesale: moneyValue,
  threeDayMap: moneyValue,
  threeDayMsrp: moneyValue,
  threeDayPeak: moneyValue,
  rangeLow: moneyValue,
  rangeHigh: moneyValue,
  rateExpression: nullableString,
  scope: nullableString,
  dependencies: nullableString,
  sourceBasis: nullableString,
  notes: nullableString,
  detailSheet: nullableString,
  openEnded: z.array(openEndedDeclarationSchema).default([]),
  status: z.enum(BENCHMARK_STATUSES).default('proposed-benchmark'),
  ruleApplicability: z.enum(RULE_APPLICABILITY).default('operative'),
  /** The ruling that superseded this row's rule, when ruleApplicability is 'superseded'. */
  supersededBy: z.string().nullable().default(null),
  rulingRefs: z.array(z.string()).default([]),
})
export type CatalogEntry = z.infer<typeof catalogEntrySchema>

// ─── Role & Level Matrix (Sheet 3 — one row per LAB entry, 135 rows) ───────

export const laborMatrixSchema = z.object({
  id: z.string().regex(/^LAB-\d{2}-L[1-5]$/),
  vertical: nullableString,
  roleFamily: nullableString,
  levelCode: nullableString,
  levelNumber: z.number().nullable(),
  levelName: nullableString,
  benchmarkRoleTitle: nullableString,
  billingUnit: nullableString,
  map: moneyValue,
  msrp: moneyValue,
  peak: moneyValue,
  peakQualifier: nullableString,
  capability: nullableString,
  authorityBoundary: nullableString,
  supervision: nullableString,
  evidence: nullableString,
  workflowDependencies: nullableString,
  sourceRoleAlias: nullableString,
  sourceBasis: nullableString,
  notes: nullableString,
})
export type LaborMatrixRow = z.infer<typeof laborMatrixSchema>

// ─── Domain detail sheets (Sheets 4–8) ─────────────────────────────────────

export const equipmentDetailSchema = z.object({
  id: z.string().regex(/^EQ-[A-Z]{3}-\d{2}$/),
  vertical: nullableString,
  kit: nullableString,
  examples: nullableString,
  billingUnit: nullableString,
  map: moneyValue,
  msrp: moneyValue,
  peak: moneyValue,
  rangeLow: moneyValue,
  rangeHigh: moneyValue,
  rateExpression: nullableString,
  operatorDependency: nullableString,
  tierEligibility: nullableString,
  sourceBasis: nullableString,
  notes: nullableString,
})
export type EquipmentDetailRow = z.infer<typeof equipmentDetailSchema>

export const postDetailSchema = z.object({
  id: z.string().regex(/^POST-(FIN|HR|SVC|SUR|UP|RULE)-\d{2}$/),
  rateType: nullableString,
  service: nullableString,
  unit: nullableString,
  /** Primary benchmark or delta; POST-SUR rows carry percent values here. */
  benchmark: moneyValue,
  msrp: moneyValue,
  peak: moneyValue,
  scope: nullableString,
  dependencies: nullableString,
  sourceBasis: nullableString,
  notes: nullableString,
})
export type PostDetailRow = z.infer<typeof postDetailSchema>

export const printDetailSchema = z.object({
  id: z.string().regex(/^PRN-\d{2}$/),
  product: nullableString,
  map: moneyValue,
  msrp: moneyValue,
  peak: moneyValue,
  unit: nullableString,
  specification: nullableString,
  dependencies: nullableString,
  sourceBasis: nullableString,
  notes: nullableString,
})
export type PrintDetailRow = z.infer<typeof printDetailSchema>

export const packageDetailSchema = z.object({
  id: z.string().regex(/^PKG-\d{2}$/),
  studioTier: nullableString,
  band: nullableString,
  oneDayHc: moneyValue,
  oneDayManagedWholesale: moneyValue,
  oneDayMap: moneyValue,
  oneDayMsrp: moneyValue,
  oneDayPeak: moneyValue,
  threeDayHc: moneyValue,
  threeDayManagedWholesale: moneyValue,
  threeDayMap: moneyValue,
  threeDayMsrp: moneyValue,
  threeDayPeak: moneyValue,
  minimumScopeBom: nullableString,
  eligibilityNotes: nullableString,
  sourceBasis: nullableString,
})
export type PackageDetailRow = z.infer<typeof packageDetailSchema>

export const programDetailSchema = z.object({
  id: z.string().regex(/^PROG-(OOH|DIG|MEDIA|REG|PLAT)-\d{2}$/),
  vertical: nullableString,
  option: nullableString,
  billingUnit: nullableString,
  priceLow: moneyValue,
  priceHigh: moneyValue,
  scope: nullableString,
  eligibility: nullableString,
  sourceBasis: nullableString,
  notes: nullableString,
})
export type ProgramDetailRow = z.infer<typeof programDetailSchema>

// ─── Rules, rate models, conflicts, source register (Sheets 9–12) ──────────

export const ruleSchema = z.object({
  id: z.string().regex(/^R-\d{3}$/),
  ruleType: nullableString,
  condition: nullableString,
  bindingDefinition: nullableString,
  consequence: nullableString,
  appliesTo: nullableString,
})
export type RuleRow = z.infer<typeof ruleSchema>

export const rateModelSchema = z.object({
  id: z.string().regex(/^RM-\d{2}$/),
  topic: nullableString,
  definitionOrValue: nullableString,
  operationalRule: nullableString,
  implementationNote: nullableString,
})
export type RateModelRow = z.infer<typeof rateModelSchema>

export const CONFLICT_STATUSES = ['open', 'resolved', 'provisional', 'superseded'] as const
export type ConflictStatus = (typeof CONFLICT_STATUSES)[number]

export const conflictSchema = z.object({
  id: z.string().regex(/^C-\d{2}$/),
  topic: nullableString,
  conflict: nullableString,
  treatment: nullableString,
  whyItMatters: nullableString,
  affectedSheet: nullableString,
  /** 'open' unless the source prose or a ruling declares otherwise. */
  status: z.enum(CONFLICT_STATUSES).default('open'),
  rulingRefs: z.array(z.string()).default([]),
})
export type ConflictRow = z.infer<typeof conflictSchema>

export const sourceRefSchema = z.object({
  id: z.string().regex(/^SRC-\d{2}$/),
  document: nullableString,
  contributes: nullableString,
  treatment: nullableString,
  caveat: nullableString,
  sourceType: nullableString,
})
export type SourceRefRow = z.infer<typeof sourceRefSchema>

// ─── Supersession rulings ──────────────────────────────────────────────────

export const RULING_ACTIONS = ['supersede', 'override-gate', 'articulate', 'establish-records'] as const
export type RulingAction = (typeof RULING_ACTIONS)[number]

export const rulingSchema = z.object({
  id: z.string().regex(/^RUL-\d{3}$/),
  title: z.string(),
  action: z.enum(RULING_ACTIONS),
  /** Catalog, conflict or guild record ids this ruling governs. */
  targets: z.array(z.string()),
  /** The governing instruction. Quoted text is verbatim from the plan. */
  ruling: z.string(),
  /** Traceability: where the ruling comes from. */
  source: z.string(),
  /** What the catalog build does in response. */
  effect: z.string(),
})
export type Ruling = z.infer<typeof rulingSchema>

// ─── Join Guild: distinct linked commercial records ────────────────────────

export const guildQualificationRouteSchema = z.object({
  id: z.string().regex(/^GUILD-QUAL-[A-Z]+$/),
  routeName: z.string(),
  fee: z.number(),
  currency: z.literal('PKR'),
  billingUnit: z.string(),
  source: z.string(),
  rulingRefs: z.array(z.string()).default([]),
})
export type GuildQualificationRoute = z.infer<typeof guildQualificationRouteSchema>

export const guildRegistrationTierSchema = z.object({
  id: z.string().regex(/^GUILD-REG-[A-Z]+$/),
  tier: z.string(),
  amount: z.number(),
  currency: z.literal('PKR'),
  /** The catalog entry carrying the workbook-side benchmark. */
  catalogRef: z.string().regex(/^PROG-REG-\d{2}$/),
  source: z.string(),
  rulingRefs: z.array(z.string()).default([]),
})
export type GuildRegistrationTier = z.infer<typeof guildRegistrationTierSchema>

export const guildRosterCreditSchema = z.object({
  id: z.string().regex(/^GUILD-CREDIT-[A-Z]+$/),
  mechanism: z.string(),
  fundedBy: z.string(),
  appliesTo: z.string(),
  accumulation: z.string(),
  isCashRefund: z.literal(false),
  isRecurringBookingCredit: z.literal(false),
  rulingRefs: z.array(z.string()).default([]),
})
export type GuildRosterCredit = z.infer<typeof guildRosterCreditSchema>
