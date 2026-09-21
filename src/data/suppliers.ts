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
export type TalentTier = 'lead-auteur' | 'certified-professional' | 'solo-practitioner';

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

/** An organisation this member belongs to. Only real bodies go here. */
export interface SupplierMembership {
  organization: string;
  /** Office held, e.g. "President, Women's Wing". Omit for plain membership. */
  role?: string;
}

/** Another studio this member works for as a named creative. */
export interface NamedCreativeCredit {
  studio: string;
  /** Slug of that studio's profile when it is on the network. */
  slug?: string;
  /** What they shoot there, e.g. "female floor coverage". */
  credit?: string;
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
  /** Organisations this member belongs to, and any office held. */
  memberships?: SupplierMembership[];
  /** Other network studios this member works for as a named creative. */
  alsoShootsFor?: NamedCreativeCredit[];
  /** Quote ids from quoteRegistry shown on the profile. */
  quoteIds?: string[];
  /** Set false to hide from the directory without deleting. */
  active?: boolean;
  /** Instagram handle (without @) shown as credit. */
  instagramHandle?: string;
  /** Reels embedded on the profile page. */
  reels?: SupplierReel[];
  /**
   * Earned homepage spotlight. The directory at /talent is the full list;
   * this flag only decides who is on the front page this month.
   */
  featured?: boolean;
  /** Homepage showroom row content. Required for a featured studio. */
  showroom?: SupplierShowroom;
}

/**
 * One entry in a studio album, for a single ceremony.
 *
 * `kind: 'sheet'` — each image is already a finished, designed collage sheet.
 * Every image is a complete open spread on its own: shown whole, at its own
 * shape, never paired with another and never cropped.
 *
 * `kind: 'frames'` (default) — loose photographs. The viewer composes them
 * into one designed spread per ceremony, placing tall and wide frames by shape.
 */
export interface AlbumSpread {
  /** Mehndi, Nikah, Baraat, Walima… */
  ceremony: string;
  /** Where and when, in one short line. */
  note?: string;
  /** Finished collage sheets, or loose frames to compose. */
  kind?: 'sheet' | 'frames';
  /** Pre-composed sheets (one spread each) or 2–4 loose frames for one spread. */
  images: string[];
}

/**
 * Homepage showroom content for a featured studio.
 *
 * `album` is optional. A studio with no photographed album simply shows no
 * album — we never fake one and never show an empty placeholder.
 */
export interface SupplierShowroom {
  /** Order on the homepage. Lowest first. */
  order: number;
  /** One line on how this studio shoots. */
  styleNote: string;
  /** Lead director portrait. Falls back to the first gallery frame. */
  directorPortrait?: string;
  /** Short badges rendered over the card — three at most read well. */
  badges?: string[];
  /** Studio-set selling points — attendance policy, crew, deliverables. */
  usps: string[];
  /** Studio-set booking terms — retainer, timeline rules. */
  terms: string[];
  album?: {
    /** Photograph of the physical album cover. */
    cover: string;
    /** Binding and stock, in the studio's own words. */
    coverNote: string;
    spreads: AlbumSpread[];
  };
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
    headline: 'Specialist in ladies-only wedding coverage, heirloom bridal portraits, and complete privacy discretion.',
    bio: 'Alveena Asif is the founding creative anchor of the Photo Studio Network and President of the Women\u2019s Wing of the All Sialkot Photography and Movie Association. Specializing in ladies-only celebrations, segregated wedding halls, and intimate bridal preparations, she manages the floor with absolute cultural adab\u2014ensuring brides, mothers, and female guests can celebrate freely without male presence. From Advance Stage Coordination before male relatives enter to the network\u2019s default zero social media exhibition standard, Alveena provides families across Sialkot, Lahore, and Islamabad with world-class visual craft rooted in honor and complete privacy.',
    gallery: [
      '/lovable-uploads/a79e5d2b-89af-43f7-b4c7-92279bca7fd4.png',
      '/lovable-uploads/b4eeb7cd-0564-427e-a74b-c8931625ff7d.png',
      '/lovable-uploads/7f94f308-0cae-4c12-8ee3-caa1e239f796.png',
      '/lovable-uploads/831c6006-f4df-47cc-a6ad-ce4822fe4c3e.png',
      '/lovable-uploads/480dcb34-4771-4507-bb69-a2b9767745cc.png',
      '/lovable-uploads/35efef7e-ce55-45a5-9c8d-396f5358e171.png',
      '/lovable-uploads/bc0f3efa-2236-48ab-a4cc-6954b6644a76.png',
      '/lovable-uploads/751de498-a06f-411c-abfd-6bf45d3607a7.png',
      '/lovable-uploads/ed03a55a-ad43-49c7-bc34-958f47a75848.png',
    ],

