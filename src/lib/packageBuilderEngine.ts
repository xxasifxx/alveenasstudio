// Package Builder engine adapter — the live, family-facing builder on
// /package-builder. Generalizes the Production Preview adapter from one
// hardcoded example to the full brief space: any region, any wedding
// functions, the published one-day and three-day corridors, every
// objective × band recipe, and every published optional line as a switch.
//
// Invariants carried over from the preview adapter:
//   - Every offered state is validated by the Slice 2 eligibility engine
//     before it is rendered; an ineligible state can never read as eligible.
//   - Customer language only: no catalog codes in primary copy, no workbook
//     costs, no roster or availability claims.
//   - Dependency pairing comes from the recipe lines themselves (`requires`);
//     the adapter never emits kit without its required operator.
//   - Money appears only as the published regional floors (publishedFloors);
//     the engine itself quotes by specification, never by number.

import {
  buildCatalog,
  buildRecipes,
  resolveConfigurationEligibility,
} from "./commercial";
import type {
  ConfigurationEligibility,
  PackageRecipe,
  RecipeConfiguration,
  RecipeLine,
} from "./commercial";
import { crewLabel, equipmentLabel, serviceLabel } from "./productionPreview";
import { buildWhatsAppHref } from "./whatsapp";
import { floorEstimate } from "./publishedFloors";
import type { FloorEstimate } from "./publishedFloors";

export type BuilderObjective = "budget" | "standard" | "cinematic";
export type BuilderBand = "bronze" | "silver" | "gold";
export type BuilderRegion = "lahore" | "twin-cities" | "sialkot";
/** The two published coverage corridors: one ceremony day, or the arc. */
export type BuilderArc = 1 | 3;

export const BAND_ORDER: BuilderBand[] = ["bronze", "silver", "gold"];

export const WEDDING_FUNCTIONS = ["Mehndi", "Baraat", "Nikah", "Walima"] as const;

export interface BuilderBrief {
  region: BuilderRegion;
  functions: string[];
  arcDays: BuilderArc;
  objective: BuilderObjective;
  band: BuilderBand;
  /** Optional-line switches, keyed `${catalogId}#${lineIndex}`. */
  options: Record<string, boolean>;
}

/** Catalog + recipes are built once per load, shared with the verify suite's
 *  module graph; the page reads only resolved output. */
const catalog = buildCatalog();
const recipes: PackageRecipe[] = buildRecipes(catalog);
const recipeById = new Map(recipes.map((r) => [r.id, r]));

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

export const builderRecipeId = (objective: BuilderObjective, band: BuilderBand): string =>
  `REC-${objective.toUpperCase()}-${band.toUpperCase()}`;

const snapshotFor = (recipe: PackageRecipe, arcDays: BuilderArc): RecipeConfiguration => {
  const snapshot = recipe.configurations.find((c) => c.durationDays === arcDays);
  if (!snapshot) throw new Error(`${recipe.id} has no ${arcDays}-day snapshot`);
  return clone(snapshot);
};

// ---------------------------------------------------------------------------
// Optional lines (every published optional, discovered from the recipe)
// ---------------------------------------------------------------------------

export interface BuilderOption {
  key: string;
  catalogId: string;
  label: string;
  note: string;
}

const optionLabel = (line: RecipeLine): { label: string; note: string } =>
  line.catalogId.startsWith("LAB-")
    ? { label: crewLabel(line.catalogId), note: "" }
    : equipmentLabel(line.catalogId);

export const builderOptions = (
  objective: BuilderObjective,
  band: BuilderBand,
  arcDays: BuilderArc,
): BuilderOption[] => {
  const recipe = recipeById.get(builderRecipeId(objective, band));
  if (!recipe) return [];
  return snapshotFor(recipe, arcDays).lines
    .map((line, index) => ({ line, index }))
    .filter(({ line }) => line.inclusion === "optional")
    .map(({ line, index }) => {
      const named = optionLabel(line);
      return {
        key: `${line.catalogId}#${index}`,
        catalogId: line.catalogId,
        label: named.label,
        note: named.note,
      };
    });
};

// ---------------------------------------------------------------------------
// Configuration resolution (brief → engine configuration)
// ---------------------------------------------------------------------------

/**
 * Resolve the offered configuration for a brief. Optional lines become
 * switches; a switched-on optional also includes every `required-as-dependency`
 * line it requires (the drone always brings its licensed operator). A
 * dependency line with no included requiring line is dropped, so the UI can
 * never offer kit without its crew.
 */
export const builderConfiguration = (brief: BuilderBrief): RecipeConfiguration => {
  const recipe = recipeById.get(builderRecipeId(brief.objective, brief.band));
  if (!recipe) throw new Error(`Builder recipe missing: ${builderRecipeId(brief.objective, brief.band)}`);
  const snapshot = snapshotFor(recipe, brief.arcDays);
  snapshot.label =
    brief.arcDays === 1 ? "One-day wedding coverage" : "Three-day wedding arc";
  snapshot.functions = brief.functions;
  snapshot.options = {};

  const onRequiredBy = new Set<string>();
  const included: RecipeLine[] = [];
  snapshot.lines.forEach((line, index) => {
    if (line.inclusion === "optional" && brief.options[`${line.catalogId}#${index}`]) {
      included.push({ ...line, inclusion: "included" });
      for (const required of line.requires) onRequiredBy.add(required);
    }
  });

  snapshot.lines = snapshot.lines.filter((line) => {
    if (line.inclusion === "optional") return false;
    if (line.inclusion === "required-as-dependency") return onRequiredBy.has(line.catalogId);
    return true;
  });
  snapshot.lines = [...snapshot.lines, ...included];
  return snapshot;
};

