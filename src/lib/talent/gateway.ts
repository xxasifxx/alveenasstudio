/**
 * Unified talent intake gateway — TN-002 (Spec §A1.1, §1.6, §5 B8).
 *
 * THE single application surface for every new entrant (male and female).
 * The legacy JoinGuild page is superseded by this module: it is a thin UI
 * over this schema + submission path (harvest note on the page). Exactly one
 * gateway path exists — any future entry surface must route through here.
 *
 * B8 (§5.8): the intake carries NO budget / guests / venue / coverage /
 * deliverables / motivation / second-shooter probes — those are desk-side
 * decisions, never client- or talent-side intake questions. The schema is
 * `.strict()`, so a probe field cannot ride along on an application object.
 *
 * §1.6 (G4): women-only capability is captured as a portion-level
 * attestation (`womenOnlyCapable`) — the same portion grain the matcher
 * routes on (MATCH-009). No event-level blob.
 *
 * The WhatsApp brief stays the ONE desk brief builder
 * (`buildGuildBrief`, wave1 rail MATCH-011); the gateway is its only
 * talent-intake caller.
 */
import { z } from 'zod';
import { buildGuildBrief, buildWhatsAppHref } from '../whatsapp';

export const TALENT_APPLICATION_SCHEMA = z
  .object({
    name: z.string().min(2, 'Your name, as clients should see it.'),
    homeCity: z.string().min(1, 'Select the city you are based in.'),
    workCities: z.array(z.string().min(1)).min(1, 'Select at least one city you can work in.'),
    phone: z.string().min(7, 'A phone or WhatsApp number the desk can reach you on.'),
    craft: z.string().min(1, 'Select your main craft.'),
    otherCraft: z.string().optional(),
    experience: z
      .string()
      .min(20, 'A couple of lines in your own words is plenty — tell us what you have shot.'),
    links: z.string().optional(),
    leadDp: z.string().optional(),
    cameraSystems: z.string().optional(),
    /** §1.6 portion-level attestation — capability, not an event-level blob. */
    womenOnlyCapable: z.boolean(),
    availability: z.array(z.string().min(1)).min(1, 'Select at least one that fits.'),
    /** Self-assessed archetype picked at the hero: studio owner, senior operator, or peer vendor. */
    archetype: z.enum(['studio', 'operator', 'vendor']).optional(),
    /** Studio-shaped fields — optional additions, never probes. */
    firmName: z.string().optional(),
    crewSize: z.string().optional(),
    seasonalCapacity: z.string().optional(),
    /** Vault pre-registration: rough count of legacy archives (tape/DVD/drive) held. */
    legacyArchiveEstimate: z.string().optional(),
    /** Named vendors or peer studios the applicant recommends, freeform. */
    referrals: z.string().optional(),
  })
  .strict();

// 00-index §6a: never trust z.infer under this tsconfig — the interface is
// the TS truth.
export interface TalentApplication {
  name: string;
  homeCity: string;
  workCities: string[];
  phone: string;
  craft: string;
  otherCraft?: string;
  experience: string;
  links?: string;
  leadDp?: string;
  cameraSystems?: string;
  womenOnlyCapable: boolean;
  availability: string[];
  archetype?: 'studio' | 'operator' | 'vendor';
  firmName?: string;
  crewSize?: string;
  seasonalCapacity?: string;
  legacyArchiveEstimate?: string;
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
 * The ONE submission path: validate through the gateway schema, resolve the
 * craft wording, compile the desk brief. Throws on any schema violation —
 * including unknown (probe) keys, which `.strict()` refuses.
 */
export function submitTalentApplication(input: unknown): GatewaySubmission {
  const v = parseTalentApplication(input);
  const craft =
    v.craft === 'Other' && v.otherCraft && v.otherCraft.trim().length > 0
      ? v.otherCraft.trim()
      : v.craft;
  const brief = buildGuildBrief({
    name: v.name,
    homeCity: v.homeCity,
    workCities: v.workCities,
    phone: v.phone,
    craft,
    experience: v.experience,
    links: v.links,
    leadDp: v.leadDp,
    cameraSystems: v.cameraSystems,
    womenOnly: v.womenOnlyCapable,
    availability: v.availability,
    archetype: v.archetype,
    firmName: v.firmName,
    crewSize: v.crewSize,
    seasonalCapacity: v.seasonalCapacity,
    legacyArchiveEstimate: v.legacyArchiveEstimate,
    referrals: v.referrals,
  });
  return Object.freeze({ brief, whatsappHref: buildWhatsAppHref(brief) });
}