    memberships: [
      {
        organization: 'All Sialkot Photography and Movie Association',
        role: "President, Women's Wing",
      },
    ],
    quoteIds: ['khan-nikah-2024', 'malik-mehndi-2024', 'syed-wedding-2023'],
    featured: true,
    showroom: {
      order: 1,
      styleNote: 'Quiet natural light, close to the family, never a posed line-up.',
      directorPortrait: '/lovable-uploads/bride-elegant-pose.jpg',
      badges: ['Female crew', 'Lead shoots every date', 'Heirloom album'],
      usps: [
        'Lead shoots every booking — no substitution on the day',
        'Full female crew available for segregated halls',
        'Bridal prep covered from first hour of styling',
        'Delivery: edited gallery, heirloom album, 24-hour teaser',
      ],
      terms: [
        'Date held on an initial retainer through the desk',
        'Coverage and upgrades adjustable until T-14',
        'Nothing posted online unless the family asks for it',
      ],
      album: {
        cover: '/lovable-uploads/album-cover-heirloom.jpg',
        coverNote: 'Velvet and gold foil · 12×16 inch, hand-bound in Sialkot',
        spreads: [
          {
            ceremony: 'Mehndi',
            kind: 'sheet',
            note: 'Garden evening, flower jewellery',
            images: [
              '/lovable-uploads/7f94f308-0cae-4c12-8ee3-caa1e239f796.png',
              '/lovable-uploads/751de498-a06f-411c-abfd-6bf45d3607a7.png',
            ],
          },
          {
            ceremony: 'Nikah',
            kind: 'sheet',
            note: 'Cream and gold, indoor hall',
            images: [
              '/lovable-uploads/b4eeb7cd-0564-427e-a74b-c8931625ff7d.png',
              '/lovable-uploads/35efef7e-ce55-45a5-9c8d-396f5358e171.png',
            ],
          },
          {
            ceremony: 'Baraat',
            kind: 'sheet',
            note: 'Entrance, rituals and rukhsati',
            images: [
              '/lovable-uploads/a79e5d2b-89af-43f7-b4c7-92279bca7fd4.png',
              '/lovable-uploads/480dcb34-4771-4507-bb69-a2b9767745cc.png',
              '/lovable-uploads/bc0f3efa-2236-48ab-a4cc-6954b6644a76.png',
            ],
          },
          {
            ceremony: 'Walima',
            kind: 'sheet',
            note: 'Floral arches, reception',
            images: [
              '/lovable-uploads/831c6006-f4df-47cc-a6ad-ce4822fe4c3e.png',
              '/lovable-uploads/ed03a55a-ad43-49c7-bc34-958f47a75848.png',
            ],
          },
        ],
      },

    },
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
    headline: 'Lead cinema director and founder of HS Film Productions, covering the Gujranwala and Central Punjab circuit.',
    bio: 'Rana Azaz heads HS Film Productions, one of the premier wedding cinema and documentary studios operating across Gujranwala, Lahore, and Sialkot. Known for high-energy baraat coverage, modern color grading, and dynamic multi-camera production, his cinema teams capture grand celebrations with technical rigor and visual flair. Azaz is association-verified, working under the network\u2019s central data vault ingest and protected milestone payments standards while full guild accreditation is finalized.',
    gallery: [
      '/lovable-uploads/baraat-family-entrance.jpg',
      '/lovable-uploads/groom-sherwani-turban.jpg',
      '/lovable-uploads/couple-sparklers-entry.jpg',
      '/lovable-uploads/wedding-celebration-dance.jpg',
      '/lovable-uploads/wedding-celebration-joy.jpg',
      '/lovable-uploads/couple-chandeliers-backdrop.jpg',
      '/lovable-uploads/wedding-venue-chandeliers.jpg',
      '/lovable-uploads/wedding-festive-moment.jpg',
    ],
    instagramHandle: 'hs.film.productions',
    featured: true,
    showroom: {
      order: 2,
      styleNote: 'Multi-camera cinema, high-energy baraat, modern grade.',
      directorPortrait: '/lovable-uploads/groom-sherwani-turban.jpg',
      badges: ['Multi-camera', 'Second baraat unit', 'Feature film'],
      usps: [
        'Director leads the camera team on the day',
        'Multi-camera coverage with second-unit baraat crew',
        'Deliverables: feature film, short cut, full ceremony record',
      ],
      terms: [
        'Date held on an initial retainer through the desk',
        'Crew size and camera count confirmed by T-14',
        'Raw cards ingested to the central vault after wrap',
      ],
      album: {
        cover: '/lovable-uploads/baraat-family-entrance.jpg',
        coverNote: 'Cinema stills · 12×12 inch lay-flat',
        spreads: [
          {
            ceremony: 'Baraat',
            note: 'Entrance and procession',
            images: [
              '/lovable-uploads/baraat-family-entrance.jpg',
              '/lovable-uploads/groom-sherwani-turban.jpg',
              '/lovable-uploads/couple-sparklers-entry.jpg',
            ],
          },
          {
            ceremony: 'Reception',
            note: 'Hall, lighting and the floor',
            images: [
              '/lovable-uploads/couple-chandeliers-backdrop.jpg',
              '/lovable-uploads/wedding-venue-chandeliers.jpg',
              '/lovable-uploads/wedding-celebration-dance.jpg',
              '/lovable-uploads/wedding-celebration-joy.jpg',
            ],
          },
          {
            ceremony: 'Portraits',
            note: 'Couple stills from the film unit',
            images: [
              '/lovable-uploads/wedding-couple-portrait.jpg',
              '/lovable-uploads/couple-formal-portrait.jpg',
              '/lovable-uploads/wedding-festive-moment.jpg',
            ],
          },
        ],
      },
    },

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
    tier: 'solo-practitioner',
    alsoShootsFor: [
      {
        studio: 'Alveena Asif',
        slug: 'alveena',
        credit: 'female floor coverage',
      },
    ],
    homeCity: 'Gujranwala',
    citiesServed: ['Gujranwala', 'Sialkot'],
    crafts: ['wedding-photography', 'portrait-family'],
    womenOnlyCrew: true,
    languages: ['Urdu', 'Punjabi'],
    headline: 'Agile wedding photographer and female floor shooter specializing in intimate nikahs and candid family moments.',
    bio: 'Sobia Mughal is a rising visual storyteller based in Gujranwala, accredited through the network\u2019s professional mentorship program under Alveena Asif. Specializing in natural light portraits, candid ceremony moments, and dedicated female floor coverage for family functions, Sobia brings a calm, observant presence to fast-moving wedding days. Backed by the network\u2019s equipment syndicate and central raw data vault, her bookings carry complete deposit protection and delivery guarantees.',
    gallery: [
      '/lovable-uploads/bride-mehndi-closeup.jpg',
      '/lovable-uploads/mehndi-bride-hands.jpg',
      '/lovable-uploads/mehndi-hand-detail.jpg',
      '/lovable-uploads/nikah-ceremony-prayer.jpg',
      '/lovable-uploads/three-generations-women.jpg',
      '/lovable-uploads/family-group-portrait.jpg',
      '/lovable-uploads/couple-outdoor-portrait.jpg',
      '/lovable-uploads/bride-white-outfit-red-door.jpg',
    ],
    instagramHandle: 'sobi.photographer',
    featured: true,
    showroom: {
      order: 3,
      styleNote: 'Calm, observant, candid — built for intimate nikahs.',
      directorPortrait: '/lovable-uploads/three-generations-women.jpg',
      badges: ['Female floor shooter', 'Natural light', 'Mentored'],
      usps: [
        'Female floor shooter for family and ladies-only functions',
        'Natural-light portraits, no imposed setups',
        'Deliverables: edited gallery and print-ready selects',
      ],
      terms: [
        'Date held on an initial retainer through the desk',
        'Hours and second shooter adjustable until T-14',
        'Mentored and reviewed under network accreditation',
      ],
      album: {
        cover: '/lovable-uploads/bride-mehndi-closeup.jpg',
        coverNote: 'Linen bound · 10×10 inch, matte pages',
        spreads: [
          {
            ceremony: 'Mehndi',
            note: 'Hands, henna and the close detail',
            images: [
              '/lovable-uploads/mehndi-bride-hands.jpg',
              '/lovable-uploads/mehndi-hand-detail.jpg',
              '/lovable-uploads/bride-mehndi-closeup.jpg',
            ],
          },
          {
            ceremony: 'Nikah',
            note: 'Quiet room, family only',
            images: [
              '/lovable-uploads/nikah-ceremony-prayer.jpg',
              '/lovable-uploads/bride-white-outfit-red-door.jpg',
              '/lovable-uploads/family-intimate-moment.jpg',
            ],
          },
          {
            ceremony: 'Family',
            note: 'Groups and generations',
            images: [
              '/lovable-uploads/three-generations-women.jpg',
              '/lovable-uploads/family-group-portrait.jpg',
              '/lovable-uploads/family-group-venue.jpg',
              '/lovable-uploads/couple-outdoor-portrait.jpg',
            ],
          },
        ],
      },
    },

