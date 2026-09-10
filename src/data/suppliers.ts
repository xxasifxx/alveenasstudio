/**
 * Supplier registry — the accredited network.
 *
 * TO ADD A SUPPLIER: copy the Alveena block below, change the values, done.
 * Cities and gallery paths are plain strings — no other file needs editing.
 * `fromRatePKR` is optional: omit it and the profile shows
 * "Rate advised on enquiry".
 */

/** Public badge. Never expose `tier` — that is internal desk grading. */
export type VerificationBadge = 'network-verified' | 'association-verified';

/** Internal-only grading. Never render this on the public site. */
export type TalentTier = 'lead-auteur' | 'certified-professional' | 'guild-apprentice';

export type CraftId =
  | 'wedding-photography'
  | 'wedding-film-cinema'
  | 'portrait-family'
  | 'event-coverage'
  | 'commercial-brand'
  | 'real-estate-architecture'
  | 'editing-retouching'
  | 'drone-aerial'
  | 'other';

export const CRAFT_LABELS: Record<CraftId, string> = {
  'wedding-photography': 'Wedding photography',
  'wedding-film-cinema': 'Wedding film & cinema',
  'portrait-family': 'Portrait & family',
  'event-coverage': 'Event coverage',
  'commercial-brand': 'Commercial & brand',
  'real-estate-architecture': 'Real estate & architecture',
  'editing-retouching': 'Editing & retouching',
  'drone-aerial': 'Drone & aerial',
  other: 'Other craft',
};

export const CRAFT_OPTIONS: CraftId[] = [
  'wedding-photography',
  'wedding-film-cinema',
  'portrait-family',
  'event-coverage',
  'commercial-brand',
  'real-estate-architecture',
  'editing-retouching',
  'drone-aerial',
  'other',
];

/** Canonical city list used by the matcher and the directory filter. Open list — add freely. */
export const NETWORK_CITIES: string[] = [
  'Sialkot',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Gujranwala',
  'Faisalabad',
  'Multan',
  'Sargodha',
  'Bahawalpur',
  'Karachi',
  'Peshawar',
  'Hyderabad',
];

export const BADGE_LABELS: Record<VerificationBadge, string> = {
  'network-verified': 'Network-verified',
  'association-verified': 'Association-verified — accreditation in progress',
};

/** A member's Instagram reel, embedded on the profile and /work. */
export interface SupplierReel {
  permalink: string;
  caption?: string;
}

export interface Supplier {
  /** URL slug, e.g. /talent/alveena */
  slug: string;
  name: string;
  /** Public trust badge. */
  badge: VerificationBadge;
  /** Internal desk grading — never shown publicly. */
  tier: TalentTier;
  homeCity: string;
  /** Cities this supplier accepts bookings in. */
  citiesServed: string[];
  crafts: CraftId[];
  /** Capability flag: offers women-only / ladies-only coverage. */
  womenOnlyCrew: boolean;
  languages: string[];
  /** One line shown on the directory card. */
  headline: string;
  /** Profile page paragraph, plain words. */
  bio: string;
  /** Image paths under /lovable-uploads/. */
  gallery: string[];
  /** Optional starting rate. Omit = "Rate advised on enquiry". */
  fromRatePKR?: number;
  /** e.g. association office held by this member. */
  associationRole?: string;
  /** Quote ids from quoteRegistry shown on the profile. */
  quoteIds?: string[];
  /** Set false to hide from the directory without deleting. */
  active?: boolean;
  /** Instagram handle (without @) shown as credit. */
  instagramHandle?: string;
  /** Reels embedded on the profile page and /work. */
  reels?: SupplierReel[];
}

