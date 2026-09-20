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
  { days: 3, title: 'Traditional Trilogy', description: 'Mehndi, Nikah & Walima', recommended: true },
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
    description: 'Mehndi, Nikah, Baraat and/or Walima — the full celebration',
    allowedTiers: ALL_TIERS,
    defaultTier: 'Silver',
    durationOptions: WEDDING_FULL,
    defaultDays: 3,
    allowedAddons: ['Drone Coverage','Same-day Highlights','Premium Album','Extended Family Portraits','Bridal Preparation Coverage','Cinematic Reel'],
    priceMultiplier: 1.0,
  },
  {
    id: 'mehndi-barat',
    label: 'Mehndi + Baraat',
    category: 'wedding',
    description: 'Two-day pairing: Mehndi night and Baraat',
    allowedTiers: ALL_TIERS,
    defaultTier: 'Silver',
    durationOptions: WEDDING_PAIR,
    defaultDays: 2,
    allowedAddons: ['Drone Coverage','Same-day Highlights','Premium Album','Extended Family Portraits','Bridal Preparation Coverage','Cinematic Reel'],
    priceMultiplier: 0.95,
  },
  {
    id: 'barat-walima',
    label: 'Baraat + Walima',
    category: 'wedding',
    description: 'Two-day pairing: Baraat and Walima reception',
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
    label: 'Baraat / Rukhsati (only)',
    category: 'wedding',
    description: 'Single-day Baraat / Rukhsati coverage',
    allowedTiers: ALL_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Baraat / Rukhsati coverage'),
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
    label: 'Nikah (standalone)',
    category: 'ceremony',
    description: 'Intimate Nikah ceremony coverage',
    allowedTiers: NON_PREMIUM,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Nikah ceremony coverage'),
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
    allowedAddons: ['Drone Coverage','Twilight / Dusk Shots','Floor Plan Capture','Virtual Tour (360°)'],
    priceMultiplier: 0.65,
  },
  {
    id: 'airbnb-hospitality',
    label: 'Airbnb / Hospitality Listing',
    category: 'commercial',
    description: 'Short-term rental, guest house & hotel photography',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Half-day listing shoot'),
    defaultDays: 1,
    allowedAddons: ['Drone Coverage','Twilight / Dusk Shots','Virtual Tour (360°)','Floor Plan Capture'],
    priceMultiplier: 0.6,
  },
  {
    id: 'restaurant-cafe',
    label: 'Restaurant / Café Shoot',
    category: 'commercial',
    description: 'Interior, ambience & menu photography',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Half-day venue & food shoot'),
    defaultDays: 1,
    allowedAddons: ['Twilight / Dusk Shots','Product Styling','Branded Highlight Reel','Social Media Cutdowns'],
    priceMultiplier: 0.6,
  },
  {
    id: 'food-photography',
    label: 'Food & Menu Photography',
    category: 'commercial',
    description: 'Studio or on-site food styling for menus & delivery apps',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Half-day food session'),
    defaultDays: 1,
    allowedAddons: ['Product Styling','Social Media Cutdowns','Same-day Edit Delivery'],
    priceMultiplier: 0.55,
  },
  {
    id: 'product-ecom',
    label: 'Product / E-commerce',
    category: 'commercial',
    description: 'White-background & lifestyle product photography',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: [
      { days: 1, title: 'Single Day', description: 'Up to 25 SKUs', recommended: true },
      { days: 2, title: 'Two-Day Catalog', description: 'Larger catalog or hero set' },
    ],
    defaultDays: 1,
    allowedAddons: ['Product Styling','Model / Talent Coordination','Same-day Edit Delivery'],
    priceMultiplier: 0.55,
  },
  {
    id: 'fashion-lookbook',
    label: 'Fashion / Lookbook',
    category: 'commercial',
    description: 'Brand lookbooks, editorial & campaign shoots',
    allowedTiers: NON_PREMIUM,
    defaultTier: 'Silver',
    durationOptions: [
      { days: 1, title: 'Single Day', description: 'One location, one look set', recommended: true },
      { days: 2, title: 'Two-Day Campaign', description: 'Multiple looks or locations' },
    ],
    defaultDays: 1,
    allowedAddons: ['Product Styling','Model / Talent Coordination','Hair & Makeup On-set','Branded Highlight Reel','Social Media Cutdowns'],
    priceMultiplier: 0.85,
  },
  {
    id: 'corporate-headshots',
    label: 'Corporate Headshots',
    category: 'commercial',
    description: 'Team & executive headshots, on-site or studio',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Half-day headshot session'),
    defaultDays: 1,
    allowedAddons: ['Hair & Makeup On-set','Same-day Edit Delivery'],
    priceMultiplier: 0.5,
  },
  {
    id: 'corporate-event',
    label: 'Corporate Event',
    category: 'commercial',
    description: 'Conferences, launches & company functions',
    allowedTiers: NON_PREMIUM,
    defaultTier: 'Silver',
    durationOptions: [
      { days: 1, title: 'Single Day', description: 'One day of event coverage', recommended: true },
      { days: 2, title: 'Two-Day Coverage', description: 'Multi-day conference or summit' },
    ],
    defaultDays: 1,
    allowedAddons: ['Multi-camera Coverage','Live Streaming','Speaker / Stage Coverage','Branded Highlight Reel','Social Media Cutdowns','Same-day Edit Delivery'],
    priceMultiplier: 0.9,
  },
  {
    id: 'conference-stage',
    label: 'Conference / Summit',
    category: 'commercial',
    description: 'Large-format conferences with stage & speaker coverage',
    allowedTiers: ALL_TIERS,
    defaultTier: 'Gold',
    durationOptions: [
      { days: 1, title: 'Single Day', description: 'One day of stage & sessions', recommended: true },
      { days: 2, title: 'Two-Day', description: 'Two days of programming' },
      { days: 3, title: 'Three-Day', description: 'Full multi-track summit' },
    ],
    defaultDays: 2,
    allowedAddons: ['Multi-camera Coverage','Live Streaming','Speaker / Stage Coverage','Interview Coverage','Branded Highlight Reel','Social Media Cutdowns','Teleprompter & Audio Kit'],
    priceMultiplier: 1.0,
  },
  {
    id: 'product-launch',
    label: 'Product Launch / Brand Activation',
    category: 'commercial',
    description: 'Launch events, pop-ups & brand activations',
    allowedTiers: NON_PREMIUM,
    defaultTier: 'Silver',
    durationOptions: SINGLE('Single-day activation'),
    defaultDays: 1,
    allowedAddons: ['Multi-camera Coverage','Live Streaming','Branded Highlight Reel','Social Media Cutdowns','Same-day Edit Delivery'],
    priceMultiplier: 0.85,
  },
  {
    id: 'commercial-video',
    label: 'Commercial Video / Ad Spot',
    category: 'commercial',
    description: 'Branded commercials, ad spots & promotional films',
    allowedTiers: NON_PREMIUM,
    defaultTier: 'Silver',
    durationOptions: [
      { days: 1, title: 'Single Day Shoot', description: 'One-day production', recommended: true },
      { days: 2, title: 'Two-Day Shoot', description: 'Multi-location production' },
    ],
    defaultDays: 1,
    allowedAddons: ['Model / Talent Coordination','Hair & Makeup On-set','Multi-camera Coverage','Teleprompter & Audio Kit','Branded Highlight Reel','Social Media Cutdowns'],
    priceMultiplier: 0.95,
  },
  {
    id: 'social-content',
    label: 'Social Media Content Day',
    category: 'commercial',
    description: 'Batch-produce reels & posts for a brand month',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Single-day content batch'),
    defaultDays: 1,
    allowedAddons: ['Product Styling','Model / Talent Coordination','Social Media Cutdowns','Same-day Edit Delivery'],
    priceMultiplier: 0.6,
  },
  {
    id: 'school-graduation',
    label: 'School / Graduation',
    category: 'commercial',
    description: 'Graduation ceremonies, school events & class portraits',
    allowedTiers: ENTRY_TIERS,
    defaultTier: 'Bronze',
    durationOptions: SINGLE('Single-day ceremony coverage'),
    defaultDays: 1,
    allowedAddons: ['Multi-camera Coverage','Speaker / Stage Coverage','Premium Album'],
    priceMultiplier: 0.6,
  },
  {
    id: 'sports-event',
    label: 'Sports Event',
    category: 'commercial',
    description: 'Tournaments, matches & sports highlight reels',
    allowedTiers: NON_PREMIUM,
    defaultTier: 'Silver',
    durationOptions: [
      { days: 1, title: 'Single Day', description: 'One match or session', recommended: true },
      { days: 2, title: 'Two-Day', description: 'Tournament weekend' },
    ],
    defaultDays: 1,
    allowedAddons: ['Multi-camera Coverage','Branded Highlight Reel','Social Media Cutdowns','Same-day Edit Delivery'],
    priceMultiplier: 0.75,
  },
  {
    id: 'ngo-documentary',
    label: 'NGO / Documentary',
    category: 'commercial',
    description: 'NGO storytelling, field work & documentary coverage',
    allowedTiers: NON_PREMIUM,
    defaultTier: 'Silver',
    durationOptions: [
      { days: 1, title: 'Single Day', description: 'One-day field shoot', recommended: true },
      { days: 2, title: 'Two-Day', description: 'Multi-site coverage' },
      { days: 3, title: 'Three-Day', description: 'Extended field documentary' },
    ],
    defaultDays: 1,
    allowedAddons: ['Interview Coverage','Multi-camera Coverage','Teleprompter & Audio Kit','Branded Highlight Reel'],
    priceMultiplier: 0.8,
  },
  {
    id: 'political-rally',
    label: 'Political / Public Rally',
    category: 'commercial',
    description: 'Rallies, press events & public addresses',
    allowedTiers: NON_PREMIUM,
    defaultTier: 'Silver',
    durationOptions: SINGLE('Single-day event coverage'),
    defaultDays: 1,
    allowedAddons: ['Multi-camera Coverage','Live Streaming','Speaker / Stage Coverage','Drone Coverage','Same-day Edit Delivery'],
    priceMultiplier: 0.85,
  },
  {
    id: 'concert-performance',
    label: 'Concert / Live Performance',
    category: 'commercial',
    description: 'Concerts, gigs & live stage performances',
    allowedTiers: NON_PREMIUM,
    defaultTier: 'Silver',
    durationOptions: SINGLE('Single-show coverage'),
    defaultDays: 1,
    allowedAddons: ['Multi-camera Coverage','Live Streaming','Speaker / Stage Coverage','Branded Highlight Reel','Social Media Cutdowns'],
    priceMultiplier: 0.85,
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
  'Virtual Tour (360°)': 14000,
  'Product Styling': 12000,
  'Model / Talent Coordination': 20000,
  'Hair & Makeup On-set': 15000,
  'Multi-camera Coverage': 22000,
  'Live Streaming': 30000,
  'Speaker / Stage Coverage': 12000,
  'Branded Highlight Reel': 20000,
  'Social Media Cutdowns': 12000,
  'Interview Coverage': 15000,
  'Teleprompter & Audio Kit': 10000,
  'Same-day Edit Delivery': 10000,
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
  'Virtual Tour (360°)': 'Interactive 360° walkthrough for listings',
  'Product Styling': 'On-set styling, props & art direction',
  'Model / Talent Coordination': 'Casting and managing models or talent',
  'Hair & Makeup On-set': 'On-site grooming for talent',
  'Multi-camera Coverage': 'Two or more synchronized cameras',
  'Live Streaming': 'Multi-platform live broadcast',
  'Speaker / Stage Coverage': 'Dedicated coverage of stage & speakers',
  'Branded Highlight Reel': 'Polished brand-ready highlight film',
  'Social Media Cutdowns': 'Vertical cutdowns for Reels, TikTok & Shorts',
  'Interview Coverage': 'Sit-down interview setup with audio',
  'Teleprompter & Audio Kit': 'Teleprompter and pro audio recording',
  'Same-day Edit Delivery': 'Hero edits delivered same day',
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
