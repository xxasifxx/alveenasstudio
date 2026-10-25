/**
 * Unified talent intake gateway — TN-002, rebuilt on the docs/02 §12
 * normalized model (two-level selection: work_mode → craft inside a
 * craft_family).
 *
 * THE single application surface for every new entrant: media business,
 * individual production crew, or allied event trade. The JoinGuild page is a
 * thin UI over this schema + submission path. Exactly one gateway path
 * exists — any future entry surface must route through here.
 *
 * §12 (builder pack): work_mode / craft_family / craft / application_status
 * are stable identifiers. application_status is DERIVED from work_mode here —
 * one source of truth, so a contradictory filing (allied trade filed as
 * accreditation) cannot exist.
 *
 * B8 (§5.8): the intake carries NO budget / guests / venue / coverage /
 * deliverables / motivation / second-shooter probe keys — those are
 * desk-side decisions, never intake questions. The schema is `.strict()`,
 * so a probe field cannot ride along on an application object.
 *
 * §1.6 (G4): women-only capability is captured as a portion-level
 * attestation (`womenOnlyCapable`) — the same portion grain the matcher
 * routes on (MATCH-009). No event-level blob.
 *
 * docs/02 §5: allied trades are NEVER filed as accreditation — they
 * pre-register. The WhatsApp brief stays the ONE desk brief builder
 * (`buildTalentBrief`, wave1 rail MATCH-011); the gateway is its only
 * talent-intake caller.
 */
import { z } from 'zod';
import { buildTalentBrief, buildWhatsAppHref } from '../whatsapp';

export const WORK_MODES = ['media_business', 'individual_crew', 'allied_trade'] as const;
export const CRAFT_FAMILIES = [
  'capture',
  'post',
  'equipment',
  'dispatch',
  'planning',
  'venue',
  'food',
  'decor',
  'technical',
  'styling',
  'entertainment',
  'transport',
  'safety',
  'other',
] as const;
export const APPLICATION_STATUSES = ['media_accreditation', 'allied_preregistration'] as const;

export type WorkMode = (typeof WORK_MODES)[number];
export type CraftFamily = (typeof CRAFT_FAMILIES)[number];
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

/** docs/02 §5: allied trades pre-register; every media path accredits. */
export function applicationStatusFor(workMode: WorkMode): ApplicationStatus {
  return workMode === 'allied_trade' ? 'allied_preregistration' : 'media_accreditation';
}

export const TALENT_APPLICATION_SCHEMA = z
  .object({
    /* §12 normalized model — the two-level selection. */
    work_mode: z.enum(WORK_MODES),
    craft_family: z.enum(CRAFT_FAMILIES),
    craft: z.string().min(1, 'Select your main craft.'),
    /** Set 'other' + otherCraft; the gateway resolves the trimmed wording. */
    otherCraft: z.string().optional(),

    /* Essentials. */
    name: z.string().min(2, 'Your name, as clients should see it.'),
    homeCity: z.string().min(1, 'Select the city you are based in.'),
    workCities: z.array(z.string().min(1)).min(1, 'Select at least one city you can work in.'),
    phone: z.string().min(7, 'A phone or WhatsApp number the desk can reach you on.'),

    /* §1.6 portion-level attestation — capability, not an event-level blob. */
    womenOnlyCapable: z.boolean(),

    /* Capacity and working area (step 5). */
    availability: z.array(z.string().min(1)).optional(),
    years: z.string().optional(),
    chargeUnit: z.string().optional(),
    teamSize: z.string().optional(),
    jobSize: z.string().optional(),
    firmName: z.string().optional(),
    crewSize: z.string().optional(),

    /* Craft-adaptive answers — optional strings, only the relevant group is shown. */
    /* Shooters and camera crew. */
    kit: z.string().optional(),
    role: z.string().optional(),
    rawHandoff: z.string().optional(),
    /* Editors, colorists, retouchers. */
    postWorkType: z.string().optional(),
    software: z.string().optional(),
    workstation: z.string().optional(),
    monthlyCapacity: z.string().optional(),
    turnaround: z.string().optional(),
    reviewRounds: z.string().optional(),
    fileTransfer: z.string().optional(),
    /* Sound, lighting and technical crew. */
    kitOwnership: z.string().optional(),
    setupStrike: z.string().optional(),
    overtimeRule: z.string().optional(),
    powerNeeds: z.string().optional(),
    /* Drivers and dispatch individuals. */
    vehicle: z.string().optional(),
    licenceStatus: z.string().optional(),
    outstationRoutes: z.string().optional(),
    overnightAvailability: z.string().optional(),
    fuelTollNeeds: z.string().optional(),
    /* Allied trade craft notes (rate, programme length, group size…). */
    craftNotes: z.string().optional(),

    /* Money needed before work + recurring problem (step 7). */
    stuckMoney: z.string().optional(),
    preWorkCosts: z.array(z.string().min(1)).optional(),
    advanceTiming: z.array(z.string().min(1)).optional(),
    topProblem: z.array(z.string().min(1)).optional(),

    /* Sign-off preferences (allied universal questions 9–10). */
    signOff: z.string().optional(),
    settlementNeed: z.string().optional(),

    /* Portfolio + referrals. */
    links: z.string().optional(),
    referrals: z.string().optional(),
  })
  .strict();

