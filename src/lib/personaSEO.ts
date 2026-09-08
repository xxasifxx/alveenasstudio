/**
 * Shared SEO registry for persona / WBS landing pages.
 *
 * One source of truth for title, description, canonical, keywords,
 * and JSON-LD Service shape used across the persona routes. Add a
 * new entry here to give a route consistent head meta — no need to
 * touch the page component.
 */

export interface PersonaSEOEntry {
  /** Path-only canonical, e.g. "/premium-families". */
  route: string;
  /** ≤60 chars. */
  title: string;
  /** 50–160 chars. */
  description: string;
  /** Comma-separated keyword string. */
  keywords?: string;
  /** schema.org Service serviceType. Defaults to "PhotographyService". */
  serviceType?: string;
  /** Short H1-equivalent for the JSON-LD Service.name (defaults to title). */
  serviceName?: string;
  /** Optional simple breadcrumb trail. */
  breadcrumbs?: { name: string; path: string }[];
}

export const PERSONA_SEO: Record<string, PersonaSEOEntry> = {
  '/premium-families': {
    route: '/premium-families',
    title: 'Premium Family Photography Pakistan | Photo Studio',
    description:
      'Heirloom-quality family portraits and multi-generational sessions for premium families across Lahore, Islamabad and Rawalpindi.',
    keywords: 'premium family photographer, multi-generational portraits, heirloom photography Lahore, Islamabad family portraits',
    serviceName: 'Premium Family Photography',
  },
  '/budget-conscious': {
    route: '/budget-conscious',
    title: 'Affordable Wedding & Family Photography | Photo Studio',
    description:
      'Honest, dignified wedding and family photography packages from PKR 85,000 across Pakistan’s Golden Triangle. No hidden fees.',
    keywords: 'affordable wedding photographer Pakistan, budget wedding photography, cheap nikah photographer',
    serviceName: 'Affordable Wedding & Family Photography',
  },
  '/professional-families': {
    route: '/professional-families',
    title: 'Doctor & Professional Family Photographer | Photo Studio',
    description:
      'Discreet, time-efficient photography for doctor and professional families. Multi-generational portraits across Lahore, Islamabad and Rawalpindi.',
    keywords: 'doctor family photographer, professional family portraits Lahore, time-efficient photographer',
    serviceName: 'Professional Family Photography',
  },
  '/family-loyalty': {
    route: '/family-loyalty',
    title: 'Returning Family Clients Loyalty Program | Photo Studio',
    description:
      'Loyalty pricing and priority booking for returning families. From newborn to nikah — one trusted photographer across the generations.',
    keywords: 'family loyalty photographer, repeat client photography Pakistan',
    serviceName: 'Family Loyalty Program',
  },
  '/platinum-wedding-fit': {
    route: '/platinum-wedding-fit',
    title: 'Platinum Wedding Photography Lahore & Islamabad',
    description:
      'Platinum-tier wedding coverage for nikah, mehndi, baraat and walima. Two photographers, cinematic film and editorial album included.',
    keywords: 'platinum wedding photographer Lahore, luxury wedding photography Islamabad, cinematic wedding film',
    serviceType: 'WeddingPhotography',
    serviceName: 'Platinum Wedding Photography',
  },
  '/bronze-dignity': {
    route: '/bronze-dignity',
    title: 'Bronze Dignity Wedding Coverage | Photo Studio',
    description:
      'Single-event nikah and walima coverage with full editorial dignity. Entry-tier wedding photography from PKR 85,000 across the Golden Triangle.',
    keywords: 'bronze wedding package, affordable nikah photographer, entry tier wedding photography Pakistan',
    serviceType: 'WeddingPhotography',
    serviceName: 'Bronze Dignity Wedding Coverage',
  },
  '/doctor-families': {
    route: '/doctor-families',
    title: 'Doctor Family Photographer Lahore & Islamabad',
    description:
      'Photography for doctor families: tight timelines, on-call sensitivity, dignified portraits. Lahore, Islamabad and Rawalpindi.',
    keywords: 'doctor family photographer, physician portraits Pakistan, medical family photography',
    serviceName: 'Doctor Family Photography',
  },
  '/family-return': {
    route: '/family-return',
    title: 'Family Reunion & Return Sessions | Photo Studio',
    description:
      'Multi-generational reunion shoots for families returning home. Coordinated wardrobe guidance, heritage venues, heirloom albums.',
    keywords: 'family reunion photographer Pakistan, returning expat family portraits, heritage photo session',
    serviceName: 'Family Reunion Photography',
  },
  '/ladies-only-events': {
    route: '/ladies-only-events',
    title: 'Ladies-Only Wedding & Event Photographer Pakistan',
    description:
      'Female-only photography crew for ladies-only mehndi, dholki and bridal events. Pardah-respectful coverage across Lahore, Islamabad and Rawalpindi.',
    keywords: 'ladies only wedding photographer, female photographer Pakistan, pardah wedding photography, mehndi female photographer',
    serviceType: 'WeddingPhotography',
    serviceName: 'Ladies-Only Wedding & Event Photography',
  },
  '/time-pressures': {
    route: '/time-pressures',
    title: 'Last-Minute Wedding Photographer Pakistan',
    description:
      'Short-notice and same-week wedding photography availability across Lahore, Islamabad and Rawalpindi. Confirmed within 24 hours.',
    keywords: 'last minute wedding photographer, urgent nikah photographer Pakistan, same week wedding booking',
    serviceType: 'WeddingPhotography',
    serviceName: 'Last-Minute Wedding Photography',
  },

  // ============================================================
  // Institutional layer — governed network delivery routes
  // ============================================================
  '/talent': {
    route: '/talent',
    title: 'Accredited Talent Directory | Photo Studio',
    description:
      'Browse PCP Standard accredited photographers and videographers across Sialkot, Lahore, Islamabad and Rawalpindi — booked through the governed network desk.',
    keywords: 'accredited photographer directory, PCP Standard crew, certified videographer Pakistan, governed photo booking',
    serviceName: 'Accredited Talent Directory',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Talent Directory', path: '/talent' },
    ],
  },
  '/ladies-only-crews': {
    route: '/ladies-only-crews',
    title: "Ladies-Only Crews — Women's Wing | Photo Studio",
    description:
      'All-female crews delivered under the Women\u2019s Wing safe-booking protocol: remote-first planning, NDA default, air-gapped media custody, tier-level rate parity.',
    keywords: 'ladies only photographer, all female camera crew, women wing safe booking, pardah photography protocol',
    serviceName: "Women's Wing Ladies-Only Crews",
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Ladies-Only Crews', path: '/ladies-only-crews' },
    ],
  },
  '/institute': {
    route: '/institute',
    title: 'The Institute — PCP Standard | Photo Studio',
    description:
      'The standard-setting arm of the network: PCP accreditation audits, the Sialkot Apprenticeship Program, and the guild masterclass directory.',
    keywords: 'PCP Standard institute, photography apprenticeship Sialkot, Punjab Apprenticeship Act 2021, photo masterclass Pakistan',
    serviceName: 'The Institute',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'The Institute', path: '/institute' },
    ],
  },
  '/join-guild': {
    route: '/join-guild',
    title: 'Join the Guild — Apply | Photo Studio',
    description:
      'Apply for accreditation: camera audit, dual-card verification, and ethics sign-off. Reviewed by the guild desk within 5 business days.',
    keywords: 'join photography guild, photographer accreditation apply, videographer certification Pakistan, PCP application',
    serviceName: 'Guild Intake Application',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Join the Guild', path: '/join-guild' },
    ],
  },
};

export const getPersonaSEO = (route: string): PersonaSEOEntry | undefined =>
  PERSONA_SEO[route];