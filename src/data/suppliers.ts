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

/**
 * A vendor in another event vertical this studio has worked alongside,
 * identified from ingested shoot records. Data shape only — no live
 * cross-vertical concierge exists yet; copy must not promise one.
 */
export interface CollaboratorTag {
  /** Vertical: dj, decor, catering, marquee, sound, power, transport, venue. */
  vertical: string;
  /** Firm name as credited, e.g. "Sialkot Sound & Light". */
  firm: string;
  /** City where the collaboration was observed. */
  city?: string;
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
  /** Image paths under /generated/. */
  gallery: string[];
  /** Optional starting rate. Omit = "Rate advised on enquiry". */
  fromRatePKR?: number;
  /** Organisations this member belongs to, and any office held. */
  memberships?: SupplierMembership[];
  /** Other network studios this member works for as a named creative. */
  alsoShootsFor?: NamedCreativeCredit[];
  /** Verified cross-vertical collaborators identified from ingested shoot records. */
  collaborators?: CollaboratorTag[];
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
    slug: "alveena",
    name: "Alveena Asif",
    badge: "network-verified",
    tier: "lead-auteur",
    homeCity: "Sialkot",
    citiesServed: ["Islamabad", "Lahore", "Rawalpindi", "Sialkot"],
    crafts: ["wedding-photography", "portrait-family", "event-coverage"],
    womenOnlyCrew: true,
    languages: ["Urdu", "Punjabi", "English"],
    headline: "Alveena Asif photographs women-led wedding gatherings, close bridal details, and family portraits with a women-only crew.",
    bio: "Alveena Asif leads this Sialkot studio, covering weddings in Lahore, Islamabad, and Rawalpindi. Her women-only crew pairs one photographer with one videographer and carries three cameras, including a backup body. They photograph fresh henna, home dholkis, mayun ceremonies, nikah prayers, and bridal portraits with close framing and clear direction. Family groups receive a dedicated thirty-minute portrait slot each day. Bronze covers three days at six hours per day. It delivers 450 edited photographs within 21 days, an 18-minute wedding film within 30 days, and a 12x16-inch, 30-page album within 45 days. Silver and Gold extend coverage and deliverables for larger celebrations.",
    gallery: [
      "/generated/alveena-mehndi-hands.jpg",
      "/generated/alveena-mehndi-floor.jpg",
      "/generated/alveena-dholki.jpg",
      "/generated/alveena-nikah-prayer.jpg",
      "/generated/alveena-bride-portrait.jpg",
      "/generated/alveena-three-generations.jpg",
      "/generated/alveena-mayun.jpg",
      "/generated/alveena-family-group.jpg",
    ],
    fromRatePKR: 200000,
    memberships: [
      {
        organization: 'All Sialkot Photography and Movie Association',
        role: "President, Women's Wing",
      },
    ],
    quoteIds: ["alveena-r1", "alveena-r2", "alveena-r3"],
    featured: true,
    showroom: {
      order: 1,
      styleNote: "Close details, gently directed portraits, and attentive coverage of women's gatherings.",
      directorPortrait: "/generated/alveena-lead.jpg",
      badges: ["Women-only crew", "Sialkot based", "Three-camera kit"],
      usps: [
        "Two-person women-only crew led by Alveena Asif: one photographer and one videographer.",
        "Three cameras on site: two working bodies and one backup.",
        "Bronze includes three event days, six hours daily, and a thirty-minute family portrait slot each day.",
        "450 edited photographs in 21 days, an 18-minute film in 30 days, and a 30-page album in 45 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Bring total payments up to 70% fourteen days before the first event.",
        "Pay the last 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-01.jpg",
        coverNote: "Our 12x16-inch album has a velvet hardback cover, gold foil names, lay-flat binding, and 30 pages of 800 gsm matte photographic stock.",
        spreads: [
          {
            ceremony: "Mehndi",
            images: [
              "/generated/alveena-mehndi-hands.jpg",
              "/generated/alveena-mehndi-floor.jpg",
              "/generated/alveena-dholki.jpg",
              "/generated/alveena-nikah-prayer.jpg",
            ],
          },
          {
            ceremony: "Portraits",
            images: [
              "/generated/alveena-bride-portrait.jpg",
              "/generated/alveena-three-generations.jpg",
              "/generated/alveena-mayun.jpg",
              "/generated/alveena-family-group.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "meraas-film-house",
    name: "Meraas Film House",
    badge: "network-verified",
    tier: "lead-auteur",
    homeCity: "Lahore",
    citiesServed: ["Faisalabad", "Lahore", "Sialkot"],
    crafts: ["wedding-film-cinema", "wedding-photography", "drone-aerial"],
    womenOnlyCrew: false,
    languages: ["Urdu", "Punjabi", "English"],
    headline: "Meraas Film House covers Lahore weddings with cinema-led films, composed portraits and full ceremony sequences.",
    bio: "Meraas Film House is led by Zohaib Qasim in Lahore and covers weddings in Lahore, Sialkot and Faisalabad. Its Bronze package assigns one photographer, one videographer and one lighting assistant for three days, with eight hours of coverage each day. Two cameras cover ceremonies, portraits and family groups. The team records baraat entrances, qawwali performances and rukhsati farewells with live sound. Night portraits use warm ambient light and off-camera flash. Families receive 450 edited photographs within 21 days, a six-minute highlight film within 30 days and a 12x16-inch, 30-page album within 45 days. Women-only crews are available on request. Silver and Gold extend coverage and deliverables.",
    gallery: [
      "/generated/meraas-film-house-baraat-entry.jpg",
      "/generated/meraas-film-house-couple-stage.jpg",
      "/generated/meraas-film-house-walima-hall.jpg",
      "/generated/meraas-film-house-rukhsati.jpg",
      "/generated/meraas-film-house-groom-portrait.jpg",
      "/generated/meraas-film-house-venue-drone.jpg",
      "/generated/meraas-film-house-qawwali.jpg",
      "/generated/meraas-film-house-couple-night.jpg",
    ],
    fromRatePKR: 200000,
    quoteIds: ["meraas-film-house-r1", "meraas-film-house-r2", "meraas-film-house-r3"],
    featured: true,
    showroom: {
      order: 2,
      styleNote: "Cinema-led sequences, live ceremony sound and controlled light for portraits.",
      directorPortrait: "/generated/meraas-film-house-lead.jpg",
      badges: ["Led by Zohaib Qasim", "Three-city coverage", "Women-only crew available"],
      usps: [
        "Three-person Bronze crew: one photographer, one videographer and one lighting assistant.",
        "Two cameras throughout coverage, supported by off-camera flash and dedicated audio recording.",
        "Bronze covers three wedding days at eight hours per day, including ceremonies and scheduled family portraits.",
        "450 edited photographs in 21 days, a six-minute film in 30 days and a 30-page album in 45 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Bring total payments up to 70% fourteen days before the first event.",
        "Pay the remaining 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-02.jpg",
        coverNote: "We bind our 12x16-inch, 30-page album in velvet with gold foil lettering and rigid layflat pages on 800 gsm matte photographic stock.",
        spreads: [
          {
            ceremony: "Baraat",
            images: [
              "/generated/meraas-film-house-baraat-entry.jpg",
            ],
          },
          {
            ceremony: "Walima",
            images: [
              "/generated/meraas-film-house-couple-stage.jpg",
              "/generated/meraas-film-house-walima-hall.jpg",
              "/generated/meraas-film-house-rukhsati.jpg",
              "/generated/meraas-film-house-groom-portrait.jpg",
            ],
          },
          {
            ceremony: "Venue",
            images: [
              "/generated/meraas-film-house-venue-drone.jpg",
              "/generated/meraas-film-house-qawwali.jpg",
              "/generated/meraas-film-house-couple-night.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "noor-and-co",
    name: "Noor & Co. Studios",
    badge: "network-verified",
    tier: "certified-professional",
    homeCity: "Lahore",
    citiesServed: ["Islamabad", "Lahore"],
    crafts: ["wedding-photography", "portrait-family", "event-coverage"],
    womenOnlyCrew: true,
    languages: ["Urdu", "Punjabi", "English"],
    headline: "Noor & Co. Studios is known for women-led wedding coverage, close henna details, and carefully arranged family portraits.",
    bio: "Hina Tariq leads Noor & Co. Studios in Lahore, covering weddings across Lahore and Islamabad. The studio assigns one photographer and one videographer, with a women-only crew available at booking. They carry three cameras and cover six hours daily across three wedding days. Hina directs bridal portraits and family groups, then steps back for home dholkis, mayun rituals, and dua after the nikah. The Bronze package delivers 400 edited photographs, a six-minute wedding film, and a 12x16-inch album with 20 spreads. Digital photographs and film arrive within 30 days of the final event. The finished album arrives within 45 days.",
    gallery: [
      "/generated/noor-and-co-mehndi-hands.jpg",
      "/generated/noor-and-co-mehndi-floor.jpg",
      "/generated/noor-and-co-dholki.jpg",
      "/generated/noor-and-co-nikah-prayer.jpg",
      "/generated/noor-and-co-bride-portrait.jpg",
      "/generated/noor-and-co-three-generations.jpg",
      "/generated/noor-and-co-mayun.jpg",
      "/generated/noor-and-co-family-group.jpg",
    ],
    fromRatePKR: 210000,
    alsoShootsFor: [
      {
        studio: "Meraas Film House",
        slug: "meraas-film-house",
        credit: "portrait unit",
      },
    ],
    quoteIds: ["noor-and-co-r1", "noor-and-co-r2", "noor-and-co-r3"],
    featured: true,
    showroom: {
      order: 3,
      styleNote: "Close details, quiet observation, and clearly directed family portraits.",
      directorPortrait: "/generated/noor-and-co-lead.jpg",
      badges: ["Women-only crew available", "Lahore and Islamabad", "Led by Hina"],
      usps: [
        "Two-person crew: one photographer and one videographer, with women-only staffing available at booking.",
        "Three cameras: two active bodies and one backup body carried throughout coverage.",
        "Bronze covers three wedding days, six hours per day, including home ceremonies and formal family groups.",
        "400 edited photographs and a six-minute film in 30 days; a 20-spread, 12x16-inch album in 45 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Pay a further 45% fourteen days before the first event, bringing the total paid to 70%.",
        "Pay the final 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-03.jpg",
        coverNote: "Velvet cover with gold foil names, 12x16 inches, lay-flat binding, 20 spreads on 800 gsm matte photographic stock.",
        spreads: [
          {
            ceremony: "Mehndi",
            images: [
              "/generated/noor-and-co-mehndi-hands.jpg",
              "/generated/noor-and-co-mehndi-floor.jpg",
              "/generated/noor-and-co-dholki.jpg",
              "/generated/noor-and-co-nikah-prayer.jpg",
            ],
          },
          {
            ceremony: "Portraits",
            images: [
              "/generated/noor-and-co-bride-portrait.jpg",
              "/generated/noor-and-co-three-generations.jpg",
              "/generated/noor-and-co-mayun.jpg",
              "/generated/noor-and-co-family-group.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "anjuman-cinema",
    name: "Anjuman Wedding Cinema",
    badge: "network-verified",
    tier: "lead-auteur",
    homeCity: "Islamabad",
    citiesServed: ["Islamabad", "Peshawar", "Rawalpindi"],
    crafts: ["wedding-film-cinema", "wedding-photography", "drone-aerial"],
    womenOnlyCrew: false,
    languages: ["Urdu", "English", "Punjabi"],
    headline: "Anjuman Wedding Cinema is known for cinematic wedding films, controlled night portraits, and complete baraat and rukhsati coverage.",
    bio: "Faraz Hameed leads Anjuman Wedding Cinema from Islamabad, covering weddings across Islamabad, Rawalpindi, and Peshawar. Its Bronze package assigns two crew members: one photographer and one videographer, carrying three cameras. They cover three event days for six hours each. They follow the baraat entrance, hold wide frames of the walima hall, and stay close for rukhsati. Night portraits use warm venue lighting and one off-camera flash. The package delivers 450 edited photographs within 30 days, an eight-minute film within 45 days, and a 30-page, 12x16-inch album within 60 days of the final event. Women-only crews are available on request.",
    gallery: [
      "/generated/anjuman-cinema-baraat-entry.jpg",
      "/generated/anjuman-cinema-couple-stage.jpg",
      "/generated/anjuman-cinema-walima-hall.jpg",
      "/generated/anjuman-cinema-rukhsati.jpg",
      "/generated/anjuman-cinema-groom-portrait.jpg",
      "/generated/anjuman-cinema-venue-drone.jpg",
      "/generated/anjuman-cinema-qawwali.jpg",
      "/generated/anjuman-cinema-couple-night.jpg",
    ],
    fromRatePKR: 210000,
    quoteIds: ["anjuman-cinema-r1", "anjuman-cinema-r2", "anjuman-cinema-r3"],
    featured: true,
    showroom: {
      order: 4,
      styleNote: "Cinematic sequences, wide venue frames, and flash-lit night portraits.",
      directorPortrait: "/generated/anjuman-cinema-lead.jpg",
      badges: ["Led by Faraz", "Women-only crew available", "Three-city coverage"],
      usps: [
        "Two-person Bronze crew: one photographer and one videographer.",
        "Three cameras on site: two shooting bodies and one backup.",
        "Three days with six hours per day, scheduled around entrances, portraits, and farewells.",
        "450 edited images, an eight-minute film, and a 30-page, 12x16-inch album.",
      ],
      terms: [
        "Pay 25% to hold the date.",
        "Bring total payments to 70% fourteen days before the first event.",
        "Pay the final 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-04.jpg",
        coverNote: "Burgundy velvet hardcover with gold foil names, 12x16 inch, 30 layflat pages on matte photographic stock.",
        spreads: [
          {
            ceremony: "Baraat",
            images: [
              "/generated/anjuman-cinema-baraat-entry.jpg",
            ],
          },
          {
            ceremony: "Walima",
            images: [
              "/generated/anjuman-cinema-couple-stage.jpg",
              "/generated/anjuman-cinema-walima-hall.jpg",
              "/generated/anjuman-cinema-rukhsati.jpg",
              "/generated/anjuman-cinema-groom-portrait.jpg",
            ],
          },
          {
            ceremony: "Venue",
            images: [
              "/generated/anjuman-cinema-venue-drone.jpg",
              "/generated/anjuman-cinema-qawwali.jpg",
              "/generated/anjuman-cinema-couple-night.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "chinar-light",
    name: "Chinar Light Studio",
    badge: "association-verified",
    tier: "certified-professional",
    homeCity: "Islamabad",
    citiesServed: ["Islamabad", "Rawalpindi"],
    crafts: ["portrait-family", "wedding-photography", "editing-retouching"],
    womenOnlyCrew: false,
    languages: ["Urdu", "English", "Punjabi"],
    headline: "Chinar Light Studio is known for composed bridal portraits and carefully arranged family photographs across Islamabad and Rawalpindi.",
    bio: "Chinar Light Studio is led by Sameer Abbasi and covers weddings across Islamabad and Rawalpindi. Its two-person crew pairs one photographer with one videographer, carrying three cameras. Sameer directs formal bridal and groom portraits, outdoor couple sessions in evening light, and family groups with clear positioning. Ceremony coverage keeps attention on the nikah, jewellery details, and interactions between generations. The Bronze package covers three days, with six shooting hours each day. Families receive 450 edited photographs within 30 days, an eight-minute wedding film within 45 days, and a 30-page, 12x16-inch album within 60 days. A women-only crew is available on request.",
    gallery: [
      "/generated/chinar-light-bride-portrait.jpg",
      "/generated/chinar-light-groom-portrait.jpg",
      "/generated/chinar-light-couple-outdoor.jpg",
      "/generated/chinar-light-nikah-signing.jpg",
      "/generated/chinar-light-three-generations.jpg",
      "/generated/chinar-light-studio-portrait.jpg",
      "/generated/chinar-light-jewellery-detail.jpg",
      "/generated/chinar-light-family-group.jpg",
    ],
    fromRatePKR: 210000,
    alsoShootsFor: [
      {
        studio: "Anjuman Wedding Cinema",
        slug: "anjuman-cinema",
        credit: "second camera on films",
      },
    ],
    quoteIds: ["chinar-light-r1", "chinar-light-r2", "chinar-light-r3"],
    featured: true,
    showroom: {
      order: 5,
      styleNote: "Directed portraits, balanced light, and orderly family groups.",
      directorPortrait: "/generated/chinar-light-lead.jpg",
      badges: ["Portrait Led", "Three Camera Setup", "Women Crew Available"],
      usps: [
        "Two-person crew: one photographer and one videographer, directed by Sameer Abbasi.",
        "Three cameras on site: two working bodies and one backup.",
        "Bronze covers three wedding days, six hours per day, across Islamabad and Rawalpindi.",
        "450 edited photographs in 30 days, an eight-minute film in 45 days, and a 12x16-inch album in 60 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Pay a further 45% fourteen days before the first event, bringing the total paid to 70%.",
        "Pay the final 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-05.jpg",
        coverNote: "Burgundy velvet hard cover with gold foil names, lay-flat binding, 30 pages on 800 gsm matte photographic stock, 12x16 inches.",
        spreads: [
          {
            ceremony: "Portraits",
            images: [
              "/generated/chinar-light-bride-portrait.jpg",
              "/generated/chinar-light-groom-portrait.jpg",
              "/generated/chinar-light-couple-outdoor.jpg",
              "/generated/chinar-light-nikah-signing.jpg",
            ],
          },
          {
            ceremony: "Family",
            images: [
              "/generated/chinar-light-three-generations.jpg",
              "/generated/chinar-light-studio-portrait.jpg",
              "/generated/chinar-light-jewellery-detail.jpg",
              "/generated/chinar-light-family-group.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "saraab-pictures",
    name: "Saraab Pictures",
    badge: "network-verified",
    tier: "solo-practitioner",
    homeCity: "Rawalpindi",
    citiesServed: ["Gujranwala", "Islamabad", "Rawalpindi"],
    crafts: ["wedding-photography", "wedding-film-cinema", "event-coverage"],
    womenOnlyCrew: false,
    languages: ["Urdu", "Punjabi", "English"],
    headline: "Saraab Pictures is known for baraat coverage that holds the procession, family reactions and rukhsati in clear, closely observed frames.",
    bio: "Bilal Khokhar leads Saraab Pictures from Rawalpindi, covering weddings across Rawalpindi, Islamabad and Gujranwala. Its three-person crew includes a photographer, a videographer and a lighting assistant. They carry three cameras: two working bodies and one backup. Baraat coverage follows the entrance through family greetings and rukhsati. Night portraits use warm venue lights and a single off-camera flash. Wide hall photographs sit alongside close family frames and children playing between tables. The Bronze package covers three days, with six hours each day. It delivers 450 edited photographs within 21 days, a 12-minute film within 30 days and a 30-page album within 45 days.",
    gallery: [
      "/generated/saraab-pictures-baraat-entry.jpg",
      "/generated/saraab-pictures-couple-night.jpg",
      "/generated/saraab-pictures-walima-hall.jpg",
      "/generated/saraab-pictures-groom-portrait.jpg",
      "/generated/saraab-pictures-qawwali.jpg",
      "/generated/saraab-pictures-rukhsati.jpg",
      "/generated/saraab-pictures-kids-run.jpg",
      "/generated/saraab-pictures-couple-stage.jpg",
    ],
    fromRatePKR: 200000,
    alsoShootsFor: [
      {
        studio: "Anjuman Wedding Cinema",
        slug: "anjuman-cinema",
        credit: "baraat second unit",
      },
    ],
    quoteIds: ["saraab-pictures-r1", "saraab-pictures-r2", "saraab-pictures-r3"],
    featured: true,
    showroom: {
      order: 6,
      styleNote: "Complete baraat sequences, warm night portraits and wide reception frames.",
      directorPortrait: "/generated/saraab-pictures-lead.jpg",
      badges: ["Bilal Khokhar leads", "Rawalpindi based", "Women-only crew available"],
      usps: [
        "Three-person crew: one photographer, one videographer and one lighting assistant. Women-only crew available on request.",
        "Three cameras on site: one for photographs, one for video and one backup body.",
        "Bronze covers three wedding days at six hours per day, including entrances, family portraits and rukhsati within each booked block.",
        "450 edited photographs in 21 days, a 12-minute film in 30 days and a 12x16-inch, 30-page album in 45 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Pay a further 45% fourteen days before the first event, bringing the paid total to 70%.",
        "Pay the final 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-01.jpg",
        coverNote: "Burgundy velvet cover with gold foil names, sewn lay-flat binding, 12x16-inch format and 30 rigid pages on matte photographic stock.",
        spreads: [
          {
            ceremony: "Baraat",
            images: [
              "/generated/saraab-pictures-baraat-entry.jpg",
              "/generated/saraab-pictures-couple-night.jpg",
              "/generated/saraab-pictures-walima-hall.jpg",
              "/generated/saraab-pictures-groom-portrait.jpg",
            ],
          },
          {
            ceremony: "Qawwali",
            images: [
              "/generated/saraab-pictures-qawwali.jpg",
              "/generated/saraab-pictures-rukhsati.jpg",
              "/generated/saraab-pictures-kids-run.jpg",
              "/generated/saraab-pictures-couple-stage.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "roshni-frames",
    name: "Roshni Frames",
    badge: "association-verified",
    tier: "certified-professional",
    homeCity: "Rawalpindi",
    citiesServed: ["Islamabad", "Rawalpindi"],
    crafts: ["wedding-photography", "portrait-family", "event-coverage"],
    womenOnlyCrew: true,
    languages: ["Urdu", "Punjabi", "English"],
    headline: "Roshni Frames is known for women-led wedding coverage, close family portraits, and detailed bridal photographs in Rawalpindi and Islamabad.",
    bio: "Ayesha Shahzad leads Roshni Frames in Rawalpindi, covering weddings across Rawalpindi and Islamabad. Its four-person team includes a photographer, videographer, lighting assistant, and event coordinator. A fully women-only crew is available at the same rate. They work with two active cameras and one backup body. Their photographs focus on henna details, home dholkis, nikah prayers, and portraits that bring three generations together. Bronze covers three consecutive event days, with six hours each day. It delivers 450 edited photographs within 14 days, a 12-minute wedding film within 28 days, and a 40-page, 12x16-inch album within 35 days of the final event.",
    gallery: [
      "/generated/roshni-frames-mehndi-hands.jpg",
      "/generated/roshni-frames-mehndi-floor.jpg",
      "/generated/roshni-frames-dholki.jpg",
      "/generated/roshni-frames-nikah-prayer.jpg",
      "/generated/roshni-frames-bride-portrait.jpg",
      "/generated/roshni-frames-three-generations.jpg",
      "/generated/roshni-frames-mayun.jpg",
      "/generated/roshni-frames-family-group.jpg",
    ],
    fromRatePKR: 210000,
    alsoShootsFor: [
      {
        studio: "Anjuman Wedding Cinema",
        slug: "anjuman-cinema",
        credit: "female floor coverage",
      },
    ],
    quoteIds: ["roshni-frames-r1", "roshni-frames-r2", "roshni-frames-r3"],
    featured: true,
    showroom: {
      order: 7,
      styleNote: "Close detail, quiet observation, and clearly directed family groups.",
      directorPortrait: "/generated/roshni-frames-lead.jpg",
      badges: ["Women-only crew available", "Rawalpindi and Islamabad", "Led by Ayesha"],
      usps: [
        "Four-person crew: photographer, videographer, lighting assistant, and event coordinator.",
        "Two active cameras cover photographs and film, with one backup camera on site.",
        "Bronze includes three consecutive days at six hours daily; women-only coverage carries no extra charge.",
        "450 edited images in 14 days, a 12-minute film in 28 days, and a 40-page album in 35 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Pay a further 45% fourteen days before the first event, bringing the total paid to 70%.",
        "Pay the final 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-02.jpg",
        coverNote: "Velvet hardcover with gold foil names, lay-flat binding, 800 gsm matte photographic stock, 40 pages, 12x16 inches.",
        spreads: [
          {
            ceremony: "Mehndi",
            images: [
              "/generated/roshni-frames-mehndi-hands.jpg",
              "/generated/roshni-frames-mehndi-floor.jpg",
              "/generated/roshni-frames-dholki.jpg",
              "/generated/roshni-frames-nikah-prayer.jpg",
            ],
          },
          {
            ceremony: "Portraits",
            images: [
              "/generated/roshni-frames-bride-portrait.jpg",
              "/generated/roshni-frames-three-generations.jpg",
              "/generated/roshni-frames-mayun.jpg",
              "/generated/roshni-frames-family-group.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "qamar-studio",
    name: "Qamar Studio",
    badge: "network-verified",
    tier: "certified-professional",
    homeCity: "Gujranwala",
    citiesServed: ["Gujranwala", "Lahore", "Sialkot"],
    crafts: ["wedding-photography", "portrait-family", "event-coverage"],
    womenOnlyCrew: false,
    languages: ["Urdu", "Punjabi"],
    headline: "Qamar Studio is known for classic wedding portraits, complete nikah coverage, and carefully arranged family photographs in Gujranwala.",
    bio: "Qamar Studio is led by Usman Qamar in Gujranwala and covers weddings across Gujranwala, Sialkot, and Lahore. Its Bronze package assigns one photographer and one videographer, each with a camera, for three events across three days. Each event receives six hours of coverage. The team uses direct posing for bridal and groom portraits, arranges large family groups, and records ceremonies without interrupting proceedings. Women-only crews are available on request. Bronze delivers 450 edited photographs within 21 days, a 12-minute wedding film within 30 days, and a 30-page, 12x16-inch album within 45 days of the final event. Silver and Gold extend coverage and deliverables.",
    gallery: [
      "/generated/qamar-studio-nikah-signing.jpg",
      "/generated/qamar-studio-family-group.jpg",
      "/generated/qamar-studio-couple-stage.jpg",
      "/generated/qamar-studio-bride-portrait.jpg",
      "/generated/qamar-studio-walima-hall.jpg",
      "/generated/qamar-studio-jewellery-detail.jpg",
      "/generated/qamar-studio-groom-portrait.jpg",
      "/generated/qamar-studio-venue-decor.jpg",
    ],
    fromRatePKR: 200000,
    alsoShootsFor: [
      {
        studio: "Meraas Film House",
        slug: "meraas-film-house",
        credit: "stills unit",
      },
    ],
    quoteIds: ["qamar-studio-r1", "qamar-studio-r2", "qamar-studio-r3"],
    featured: true,
    showroom: {
      order: 8,
      styleNote: "Classic posing, balanced lighting, complete family groups, and clear ceremony coverage.",
      directorPortrait: "/generated/qamar-studio-lead.jpg",
      badges: ["Led by Usman", "Three-city coverage", "Women-only crew option"],
      usps: [
        "Bronze assigns two crew members: one photographer and one videographer.",
        "Two cameras cover still photographs and video throughout each booked event.",
        "Three events across three days receive six hours each, including portraits, ceremonies, family groups, and venue details.",
        "Receive 450 edited photographs in 21 days, a 12-minute film in 30 days, and a 30-page album in 45 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Bring the total paid to 70% fourteen days before the first event. This instalment is 45% of the package total.",
        "Pay the final 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-03.jpg",
        coverNote: "Velvet hard cover with gold foil names, lay-flat binding, 30 pages on 800 gsm photographic board, 12x16 inch.",
        spreads: [
          {
            ceremony: "Nikah",
            images: [
              "/generated/qamar-studio-nikah-signing.jpg",
              "/generated/qamar-studio-family-group.jpg",
              "/generated/qamar-studio-couple-stage.jpg",
              "/generated/qamar-studio-bride-portrait.jpg",
            ],
          },
          {
            ceremony: "Walima",
            images: [
              "/generated/qamar-studio-walima-hall.jpg",
            ],
          },
          {
            ceremony: "Portraits",
            images: [
              "/generated/qamar-studio-jewellery-detail.jpg",
              "/generated/qamar-studio-groom-portrait.jpg",
              "/generated/qamar-studio-venue-decor.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "nishan-weddings",
    name: "Nishan Weddings",
    badge: "association-verified",
    tier: "certified-professional",
    homeCity: "Faisalabad",
    citiesServed: ["Faisalabad", "Lahore", "Sargodha"],
    crafts: ["wedding-photography", "event-coverage", "wedding-film-cinema"],
    womenOnlyCrew: false,
    languages: ["Urdu", "Punjabi", "English"],
    headline: "Nishan Weddings is known for colour-led wedding coverage, clear family portraits and complete three-day coverage across Faisalabad, Sargodha and Lahore.",
    bio: "Nishan Weddings is led by Talha Rafiq in Faisalabad and covers weddings in Faisalabad, Sargodha and Lahore. Its Bronze package assigns one photographer and one videographer for three days, with six hours of coverage each day. The crew carries two stills cameras and one video camera. They work in colour, covering home dholkis, mehndi nights, baraat arrivals, bridal portraits and walima halls. Family groups receive directed posing. Children and guests are photographed between the formal moments. The studio delivers 450 edited photographs and an eight-minute film within 30 days. A 30-page, 12x16-inch album follows within 45 days. A women-only crew is available on request.",
    gallery: [
      "/generated/nishan-weddings-mehndi-floor.jpg",
      "/generated/nishan-weddings-baraat-entry.jpg",
      "/generated/nishan-weddings-couple-stage.jpg",
      "/generated/nishan-weddings-kids-run.jpg",
      "/generated/nishan-weddings-walima-hall.jpg",
      "/generated/nishan-weddings-bride-portrait.jpg",
      "/generated/nishan-weddings-dholki.jpg",
      "/generated/nishan-weddings-venue-decor.jpg",
    ],
    fromRatePKR: 210000,
    quoteIds: ["nishan-weddings-r1", "nishan-weddings-r2", "nishan-weddings-r3"],
    featured: true,
    showroom: {
      order: 9,
      styleNote: "Full colour, directed family portraits and candid coverage between formal moments.",
      directorPortrait: "/generated/nishan-weddings-lead.jpg",
      badges: ["Led by Talha", "Three-city coverage", "Women-only crew available"],
      usps: [
        "Two-person Bronze crew: one photographer and one videographer.",
        "Three cameras on site: two stills bodies and one video camera.",
        "Three event days with six hours per day, covering home and venue proceedings.",
        "450 edited photographs and an eight-minute film in 30 days; a 30-page, 12x16-inch album in 45 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Bring total payments up to 70% fourteen days before the first event.",
        "Pay the last 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-04.jpg",
        coverNote: "Velvet hardback with gold foil names, lay-flat binding and 800 gsm matte photographic board, 12x16 inch.",
        spreads: [
          {
            ceremony: "Mehndi",
            images: [
              "/generated/nishan-weddings-mehndi-floor.jpg",
              "/generated/nishan-weddings-baraat-entry.jpg",
              "/generated/nishan-weddings-couple-stage.jpg",
              "/generated/nishan-weddings-kids-run.jpg",
            ],
          },
          {
            ceremony: "Walima",
            images: [
              "/generated/nishan-weddings-walima-hall.jpg",
              "/generated/nishan-weddings-bride-portrait.jpg",
              "/generated/nishan-weddings-dholki.jpg",
              "/generated/nishan-weddings-venue-decor.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "silwat-studio",
    name: "Silwat Studio",
    badge: "association-verified",
    tier: "certified-professional",
    homeCity: "Faisalabad",
    citiesServed: ["Faisalabad", "Sargodha"],
    crafts: ["wedding-photography", "portrait-family", "event-coverage"],
    womenOnlyCrew: true,
    languages: ["Urdu", "Punjabi", "English"],
    headline: "Silwat Studio is known for women-led wedding coverage, close henna details, home ceremonies and carefully arranged family portraits.",
    bio: "Maham Siddiqui leads Silwat Studio in Faisalabad, covering weddings across Faisalabad and Sargodha. Its Bronze package assigns two women: one photographer and one videographer, carrying two working cameras and one backup body. They cover three event days for six hours each. Maham directs bridal portraits, keeps family groups organised and gives home ceremonies room to proceed without repeated takes. The team photographs henna details, dholki gatherings, nikah prayers and three generations together. Each booking includes 450 edited photographs, an eight-minute wedding film and a 12x16-inch album with 20 spreads. Digital files arrive within 30 days of the final event. The finished album arrives within 45 days.",
    gallery: [
      "/generated/silwat-studio-mehndi-hands.jpg",
      "/generated/silwat-studio-mehndi-floor.jpg",
      "/generated/silwat-studio-dholki.jpg",
      "/generated/silwat-studio-nikah-prayer.jpg",
      "/generated/silwat-studio-bride-portrait.jpg",
      "/generated/silwat-studio-three-generations.jpg",
      "/generated/silwat-studio-mayun.jpg",
      "/generated/silwat-studio-family-group.jpg",
    ],
    fromRatePKR: 220000,
    alsoShootsFor: [
      {
        studio: "Nishan Weddings",
        slug: "nishan-weddings",
        credit: "bridal floor coverage",
      },
    ],
    quoteIds: ["silwat-studio-r1", "silwat-studio-r2", "silwat-studio-r3"],
    featured: true,
    showroom: {
      order: 10,
      styleNote: "Close details, quiet observation and clearly directed family portraits.",
      directorPortrait: "/generated/silwat-studio-lead.jpg",
      badges: ["Women-only crew", "Home ceremony coverage", "Faisalabad and Sargodha"],
      usps: [
        "Two-woman Bronze crew: one photographer and one videographer, directed by Maham Siddiqui.",
        "Three camera bodies on site: two working cameras and one backup.",
        "Three event days with six continuous hours per day, including home ceremonies and family groups.",
        "450 edited photographs and an eight-minute film in 30 days; a 20-spread album in 45 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Pay a further 45% fourteen days before the first event, bringing the total paid to 70%.",
        "Pay the final 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-05.jpg",
        coverNote: "Velvet cover with gold foil names, lay-flat binding and matte photographic stock, 12x16 inches, 20 spreads.",
        spreads: [
          {
            ceremony: "Mehndi",
            images: [
              "/generated/silwat-studio-mehndi-hands.jpg",
              "/generated/silwat-studio-mehndi-floor.jpg",
              "/generated/silwat-studio-dholki.jpg",
              "/generated/silwat-studio-nikah-prayer.jpg",
            ],
          },
          {
            ceremony: "Portraits",
            images: [
              "/generated/silwat-studio-bride-portrait.jpg",
              "/generated/silwat-studio-three-generations.jpg",
              "/generated/silwat-studio-mayun.jpg",
              "/generated/silwat-studio-family-group.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "darbar-films",
    name: "Darbar Films",
    badge: "association-verified",
    tier: "lead-auteur",
    homeCity: "Multan",
    citiesServed: ["Bahawalpur", "Faisalabad", "Multan"],
    crafts: ["wedding-photography", "portrait-family", "wedding-film-cinema"],
    womenOnlyCrew: false,
    languages: ["Urdu", "Saraiki", "Punjabi"],
    headline: "Darbar Films photographs Multan weddings with haveli portraits, complete family groups, and close attention to nikah and rukhsati.",
    bio: "Darbar Films is led by Shahzeb Gillani in Multan and covers weddings across Multan, Bahawalpur, and Faisalabad. Its Bronze package assigns one photographer and one videographer for three days, with six hours of coverage each day. Two cameras cover portraits, family groups, ceremonies, and departures. The team uses courtyard architecture, natural light, and measured compositions without interrupting prayers or farewells. Women-only crews are available on request. Each booking includes 450 edited photographs, a six-minute wedding film, and a 12x16-inch album with 30 pages. Preview photographs arrive within five days, the complete digital delivery within 30 days, and the album within 45 days of the final event.",
    gallery: [
      "/generated/darbar-films-haveli-courtyard.jpg",
      "/generated/darbar-films-nikah-prayer.jpg",
      "/generated/darbar-films-family-group.jpg",
      "/generated/darbar-films-rukhsati.jpg",
      "/generated/darbar-films-qawwali.jpg",
      "/generated/darbar-films-bride-portrait.jpg",
      "/generated/darbar-films-venue-decor.jpg",
      "/generated/darbar-films-couple-outdoor.jpg",
    ],
    fromRatePKR: 200000,
    quoteIds: ["darbar-films-r1", "darbar-films-r2", "darbar-films-r3"],
    featured: true,
    showroom: {
      order: 11,
      styleNote: "Heritage settings, natural light, composed portraits, and unobtrusive ceremony coverage.",
      directorPortrait: "/generated/darbar-films-lead.jpg",
      badges: ["Led by Shahzeb", "Multan based", "Women-only crew available"],
      usps: [
        "Bronze assigns two crew members: one photographer and one videographer.",
        "Two active cameras cover photographs and film throughout each event.",
        "Three wedding days include six hours each, with a family portrait slot reserved daily.",
        "450 edited photographs, a six-minute film, and a 30-page 12x16-inch album delivered within 45 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Bring total payments to 70% fourteen days before the first event.",
        "Pay the last 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-01.jpg",
        coverNote: "Maroon velvet hard cover, gold foil names, lay-flat binding, 800 gsm matte photographic stock, 12x16 inch.",
        spreads: [
          {
            ceremony: "Portraits",
            images: [
              "/generated/darbar-films-haveli-courtyard.jpg",
              "/generated/darbar-films-nikah-prayer.jpg",
              "/generated/darbar-films-family-group.jpg",
              "/generated/darbar-films-rukhsati.jpg",
            ],
          },
          {
            ceremony: "Qawwali",
            images: [
              "/generated/darbar-films-qawwali.jpg",
              "/generated/darbar-films-bride-portrait.jpg",
              "/generated/darbar-films-venue-decor.jpg",
              "/generated/darbar-films-couple-outdoor.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "kohsar-frames",
    name: "Kohsar Frames",
    badge: "association-verified",
    tier: "certified-professional",
    homeCity: "Sargodha",
    citiesServed: ["Faisalabad", "Islamabad", "Sargodha"],
    crafts: ["wedding-photography", "drone-aerial", "portrait-family"],
    womenOnlyCrew: false,
    languages: ["Urdu", "Punjabi"],
    headline: "Kohsar Frames photographs outdoor weddings with clear family portraits and full event coverage across Sargodha, Faisalabad and Islamabad.",
    bio: "Kohsar Frames is led by Adeel Warraich in Sargodha and covers weddings in Sargodha, Faisalabad and Islamabad. Its three-person crew includes a lead photographer, a videographer and a lighting coordinator, working with two still cameras and one video camera. The team uses open shade, golden-hour light and wide venue views, then gathers families for ordered group portraits. Bronze covers three days at six hours per day. It delivers 600 edited photographs within 21 days, a 12-minute wedding film within 30 days and a 30-page, 12x16-inch album within 45 days. Delivery dates run from the final event. A women-only crew is available on request.",
    gallery: [
      "/generated/kohsar-frames-mountain-couple.jpg",
      "/generated/kohsar-frames-couple-outdoor.jpg",
      "/generated/kohsar-frames-venue-drone.jpg",
      "/generated/kohsar-frames-baraat-entry.jpg",
      "/generated/kohsar-frames-family-group.jpg",
      "/generated/kohsar-frames-bride-portrait.jpg",
      "/generated/kohsar-frames-kids-run.jpg",
      "/generated/kohsar-frames-walima-hall.jpg",
    ],
    fromRatePKR: 180000,
    alsoShootsFor: [
      {
        studio: "Nishan Weddings",
        slug: "nishan-weddings",
        credit: "drone and wide coverage",
      },
    ],
    quoteIds: ["kohsar-frames-r1", "kohsar-frames-r2", "kohsar-frames-r3"],
    featured: true,
    showroom: {
      order: 12,
      styleNote: "Outdoor light, clear faces and wide views of the gathering.",
      directorPortrait: "/generated/kohsar-frames-lead.jpg",
      badges: ["Outdoor portrait focus", "Women-only crew available", "Three-city coverage"],
      usps: [
        "Three-person crew: lead photographer, videographer and lighting coordinator.",
        "Three cameras: two still cameras and one dedicated video camera.",
        "Bronze includes three event days, six hours each, covering entrances, family groups and reception activity.",
        "600 edited images in 21 days, a 12-minute film in 30 days and a 12x16-inch album in 45 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Bring the total paid to 70% fourteen days before the first event.",
        "Pay the final 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-02.jpg",
        coverNote: "Our 12x16-inch album has a charcoal linen hard cover, stitched binding and 30 lay-flat pages on 800 gsm matte photographic board.",
        spreads: [
          {
            ceremony: "Portraits",
            images: [
              "/generated/kohsar-frames-mountain-couple.jpg",
              "/generated/kohsar-frames-couple-outdoor.jpg",
              "/generated/kohsar-frames-venue-drone.jpg",
              "/generated/kohsar-frames-baraat-entry.jpg",
            ],
          },
          {
            ceremony: "Family",
            images: [
              "/generated/kohsar-frames-family-group.jpg",
              "/generated/kohsar-frames-bride-portrait.jpg",
              "/generated/kohsar-frames-kids-run.jpg",
              "/generated/kohsar-frames-walima-hall.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "bandar-light",
    name: "Bandar Light Co.",
    badge: "network-verified",
    tier: "certified-professional",
    homeCity: "Karachi",
    citiesServed: ["Hyderabad", "Karachi"],
    crafts: ["wedding-photography", "commercial-brand", "real-estate-architecture"],
    womenOnlyCrew: false,
    languages: ["Urdu", "English", "Sindhi"],
    headline: "Bandar Light Co. photographs Karachi weddings with modern portraits, controlled flash and clear coverage from mehndi to seaside walima.",
    bio: "Bandar Light Co. is led by Rameez Jaffer in Karachi and covers weddings across Karachi and Hyderabad. Its two-person core crew pairs one photographer with one videographer, working with three cameras. They shoot outdoor portraits at golden hour, use controlled flash after dark and give stage groups clear direction. Bronze includes three event days with six hours of coverage each day. The studio delivers 600 edited photographs within 21 days, an eight-minute wedding film within 30 days and a 30-page, 12x16-inch album within 45 days of the final event. A women-only crew is available on request.",
    gallery: [
      "/generated/bandar-light-beach-walima.jpg",
      "/generated/bandar-light-couple-outdoor.jpg",
      "/generated/bandar-light-couple-night.jpg",
      "/generated/bandar-light-venue-decor.jpg",
      "/generated/bandar-light-studio-portrait.jpg",
      "/generated/bandar-light-property-interior.jpg",
      "/generated/bandar-light-couple-stage.jpg",
      "/generated/bandar-light-groom-portrait.jpg",
    ],
    fromRatePKR: 195000,
    quoteIds: ["bandar-light-r1", "bandar-light-r2", "bandar-light-r3"],
    featured: true,
    showroom: {
      order: 13,
      styleNote: "Modern framing, warm evening light and controlled off-camera flash.",
      directorPortrait: "/generated/bandar-light-lead.jpg",
      badges: ["Karachi and Hyderabad", "Women-only crew option", "Three-camera coverage"],
      usps: [
        "Two-person core crew: one photographer and one videographer, directed by Rameez Jaffer.",
        "Three cameras: one stills camera, one moving video camera and one locked video angle.",
        "Bronze covers three event days, six hours per day, including portraits, ceremonies and family groups.",
        "600 edited photographs in 21 days, an eight-minute film in 30 days and a 12x16-inch album in 45 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Pay a further 45% fourteen days before the first event, bringing total payments to 70%.",
        "Pay the final 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-03.jpg",
        coverNote: "Deep navy cloth hardcover, silver foil names, lay-flat binding, 30 pages on 800 gsm photographic board, 12x16 inch.",
        spreads: [
          {
            ceremony: "Walima",
            images: [
              "/generated/bandar-light-beach-walima.jpg",
            ],
          },
          {
            ceremony: "Portraits",
            images: [
              "/generated/bandar-light-couple-outdoor.jpg",
              "/generated/bandar-light-couple-night.jpg",
              "/generated/bandar-light-venue-decor.jpg",
              "/generated/bandar-light-studio-portrait.jpg",
            ],
          },
          {
            ceremony: "Property",
            images: [
              "/generated/bandar-light-property-interior.jpg",
              "/generated/bandar-light-couple-stage.jpg",
              "/generated/bandar-light-groom-portrait.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "mahtaab-studio",
    name: "Mahtaab Studio",
    badge: "network-verified",
    tier: "lead-auteur",
    homeCity: "Karachi",
    citiesServed: ["Hyderabad", "Islamabad", "Karachi"],
    crafts: ["portrait-family", "commercial-brand", "wedding-photography"],
    womenOnlyCrew: true,
    languages: ["Urdu", "English", "Sindhi"],
    headline: "Mahtaab Studio is known for editorial bridal portraits, precise jewellery details and controlled lighting across Karachi weddings.",
    bio: "Mahtaab Studio is led by Zarina Lakhani in Karachi and covers weddings in Karachi, Hyderabad and Islamabad. Its Bronze package assigns one photographer and one videographer, carrying two still cameras and one cinema camera. A women-only crew is available. The team covers three event days for six hours each, with time allocated to family groups, bridal details and couple portraits. Direction is clear. Lighting preserves fabric texture, gold tones and faces against dark backdrops or bright stages. Every Bronze booking delivers 450 edited photographs within 30 days, a 12-minute wedding film within 45 days, and a 40-page, 12x16-inch album within 60 days of the final event.",
    gallery: [
      "/generated/mahtaab-studio-bride-portrait.jpg",
      "/generated/mahtaab-studio-jewellery-detail.jpg",
      "/generated/mahtaab-studio-studio-portrait.jpg",
      "/generated/mahtaab-studio-commercial-brand.jpg",
      "/generated/mahtaab-studio-couple-night.jpg",
      "/generated/mahtaab-studio-haveli-courtyard.jpg",
      "/generated/mahtaab-studio-venue-decor.jpg",
      "/generated/mahtaab-studio-couple-stage.jpg",
    ],
    fromRatePKR: 210000,
    quoteIds: ["mahtaab-studio-r1", "mahtaab-studio-r2", "mahtaab-studio-r3"],
    featured: true,
    showroom: {
      order: 14,
      styleNote: "Directed portraits, clean compositions and controlled flash with warm ambient light.",
      directorPortrait: "/generated/mahtaab-studio-lead.jpg",
      badges: ["Editorial portraits", "Women-only crew available", "Three-city coverage"],
      usps: [
        "Two-person Bronze crew: one photographer and one videographer, directed by Zarina Lakhani.",
        "Three cameras on site: two still cameras and one cinema camera.",
        "Bronze covers three event days, six hours per day, including family groups and couple portraits.",
        "450 edited photographs in 30 days, a 12-minute film in 45 days and a 40-page album in 60 days after the final event.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Pay a further 45% fourteen days before the first event, bringing total payment to 70%.",
        "Pay the final 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-04.jpg",
        coverNote: "12x16-inch album with a velvet hard cover, gold foil names, lay-flat binding and 40 pages on 800 gsm matte photographic stock.",
        spreads: [
          {
            ceremony: "Portraits",
            images: [
              "/generated/mahtaab-studio-bride-portrait.jpg",
              "/generated/mahtaab-studio-jewellery-detail.jpg",
              "/generated/mahtaab-studio-studio-portrait.jpg",
              "/generated/mahtaab-studio-commercial-brand.jpg",
            ],
          },
          {
            ceremony: "Portraits",
            images: [
              "/generated/mahtaab-studio-couple-night.jpg",
              "/generated/mahtaab-studio-haveli-courtyard.jpg",
              "/generated/mahtaab-studio-venue-decor.jpg",
              "/generated/mahtaab-studio-couple-stage.jpg",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "sarhad-studio",
    name: "Sarhad Studio",
    badge: "association-verified",
    tier: "certified-professional",
    homeCity: "Peshawar",
    citiesServed: ["Islamabad", "Peshawar", "Rawalpindi"],
    crafts: ["wedding-photography", "event-coverage", "portrait-family"],
    womenOnlyCrew: false,
    languages: ["Urdu", "Pashto", "English"],
    headline: "Sarhad Studio is known for traditional wedding coverage, formal family portraits and complete ceremony records across Peshawar, Islamabad and Rawalpindi.",
    bio: "Sarhad Studio is led by Waqar Yousafzai in Peshawar and covers weddings in Peshawar, Islamabad and Rawalpindi. Its three-person crew includes a photographer, a videographer and a floor coordinator. They carry two working cameras and one backup body. The traditional approach keeps nikah proceedings, baraat arrivals, family groups and rukhsati in clear sequence. Bronze covers three days, with six shooting hours each day. Families receive 450 edited photographs, a six-minute highlight film and a 45-minute ceremony film within 30 days. One 12x16-inch, 30-page album arrives within 45 days. Silver and Gold extend coverage and deliverables. A women-only crew is available on request.",
    gallery: [
      "/generated/sarhad-studio-baraat-entry.jpg",
      "/generated/sarhad-studio-family-group.jpg",
      "/generated/sarhad-studio-groom-portrait.jpg",
      "/generated/sarhad-studio-venue-drone.jpg",
      "/generated/sarhad-studio-nikah-signing.jpg",
      "/generated/sarhad-studio-rukhsati.jpg",
      "/generated/sarhad-studio-walima-hall.jpg",
      "/generated/sarhad-studio-mountain-couple.jpg",
    ],
    fromRatePKR: 200000,
    quoteIds: ["sarhad-studio-r1", "sarhad-studio-r2", "sarhad-studio-r3"],
    featured: true,
    showroom: {
      order: 15,
      styleNote: "Formal portraits, complete rituals and clear views of every family group.",
      directorPortrait: "/generated/sarhad-studio-lead.jpg",
      badges: ["Led by Waqar", "Women-only crew available", "Three-city coverage"],
      usps: [
        "Three-person crew: one photographer, one videographer and one floor coordinator.",
        "Two working cameras and one backup camera body at every event.",
        "Bronze includes three event days with six consecutive coverage hours per day.",
        "450 edited images, six-minute highlights and a 45-minute ceremony film in 30 days; one 12x16-inch album in 45 days.",
      ],
      terms: [
        "Pay 25% of the package total to hold the date.",
        "Bring total payments to 70% fourteen days before the first event.",
        "Pay the remaining 30% before the first day of shooting.",
      ],
      album: {
        cover: "/generated/album-cover-05.jpg",
        coverNote: "Velvet hardback with gold foil names, lay-flat binding and 30 pages on 800 gsm matte stock, 12x16 inch.",
        spreads: [
          {
            ceremony: "Baraat",
            images: [
              "/generated/sarhad-studio-baraat-entry.jpg",
              "/generated/sarhad-studio-family-group.jpg",
              "/generated/sarhad-studio-groom-portrait.jpg",
              "/generated/sarhad-studio-venue-drone.jpg",
            ],
          },
          {
            ceremony: "Nikah",
            images: [
              "/generated/sarhad-studio-nikah-signing.jpg",
              "/generated/sarhad-studio-rukhsati.jpg",
              "/generated/sarhad-studio-walima-hall.jpg",
              "/generated/sarhad-studio-mountain-couple.jpg",
            ],
          },
        ],
      },
    },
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

/**
 * Studios on the front page for this visitor.
 *
 * Studios that cover the visitor's own city come first, then the rest of the
 * spotlight list. Within each band the order is shuffled per visit, so no
 * studio owns the top of the homepage. Called with no city — the first paint,
 * or a visitor we cannot place — it simply shuffles the whole list.
 */
export const spotlightStudios = (cities: string[] = [], count = 4): Supplier[] => {
  const pool = featuredStudios();
  const near = cities.length
    ? pool.filter((s) => s.citiesServed.some((c) => cities.includes(c)))
    : [];
  const rest = pool.filter((s) => !near.includes(s));
  const shuffle = (list: Supplier[]) =>
    list
      .map((s) => ({ s, k: Math.random() }))
      .sort((a, b) => a.k - b.k)
      .map(({ s }) => s);
  return [...shuffle(near), ...shuffle(rest)].slice(0, count);
};

/** Total accredited studios on the directory — used for homepage counts. */
export const supplierCount = (): number => activeSuppliers().length;

