import { z } from 'zod'
import { catalogEntryIdPattern } from './schema'

/**
 * Package recipes — Slice 2 (headless).
 *
 * Nine minimum configurations: studio objective (Budget / Standard /
 * Cinematic) × package band (Bronze / Silver / Gold). Each recipe is a
 * declarative minimum configuration — what the package requires, referencing
 * the shared resource and qualification catalog, independent of the retired
 * generic package-builder definitions — seeded with snapshot configurations
 * (the workbook's 1-day and 3-day snapshots).
 *
 * Configurations are snapshots, not an enumeration: the builder permits
 * arbitrarily many days, and coverage may be expressed per function instead
 * of per day (an Alveenas-style builder checks off functions, segregation and
 * subject/guest coverage focus rather than assigning resources to days). The
 * recipe layer must survive both shapes, so duration is any positive day
 * count and coverage options stay open-ended.
 *
 * Structural laws encoded here:
 * - Every resource line references a canonical catalog ID and carries
 *   provenance (sources, rules, conflicts, rulings).
 * - Headcount (quantity), scheduled resource-days (eventDays), rental days
 *   (rentalDays) and service units (serviceUnits) stay distinct. Costing in
 *   Slice 4 multiplies rate × quantity × duration only for the matching
 *   billing unit (C-18); nothing here computes money.
 * - A labor requirement is not proof of availability, and equipment inclusion
 *   does not supply its operator: operator-bearing equipment lines declare
 *   `requires` links to labor lines (R-013, R-015, R-016, R-018, R-019, R-028,
 *   R-029). The operative EQ-AUD-01 gate arrives via gateOverrides / RUL-002.
 * - Package benchmark corridors (PKG-0n) are referenced for comparison only,
 *   never consumed as a bill of materials (spec §5).
 */

// ---------------------------------------------------------------------------
// Vocabulary
// ---------------------------------------------------------------------------

export const PACKAGE_OBJECTIVES = ['budget', 'standard', 'cinematic'] as const
export const PACKAGE_BANDS = ['bronze', 'silver', 'gold'] as const
export const INCLUSION_MODES = ['included', 'optional', 'required-as-dependency'] as const

export type StudioObjective = (typeof PACKAGE_OBJECTIVES)[number]
export type PackageBand = (typeof PACKAGE_BANDS)[number]
export type InclusionMode = (typeof INCLUSION_MODES)[number]

export const studioObjectiveSchema = z.enum(PACKAGE_OBJECTIVES)
export const packageBandSchema = z.enum(PACKAGE_BANDS)
export const inclusionModeSchema = z.enum(INCLUSION_MODES)

const packageRefPattern = /^PKG-\d{2}$/
const recipeIdPattern = /^REC-(BUDGET|STANDARD|CINEMATIC)-(BRONZE|SILVER|GOLD)$/
const finishingBaselinePattern = /^POST-FIN-\d{2}$/
const sourceRefIdPattern = /^SRC-\d{2}$/
const ruleIdPattern = /^R-\d{3}$/
const conflictIdPattern = /^C-\d{2}$/
const rulingIdPattern = /^RUL-\d{3}$/

// ---------------------------------------------------------------------------
// Provenance
// ---------------------------------------------------------------------------

export const recipeProvenanceSchema = z.object({
  sources: z.array(z.string().regex(sourceRefIdPattern)).default([]),
  rules: z.array(z.string().regex(ruleIdPattern)).default([]),
  conflicts: z.array(z.string().regex(conflictIdPattern)).default([]),
  rulings: z.array(z.string().regex(rulingIdPattern)).default([]),
})

export type RecipeProvenance = z.infer<typeof recipeProvenanceSchema>

// ---------------------------------------------------------------------------
// Resource lines
// ---------------------------------------------------------------------------

export const recipeLineSchema = z
  .object({
    /** Canonical catalog ID — LAB-nn-Ln, EQ-nn-nn, POST-nn-nn, PRN-nn or
     *  PROG-nn-nn (catalogEntryIdPattern). */
    catalogId: z.string().regex(catalogEntryIdPattern),
    /** included = minimum scope; optional = offered upgrade / configurable;
     *  required-as-dependency = present only to satisfy another line's
     *  `requires`. */
    inclusion: inclusionModeSchema,
    /** Labor lines only: craft family, verbatim from the labor matrix
     *  roleFamily. */
    craft: z.string().min(1).optional(),
    /** Headcount — how many of this resource. Distinct from every duration
     *  field below. */
    quantity: z.number().int().positive(),
    /** Billing unit, verbatim from the catalog row. */
    billingUnit: z.string().min(1),
    /** Labor: scheduled shift-days per head. */
    eventDays: z.number().int().positive().optional(),
    /** Equipment: rental days per unit. */
    rentalDays: z.number().int().positive().optional(),
    /** Post / print / program services: count of the service unit. */
    serviceUnits: z.number().int().positive().optional(),
    /** Functions this line is scoped to (e.g. ['Baraat']); empty = the whole
     *  configuration. */
    functions: z.array(z.string().min(1)).default([]),
    /** Catalog IDs of lines that must be present when this line is included —
     *  operator pairing, kit prerequisites. A declared requirement is not
     *  proof of availability; availability is resolved by the eligibility
     *  engine, not here. */
    requires: z.array(z.string().regex(catalogEntryIdPattern)).default([]),
    /** Verbatim operatorDependency / tierEligibility text from the equipment
     *  row, kept for traceability. */
    dependencyNote: z.string().min(1).optional(),
    provenance: recipeProvenanceSchema,
  })
  .superRefine((line, ctx) => {
    const isLabor = line.catalogId.startsWith('LAB-')
    const isEquipment = line.catalogId.startsWith('EQ-')
    if (isLabor) {
      if (!line.craft) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['craft'],
          message: `${line.catalogId}: labor lines must carry the craft family (roleFamily verbatim).`,
        })
      }
      if (!line.eventDays) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['eventDays'],
          message: `${line.catalogId}: labor lines must declare scheduled resource-days (eventDays).`,
        })
      }
      if (line.rentalDays !== undefined || line.serviceUnits !== undefined) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['eventDays'],
          message: `${line.catalogId}: labor lines use eventDays only — keep shift-days distinct from rental days and service units.`,
        })
      }
      return
    }
    if (isEquipment) {
      if (line.eventDays !== undefined) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['rentalDays'],
          message: `${line.catalogId}: equipment uses rentalDays (or serviceUnits for trip/route units), not eventDays.`,
        })
      }
      if (line.rentalDays === undefined && line.serviceUnits === undefined) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['rentalDays'],
          message: `${line.catalogId}: equipment must declare rentalDays, or serviceUnits when the billing unit counts trips/routes.`,
        })
      }
      return
    }
    if (line.eventDays !== undefined || line.rentalDays !== undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['serviceUnits'],
        message: `${line.catalogId}: service lines use serviceUnits only.`,
      })
    }
    if (line.serviceUnits === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['serviceUnits'],
        message: `${line.catalogId}: service lines must declare serviceUnits.`,
      })
    }
  })

export type RecipeLine = z.infer<typeof recipeLineSchema>

// ---------------------------------------------------------------------------
// Pre-event sessions
// ---------------------------------------------------------------------------

export const preEventSessionSchema = z.object({
  name: z.string().min(1),
  /** When it must happen, in plain scheduling language. */
  timing: z.string().min(1),
  mandatory: z.boolean(),
  provenance: recipeProvenanceSchema,
})

export type PreEventSession = z.infer<typeof preEventSessionSchema>

// ---------------------------------------------------------------------------
// Snapshot configurations
// ---------------------------------------------------------------------------

