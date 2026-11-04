// Dignitas commercial catalog (Slice 1 foundation).
// Verbatim workbook seed + governing rulings + validated ingestion.
// Package recipes, eligibility evaluation and costing (Slices 2–4) live here;
// consumers must import from this module rather than re-reading the seed. The
// builder UI arrives in Slice 5.

export * from './schema'
export { rulings, openEndedAnnotations, ruleApplicabilityOverrides, gateOverrides, rulingRefAnnotations, applyRulings } from './rulings'
export type { OpenEndedAnnotation, RuleApplicabilityOverride, GateOverride } from './rulings'
export {
  guildQualificationRoutes,
  guildRegistrationTiers,
  guildRosterCredits,
} from './guild'
export { MONEY_FIELDS, classifyZeroMoney, zeroMoneyDisposition, zeroMoneyRulings, moneyNullsPreserved } from './money'
export type { CatalogAdvisory, MoneyField, ZeroMoneyDisposition, ZeroMoneyFinding, ZeroMoneyRuling } from './money'
export {
  buildCatalog,
  CatalogValidationError,
  EXPECTED_COUNTS,
} from './ingest'
export type { CommercialCatalog, CatalogIssue, InternalCosts } from './ingest'
export {
  PACKAGE_OBJECTIVES,
  PACKAGE_BANDS,
  INCLUSION_MODES,
  studioObjectiveSchema,
  packageBandSchema,
  inclusionModeSchema,
  recipeProvenanceSchema,
  recipeLineSchema,
  preEventSessionSchema,
  durationDaysSchema,
  recipeConfigurationSchema,
  packageRecipeSchema,
  budgetRecipes,
  standardRecipes,
  cinematicRecipes,
} from './recipes'
export type {
  StudioObjective,
  PackageBand,
  InclusionMode,
  RecipeProvenance,
  RecipeLine,
  PreEventSession,
  RecipeConfiguration,
  PackageRecipe,
} from './recipes'
export { buildRecipes, RecipeValidationError } from './recipe-builder'
export type { RecipeIssue } from './recipe-builder'
export {
  resolveConfigurationEligibility,
  resolveRecipeEligibility,
  resolveCatalogEligibility,
} from './eligibility'
export type {
  GateBasis,
  GateCheck,
  TextualGateAdvisory,
  ConfigurationEligibility,
  RecipeEligibility,
} from './eligibility'
export { auditQualification } from './qualification'
export type { EligibilityFinding, FindingSeverity } from './qualification'
export { auditDependencies, auditGateOverrides, resolveEquipmentLaborGate, FINISHING_UPGRADE_PREREQUISITES } from './dependencies'
export type { EquipmentLaborGate, ResolvedEquipmentGate } from './dependencies'
export { auditScheduling } from './scheduling'
export {
  resolveRate,
  parseMoneyValue,
  unitsCompatible,
  consolidateSharedShift,
} from './rates'
export type {
  AcceptedRateTerm,
  AcceptedRateRegister,
  RateRequest,
  RateResolution,
  RateState,
  ParsedMoney,
  SharedShiftMember,
  SharedShiftGroup,
} from './rates'
export {
  assembleConfigurationOutcome,
  assembleRecipeOutcome,
  assembleCatalogOutcome,
} from './result'
export type {
  OutcomeStatus,
  RecipeConfidence,
  PriceCompleteness,
  CommercialViability,
  ConflictBearing,
  ConflictDisposition,
  ConfigurationOutcome,
  RecipeOutcome,
  CatalogOutcome,
} from './result'
export { costConfiguration } from './costing'
export type {
  CostCategory,
  CostTreatment,
  CostLineStatus,
  CostLine,
  SharedShiftDeclaration,
  SharedShiftOutcome,
  PlatinumAccounting,
  BenchmarkPeakTreatment,
  PackageBenchmarks,
  CostComparison,
  ViabilityStatus,
  CostCompleteness,
  UnresolvedKind,
  UnresolvedInput,
  EstimateStatus,
  ConfigurationCosting,
  CostingInput,
} from './costing'