// ---------------------------------------------------------------------------
// Specification views (customer language, engine-validated)
// ---------------------------------------------------------------------------

export interface BuilderSpecRow {
  label: string;
  note: string;
  quantity: number;
}

export interface BuilderSpec {
  recipeId: string;
  objective: BuilderObjective;
  band: BuilderBand;
  arcDays: BuilderArc;
  crew: BuilderSpecRow[];
  equipment: BuilderSpecRow[];
  services: BuilderSpecRow[];
  crewTotal: number;
  eligible: boolean;
  eligibility: ConfigurationEligibility;
  gateNotes: string[];
  provisional: boolean;
  provisionalReason: string | null;
  options: BuilderOption[];
  optionsOn: BuilderOption[];
  estimate: FloorEstimate;
}

const aggregate = (lines: RecipeLine[], kind: "crew" | "equipment" | "services"): BuilderSpecRow[] => {
  const rows = new Map<string, BuilderSpecRow>();
  for (const line of lines) {
    if (line.inclusion === "optional") continue;
    const isCrew = kind === "crew" && line.catalogId.startsWith("LAB-");
    const isEquipment = kind === "equipment" && line.catalogId.startsWith("EQ-");
    const isService =
      kind === "services" &&
      (line.catalogId.startsWith("POST-") || line.catalogId.startsWith("PRN-"));
    if (!isCrew && !isEquipment && !isService) continue;
    const named = isCrew
      ? { label: crewLabel(line.catalogId), note: "" }
      : isEquipment
        ? equipmentLabel(line.catalogId)
        : serviceLabel(line.catalogId);
    const existing = rows.get(named.label);
    if (existing) existing.quantity += line.quantity;
    else rows.set(named.label, { label: named.label, note: named.note, quantity: line.quantity });
  }
  return [...rows.values()];
};

/** Crew the engine requires at defaults (all options off) — for band chips. */
export const builderCrewAtDefaults = (
  objective: BuilderObjective,
  band: BuilderBand,
  arcDays: BuilderArc,
): number => {
  const config = builderConfiguration({
    region: "lahore",
    functions: [],
    arcDays,
    objective,
    band,
    options: {},
  });
  return aggregate(config.lines, "crew").reduce((n, r) => n + r.quantity, 0);
};

export const builderSpec = (brief: BuilderBrief): BuilderSpec => {
  const recipe = recipeById.get(builderRecipeId(brief.objective, brief.band));
  if (!recipe) throw new Error(`Builder recipe missing: ${builderRecipeId(brief.objective, brief.band)}`);
  const config = builderConfiguration(brief);
  const eligibility = resolveConfigurationEligibility(
    catalog,
    builderRecipeId(brief.objective, brief.band),
    config,
  );
  const crew = aggregate(config.lines, "crew");
  const crewTotal = crew.reduce((n, r) => n + r.quantity, 0);
  const options = builderOptions(brief.objective, brief.band, brief.arcDays);
  return {
    recipeId: recipe.id,
    objective: brief.objective,
    band: brief.band,
    arcDays: brief.arcDays,
    crew,
    equipment: aggregate(config.lines, "equipment"),
    services: aggregate(config.lines, "services"),
    crewTotal,
    eligible: eligibility.eligible,
    eligibility,
    gateNotes: eligibility.gateChecks.filter((c) => !c.satisfied).map((c) => c.note),
    provisional: config.provisional,
    provisionalReason: config.provisionalReason ?? null,
    options,
    optionsOn: options.filter((o) => brief.options[o.key]),
    estimate: floorEstimate(brief.region, crewTotal, brief.arcDays),
  };
};

// ---------------------------------------------------------------------------
// Inquiry handoff (desk-readable plain English, no internal codes)
// ---------------------------------------------------------------------------

const OBJECTIVE_WORD: Record<BuilderObjective, string> = {
  budget: "Budget",
  standard: "Standard",
  cinematic: "Cinematic",
};

const BAND_WORD: Record<BuilderBand, string> = {
  bronze: "Bronze",
  silver: "Silver",
  gold: "Gold",
};

export const builderInquiryMessage = (brief: BuilderBrief, spec: BuilderSpec): string => {
  const lines: string[] = [
    "Hello Dignitas,",
    "",
    "I used the Package Builder on photo-studio.online and want to discuss my event.",
    "",
    "My brief:",
    `Region: ${spec.estimate.circuit.title}`,
    brief.functions.length
      ? `Functions: ${brief.functions.join(", ")}`
      : "Functions: to confirm with the desk",
    `Coverage: ${brief.arcDays === 1 ? "one ceremony day" : "the three-day wedding arc"}`,
    `Production: ${OBJECTIVE_WORD[brief.objective]} — ${BAND_WORD[brief.band]}`,
    `Crew shown on the page: ${spec.crewTotal} people`,
  ];
  if (spec.options.length) {
    lines.push(
      spec.optionsOn.length
        ? `Add-ons included: ${spec.optionsOn.map((o) => o.label).join("; ")}`
        : "Add-ons included: none",
    );
  }
  lines.push(
    `Estimate shown on the page: ${spec.estimate.totalText} (${spec.estimate.tier.name} floor, published)`,
    "",
    "My details:",
    "Date:",
    "City and venue:",
    "",
    "Please tell me the next step to confirm the scope and prepare my quote.",
    "",
    "Sent from photo-studio.online",
  );
  return lines.join("\n");
};

export const builderInquiryHref = (brief: BuilderBrief, spec: BuilderSpec): string =>
  buildWhatsAppHref(builderInquiryMessage(brief, spec));
