// Production Preview adapter (pre-launch demo on /package-builder).
//
// Bridges the Slice 1-4 commercial engine to one illustrative, customer-facing
// example. It derives canonical configurations from the published recipes,
// validates every offered state with the Slice 2 eligibility engine, and
// produces customer language only: no catalog codes as primary copy, no
// workbook prices, no roster or availability claims.
//
// The example identity (Alveena's Studio) is page copy, not engine state, so a
// future studio identity can be swapped without touching this adapter.

import {
  buildCatalog,
  buildRecipes,
  resolveConfigurationEligibility,
} from './commercial';
import type {
  ConfigurationEligibility,
  PackageRecipe,
  RecipeConfiguration,
  RecipeLine,
} from './commercial';
import { buildWhatsAppHref } from './whatsapp';

export type PreviewApproachId = 'budget' | 'standard' | 'cinematic';

/** The one meaningful, engine-backed adjustment set. Only the Standard
 *  approach carries configurable options in the published recipes. */
export interface PreviewAdjustments {
  secondPhotographer: boolean;
  drone: boolean;
}

export const PREVIEW_DURATION_DAYS = 1;

export const APPROACH_ORDER: PreviewApproachId[] = ['budget', 'standard', 'cinematic'];

const CANONICAL_RECIPE: Record<PreviewApproachId, string> = {
  budget: 'REC-BUDGET-BRONZE',
  standard: 'REC-STANDARD-SILVER',
  cinematic: 'REC-CINEMATIC-SILVER',
};

/** Catalog + recipes are built once per load; the page and the verify suite
 *  share this module so both see the same published engine output. */
const catalog = buildCatalog();
const recipes: PackageRecipe[] = buildRecipes(catalog);
const recipeById = new Map(recipes.map((r) => [r.id, r]));

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

// ---------------------------------------------------------------------------
// Customer-language labels (the only resource names the page may show)
// ---------------------------------------------------------------------------

const CREW_LABELS: Record<string, string> = {
  'LAB-01-L2': 'Associate photographer',
  'LAB-02-L4': 'Lead portrait specialist',
  'LAB-04-L1': 'Dedicated video operator',
  'LAB-05-L4': 'Senior cinematographer',
  'LAB-06-L4': 'Cinema gimbal operator',
  'LAB-07-L3': 'Licensed drone operator',
  'LAB-07-L4': 'Master drone pilot',
  'LAB-08-L1': 'Production assistant',
  'LAB-09-L2': 'Lighting grip',
  'LAB-10-L4': 'Senior key grip and gaffer',
  'LAB-11-L3': 'Location sound recordist',
  'LAB-13-L4': 'Senior VIP producer',
  'LAB-14-L3': 'Media custodian (DIT)',
  'LAB-25-L4': 'Creative director on site',
};

const EQUIPMENT_LABELS: Record<string, { label: string; note: string }> = {
  'EQ-CAM-02': { label: 'Hybrid camera body', note: 'Modern stills and video body' },
  'EQ-CAM-03': { label: 'Pro hybrid camera body', note: '4K 10-bit capture, one per camera operator' },
  'EQ-CAM-05': { label: 'Flagship cinema camera', note: 'Cinema system worked under the senior cinematographer' },
  'EQ-OPT-01': { label: 'Baseline lens kit', note: 'Coverage lenses for the day' },
  'EQ-OPT-03': { label: 'Specialist portrait lenses', note: 'Portrait primes for directed couple portraits' },
  'EQ-OPT-06': { label: 'Cinema prime lens set', note: 'Film lenses for the cinema bodies' },
  'EQ-LGT-01': { label: 'On-camera flash', note: 'Light for dim rooms and evening functions' },
  'EQ-LGT-03': { label: 'Heavy strobe and LED array', note: 'Rigged lighting under the gaffer' },
  'EQ-STB-01': { label: 'Gimbal stabilization kit', note: 'Moving-camera coverage of the couple' },
  'EQ-DRN-01': { label: 'Commercial drone', note: 'Aerial coverage; its licensed operator is a separate resource' },
  'EQ-DRN-02': { label: 'Master cinema drone', note: 'Aerial cinematography with its dedicated pilot' },
  'EQ-AUD-01': { label: 'Multi-source audio suite', note: 'Recorded event sound, paired with a sound recordist' },
  'EQ-DIT-01': { label: 'Field ingest workstation', note: 'On-site media copies and verification' },
};

const SERVICE_LABELS: Record<string, { label: string; note: string }> = {
  'POST-FIN-01': { label: 'Essential finishing', note: 'Edited gallery, digital delivery' },
  'POST-FIN-02': { label: 'Standard finishing', note: 'Protected gallery and USB delivery' },
  'POST-FIN-03': {
    label: 'Cinematic finishing',
    note: 'Fine-art grade, retouched hero frames, scored film, same-day teaser, private gallery',
  },
  'PRN-01': { label: 'Hardcover album', note: 'Spec confirmed at booking' },
  'PRN-09': { label: 'Matte prints', note: 'From the delivered gallery' },
};

