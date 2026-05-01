// Shared event/tier/addon matrix used by the Package Builder and the Contact form.
// Single source of truth so impossible combinations cannot appear.

export type TierId = 'Bronze' | 'Silver' | 'Gold' | 'Platinum';

export type AddonId =
  | 'Drone Coverage'
  | 'Same-day Highlights'
  | 'Premium Album'
  | 'Extended Family Portraits'
  | 'Bridal Preparation Coverage'
  | 'Cinematic Reel'
  | 'Twilight / Dusk Shots'
  | 'Floor Plan Capture'
  | 'Virtual Tour (360°)'
  | 'Product Styling'
  | 'Model / Talent Coordination'
  | 'Hair & Makeup On-set'
  | 'Multi-camera Coverage'
  | 'Live Streaming'
  | 'Speaker / Stage Coverage'
  | 'Branded Highlight Reel'
  | 'Social Media Cutdowns'
  | 'Interview Coverage'
  | 'Teleprompter & Audio Kit'
  | 'Same-day Edit Delivery';

export interface DurationOption {
  days: number;
  title: string;
  description: string;
  recommended?: boolean;
}

export type EventCategory = 'wedding' | 'ceremony' | 'family' | 'commercial';

export interface EventDefinition {
  id: string;
  label: string;
  category: EventCategory;
  description: string;
  allowedTiers: TierId[];
  defaultTier: TierId;
  durationOptions: DurationOption[];
  defaultDays: number;
  allowedAddons: AddonId[];
  priceMultiplier: number;
}

const SINGLE = (description: string): DurationOption[] => [
  { days: 1, title: 'Single Day Coverage', description, recommended: true },
];

const WEDDING_FULL: DurationOption[] = [
  { days: 2, title: 'Two-Day Journey', description: 'Two key functions back-to-back' },
  { days: 3, title: 'Traditional Trilogy', description: 'Mehndi, Nikkah & Walima', recommended: true },
  { days: 4, title: 'Extended Celebration', description: 'Four full days of coverage' },
  { days: 5, title: 'Grand Celebration', description: 'Five days, every ritual covered' },
];

const WEDDING_PAIR: DurationOption[] = [
  { days: 2, title: 'Two-Day Coverage', description: 'Both events covered end-to-end', recommended: true },
];

const ALL_TIERS: TierId[] = ['Bronze', 'Silver', 'Gold', 'Platinum'];
const NON_PREMIUM: TierId[] = ['Bronze', 'Silver', 'Gold'];
const ENTRY_TIERS: TierId[] = ['Bronze', 'Silver'];