/** Any positive day count — snapshots, not an enumeration. */
export const durationDaysSchema = z.number().int().positive()

export const recipeConfigurationSchema = z
  .object({
    /** Display label for the snapshot (e.g. '1-day snapshot'). */
    label: z.string().min(1).optional(),
    /** Any positive day count — snapshots, not an enumeration. */
    durationDays: durationDaysSchema,
    /** Matching package benchmark corridor (PKG-0n). Reference only — the
     *  corridor is never consumed as a BOM (spec §5). */
    benchmarkRef: z.string().regex(packageRefPattern),
    /** Functions this snapshot covers (e.g. Mehndi, Baraat, Nikah, Walima).
     *  Coverage can be expressed per function rather than per day. */
    functions: z.array(z.string().min(1)).default([]),
    /** Open builder-defined switches (e.g. segregated events, subject focus
     *  vs guest-reaction coverage). Keys are builder vocabulary, not schema
     *  vocabulary — builders differ and this bag must absorb that. */
    options: z.record(z.union([z.string(), z.boolean(), z.number()])).default({}),
    lines: z.array(recipeLineSchema).min(1),
    /** Scheduling requirements that apply to this snapshot (e.g. R-030's
     *  three-day commercial eligibility gate on Standard Gold). */
    schedulingRequirements: z.array(z.string().min(1)).default([]),
    provisional: z.boolean().default(false),
    provisionalReason: z.string().min(1).optional(),
  })
  .superRefine((configuration, ctx) => {
    if (configuration.provisional && !configuration.provisionalReason) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['provisionalReason'],
        message: 'Provisional configurations must state why (unresolved conflict or Slice 4 dependency).',
      })
    }
  })

export type RecipeConfiguration = z.infer<typeof recipeConfigurationSchema>

// ---------------------------------------------------------------------------
// Recipe (one objective × band)
// ---------------------------------------------------------------------------

export const packageRecipeSchema = z
  .object({
    id: z.string().regex(recipeIdPattern),
    objective: studioObjectiveSchema,
    band: packageBandSchema,
    /** Matching catalog package row (studio tier × band), cross-checked by the
     *  verify gate. */
    packageRef: z.string().regex(packageRefPattern),
    title: z.string().min(1),
    /** Required deliverables in review language; canonical catalog refs live
     *  in the variant lines. */
    deliverables: z.array(z.string().min(1)).default([]),
    finishingBaseline: z.string().regex(finishingBaselinePattern),
    /** Snapshot configurations (workbook seeds: 1-day and 3-day). Builders
     *  may derive any number of additional configurations from a recipe. */
    configurations: z.array(recipeConfigurationSchema).min(1),
    preEventSessions: z.array(preEventSessionSchema).default([]),
    /** Hard locks, exclusions and eligibility gates (R-022…R-025, R-030…). */
    eligibilityNotes: z.array(z.string().min(1)).default([]),
    provenance: recipeProvenanceSchema,
  })
  .superRefine((recipe, ctx) => {
    const [, idObjective, idBand] = recipe.id.split('-')
    if (idObjective.toLowerCase() !== recipe.objective || idBand.toLowerCase() !== recipe.band) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['id'],
        message: 'Recipe id segments must match objective and band.',
      })
    }
    const durations = recipe.configurations.map((configuration) => configuration.durationDays)
    if (new Set(durations).size !== durations.length) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['configurations'],
        message: 'Configuration durations must be unique within a recipe.',
      })
    }
  })

export type PackageRecipe = z.infer<typeof packageRecipeSchema>

// ---------------------------------------------------------------------------
// Data — Budget recipes (REC-BUDGET-BRONZE / SILVER / GOLD).
//
// Snapshots seed the builder with the workbook's 1-day and 3-day corridors
// (SRC-07 package BOMs; SRC-08 Budget rate card; SRC-09 package matrix). A
// snapshot fixes concrete numbers for one duration; the schema accepts any
// positive duration and function- or option-scoped coverage, so snapshots are
// seeds to generalize from — never an enumeration of what is allowed.
// No money appears here: PKG corridors are benchmark references only, and
// costing belongs to Slice 4 under C-18 unit matching.
// ---------------------------------------------------------------------------

/** Scheduling requirements shared by every Budget snapshot. */
const shiftScheduling: string[] = [
  'Per R-001, every labor line is booked per standard shift of five active hours, portal-to-portal.',
  'Snapshots are not an enumeration: each covered day is a separate standard-shift engagement, and costing follows C-18 unit matching.',
]