export function crewLabel(catalogId: string): string {
  return CREW_LABELS[catalogId] ?? catalogId;
}

export function equipmentLabel(catalogId: string): { label: string; note: string } {
  return EQUIPMENT_LABELS[catalogId] ?? { label: catalogId, note: '' };
}

export function serviceLabel(catalogId: string): { label: string; note: string } {
  return SERVICE_LABELS[catalogId] ?? { label: catalogId, note: '' };
}

// ---------------------------------------------------------------------------
// Canonical configurations
// ---------------------------------------------------------------------------

const baseConfiguration = (approach: PreviewApproachId): RecipeConfiguration => {
  const recipe = recipeById.get(CANONICAL_RECIPE[approach]);
  if (!recipe) throw new Error(`Preview canonical recipe missing: ${CANONICAL_RECIPE[approach]}`);
  const snapshot = recipe.configurations.find((c) => c.durationDays === PREVIEW_DURATION_DAYS);
  if (!snapshot) throw new Error(`${recipe.id} has no ${PREVIEW_DURATION_DAYS}-day snapshot`);
  const config = clone(snapshot);
  config.label = 'Illustrative one-day wedding';
  config.functions = ['Baraat'];
  return config;
};

/** Line ids whose presence depends on the visitor's toggles. Only lines that
 *  are 'optional' or 'required-as-dependency' in the published snapshot are
 *  adjustable; the engine decides whether a resulting state is valid. */
const SECOND_PHOTOGRAPHER_ID = 'LAB-01-L2';
const DRONE_IDS = ['EQ-DRN-01', 'LAB-07-L3'] as const;

const isAdjustable = (line: RecipeLine): boolean =>
  (line.inclusion === 'optional' || line.inclusion === 'required-as-dependency') &&
  (line.catalogId === SECOND_PHOTOGRAPHER_ID || DRONE_IDS.includes(line.catalogId as 'EQ-DRN-01'));

/**
 * Derive the offered configuration for one approach and adjustment state.
 *
 * For the Standard approach the two published optional resources are exercised
 * exactly as the recipe intends: switching a toggle on moves its line from
 * 'optional' to 'included', and the drone always brings its paired licensed
 * operator (R-029). The adapter never emits a drone without its operator, so
 * the UI cannot offer a state the engine would reject.
 */
export const previewConfiguration = (
  approach: PreviewApproachId,
  adjustments: PreviewAdjustments,
): RecipeConfiguration => {
  const config = baseConfiguration(approach);
  if (approach !== 'standard') {
    config.options = {};
    return config;
  }
  const adjustable = config.lines.filter(isAdjustable);
  const kept = config.lines.filter((l) => !isAdjustable(l));
  const restored: RecipeLine[] = [];
  for (const line of adjustable) {
    if (line.catalogId === SECOND_PHOTOGRAPHER_ID && adjustments.secondPhotographer) {
      restored.push({ ...clone(line), inclusion: 'included' });
    }
    if (line.catalogId === 'EQ-DRN-01' && adjustments.drone) {
      restored.push({ ...clone(line), inclusion: 'included' });
    }
    if (line.catalogId === 'LAB-07-L3' && adjustments.drone) {
      restored.push(clone(line));
    }
  }
  config.lines = [...kept, ...restored];
  config.options = {
    secondPhotographer: adjustments.secondPhotographer ? 'included' : 'excluded',
    commercialDrone: adjustments.drone ? 'included' : 'excluded',
  };
  return config;
};

/** Engine validation for any offered state. The page renders from this, so an
 *  ineligible state can never be labelled eligible. */
export const evaluatePreview = (
  approach: PreviewApproachId,
  config: RecipeConfiguration,
): ConfigurationEligibility =>
  resolveConfigurationEligibility(catalog, CANONICAL_RECIPE[approach], config);

// ---------------------------------------------------------------------------
// Specification views
// ---------------------------------------------------------------------------

export interface PreviewSpecRow {
  catalogId: string;
  label: string;
  note: string;
  quantity: number;
}

export interface PreviewSpec {
  approach: PreviewApproachId;
  recipeId: string;
  crew: PreviewSpecRow[];
  equipment: PreviewSpecRow[];
  services: PreviewSpecRow[];
  crewTotal: number;
  eligible: boolean;
  eligibility: ConfigurationEligibility;
}