export const EVENTS: EventDefinition[] = [
  {
    id: 'wedding-full',
    label: 'Full Wedding (multi-day)',
    category: 'wedding',
    description: 'Mehndi, Nikkah, Barat and/or Walima — the full celebration',
    allowedTiers: ALL_TIERS,
    defaultTier: 'Silver',
    durationOptions: WEDDING_FULL,
    defaultDays: 3,
    allowedAddons: ['Drone Coverage','Same-day Highlights','Premium Album','Extended Family Portraits','Bridal Preparation Coverage','Cinematic Reel'],
    priceMultiplier: 1.0,
  },
  {
    id: 'mehndi-barat',
    label: 'Mehndi + Barat',
    category: 'wedding',
    description: 'Two-day pairing: Mehndi night and Barat',
    allowedTiers: ALL_TIERS,
    defaultTier: 'Silver',
    durationOptions: WEDDING_PAIR,
    defaultDays: 2,
    allowedAddons: ['Drone Coverage','Same-day Highlights','Premium Album','Extended Family Portraits','Bridal Preparation Coverage','Cinematic Reel'],
    priceMultiplier: 0.95,
  },
  {
    id: 'barat-walima',
    label: 'Barat + Walima',
    category: 'wedding',
    description: 'Two-day pairing: Barat and Walima reception',
    allowedTiers: ALL_TIERS,
    defaultTier: 'Silver',
    durationOptions: WEDDING_PAIR,
    defaultDays: 2,
    allowedAddons: ['Drone Coverage','Same-day Highlights','Premium Album','Extended Family Portraits','Bridal Preparation Coverage','Cinematic Reel'],
    priceMultiplier: 0.95,
  },
  {
    id: 'mehndi',
    label: 'Mehndi (only)',
    category: 'wedding',
    description: 'Single-day Mehndi coverage',
    allowedTiers: ALL_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Mehndi night coverage'),
    defaultDays: 1,
    allowedAddons: ['Same-day Highlights','Premium Album','Extended Family Portraits','Cinematic Reel'],
    priceMultiplier: 0.85,
  },
  {
    id: 'barat',
    label: 'Barat / Rukhsati (only)',
    category: 'wedding',
    description: 'Single-day Barat / Rukhsati coverage',
    allowedTiers: ALL_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Barat / Rukhsati coverage'),
    defaultDays: 1,
    allowedAddons: ['Drone Coverage','Same-day Highlights','Premium Album','Extended Family Portraits','Bridal Preparation Coverage','Cinematic Reel'],
    priceMultiplier: 0.9,
  },
  {
    id: 'walima',
    label: 'Walima / Reception (only)',
    category: 'wedding',
    description: 'Single-day Walima or reception coverage',
    allowedTiers: ALL_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Walima / reception coverage'),
    defaultDays: 1,
    allowedAddons: ['Same-day Highlights','Premium Album','Extended Family Portraits','Cinematic Reel'],
    priceMultiplier: 0.85,
  },
  {
    id: 'nikkah',
    label: 'Nikkah (standalone)',
    category: 'ceremony',
    description: 'Intimate Nikkah ceremony coverage',
    allowedTiers: NON_PREMIUM,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Nikkah ceremony coverage'),
    defaultDays: 1,
    allowedAddons: ['Same-day Highlights','Premium Album','Extended Family Portraits'],
    priceMultiplier: 0.8,
  },
  {
    id: 'engagement',
    label: 'Engagement / Mangni',
    category: 'ceremony',
    description: 'Engagement ceremony coverage',
    allowedTiers: NON_PREMIUM,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Engagement ceremony coverage'),
    defaultDays: 1,
    allowedAddons: ['Same-day Highlights','Premium Album','Extended Family Portraits'],
    priceMultiplier: 0.7,
  },
  {
    id: 'dholki',
    label: 'Dholki / Mayun',
    category: 'ceremony',
    description: 'Pre-wedding Dholki or Mayun gathering',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Dholki / Mayun coverage'),
    defaultDays: 1,
    allowedAddons: ['Same-day Highlights','Premium Album'],
    priceMultiplier: 0.6,
  },
  {
    id: 'bridal-shower',
    label: 'Bridal Shower',
    category: 'ceremony',
    description: 'Private bridal shower coverage',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Bridal shower coverage'),
    defaultDays: 1,
    allowedAddons: ['Same-day Highlights','Premium Album'],
    priceMultiplier: 0.6,
  },
  {
    id: 'family-portraits',
    label: 'Family Portraits',
    category: 'family',
    description: 'Studio or on-location family portrait session',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Portrait session'),
    defaultDays: 1,
    allowedAddons: ['Premium Album','Extended Family Portraits'],
    priceMultiplier: 0.5,
  },
  {
    id: 'couple-shoot',
    label: 'Couple Shoot',
    category: 'family',
    description: 'Pre-wedding or anniversary couple shoot',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Couple session'),
    defaultDays: 1,
    allowedAddons: ['Premium Album','Cinematic Reel'],
    priceMultiplier: 0.55,
  },
  {
    id: 'anniversary',
    label: 'Anniversary',
    category: 'family',
    description: 'Intimate anniversary session',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Anniversary session'),
    defaultDays: 1,
    allowedAddons: ['Premium Album','Extended Family Portraits'],
    priceMultiplier: 0.6,
  },
  {
    id: 'birthday',
    label: 'Birthday',
    category: 'family',
    description: 'Birthday celebration coverage',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Birthday party coverage'),
    defaultDays: 1,
    allowedAddons: ['Same-day Highlights','Premium Album'],
    priceMultiplier: 0.5,
  },
  {
    id: 'maternity',
    label: 'Maternity',
    category: 'family',
    description: 'Maternity portrait session',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Maternity session'),
    defaultDays: 1,
    allowedAddons: ['Premium Album'],
    priceMultiplier: 0.5,
  },
  {
    id: 'newborn-aqiqah',
    label: 'Newborn / Aqiqah',
    category: 'family',
    description: 'Newborn or Aqiqah ceremony coverage',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Newborn / Aqiqah coverage'),
    defaultDays: 1,
    allowedAddons: ['Premium Album','Extended Family Portraits'],
    priceMultiplier: 0.55,
  },
  {
    id: 'real-estate',
    label: 'Real Estate / Property Shoot',
    category: 'commercial',
    description: 'Property marketing photography',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Half-day property shoot'),
    defaultDays: 1,
    allowedAddons: ['Drone Coverage','Twilight / Dusk Shots','Floor Plan Capture'],
    priceMultiplier: 0.65,
  },
];