    reels: [
      {
        permalink: 'https://www.instagram.com/reel/DcLwLQRKJJa/',
        caption: 'Wedding reel — Sobia Mughal',
      },
    ],
  },
];

/** "President, Women's Wing — All Sialkot Photography and Movie Association" */
export const membershipLine = (m: SupplierMembership): string =>
  m.role ? `${m.role} — ${m.organization}` : m.organization;

/** "Also shoots for Alveena Asif" */
export const namedCreditLine = (c: NamedCreativeCredit): string =>
  `Also shoots for ${c.studio}`;

/** One line summarising a member's affiliations, or null when they have none. */
export const affiliationSummary = (s: Supplier): string | null => {
  const parts = [
    ...(s.memberships ?? []).map(membershipLine),
    ...(s.alsoShootsFor ?? []).map(namedCreditLine),
  ];
  return parts.length ? parts.join(' · ') : null;
};

export const getSupplierBySlug = (slug: string): Supplier | undefined =>
  SUPPLIERS.find((s) => s.slug === slug && s.active !== false);

export const activeSuppliers = (): Supplier[] =>
  SUPPLIERS.filter((s) => s.active !== false);

/** Cities that actually have at least one active supplier — drives the directory filter chips. */
export const citiesWithSuppliers = (): string[] =>
  Array.from(new Set(activeSuppliers().flatMap((s) => s.citiesServed))).sort();

/**
 * Studios spotlighted on the homepage. Placement is earned and set per studio
 * with `featured`; the full, filterable list always lives at /talent.
 */
export const featuredStudios = (): Supplier[] =>
  activeSuppliers()
    .filter((s) => s.featured && s.showroom)
    .sort((a, b) => (a.showroom!.order ?? 99) - (b.showroom!.order ?? 99));

/** Total accredited studios on the directory — used for homepage counts. */
export const supplierCount = (): number => activeSuppliers().length;
