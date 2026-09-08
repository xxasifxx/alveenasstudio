/**
 * Typed creator registry for the Accredited Talent Network.
 *
 * Honest-data policy (non-negotiable):
 *   - No invented photographers. The roster ships with the one real, verified
 *     entry (Alveena, Tier 1) and grows exclusively through guild intake
 *     (/join-guild) after PCP audit.
 *   - No fabricated rates, ratings, or delivery percentages. Optional fields
 *     (startingDayRatePkr, gearManifest) are omitted rather than invented and
 *     render as honest fallback copy ("Pricing by consultation",
 *     "Gear audit on request").
 *   - Special-casing is data-driven: the Dignitas enquiry routing and the
 *     canon-authority banner key off optional profile fields, never off name
 *     checks.
 */

// ---------------------------------------------------------------------------
// Enums & label maps
// ---------------------------------------------------------------------------

export type TalentTier = 'lead-auteur' | 'certified-professional' | 'guild-apprentice';

export const TALENT_TIERS: readonly TalentTier[] = [
  'lead-auteur',
  'certified-professional',
  'guild-apprentice',
] as const;

export const TIER_LABELS: Record<TalentTier, string> = {
  'lead-auteur': 'Tier 1 · Lead Auteur',
  'certified-professional': 'Tier 2 · Certified Professional',
  'guild-apprentice': 'Tier 3 · Guild Apprentice',
};

export type TalentCategory =
  | 'ladies-only-wedding'
  | 'cinematic-wedding-film'
  | 'commercial-catalogue'
  | 'executive-headshots'
  | 'drone-cinematography';

export const TALENT_CATEGORIES: readonly TalentCategory[] = [
  'ladies-only-wedding',
  'cinematic-wedding-film',
  'commercial-catalogue',
  'executive-headshots',
  'drone-cinematography',
] as const;

export const CATEGORY_LABELS: Record<TalentCategory, string> = {
  'ladies-only-wedding': 'Ladies-Only Wedding',
  'cinematic-wedding-film': 'Cinematic Wedding Film',
  'commercial-catalogue': 'Commercial & Catalogue',
  'executive-headshots': 'Executive Headshots',
  'drone-cinematography': 'Drone Cinematography',
};

export type ServiceCity = 'sialkot' | 'lahore' | 'islamabad' | 'rawalpindi';

export const SERVICE_CITIES: readonly ServiceCity[] = [
  'sialkot',
  'lahore',
  'islamabad',
  'rawalpindi',
] as const;

export const CITY_LABELS: Record<ServiceCity, string> = {
  sialkot: 'Sialkot',
  lahore: 'Lahore',
  islamabad: 'Islamabad',
  rawalpindi: 'Rawalpindi',
};

// ---------------------------------------------------------------------------
// Network constants
// ---------------------------------------------------------------------------

/** Central studio WhatsApp line — all matching & intake flows route here. */
export const STUDIO_WHATSAPP_NUMBER = '923275324081';

/**
 * Tier 1 engagements route through the Atelier (dignitas-events.com).
 * Referenced via profile.enquiryUrl so routing stays data-driven.
 */
export const DIGNITAS_ENQUIRY_URL = 'https://dignitas-events.com';

// ---------------------------------------------------------------------------
// Profile shape
// ---------------------------------------------------------------------------

export interface TalentProfile {
  slug: string;
  name: string;
  tier: TalentTier;
  cities: ServiceCity[];
  categories: TalentCategory[];
  /** Available for all-female crew assignment (Women's Wing). */
  allFemale: boolean;
  tagline: string;
  bio: string;
  languages: string[];
  portfolioImages: string[];
  /**
   * Honest-data policy: omit rather than invent. Missing renders
   * "Pricing by consultation based on production scope."
   */
  startingDayRatePkr?: number;
  /**
   * Verified under guild audit. Omit rather than invent — missing renders
   * "Gear audit on request" copy.
   */
  gearManifest?: string[];
  /** Tier 1 calendars are capped by canon. */
  capacityCapped?: boolean;
  /** When set, enquiries route here instead of the studio WhatsApp line. */
  enquiryUrl?: string;
  /** Women's Wing office held by this creator (e.g. President-designate). */
  womenWingRole?: string;
  /** Custodian of the PCP Standard canon — drives the gold authority banner. */
  canonAuthority?: string;
}

// ---------------------------------------------------------------------------
// The roster — one real entry. Everything else arrives via guild intake.
// ---------------------------------------------------------------------------

export const TALENT_ROSTER: TalentProfile[] = [
  {
    slug: 'alveena',
    name: 'Alveena Asif',
    tier: 'lead-auteur',
    cities: ['sialkot', 'lahore', 'islamabad', 'rawalpindi'],
    categories: ['ladies-only-wedding', 'cinematic-wedding-film'],
    allFemale: true,
    tagline: 'Founding auteur — cinematic wedding & pardah-respectful coverage.',
    bio: 'Founding auteur of the Accredited Talent Network and custodian of the PCP Standard canon. Alveena shoots a capacity-capped calendar of cinematic wedding and ladies-only commissions across the Golden Triangle, with Tier 1 engagements routed through the Atelier.',
    languages: ['Urdu', 'Punjabi', 'English'],
    portfolioImages: [
      '/lovable-uploads/bride-red-bridal-closeup.jpg',
      '/lovable-uploads/wedding-couple-portrait.jpg',
      '/lovable-uploads/mehndi-bride-hands.jpg',
      '/lovable-uploads/couple-chandeliers-backdrop.jpg',
    ],
    capacityCapped: true,
    enquiryUrl: DIGNITAS_ENQUIRY_URL,
    womenWingRole:
      "President-designate, Women's Wing — All Sialkot Videography & Photography Association",
    canonAuthority: 'Founding auteur and custodian of the PCP Standard canon.',
  },
];

// ---------------------------------------------------------------------------
// Lookup & honest empty states
// ---------------------------------------------------------------------------

export const getTalentBySlug = (slug: string): TalentProfile | undefined =>
  TALENT_ROSTER.find((p) => p.slug === slug);

/**
 * Empty-state copy used whenever a filter combination has no listed creators.
 * A thin roster is a recruiting state, never a broken state.
 */
export const ROSTER_EMPTY_STATE = (context?: string): string =>
  `Founding cohort onboarding${context ? ` in ${context}` : ''} — roster opening, applications under review.`;

// ---------------------------------------------------------------------------
// WhatsApp builders (single transport, always the central studio line)
// ---------------------------------------------------------------------------

export const buildTalentWhatsAppHref = (profile: TalentProfile): string => {
  const text =
    `Assalam o Alaikum! I found ${profile.name} (${TIER_LABELS[profile.tier]}) on the ` +
    `Accredited Talent Network and would like to request an accredited crew for a production. ` +
    `[Source: /talent/${profile.slug}]`;
  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

export const buildPortfolioWhatsAppHref = (profile: TalentProfile): string => {
  const text =
    `Assalam o Alaikum! Please share ${profile.name}'s full portfolio and availability ` +
    `(Accredited Talent Network). [Source: /talent/${profile.slug}]`;
  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};