const budgetBronzeSnapshot = (durationDays: number): RecipeConfiguration => ({
  label: `${durationDays}-day snapshot — PKG-01 corridor`,
  durationDays,
  benchmarkRef: 'PKG-01',
  functions: [],
  options: {},
  schedulingRequirements: shiftScheduling,
  provisional: false,
  lines: [
    {
      // R-014: "Budget Bronze requires a Level 2 operator; do not use a
      // Level 1 solo operator just because the package is small."
      catalogId: 'LAB-01-L2',
      craft: 'Event & General Photography',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Solo hybrid operator; source alias "Associate General Photographer".',
      provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-CAM-02',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-01-L2'],
      dependencyNote: 'Operator and lenses are separate unless included.',
      provenance: { sources: ['SRC-03'], rules: ['R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-OPT-01',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Budget baseline kit where included; actual item list must be stated.',
      provenance: { sources: ['SRC-03'], rules: ['R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-LGT-01',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'V860III flash as specified by the Budget baseline (R-014).',
      provenance: { sources: ['SRC-03'], rules: ['R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'POST-FIN-01',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per production package',
      serviceUnits: 1,
      functions: [],
      requires: [],
      dependencyNote: 'Budget finishing baseline; digital-only physical delivery (PKG-01 BOM).',
      provenance: { sources: ['SRC-04', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
    },
  ],
})

const budgetSilverSnapshot = (durationDays: number): RecipeConfiguration => ({
  label: `${durationDays}-day snapshot — PKG-02 corridor`,
  durationDays,
  benchmarkRef: 'PKG-02',
  functions: [],
  // R-018 / C-02: drone inclusion and duration stay separately configurable.
  options: { introductoryDrone: 'configurable' },
  schedulingRequirements: shiftScheduling,
  provisional: false,
  lines: [
    {
      catalogId: 'LAB-01-L2',
      craft: 'Event & General Photography',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Source alias "Associate General Photographer" (R-014 baseline crew).',
      provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'LAB-04-L1',
      craft: 'Video Capture / Camera Operation',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Source alias "Junior Video Operator" (R-014 baseline crew).',
      provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'LAB-08-L1',
      craft: 'Production Assistance / Runner / Grip Support',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Source alias "Junior Runner / Grip" (R-014 baseline crew).',
      provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-CAM-02',
      inclusion: 'included',
      quantity: 2,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-01-L2', 'LAB-04-L1'],
      dependencyNote: 'One modern-hybrid body per camera operator; operator and lenses are separate unless included.',
      provenance: { sources: ['SRC-03'], rules: ['R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-OPT-01',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Budget baseline kit where included; actual item list must be stated.',
      provenance: { sources: ['SRC-03'], rules: ['R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-LGT-01',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'V860III flash as specified by the Budget baseline (R-014).',
      provenance: { sources: ['SRC-03'], rules: ['R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'PRN-01',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per album',
      serviceUnits: 1,
      functions: [],
      requires: [],
      dependencyNote: 'Basic hard album (PKG-02 BOM).',
      provenance: { sources: ['SRC-05', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'POST-FIN-01',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per production package',
      serviceUnits: 1,
      functions: [],
      requires: [],
      dependencyNote: 'Budget finishing baseline (PKG-02 BOM).',
      provenance: { sources: ['SRC-04', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-DRN-01',
      inclusion: 'optional',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-07-L3'],
      dependencyNote: 'Commercial/Intro Drone Operator is separate and required.',
      provenance: { sources: ['SRC-03'], rules: ['R-018'], conflicts: ['C-02'], rulings: [] },
    },
    {
      catalogId: 'LAB-07-L3',
      craft: 'Drone / Aerial Operations',
      inclusion: 'required-as-dependency',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Required when the Commercial Drone Kit line is exercised; source alias "Commercial / Intro Drone Operator". Inclusion and duration stay separately configurable until C-02 resolves.',
      provenance: { sources: ['SRC-02'], rules: ['R-018'], conflicts: ['C-02'], rulings: [] },
    },
  ],
})

const budgetGoldSnapshot = (durationDays: number): RecipeConfiguration => ({
  label: `${durationDays}-day snapshot — PKG-03 corridor`,
  durationDays,
  benchmarkRef: 'PKG-03',
  functions: [],
  options: { introductoryDrone: 'configurable' },
  schedulingRequirements: shiftScheduling,
  provisional: true,
  provisionalReason:
    'C-03: exact crew counts and intro-drone duration/inclusion are unresolved in the source; the counts below are a working minimum, preserved as unresolved rather than silently repaired.',
  lines: [
    {
      catalogId: 'LAB-01-L2',
      craft: 'Event & General Photography',
      inclusion: 'included',
      quantity: 2,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Extended small-team production: base + additional photographers; exact counts unresolved (C-03).',
      provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-014'], conflicts: ['C-03'], rulings: [] },
    },
    {
      catalogId: 'LAB-04-L1',
      craft: 'Video Capture / Camera Operation',
      inclusion: 'included',
      quantity: 2,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Base + additional video operators; exact counts unresolved (C-03).',
      provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-014'], conflicts: ['C-03'], rulings: [] },
    },
    {
      catalogId: 'LAB-08-L1',
      craft: 'Production Assistance / Runner / Grip Support',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Source alias "Junior Runner / Grip" (R-014 baseline crew).',
      provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'LAB-09-L2',
      craft: 'Lighting Operations / Lighting Grip',
      inclusion: 'required-as-dependency',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Active Lighting Grip is the required operator gate for the Godox Mobile Strobe Kit (R-015).',
      provenance: { sources: ['SRC-02'], rules: ['R-015'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-CAM-02',
      inclusion: 'included',
      quantity: 4,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-01-L2', 'LAB-04-L1'],
      dependencyNote: 'One modern-hybrid body per camera operator; body count scales with the unresolved crew counts (C-03).',
      provenance: { sources: ['SRC-03'], rules: ['R-014'], conflicts: ['C-03'], rulings: [] },
    },
    {
      catalogId: 'EQ-OPT-01',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Budget baseline kit where included; actual item list must be stated.',
      provenance: { sources: ['SRC-03'], rules: ['R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-OPT-02',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'BOM "Standard Pro Zoom" (Professional Standard Zoom). Explicitly permitted in Budget Gold; package inclusion is still separate.',
      provenance: { sources: ['SRC-03', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-LGT-01',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'V860III flash as specified by the Budget baseline (R-014).',
      provenance: { sources: ['SRC-03'], rules: ['R-014'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-LGT-02',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-09-L2'],
      dependencyNote: 'Active Lighting Grip required for the kit; portrait specialist required when the brief promises directed specialist portraits.',
      provenance: { sources: ['SRC-03'], rules: ['R-015'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-DRN-01',
      inclusion: 'optional',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-07-L3'],
      dependencyNote: 'Commercial/Intro Drone Operator is separate and required. Intro-drone duration/inclusion unresolved (C-03).',
      provenance: { sources: ['SRC-03'], rules: ['R-018'], conflicts: ['C-03'], rulings: [] },
    },
    {
      catalogId: 'LAB-07-L3',
      craft: 'Drone / Aerial Operations',
      inclusion: 'required-as-dependency',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Paired operator for the Commercial Drone Kit line; intro-drone inclusion/duration unresolved (C-03).',
      provenance: { sources: ['SRC-02'], rules: ['R-018'], conflicts: ['C-03'], rulings: [] },
    },
    {
      catalogId: 'EQ-OPT-03',
      inclusion: 'optional',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-02-L4'],
      dependencyNote: 'Lead Portrait Specialist for specialist portrait primes / designated portrait work. Budget only through the applicable specialist exception.',
      provenance: { sources: ['SRC-03'], rules: ['R-016'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'LAB-02-L4',
      craft: 'Portrait / Bridal / Couple Photography',
      inclusion: 'required-as-dependency',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Required when specialist portrait primes / directed specialist portraits are promised (R-016); source alias "Lead Portrait Specialist".',
      provenance: { sources: ['SRC-02'], rules: ['R-016'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'POST-FIN-01',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per production package',
      serviceUnits: 1,
      functions: [],
      requires: [],
      dependencyNote: 'Budget finishing baseline (PKG-03 BOM).',
      provenance: { sources: ['SRC-04', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
    },
  ],
})

export const budgetRecipes: PackageRecipe[] = [
  {
    id: 'REC-BUDGET-BRONZE',
    objective: 'budget',
    band: 'bronze',
    packageRef: 'PKG-01',
    title: 'Budget Bronze',
    deliverables: [
      'Solo hybrid coverage',
      'Level 2+ operator',
      'Digital-only physical delivery',
      'Budget finishing baseline (POST-FIN-01)',
    ],
    finishingBaseline: 'POST-FIN-01',
    configurations: [budgetBronzeSnapshot(1), budgetBronzeSnapshot(3)],
    preEventSessions: [],
    eligibilityNotes: [
      'Do not assign a Level 1 solo operator.',
      'Source says hard-cost floor and package price corridor are proposed benchmarks.',
    ],
    provenance: { sources: ['SRC-07', 'SRC-08', 'SRC-09'], rules: ['R-014'], conflicts: [], rulings: [] },
  },
  {
    id: 'REC-BUDGET-SILVER',
    objective: 'budget',
    band: 'silver',
    packageRef: 'PKG-02',
    title: 'Budget Silver',
    deliverables: [
      'Associate General Photographer',
      'Junior Video Operator',
      'Junior Runner / Grip',
      'Basic hard album (PRN-01)',
    ],
    finishingBaseline: 'POST-FIN-01',
    configurations: [budgetSilverSnapshot(1), budgetSilverSnapshot(3)],
    preEventSessions: [],
    eligibilityNotes: [
      'Drone must remain configurable pending resolution: source package description includes it in some places, access matrix treats it as optional paired operator/kit.',
      'R-020: Budget Silver to Standard finishing (+PKR 21,650 in the current proposed schedule) requires a Pro Hybrid 4K/10-bit body (EQ-CAM-03) and a Lead Cinema Gimbal Operator (LAB-06-L4). This is finishing-only, not automatic tier migration.',
      'R-021: Budget Silver to Cinematic finishing (+PKR 51,450 in the current proposed schedule) requires a Pro Hybrid body, DIT labor and a same-day teaser; kit remains separately priced where used.',
    ],
    provenance: { sources: ['SRC-07', 'SRC-08', 'SRC-09'], rules: ['R-014', 'R-018', 'R-020', 'R-021'], conflicts: ['C-02'], rulings: [] },
  },
  {
    id: 'REC-BUDGET-GOLD',
    objective: 'budget',
    band: 'gold',
    packageRef: 'PKG-03',
    title: 'Budget Gold',
    deliverables: [
      'Extended small-team production',
      'Additional photographers and video operators',
      'Active lighting grip',
      'Standard Pro Zoom (EQ-OPT-02)',
      'Godox Mobile Strobe Kit (EQ-LGT-02)',
    ],
    finishingBaseline: 'POST-FIN-01',
    configurations: [budgetGoldSnapshot(1), budgetGoldSnapshot(3)],
    preEventSessions: [],
    eligibilityNotes: [
      'Exact crew counts and intro-drone duration/inclusion unresolved.',
      'Strobe kit needs Active Lighting Grip; specialist portrait work has separate role gate.',
    ],
    provenance: { sources: ['SRC-07', 'SRC-08', 'SRC-09'], rules: ['R-014', 'R-015', 'R-016', 'R-018'], conflicts: ['C-03'], rulings: [] },
  },
]

// ---------------------------------------------------------------------------
// Data — Standard recipes (REC-STANDARD-BRONZE / SILVER / GOLD).
//
// Snapshots seed the builder with the workbook's 1-day and 3-day corridors
// (SRC-07 package BOMs; SRC-08 Studio rate card; SRC-09 package matrix). The
// Standard crew is defined by R-027 and bounded by the R-026 junior ratio;
// Silver is the Bronze foundation plus specialist lenses, Pro Hybrid bodies
// and the configurable second photographer / commercial drone; Gold carries
// the R-028 Senior Key Grip/DOP conditions, the C-04 configuration conflict
// (video-operator count; three-day commercial drone) preserved as unresolved,
// and the R-030 three-day commercial eligibility gate for Cinematic resources.
// No money appears here: PKG corridors are benchmark references only, and
// costing belongs to Slice 4 under C-18 unit matching.
// ---------------------------------------------------------------------------

/** R-030 adds a three-day commercial eligibility gate on Standard Gold. */
const standardGoldScheduling: string[] = [
  ...shiftScheduling,
  'R-030: access to designated Cinematic resources requires the base booking to meet Standard Gold three-day scope at proposed MAP PKR 295,000 — a commercial eligibility gate, not a general price multiplier.',
]

/** PKG-05 BOM: "Enhanced production using Standard Bronze foundation" — the
 *  shared crew and delivery lines every Standard package starts from. */
const standardFoundationLines = (durationDays: number): RecipeLine[] => [
  {
    catalogId: 'LAB-01-L2',
    craft: 'Event & General Photography',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per standard shift',
    eventDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: 'Dedicated photo operator; source alias "Associate General Photographer" (R-027 core role: associate photographer second-shooter).',
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-027'], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'LAB-04-L1',
    craft: 'Video Capture / Camera Operation',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per standard shift',
    eventDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: 'Dedicated video operator; source alias "Junior Video Operator" (R-027 core role: B-cam). Subject to the R-026 junior ratio.',
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-026', 'R-027'], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'LAB-08-L1',
    craft: 'Production Assistance / Runner / Grip Support',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per standard shift',
    eventDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: 'Source alias "Junior Runner / Grip" (R-027 core role: Junior Runner/Grip support). Subject to the R-026 junior ratio.',
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-026', 'R-027'], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'LAB-02-L4',
    craft: 'Portrait / Bridal / Couple Photography',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per standard shift',
    eventDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: 'Portrait specialist named in the Standard BOM; source alias "Lead Portrait Specialist" (R-027 core role).',
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-027'], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'LAB-06-L4',
    craft: 'Gimbal / Stabilized Camera Operation',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per standard shift',
    eventDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: 'Gimbal coverage named in the Standard BOM; source alias "Lead Cinema Gimbal Operator" (R-027 core role). Equipment and operator labour are separate.',
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-027'], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'EQ-STB-01',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per kit / rental day',
    rentalDays: durationDays,
    functions: [],
    requires: ['LAB-06-L4'],
    dependencyNote: 'Gimbal / Stabilization Kit: "Qualified gimbal operator; check payload compatibility. Equipment and Lead Cinema Gimbal Operator labour are separate."',
    provenance: { sources: ['SRC-03', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'LAB-09-L2',
    craft: 'Lighting Operations / Lighting Grip',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per standard shift',
    eventDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: 'Active lighting support named in the Standard BOM; source alias "Active Lighting Grip" (R-027 core role).',
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-027'], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'PRN-01',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per album',
    serviceUnits: 1,
    functions: [],
    requires: [],
    dependencyNote: 'Basic Hard Album (Standard BOM); exact cover, sheets/pages, size and lab spec verified at booking.',
    provenance: { sources: ['SRC-05', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'PRN-09',
    inclusion: 'included',
    quantity: 30,
    billingUnit: 'per print',
    serviceUnits: 30,
    functions: [],
    requires: [],
    dependencyNote: 'The Standard BOM names 30 matte prints; PRN-09 is the expanded single-print benchmark used as the line item.',
    provenance: { sources: ['SRC-05', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'POST-FIN-02',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per production package',
    serviceUnits: 1,
    functions: [],
    requires: [],
    dependencyNote: 'Standard finishing baseline for every Standard package; scope includes the protected gallery and USB the BOM names. "Suitable source capture and media handoff required."',
    provenance: { sources: ['SRC-04', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
  },
]

const standardBronzeSnapshot = (durationDays: number): RecipeConfiguration => ({
  label: `${durationDays}-day snapshot — PKG-04 corridor`,
  durationDays,
  benchmarkRef: 'PKG-04',
  functions: [],
  options: {},
  schedulingRequirements: shiftScheduling,
  provisional: false,
  lines: standardFoundationLines(durationDays),
})

const standardSilverSnapshot = (durationDays: number): RecipeConfiguration => ({
  label: `${durationDays}-day snapshot — PKG-05 corridor`,
  durationDays,
  benchmarkRef: 'PKG-05',
  functions: [],
  // Both BOM options stay separately configurable.
  options: { secondPhotographer: 'configurable', commercialDrone: 'configurable' },
  schedulingRequirements: shiftScheduling,
  provisional: false,
  lines: [
    ...standardFoundationLines(durationDays),
    {
      catalogId: 'EQ-OPT-03',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-02-L4'],
      dependencyNote: 'Specialist Lens per the PKG-05 BOM; "Lead Portrait Specialist for specialist portrait primes / designated portrait work." Studio tier rules apply.',
      provenance: { sources: ['SRC-03', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-CAM-03',
      inclusion: 'included',
      quantity: 2,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-01-L2', 'LAB-04-L1'],
      dependencyNote: 'Pro Hybrid / 4K 10-bit Bodies per the PKG-05 BOM; counts are a working minimum (one per dedicated photo/video operator) and scale with assigned camera operators. "Compatible lens/media/power and qualified camera operator."',
      provenance: { sources: ['SRC-03', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'LAB-01-L2',
      craft: 'Event & General Photography',
      inclusion: 'optional',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'PKG-05 BOM: "optional second photographer" — an additional dedicated photo operator beyond the foundation line. Subject to the R-026 junior ratio only where a junior is chosen.',
      provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-026'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-DRN-01',
      inclusion: 'optional',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-07-L3'],
      dependencyNote: 'Commercial Drone per the PKG-05 BOM; "Commercial/Intro Drone Operator is separate and required." "Legal flight permissions and tier rules apply."',
      provenance: { sources: ['SRC-03', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'LAB-07-L3',
      craft: 'Drone / Aerial Operations',
      inclusion: 'required-as-dependency',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Paired operator when the Commercial Drone line is exercised; source alias "Commercial / Intro Drone Operator".',
      provenance: { sources: ['SRC-02'], rules: ['R-001'], conflicts: [], rulings: [] },
    },
  ],
})

const standardGoldSnapshot = (durationDays: number): RecipeConfiguration => ({
  label: `${durationDays}-day snapshot — PKG-06 corridor`,
  durationDays,
  benchmarkRef: 'PKG-06',
  functions: [],
  // C-04: video-operator count and three-day commercial drone stay configurable.
  // FX6 vs Cinema Prime is a separate per-booking selection (R-028 DOP condition applies).
  options: { videoOperatorCount: 'unresolved-C-04', threeDayCommercialDrone: 'configurable', cinemaBodySelection: 'configurable' },
  schedulingRequirements: standardGoldScheduling,
  provisional: true,
  provisionalReason:
    'C-04: the Blueprint and detailed matrix disagree on video-operator counts and whether the three-day commercial drone is required or optional; the counts and drone optionality below are a working minimum, preserved as unresolved rather than silently repaired.',
  lines: [
    ...standardFoundationLines(durationDays),
    {
      catalogId: 'LAB-10-L4',
      craft: 'Key Grip / Gaffer / Lighting Design',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Senior Key Grip / Gaffer per the PKG-06 BOM; R-028 requires this role in Gold and whenever Heavy Strobe/LED Array is selected.',
      provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-028'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-LGT-03',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-10-L4'],
      dependencyNote: 'Heavy Strobe / LED Array per the PKG-06 BOM; "Senior Key Grip / Gaffer required." Power, venue limitations, rigging and safe placement are scope constraints.',
      provenance: { sources: ['SRC-03', 'SRC-07'], rules: ['R-028'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-OPT-05',
      inclusion: 'included',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Premium Lens Set per the PKG-06 BOM; "Senior cinematographer / qualified camera operator as scope requires." Set contents must be itemized.',
      provenance: { sources: ['SRC-03', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-CAM-04',
      inclusion: 'optional',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-05-L4'],
      dependencyNote: 'FX6 Cinema Body; "Senior DOP / appropriate camera lead required by the applicable tier rule." R-028: Senior Cinematographer/DOP required in Gold if FX6 Cinema Body or Cinema Prime Set is selected.',
      provenance: { sources: ['SRC-03', 'SRC-07'], rules: ['R-028'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'LAB-05-L4',
      craft: 'Cinematography / Director of Photography',
      inclusion: 'required-as-dependency',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Source alias "Senior Cinematographer / DOP". Required in Gold when the FX6 Cinema Body or Cinema Prime Set line is exercised (R-028).',
      provenance: { sources: ['SRC-02'], rules: ['R-001', 'R-028'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-OPT-06',
      inclusion: 'optional',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-05-L4'],
      dependencyNote: 'Cinema Prime Set; "Senior DOP / compatible cinema body and follow-focus/support as required." Standard Gold eligibility gate applies where selected (R-028).',
      provenance: { sources: ['SRC-03', 'SRC-07'], rules: ['R-028'], conflicts: [], rulings: [] },
    },
    {
      catalogId: 'EQ-DRN-01',
      inclusion: 'optional',
      quantity: 1,
      billingUnit: 'per rental day',
      rentalDays: durationDays,
      functions: [],
      requires: ['LAB-07-L3'],
      dependencyNote: 'Whether the three-day commercial drone is required or optional is unresolved (C-04); "Commercial/Intro Drone Operator is separate and required." "Legal flight permissions and tier rules apply."',
      provenance: { sources: ['SRC-03', 'SRC-07'], rules: [], conflicts: ['C-04'], rulings: [] },
    },
    {
      catalogId: 'LAB-07-L3',
      craft: 'Drone / Aerial Operations',
      inclusion: 'required-as-dependency',
      quantity: 1,
      billingUnit: 'per standard shift',
      eventDays: durationDays,
      functions: [],
      requires: [],
      dependencyNote: 'Paired operator when the Commercial Drone line is exercised; three-day requirement/optionality unresolved (C-04).',
      provenance: { sources: ['SRC-02'], rules: ['R-001'], conflicts: ['C-04'], rulings: [] },
    },
  ],
})

export const standardRecipes: PackageRecipe[] = [
  {
    id: 'REC-STANDARD-BRONZE',
    objective: 'standard',
    band: 'bronze',
    packageRef: 'PKG-04',
    title: 'Standard Bronze',
    deliverables: [
      'Dedicated photo and video operators',
      'Portrait specialist, gimbal, active lighting support',
      'Basic Hard Album + USB + 30 matte prints (PRN-01, PRN-09)',
      'Standard finishing baseline (POST-FIN-02)',
    ],
    finishingBaseline: 'POST-FIN-02',
    configurations: [standardBronzeSnapshot(1), standardBronzeSnapshot(3)],
    preEventSessions: [],
    eligibilityNotes: [
      'Detailed BOM must preserve every gear/operator gate; not a generic price for arbitrary crew (PKG-04 eligibility).',
      'R-026: no more than one junior helper per two professional camera operators; use role qualification, not title text, when deciding who is junior.',
      'R-027 core crew: Lead Portrait Specialist, Lead Cinema Gimbal Operator and Active Lighting Grip; associate photographer second-shooter; Junior Video Operator B-cam; Junior Runner/Grip support.',
      'POST-RULE-01: finishing cannot be downgraded below the included Standard baseline.',
    ],
    provenance: { sources: ['SRC-07', 'SRC-09'], rules: ['R-001', 'R-026', 'R-027'], conflicts: [], rulings: [] },
  },
  {
    id: 'REC-STANDARD-SILVER',
    objective: 'standard',
    band: 'silver',
    packageRef: 'PKG-05',
    title: 'Standard Silver',
    deliverables: [
      'Enhanced production using the Standard Bronze foundation',
      'Specialist Lens (EQ-OPT-03) and Pro Hybrid Bodies (EQ-CAM-03)',
      'Optional second photographer (LAB-01-L2) or Commercial Drone (EQ-DRN-01) with paired operator (LAB-07-L3)',
    ],
    finishingBaseline: 'POST-FIN-02',
    configurations: [standardSilverSnapshot(1), standardSilverSnapshot(3)],
    preEventSessions: [],
    eligibilityNotes: [
      'PKG-05 BOM: "optional second photographer or Commercial Drone" — both stay configurable; neither is silently included.',
      'POST-UP-03: Cinematic finishing upgrade is +PKR 29,800 in the current proposed schedule; suitable source quality and DIT/media handoff obligations apply (R-029). EQ-DIT-01 kit does not imply the DIT operator.',
      'POST-RULE-01: finishing cannot be downgraded below the included Standard baseline; the upgrade is not a production-tier change.',
      'R-029: the Commercial Drone operator (LAB-07-L3) is a separate required resource when the drone line is exercised.',
    ],
    provenance: { sources: ['SRC-07', 'SRC-09'], rules: ['R-001', 'R-026', 'R-027', 'R-029'], conflicts: [], rulings: [] },
  },
  {
    id: 'REC-STANDARD-GOLD',
    objective: 'standard',
    band: 'gold',
    packageRef: 'PKG-06',
    title: 'Standard Gold',
    deliverables: [
      'Advanced team; Senior Key Grip/Gaffer and Heavy Strobe/LED Array',
      'Premium Lens Set (EQ-OPT-05)',
      'Optional FX6 Cinema Body / Cinema Prime Set under the R-028 Senior DOP condition',
      'Three-day commercial drone optionality unresolved (C-04)',
    ],
    finishingBaseline: 'POST-FIN-02',
    configurations: [standardGoldSnapshot(1), standardGoldSnapshot(3)],
    preEventSessions: [],
    eligibilityNotes: [
      'C-04: the Blueprint and detailed matrix disagree on video-operator counts and whether the three-day commercial drone is required or optional; use a configurable BOM and do not silently choose a variant.',
      'R-028: Senior Key Grip/Gaffer required in Gold and whenever Heavy Strobe/LED Array is selected; Senior Cinematographer/DOP required in Gold if FX6 Cinema Body or Cinema Prime Set is selected.',
      'R-030: access to designated Cinematic resources requires the base booking to meet Standard Gold three-day scope at proposed MAP PKR 295,000 — a commercial eligibility gate, not a general price multiplier.',
      'Proposed MAP/MSRP figures are benchmarks, not committed prices; costing belongs to Slice 4 under C-18 unit matching.',
    ],
    provenance: { sources: ['SRC-07', 'SRC-09'], rules: ['R-001', 'R-026', 'R-027', 'R-028', 'R-030'], conflicts: ['C-04'], rulings: [] },
  },
]

// ---------------------------------------------------------------------------
// Data — Cinematic recipes (REC-CINEMATIC-BRONZE / SILVER / GOLD).
//
// R-031 governs the objective: the core crew is senior-led — the Standard
// foundation juniors (Associate General Photographer, Junior Video Operator,
// Junior Runner/Grip) and the Commercial/Intro Drone Operator are absent, and
// a Junior Runner/Grip may appear only as a non-core equipment porter under
// the Gaffer when permitted. R-032 fixes the Bronze core roster; R-033 makes
// DIT/data custody core in Silver/Gold with the Field Ingest Kit as separate
// equipment; R-034 makes the pre-event couple lifestyle and GRWM sessions
// mandatory on Gold; R-035 forbids finishing below POST-FIN-03.
//
// Preserved anomalies: C-06 (Bronze HC/MAP arithmetic vs the literal BOM —
// numbers stay as supplied), C-07 (three-day values need validation —
// proposed benchmarks only), C-05 (Master Drone days disputed — drone-days
// stay a package configuration variable), C-17 (Gold Peak is indicative —
// no hard ceiling). EQ-DRN-02 rentalDays follow each snapshot duration as a
// working minimum with the C-05 dispute recorded in options and notes.
// The EQ-AUD-01 workbook gate text is provenance only; the operative gate
// resolves via gateOverrides / RUL-002 in the eligibility engine.
// No money appears here: costing belongs to Slice 4 under C-18.
// ---------------------------------------------------------------------------

/** R-032 core crew, senior-led per R-031 — no juniors in the core. */
const cinematicCoreCrew = (
  durationDays: number,
  crew: { photographers: number; dops: number },
): RecipeLine[] => [
  {
    catalogId: 'LAB-02-L4',
    craft: 'Portrait / Bridal / Couple Photography',
    inclusion: 'included',
    quantity: crew.photographers,
    billingUnit: 'per standard shift',
    eventDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: `Source alias "Lead Portrait Specialist" (R-032 core role); headcount ${crew.photographers} per the band BOM (two master photographers in Gold).`,
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-032'], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'LAB-05-L4',
    craft: 'Cinematography / Director of Photography',
    inclusion: 'included',
    quantity: crew.dops,
    billingUnit: 'per standard shift',
    eventDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: `Source alias "Senior Cinematographer / DOP" (R-032 core role); headcount ${crew.dops} per the band BOM (co-principal photography in Silver/Gold).`,
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-032'], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'LAB-13-L4',
    craft: 'VIP / Client Liaison Production',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per standard shift',
    eventDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: 'Source alias "Senior VIP Producer" (R-032 core role: Senior VIP Producer / Floor Producer); leads VIP production and escalation management.',
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-032'], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'LAB-10-L4',
    craft: 'Key Grip / Gaffer / Lighting Design',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per standard shift',
    eventDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: 'Source alias "Senior Key Grip / Gaffer" (R-032 core role); gates the Heavy Strobe / LED Array line.',
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-032'], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'LAB-09-L2',
    craft: 'Lighting Operations / Lighting Grip',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per standard shift',
    eventDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: 'Source alias "Active Lighting Grip" (R-032 core role).',
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-032'], conflicts: [], rulings: [] },
  },
]

/** Cinematic production gear shared by every band: flagship cinema bodies
 *  under the Senior DOP, cinema primes, and heavy lighting under the Gaffer. */
const cinematicProductionGear = (durationDays: number, cameraBodies: number): RecipeLine[] => [
  {
    catalogId: 'EQ-CAM-05',
    inclusion: 'included',
    quantity: cameraBodies,
    billingUnit: 'per rental day',
    rentalDays: durationDays,
    functions: [],
    requires: ['LAB-05-L4'],
    dependencyNote: 'Flagship / Cinema Camera System: "Senior DOP, support, media, power and custody plan." Flagship body selection changes crew, media and post requirements.',
    provenance: { sources: ['SRC-03', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'EQ-OPT-06',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per rental day',
    rentalDays: durationDays,
    functions: [],
    requires: ['LAB-05-L4'],
    dependencyNote: 'Cinema Prime Set: "Senior DOP / compatible cinema body and follow-focus/support as required." Specific focal lengths and mount support need confirmation.',
    provenance: { sources: ['SRC-03', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
  },
  {
    catalogId: 'EQ-LGT-03',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per rental day',
    rentalDays: durationDays,
    functions: [],
    requires: ['LAB-10-L4'],
    dependencyNote: 'Heavy Strobe / LED Array: "Senior Key Grip / Gaffer required." Power, venue limitations, rigging and safe placement are scope constraints.',
    provenance: { sources: ['SRC-03', 'SRC-07'], rules: [], conflicts: [], rulings: [] },
  },
]

/** The multi-source audio suite with its paired Location Sound / Audio
 *  Recording operator. The workbook gimbal-operator gate text is provenance
 *  only; the operative gate resolves via gateOverrides / RUL-002, and
 *  equipment inclusion does not supply its operator. */
const cinematicAudioLines = (durationDays: number): RecipeLine[] => [
  {
    catalogId: 'EQ-AUD-01',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per rental day',
    rentalDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: 'Multi-Source Audio Suite; the workbook operatorDependency ("Lead Cinema Gimbal Operator appears as a gate in the dossier matrix") is provenance only — the operative paired-role gate is LAB-11 via gateOverrides / RUL-002, resolved by the eligibility engine.',
    provenance: { sources: ['SRC-03', 'SRC-07'], rules: [], conflicts: [], rulings: ['RUL-002'] },
  },
  {
    catalogId: 'LAB-11-L3',
    craft: 'Location Sound / Audio Recording',
    inclusion: 'required-as-dependency',
    quantity: 1,
    billingUnit: 'per standard shift',
    eventDays: durationDays,
    functions: [],
    requires: [],
    dependencyNote: 'Paired audio operator per RUL-002: the EQ-AUD-01 gate resolves to the Location Sound / Audio Recording family (LAB-11); the workbook "Lead Cinema Gimbal Operator" text is provenance only. Required whenever the Multi-Source Audio Suite line is present — equipment inclusion does not supply its operator.',
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001'], conflicts: [], rulings: ['RUL-002'] },
  },
]

/** R-035: every Cinematic package finishes on POST-FIN-03 and never below it. */
const cinematicFinishingLine: RecipeLine = {
  catalogId: 'POST-FIN-03',
  inclusion: 'included',
  quantity: 1,
  billingUnit: 'per production package',
  serviceUnits: 1,
  functions: [],
  requires: [],
  dependencyNote: 'Cinematic finishing baseline: 36 editorial hours; fine-art grading, 30-50 manually retouched hero frames, cinematic dialogue/custom score, advanced multitrack audio, private gallery, ProRes master, same-day teaser, concierge revisions; 14-day target. "Cinematic source/audio requirements and required media custody apply by scope."',
  provenance: { sources: ['SRC-04', 'SRC-07'], rules: ['R-035'], conflicts: [], rulings: [] },
}

/** DIT labour: recommended (optional) at Bronze per R-032, core in Silver/Gold
 *  per R-033. The Field Ingest Kit is separate equipment, never the operator. */
const cinematicDitLine = (durationDays: number, mode: 'recommended' | 'core'): RecipeLine => ({
  catalogId: 'LAB-14-L3',
  craft: 'DIT / Media Integrity',
  inclusion: mode === 'core' ? 'included' : 'optional',
  quantity: 1,
  billingUnit: 'per standard shift',
  eventDays: durationDays,
  functions: [],
  requires: [],
  dependencyNote:
    mode === 'core'
      ? 'Source alias "Digital Imaging Technician (DIT)". R-033: DIT/data custody is core in Silver/Gold — verified copies/checksums and media logs; the Field Ingest Kit is separate equipment and does not imply this operator.'
      : 'Source alias "Digital Imaging Technician (DIT)". R-032: DIT is recommended for Bronze — offered here as an optional line, not core; the Field Ingest Kit is separate (R-033).',
  provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-033'], conflicts: [], rulings: [] },
})

/** R-033: the Field Ingest Kit is separate equipment from the DIT operator. */
const cinematicIngestLine = (durationDays: number): RecipeLine => ({
  catalogId: 'EQ-DIT-01',
  inclusion: 'included',
  quantity: 1,
  billingUnit: 'per rental day',
  rentalDays: durationDays,
  functions: [],
  requires: [],
  dependencyNote: 'Field Ingest Kit / Workstation: "DIT labour separate; kit does not imply the operator." Must match the agreed media format, transfer workload and custody process (R-033: separate equipment).',
  provenance: { sources: ['SRC-03', 'SRC-07'], rules: ['R-033'], conflicts: [], rulings: [] },
})

/** PKG-09 media custody: verified two-copy storage with recorded policy. */
const cinematicStorageLine = (durationDays: number): RecipeLine => ({
  catalogId: 'EQ-DIT-02',
  inclusion: 'included',
  quantity: 1,
  billingUnit: 'per capacity-defined day',
  rentalDays: durationDays,
  functions: [],
  requires: [],
  dependencyNote: 'Verified Backup Storage Set: "DIT/media handler and explicit capacity/retention policy." Capacity, copy redundancy and storage ownership/retention must be recorded (PKG-09 media custody).',
  provenance: { sources: ['SRC-03', 'SRC-07'], rules: ['R-033'], conflicts: [], rulings: [] },
})

/** Gold only: on-site creative direction (PKG-09 BOM add). */
const cinematicCreativeDirectorLine = (durationDays: number): RecipeLine => ({
  catalogId: 'LAB-25-L4',
  craft: 'Creative Direction / Directing',
  inclusion: 'included',
  quantity: 1,
  billingUnit: 'per standard shift',
  eventDays: durationDays,
  functions: [],
  requires: [],
  dependencyNote: 'Source alias "Creative Director (on-site shift)" (PKG-09 BOM add). Owns principal concept, set direction and creative decisions; on-site direction is separate from hourly post-production direction.',
  provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001'], conflicts: [], rulings: [] },
})

/** C-05 governing allocation: the Master Drone is BOM scope in Silver/Gold,
 *  and its days are an explicit drone-days argument, never an automatic copy
 *  of the event duration. Silver engages the pilot and kit on one selected
 *  production day even when coverage spans three; Gold spans the configured
 *  production days (the scheduling validator caps Gold at three and advises
 *  below it). The pilot is a separate labour line the kit requires; the kit
 *  never supplies its own operator. */
const cinematicDroneLines = (droneDays: number): RecipeLine[] => [
  {
    catalogId: 'EQ-DRN-02',
    inclusion: 'included',
    quantity: 1,
    billingUnit: 'per rental day',
    rentalDays: droneDays,
    functions: [],
    requires: ['LAB-07-L4'],
    dependencyNote: 'Master Cinema Drone Kit: "Master Cinema Drone Pilot / appropriate L4 benchmark and tier eligibility." Rental is separate from pilot labour and from number of operating days. C-05: rentalDays follow the explicit drone allocation — one selected production day in Silver; the configured production days in Gold (validator-capped at three).',
    provenance: { sources: ['SRC-03', 'SRC-07'], rules: ['R-033'], conflicts: ['C-05'], rulings: [] },
  },
  {
    catalogId: 'LAB-07-L4',
    craft: 'Drone / Aerial Operations',
    inclusion: 'required-as-dependency',
    quantity: 1,
    billingUnit: 'per standard shift',
    eventDays: droneDays,
    functions: [],
    requires: [],
    dependencyNote: 'Source alias "Master Cinema Drone Pilot" (L4 benchmark for the source label). Paired operator whenever the Master Cinema Drone Kit line is present; flight permissions, site conditions and weather confirmed per booking. C-05: shift days follow the explicit drone allocation — one selected production day in Silver; the configured production days in Gold.',
    provenance: { sources: ['SRC-02', 'SRC-07'], rules: ['R-001', 'R-033'], conflicts: ['C-05'], rulings: [] },
  },
]

const cinematicBronzeSnapshot = (durationDays: number): RecipeConfiguration => ({
  label: `${durationDays}-day snapshot — PKG-07 corridor`,
  durationDays,
  benchmarkRef: 'PKG-07',
  functions: [],
  options: {},
  schedulingRequirements: shiftScheduling,
  provisional: true,
  provisionalReason:
    'C-06: the literal senior crew/equipment BOM appears inconsistent with the HC and MAP values — source 1-day and 3-day numbers are preserved as supplied; C-07: three-day values need validation and stay proposed benchmarks.',
  lines: [
    ...cinematicCoreCrew(durationDays, { photographers: 1, dops: 1 }),
    cinematicDitLine(durationDays, 'recommended'),
    ...cinematicProductionGear(durationDays, 1),
    ...cinematicAudioLines(durationDays),
    cinematicFinishingLine,
  ],
})

const cinematicSilverSnapshot = (durationDays: number): RecipeConfiguration => ({
  label: `${durationDays}-day snapshot — PKG-08 corridor`,
  durationDays,
  benchmarkRef: 'PKG-08',
  functions: [],
  // C-05 governing allocation: the Master Drone pilot and kit are engaged on
  // one selected production day, whatever the event duration.
  options: { masterDroneDays: 'one-selected-production-day-C-05' },
  schedulingRequirements: shiftScheduling,
  provisional: true,
  provisionalReason:
    'C-05: allocation resolved by the governing ruling — the Master Drone pilot and kit are engaged on one selected production day even when coverage spans the full duration; C-07: three-day values stay proposed benchmarks.',
  lines: [
    ...cinematicCoreCrew(durationDays, { photographers: 1, dops: 2 }),
    cinematicDitLine(durationDays, 'core'),
    ...cinematicProductionGear(durationDays, 2),
    ...cinematicAudioLines(durationDays),
    cinematicIngestLine(durationDays),
    ...cinematicDroneLines(1),
    cinematicFinishingLine,
  ],
})

const cinematicGoldSnapshot = (durationDays: number): RecipeConfiguration => ({
  label: `${durationDays}-day snapshot — PKG-09 corridor`,
  durationDays,
  benchmarkRef: 'PKG-09',
  functions: [],
  // C-05 governing allocation: Gold spans the configured production days
  // (validator caps at three and advises below it); C-17: the listed Peak is
  // indicative, so no configuration may treat 890,000 as a ceiling.
  options: { masterDroneDays: 'per-production-day-C-05', peakCeiling: 'none-C-17' },
  schedulingRequirements: shiftScheduling,
  provisional: true,
  provisionalReason:
    'C-05: allocation resolved by the governing ruling — the Master Drone pilot and kit span the configured production days, capped at three by the scheduling validator; C-07: three-day values and the staffing BOM require validation; C-17: the listed Peak is indicative and Cinematic Gold has no hard Peak ceiling.',
  lines: [
    ...cinematicCoreCrew(durationDays, { photographers: 2, dops: 2 }),
    cinematicDitLine(durationDays, 'core'),
    cinematicCreativeDirectorLine(durationDays),
    ...cinematicProductionGear(durationDays, 2),
    ...cinematicAudioLines(durationDays),
    cinematicIngestLine(durationDays),
    cinematicStorageLine(durationDays),
    ...cinematicDroneLines(durationDays),
    cinematicFinishingLine,
  ],
})

export const cinematicRecipes: PackageRecipe[] = [
  {
    id: 'REC-CINEMATIC-BRONZE',
    objective: 'cinematic',
    band: 'bronze',
    packageRef: 'PKG-07',
    title: 'Cinematic Bronze',
    deliverables: [
      'Cinematic coverage per the detailed card',
      'R-032 core crew: Lead Portrait Specialist, Senior Cinematographer/DOP, Senior VIP Producer, Senior Key Grip/Gaffer, Active Lighting Grip',
      'Cinema, lighting and audio gear with operator gates preserved',
      'Cinematic finishing baseline (POST-FIN-03)',
    ],
    finishingBaseline: 'POST-FIN-03',
    configurations: [cinematicBronzeSnapshot(1), cinematicBronzeSnapshot(3)],
    preEventSessions: [],
    eligibilityNotes: [
      'R-031: the Cinematic core crew is senior-led; a Junior Runner/Grip may appear only as a non-core equipment porter under the Gaffer when permitted — Associate General Photographer, Junior Video Operator and Commercial/Intro Drone Operator are not permitted in the core crew.',
      'R-032 core crew as listed; DIT is recommended for Bronze and offered as an optional line, not core.',
      'PKG-07 eligibility: the three-day wholesale and MAP arithmetic/BOM is a source-validation anomaly — preserve rather than silently repair (C-06).',
      'RUL-002 / gateOverrides: the EQ-AUD-01 paired-role gate resolves to the Location Sound / Audio Recording family (LAB-11); the workbook gimbal-operator text stays provenance only.',
      'R-035: finishing may be upgraded when requirements are met but never downgraded below POST-FIN-03.',
      'Proposed benchmarks only; costing belongs to Slice 4 under C-18 unit matching.',
    ],
    provenance: { sources: ['SRC-07', 'SRC-09'], rules: ['R-001', 'R-031', 'R-032', 'R-035'], conflicts: ['C-06', 'C-07'], rulings: ['RUL-002'] },
  },
  {
    id: 'REC-CINEMATIC-SILVER',
    objective: 'cinematic',
    band: 'silver',
    packageRef: 'PKG-08',
    title: 'Cinematic Silver',
    deliverables: [
      'Narrative production with co-principal photography (two senior DOPs)',
      'Master Drone (EQ-DRN-02) with its dedicated pilot (LAB-07-L4)',
      'DIT/data custody core; Field Ingest Kit as separate equipment (R-033)',
      'Cinema bodies and lenses; senior crew throughout (R-031)',
      'Cinematic finishing baseline (POST-FIN-03)',
    ],
    finishingBaseline: 'POST-FIN-03',
    configurations: [cinematicSilverSnapshot(1), cinematicSilverSnapshot(3)],
    preEventSessions: [],
    eligibilityNotes: [
      'R-031: the Cinematic core crew is senior-led; no juniors in the core crew.',
      'R-033: DIT/data custody is core in Silver/Gold; the Field Ingest Kit is separate equipment and never implies the DIT operator.',
      'C-05: allocation resolved by the governing ruling — the Master Drone pilot and kit are engaged on one selected production day; event coverage may span three days without extending the drone allocation.',
      'PKG-08 eligibility: three-day rate references require validation — proposed benchmarks only (C-07).',
      'RUL-002 / gateOverrides: the EQ-AUD-01 paired-role gate resolves to LAB-11; workbook text stays provenance only.',
      'R-035: no finishing downgrade below POST-FIN-03.',
      'Proposed benchmarks only; costing belongs to Slice 4 under C-18 unit matching.',
    ],
    provenance: { sources: ['SRC-07', 'SRC-09'], rules: ['R-001', 'R-031', 'R-033', 'R-035'], conflicts: ['C-05', 'C-07'], rulings: ['RUL-002'] },
  },
  {
    id: 'REC-CINEMATIC-GOLD',
    objective: 'cinematic',
    band: 'gold',
    packageRef: 'PKG-09',
    title: 'Cinematic Gold',
    deliverables: [
      'Signature-film production with the Creative Director on site (LAB-25-L4)',
      'Two master photographers and two DOPs',
      'Master Drone scope with dedicated pilot; media custody (EQ-DIT-02) and VIP coordination',
      'Mandatory pre-event couple lifestyle and GRWM sessions (R-034)',
      'Cinematic finishing baseline (POST-FIN-03)',
    ],
    finishingBaseline: 'POST-FIN-03',
    configurations: [cinematicGoldSnapshot(1), cinematicGoldSnapshot(3)],
    preEventSessions: [
      {
        name: 'Pre-event couple lifestyle session',
        timing: 'Before the first covered function day, scheduled with the Creative Director concept and shot plan.',
        mandatory: true,
        provenance: { sources: ['SRC-07', 'SRC-09'], rules: ['R-034'], conflicts: [], rulings: [] },
      },
      {
        name: 'Getting-ready (GRWM) session',
        timing: 'On the first covered function day, before the main coverage call time.',
        mandatory: true,
        provenance: { sources: ['SRC-07', 'SRC-09'], rules: ['R-034'], conflicts: [], rulings: [] },
      },
    ],
    eligibilityNotes: [
      'R-034: the pre-event couple lifestyle session and the getting-ready (GRWM) session are mandatory; if creative alignment is absent, the source proposes a downgrade to Standard Gold or Cinematic Silver rather than selling unfulfillable Gold scope.',
      'R-031: the Cinematic core crew is senior-led; no juniors in the core crew.',
      'R-033: DIT/data custody core; the Field Ingest Kit is separate; verified backup storage records capacity, redundancy and retention.',
      'C-17: the listed Peak is indicative — Cinematic Gold has no hard Peak ceiling, so 890,000 is not a strict upper bound for any configuration.',
      'PKG-09 eligibility: three-day values and the staffing BOM require validation — proposed benchmarks only (C-07).',
      'RUL-002 / gateOverrides: the EQ-AUD-01 paired-role gate resolves to LAB-11; workbook text stays provenance only.',
      'R-035: no finishing downgrade below POST-FIN-03.',
      'Proposed benchmarks only; costing belongs to Slice 4 under C-18 unit matching.',
    ],
    provenance: { sources: ['SRC-07', 'SRC-09'], rules: ['R-001', 'R-031', 'R-033', 'R-034', 'R-035'], conflicts: ['C-05', 'C-07', 'C-17'], rulings: ['RUL-002'] },
  },
]