export const SUPPLIERS: Supplier[] = [
  {
    slug: 'alveena',
    name: 'Alveena Asif',
    badge: 'network-verified',
    tier: 'lead-auteur',
    homeCity: 'Sialkot',
    citiesServed: ['Sialkot', 'Lahore', 'Islamabad', 'Rawalpindi'],
    crafts: ['wedding-photography', 'wedding-film-cinema', 'portrait-family'],
    womenOnlyCrew: true,
    languages: ['Urdu', 'Punjabi', 'English'],
    headline: 'Ladies-only wedding photography and film, documented with dignity.',
    bio: 'Alveena Asif is the founding member of the Photo Studio Network Guild and President-designate of the Women\'s Wing of the All Sialkot Movie & Photographer Association. She photographs weddings the way families ask for them to be remembered: full of respect for the occasion, attentive to the women at its centre, and calm on the busiest day of the year. She works across Sialkot, Lahore, Islamabad and Rawalpindi, and leads ladies-only crews when the occasion calls for one.',
    gallery: [
      '/lovable-uploads/bride-red-bridal-closeup.jpg',
      '/lovable-uploads/wedding-couple-portrait.jpg',
      '/lovable-uploads/mehndi-bride-hands.jpg',
      '/lovable-uploads/couple-chandeliers-backdrop.jpg',
      '/lovable-uploads/nikah-ceremony-prayer.jpg',
      '/lovable-uploads/baraat-family-entrance.jpg',
      '/lovable-uploads/three-generations-women.jpg',
      '/lovable-uploads/bride-traditional-jewelry.jpg',
    ],
    associationRole:
      "President-designate, Women's Wing — All Sialkot Movie & Photographer Association",
    quoteIds: ['khan-nikah-2024', 'malik-mehndi-2024', 'syed-wedding-2023'],
  },
  {
    slug: 'rana-azaz',
    name: 'Rana Azaz',
    badge: 'association-verified',
    tier: 'certified-professional',
    homeCity: 'Gujranwala',
    citiesServed: ['Gujranwala', 'Sialkot'],
    crafts: ['wedding-photography', 'wedding-film-cinema', 'event-coverage'],
    womenOnlyCrew: false,
    languages: ['Urdu', 'Punjabi', 'English'],
    headline: 'Wedding photography and film from a Gujranwala studio head.',
    bio: 'Rana Azaz heads HS Film Productions, a wedding photography and film studio in Gujranwala. His reels follow baraats, mehndis and receptions across the Gujranwala circuit with a steady hand for colour and movement. He is association-verified, with his full network accreditation in progress at the desk.',
    gallery: [],
    instagramHandle: 'hs.film.productions',
    reels: [
      {
        permalink: 'https://www.instagram.com/reel/DYruKiGERvT/',
        caption: 'Wedding film reel — HS Film Productions',
      },
    ],
  },
  {
    slug: 'sobia-mughal',
    name: 'Sobia Mughal',
    badge: 'association-verified',
    tier: 'guild-apprentice',
    homeCity: 'Gujranwala',
    citiesServed: ['Gujranwala', 'Sialkot'],
    crafts: ['wedding-photography', 'portrait-family'],
    womenOnlyCrew: true,
    languages: ['Urdu', 'Punjabi'],
    headline: 'Gujranwala photographer and guild apprentice — crews assembled at short notice.',
    bio: 'Sobia Mughal is a Gujranwala photographer and a guild apprentice training under Alveena Asif, the network\u2019s founding member. She covers weddings and portraits in her own right and can assemble a full crew at short notice when an occasion calls for one. Her accreditation is in progress — every booking she takes through the network carries the same deposit protection.',
    gallery: [],
    instagramHandle: 'sobi.photographer',
    reels: [
      {
        permalink: 'https://www.instagram.com/reel/DcLwLQRKJJa/',
        caption: 'Wedding reel — Sobia Mughal',
      },
    ],
  },
];

export const getSupplierBySlug = (slug: string): Supplier | undefined =>
  SUPPLIERS.find((s) => s.slug === slug && s.active !== false);

export const activeSuppliers = (): Supplier[] =>
  SUPPLIERS.filter((s) => s.active !== false);

/** Cities that actually have at least one active supplier — drives the directory filter chips. */
export const citiesWithSuppliers = (): string[] =>
  Array.from(new Set(activeSuppliers().flatMap((s) => s.citiesServed))).sort();