// 00-index §6a: never trust z.infer under this tsconfig — the interface is
// the TS truth.
export interface TalentApplication {
  work_mode: WorkMode;
  craft_family: CraftFamily;
  craft: string;
  otherCraft?: string;
  name: string;
  homeCity: string;
  workCities: string[];
  phone: string;
  womenOnlyCapable: boolean;
  availability?: string[];
  years?: string;
  chargeUnit?: string;
  teamSize?: string;
  jobSize?: string;
  firmName?: string;
  crewSize?: string;
  kit?: string;
  role?: string;
  rawHandoff?: string;
  postWorkType?: string;
  software?: string;
  workstation?: string;
  monthlyCapacity?: string;
  turnaround?: string;
  reviewRounds?: string;
  fileTransfer?: string;
  kitOwnership?: string;
  setupStrike?: string;
  overtimeRule?: string;
  powerNeeds?: string;
  vehicle?: string;
  licenceStatus?: string;
  outstationRoutes?: string;
  overnightAvailability?: string;
  fuelTollNeeds?: string;
  craftNotes?: string;
  stuckMoney?: string;
  preWorkCosts?: string[];
  advanceTiming?: string[];
  topProblem?: string[];
  signOff?: string;
  settlementNeed?: string;
  links?: string;
  referrals?: string;
}

export type TalentApplicationValues = TalentApplication;

/** Validate unknown input against the gateway contract; throws with detail. */
export function parseTalentApplication(input: unknown): TalentApplication {
  const result = TALENT_APPLICATION_SCHEMA.safeParse(input);
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`[talent-gateway] invalid application: ${detail}`);
  }
  return result.data as TalentApplication;
}

export interface GatewaySubmission {
  /** The human-readable WhatsApp brief the desk reads (MATCH-011 rails). */
  brief: string;
  /** The wa.me href — single desk line, unchanged (wave1 rail). */
  whatsappHref: string;
}

/**
 * The ONE submission path: validate through the gateway schema, derive the
 * application status, resolve the craft wording, compile the desk brief.
 * Throws on any schema violation — including unknown (probe) keys, which
 * `.strict()` refuses.
 */
export function submitTalentApplication(
  input: unknown,
  lang: 'en' | 'ur' = 'en',
): GatewaySubmission {
  const v = parseTalentApplication(input);
  const craft =
    v.craft === 'other' && v.otherCraft && v.otherCraft.trim().length > 0
      ? v.otherCraft.trim()
      : v.craft;
  const brief = buildTalentBrief({ ...v, craft }, lang);
  return Object.freeze({ brief, whatsappHref: buildWhatsAppHref(brief) });
}