export const TIERS: Record<TierId, {
  basePrice: number;
  teamSize: string;
  description: string;
  features: string[];
  includedServices: string[];
}> = {
  Bronze: {
    basePrice: 50000,
    teamSize: '1–2 photographers',
    description: 'Essential coverage with unlimited photos',
    features: ['Unlimited digital photos', 'Professional editing', 'Online gallery'],
    includedServices: ['Photography', 'Basic Editing', 'Online Gallery'],
  },
  Silver: {
    basePrice: 75000,
    teamSize: '2–3 team members',
    description: 'Photo + video, premium editing',
    features: ['Everything in Bronze', 'Videography coverage', 'Same-day highlights', 'Premium editing'],
    includedServices: ['Photography', 'Videography', 'Basic Editing', 'Online Gallery', 'Same-day Highlights'],
  },
  Gold: {
    basePrice: 100000,
    teamSize: '3–4 team members',
    description: 'White-glove service with drone',
    features: ['Everything in Silver', 'Drone coverage', 'Extended hours', 'Priority editing', 'Dedicated coordinator'],
    includedServices: ['Photography', 'Videography', 'Advanced Editing', 'Online Gallery', 'Same-day Highlights', 'Drone Coverage', 'Extended Coverage'],
  },
  Platinum: {
    basePrice: 150000,
    teamSize: '4+ team members',
    description: 'Complete luxury experience',
    features: ['Everything in Gold', 'Multiple videographers', 'Premium album', 'Live streaming', '24/7 support'],
    includedServices: ['Photography', 'Videography', 'Advanced Editing', 'Online Gallery', 'Same-day Highlights', 'Drone Coverage', 'Extended Coverage', 'Premium Album', 'Multiple Videographers'],
  },
};

export const ADDON_PRICING: Record<AddonId, number> = {
  'Drone Coverage': 15000,
  'Same-day Highlights': 10000,
  'Premium Album': 25000,
  'Extended Family Portraits': 8000,
  'Bridal Preparation Coverage': 12000,
  'Cinematic Reel': 18000,
  'Twilight / Dusk Shots': 9000,
  'Floor Plan Capture': 7000,
};

export const ADDON_DESCRIPTIONS: Record<AddonId, string> = {
  'Drone Coverage': 'Breathtaking aerial perspectives',
  'Same-day Highlights': 'Share the magic immediately',
  'Premium Album': 'Luxury keepsake for generations',
  'Extended Family Portraits': 'Multi-generational memories',
  'Bridal Preparation Coverage': 'Behind-the-scenes bridal moments',
  'Cinematic Reel': 'Short cinematic film of your day',
  'Twilight / Dusk Shots': 'Golden-hour & twilight property shots',
  'Floor Plan Capture': '2D floor plan capture for listings',
};

export const getEventById = (id: string): EventDefinition | undefined =>
  EVENTS.find((e) => e.id === id);

export const EVENT_CATEGORY_LABEL: Record<EventCategory, string> = {
  wedding: 'Wedding',
  ceremony: 'Ceremony',
  family: 'Family & Portraits',
  commercial: 'Commercial',
};

export function sanitizeSelection(
  event: EventDefinition,
  prev: { tier?: TierId | ''; days?: number; addons?: string[] } = {},
): { tier: TierId; days: number; addons: AddonId[] } {
  const tier = prev.tier && event.allowedTiers.includes(prev.tier as TierId)
    ? (prev.tier as TierId)
    : event.defaultTier;

  const validDays = event.durationOptions.map((d) => d.days);
  const days = prev.days && validDays.includes(prev.days) ? prev.days : event.defaultDays;

  const addons = (prev.addons ?? []).filter((a): a is AddonId =>
    (event.allowedAddons as string[]).includes(a),
  );

  return { tier, days, addons };
}