const aggregate = (
  lines: RecipeLine[],
  kind: 'crew' | 'equipment' | 'services',
): PreviewSpecRow[] => {
  const prefix = kind === 'crew' ? 'LAB-' : kind === 'equipment' ? 'EQ-' : '';
  const rows = new Map<string, PreviewSpecRow>();
  for (const line of lines) {
    if (line.inclusion === 'optional') continue;
    const hit =
      kind === 'crew'
        ? line.catalogId.startsWith(prefix)
        : kind === 'equipment'
          ? line.catalogId.startsWith(prefix)
          : line.catalogId.startsWith('POST-') || line.catalogId.startsWith('PRN-');
    if (!hit) continue;
    const named =
      kind === 'crew'
        ? { label: crewLabel(line.catalogId), note: '' }
        : kind === 'equipment'
          ? equipmentLabel(line.catalogId)
          : serviceLabel(line.catalogId);
    const existing = rows.get(named.label);
    if (existing) {
      existing.quantity += line.quantity;
    } else {
      rows.set(named.label, {
        catalogId: line.catalogId,
        label: named.label,
        note: named.note,
        quantity: line.quantity,
      });
    }
  }
  return [...rows.values()];
};

export const previewSpec = (approach: PreviewApproachId, adjustments: PreviewAdjustments): PreviewSpec => {
  const config = previewConfiguration(approach, adjustments);
  const eligibility = evaluatePreview(approach, config);
  const crew = aggregate(config.lines, 'crew');
  return {
    approach,
    recipeId: CANONICAL_RECIPE[approach],
    crew,
    equipment: aggregate(config.lines, 'equipment'),
    services: aggregate(config.lines, 'services'),
    crewTotal: crew.reduce((n, r) => n + r.quantity, 0),
    eligible: eligibility.eligible,
    eligibility,
  };
};

// ---------------------------------------------------------------------------
// Comparison (current state vs the unchanged approach)
// ---------------------------------------------------------------------------

export interface AdjustmentNote {
  title: string;
  body: string;
}

export interface PreviewComparison {
  crewBefore: number;
  crewAfter: number;
  addedCrew: PreviewSpecRow[];
  addedEquipment: PreviewSpecRow[];
  notes: AdjustmentNote[];
}

export const describeAdjustments = (adjustments: PreviewAdjustments): AdjustmentNote[] => {
  const notes: AdjustmentNote[] = [];
  if (adjustments.secondPhotographer) {
    notes.push({
      title: 'Second photographer',
      body:
        'A second associate photographer joins the day. One stays with the couple while the other covers guests, details and the room.',
    });
  }
  if (adjustments.drone) {
    notes.push({
      title: 'Drone coverage with licensed operator',
      body:
        'A commercial drone adds overhead establishing coverage. It arrives with its own licensed operator, and venue flight permissions are confirmed per booking.',
    });
  }
  return notes;
};

const diffRows = (base: PreviewSpecRow[], current: PreviewSpecRow[]): PreviewSpecRow[] => {
  const baseQty = new Map(base.map((r) => [r.label, r.quantity]));
  return current
    .filter((r) => r.quantity > (baseQty.get(r.label) ?? 0))
    .map((r) => ({ ...r, quantity: r.quantity - (baseQty.get(r.label) ?? 0) }));
};

/** null when there is nothing to compare: non-Standard approaches have no
 *  adjustments, and an all-off Standard state equals its base. */
export const previewComparison = (
  approach: PreviewApproachId,
  adjustments: PreviewAdjustments,
): PreviewComparison | null => {
  if (approach !== 'standard') return null;
  if (!adjustments.secondPhotographer && !adjustments.drone) return null;
  const base = previewSpec(approach, { secondPhotographer: false, drone: false });
  const current = previewSpec(approach, adjustments);
  return {
    crewBefore: base.crewTotal,
    crewAfter: current.crewTotal,
    addedCrew: diffRows(base.crew, current.crew),
    addedEquipment: diffRows(base.equipment, current.equipment),
    notes: describeAdjustments(adjustments),
  };
};

// ---------------------------------------------------------------------------
// Inquiry handoff (E10: desk-readable plain English, no internal codes)
// ---------------------------------------------------------------------------

const APPROACH_WORD: Record<PreviewApproachId, string> = {
  budget: 'Budget',
  standard: 'Standard',
  cinematic: 'Cinematic',
};

export const inquiryMessage = (approach: PreviewApproachId, adjustments: PreviewAdjustments): string => {
  const lines: string[] = [
    'Hello Dignitas,',
    '',
    'I was looking at the Production Preview on photo-studio.online and want to discuss a real event.',
    '',
    'The example I was viewing:',
    `Production approach: ${APPROACH_WORD[approach]}`,
  ];
  if (approach === 'standard') {
    lines.push(`Second photographer: ${adjustments.secondPhotographer ? 'included' : 'not included'}`);
    lines.push(`Drone coverage with a licensed operator: ${adjustments.drone ? 'included' : 'not included'}`);
  } else {
    lines.push('Scope: fixed for this approach');
  }
  lines.push(
    'Example brief: one wedding function, one day, one venue',
    '',
    'My own event will differ, so my details:',
    'Date and city:',
    'Functions:',
    '',
    'Please tell me the next step to review the scope and prepare a quote.',
    '',
    'Sent from photo-studio.online',
  );
  return lines.join('\n');
};

export const inquiryHref = (approach: PreviewApproachId, adjustments: PreviewAdjustments): string =>
  buildWhatsAppHref(inquiryMessage(approach, adjustments));
