// Keyword graph for SEO and on-site search.
// Models: client-type x event x city x modifier
// Backed by a normalized trie so we can do O(prefix) keyword lookups across
// thousands of synonym tokens (e.g. "shaadi" -> wedding-full, "valima" -> walima).
//
// Programmatic landing engine (docs/copy_inventory.md §11):
// cities carry Production Archetypes (spatial fluency, never venue guesswork)
// and intent modifiers carry verified reassurance hooks + matcher deep-links.

import { EVENTS, type EventDefinition, type EventCategory } from './packageOptions';

// ============================================================
// Client-type pillars (5)
// ============================================================

export type ClientTypeId =
  | 'wedding'
  | 'family'
  | 'property'
  | 'brand'
  | 'event';

export interface ClientType {
  id: ClientTypeId;
  label: string;
  shortLabel: string;
  tagline: string;
  /** Hub URL path. */
  path: string;
  /** Which event categories from packageOptions belong to this pillar. */
  eventCategories: EventCategory[];
  /** Specific event ids included even if their category differs (overrides). */
  includedEventIds?: string[];
  /** Default city to surface when none chosen. */
  defaultCity?: CityId;
  /** Schema.org Service type for JSON-LD. */
  schemaService: string;
  /** Keyword tokens (lowercase) used by the trie + meta-keywords. */
  keywords: string[];
}

export const CLIENT_TYPES: ClientType[] = [
  {
    id: 'wedding',
    label: 'Wedding & Cultural Ceremony Photography',
    shortLabel: 'Weddings',
    tagline: 'Mehndi, Nikah, Baraat & Walima — captured with grace.',
    path: '/',
    eventCategories: ['wedding', 'ceremony'],
    defaultCity: 'lahore',
    schemaService: 'WeddingPhotography',
    keywords: [
      'wedding photographer', 'shaadi photographer', 'mehndi photographer',
      'barat photographer', 'rukhsati photographer', 'walima photographer',
      'valima photographer', 'nikkah photographer', 'nikah photographer',
      'engagement photographer', 'mangni photographer', 'dholki photographer',
      'mayun photographer', 'ladies only wedding photographer',
      'pardah wedding photographer', 'halal friendly wedding photographer',
      'pakistani wedding photographer', 'desi wedding photographer',
    ],
  },
  {
    id: 'family',
    label: 'Family & Life-Moment Photography',
    shortLabel: 'Family & Life',
    tagline: 'Anniversaries, maternity, newborn, birthdays & family portraits.',
    path: '/family-photography',
    eventCategories: ['family'],
    defaultCity: 'islamabad',
    schemaService: 'PhotographyService',
    keywords: [
      'family photographer', 'family portrait', 'maternity photographer',
      'newborn photographer', 'aqiqah photographer', 'aqeeqa photographer',
      'birthday photographer', 'anniversary photographer', 'couple shoot',
      'pre wedding shoot', 'engagement portraits',
    ],
  },
  {
    id: 'property',
    label: 'Property & Hospitality Photography',
    shortLabel: 'Property & Hospitality',
    tagline: 'Real estate, Airbnb, hotels, restaurants & cafés.',
    path: '/property-photography',
    eventCategories: ['commercial'],
    includedEventIds: ['real-estate', 'airbnb-hospitality', 'restaurant-cafe', 'food-photography'],
    defaultCity: 'islamabad',
    schemaService: 'PhotographyService',
    keywords: [
      'real estate photographer', 'property photographer', 'airbnb photographer',
      'short stay photographer', 'guest house photographer', 'hotel photographer',
      'restaurant photographer', 'cafe photographer', 'menu photographer',
      'food photographer', 'interior photographer', 'drone property photographer',
      'twilight property photography', 'virtual tour photographer', '360 tour',
    ],
  },
  {
    id: 'brand',
    label: 'Brand & Commercial Photography',
    shortLabel: 'Brand & Commercial',
    tagline: 'E-commerce, fashion, headshots, social content & ad spots.',
    path: '/brand-commercial',
    eventCategories: ['commercial'],
    includedEventIds: [
      'product-ecom', 'fashion-lookbook', 'corporate-headshots',
      'social-content', 'commercial-video',
    ],
    defaultCity: 'lahore',
    schemaService: 'PhotographyService',
    keywords: [
      'product photographer', 'ecommerce photographer', 'fashion photographer',
      'lookbook photographer', 'editorial photographer',
      'corporate headshot photographer', 'business headshot',
      'linkedin headshot', 'social media content shoot',
      'commercial video', 'ad film', 'brand photographer',
    ],
  },
  {
    id: 'event',
    label: 'Event & Institutional Photography',
    shortLabel: 'Events & Institutions',
    tagline: 'Conferences, launches, schools, sports, NGOs & live shows.',
    path: '/events-institutional',
    eventCategories: ['commercial'],
    includedEventIds: [
      'corporate-event', 'conference-stage', 'product-launch',
      'school-graduation', 'sports-event', 'ngo-documentary',
      'political-rally', 'concert-performance',
    ],
    defaultCity: 'islamabad',
    schemaService: 'PhotographyService',
    keywords: [
      'corporate event photographer', 'conference photographer',
      'summit photographer', 'product launch photographer',
      'graduation photographer', 'school photographer',
      'sports photographer', 'ngo photographer', 'documentary photographer',
      'political event photographer', 'rally photographer',
      'concert photographer', 'live performance photographer',
      'event live streaming pakistan',
    ],
  },
];

export const getClientType = (id: ClientTypeId): ClientType | undefined =>
  CLIENT_TYPES.find((c) => c.id === id);

/** Returns the events that belong to a given client type, in declaration order. */
export const getEventsForClientType = (id: ClientTypeId): EventDefinition[] => {
  const ct = getClientType(id);
  if (!ct) return [];
  const fromCategory = EVENTS.filter((e) => ct.eventCategories.includes(e.category));
  const fromOverride = (ct.includedEventIds ?? [])
    .map((eid) => EVENTS.find((e) => e.id === eid))
    .filter((e): e is EventDefinition => !!e);
  // If override list is provided, prefer it (commercial pillar split into 2).
  if (ct.includedEventIds && ct.includedEventIds.length > 0) {
    return fromOverride;
  }
  return fromCategory;
};

// ============================================================
// Cities — reconciled geographic core (§11.1)
// Production Archetypes describe spatial reality, never specific
// bookable venues, so every page stays accurate without maintenance.
// ============================================================

export type CityId = 'lahore' | 'islamabad' | 'rawalpindi' | 'sialkot' | 'gujranwala';

export interface CityConfig {
  id: CityId;
  label: string;
  districtLabel: string;
  regionalHub: string;
  /** Spatial production realities for this circuit (rendered on landing pages). */
  productionArchetypes: string[];
  slug: string;
  /** Search synonyms users actually type. */
  synonyms: string[];
  /** Notable neighbourhoods for long-tail keywords. */
  neighbourhoods: string[];
  /** Existing per-pillar landing paths if available. */
  paths: Partial<Record<ClientTypeId, string>>;
}

export const CITIES: Record<CityId, CityConfig> = {
  lahore: {
    id: 'lahore',
    label: 'Lahore',
    districtLabel: 'Lahore District & Environs',
    regionalHub: 'Central Punjab Hub',
    productionArchetypes: [
      "Sprawling farmhouse lawns & estate marquees (Bedian, Raiwind, Defence Raya)",
      "Heritage courtyards & low-light Mughal brickwork (Walled City, Badshahi, Faletti's)",
      'High-capacity DHA and Gulberg banquet ballrooms',
    ],
    slug: 'lahore',
    synonyms: ['lahore', 'lhr'],
    neighbourhoods: ['DHA', 'Bahria Town', 'Gulberg', 'Model Town', 'Cantt', 'Johar Town'],
    paths: {
      wedding: '/lahore-wedding-photographer',
      family: '/family-photographer-lahore',
    },
  },
  islamabad: {
    id: 'islamabad',
    label: 'Islamabad',
    districtLabel: 'Islamabad Capital Territory',
    regionalHub: 'Twin Cities Desk',
    productionArchetypes: [
      'Margalla terrace golden hours & open-air foothill banquets',
      'Diplomatic protocol & institutional security coordination',
      'Contemporary sector residences (F-6, F-7, E-11, Bahria Enclave)',
    ],
    slug: 'islamabad',
    synonyms: ['islamabad', 'isb', 'isloo'],
    neighbourhoods: ['F-7', 'F-8', 'F-10', 'F-11', 'E-11', 'DHA Islamabad', 'Bahria Enclave'],
    paths: {
      wedding: '/islamabad-wedding-photographer',
      family: '/family-photographer-islamabad',
      property: '/real-estate-photography-islamabad',
    },
  },
  rawalpindi: {
    id: 'rawalpindi',
    label: 'Rawalpindi',
    districtLabel: 'Rawalpindi & Cantt Circuit',
    regionalHub: 'Twin Cities Desk',
    productionArchetypes: [
      'Regimental and cantonment protocol (Army Auditorium, PAF Messes)',
      'Multi-generational family residences in Saddar & Bahria Town',
      'Grand covered marquees along the GT Road corridor',
    ],
    slug: 'rawalpindi',
    synonyms: ['rawalpindi', 'pindi', 'rwp'],
    neighbourhoods: ['Saddar', 'Bahria Town Phase 1-8', 'DHA Rawalpindi', 'Gulraiz'],
    paths: {
      wedding: '/rawalpindi-wedding-photographer',
    },
  },
  sialkot: {
    id: 'sialkot',
    label: 'Sialkot',
    districtLabel: 'Sialkot Industrial Triangle',
    regionalHub: 'Founding Hub Desk',
    productionArchetypes: [
      'Heritage club lawns & family estate grounds (Chenab Club, Kotli Loharan)',
      'Purdah-observing multi-hall family celebrations along Paris & Ugoki Roads',
      'Industrial & export family private estate gatherings',
    ],
    slug: 'sialkot',
    synonyms: ['sialkot', 'skt'],
    neighbourhoods: ['Paris Road', 'Ugoki Road', 'Kotli Loharan', 'Cantt', 'Shahabpura'],
    paths: {},
  },
  gujranwala: {
    id: 'gujranwala',
    label: 'Gujranwala',
    districtLabel: 'Gujranwala & Central Hub',
    regionalHub: 'Central Punjab Hub',
    productionArchetypes: [
      'High-density banquet complexes & grand reception halls (GT Road)',
      'Spacious Model Town & Satellite Town private estates',
      'High-energy multi-camera baraat and sangeet stages',
    ],
    slug: 'gujranwala',
    synonyms: ['gujranwala', 'gjw'],
    neighbourhoods: ['Model Town', 'Satellite Town', 'Wapda Town', 'Civil Lines', 'Cantt'],
    paths: {},
  },
};

export const getCity = (id: CityId): CityConfig | undefined => CITIES[id];

// ============================================================
// Intent modifiers (§11.2) — high-value search intent only.
// Discount-bin phrasing ("affordable", "cheap") is deliberately
// excluded from the graph; rate transparency lives on the desk.
// ============================================================

export type IntentModifierId = 'ladies-only' | 'luxury' | 'verified' | 'halal';

export interface IntentModifier {
  id: IntentModifierId;
  /** Query slug tokens that trigger this modifier (trailing hyphen convention). */
  slugs: string[];
  /** Canonical slug token used when generating this modifier's URLs. */
  slugToken: string;
  /** Rendered title/H1 modifier. */
  phrasing: string;
  /** Operational reassurance hook rendered on the landing page. */
  reassurance: string;
  /** Passed into /match as womenOnly=true for pre-selected modesty preferences. */
  womenOnly?: boolean;
  keywords: string[];
}

export const INTENT_MODIFIERS: IntentModifier[] = [
  {
    id: 'ladies-only',
    slugs: ['ladies-only-', 'purdah-'],
    slugToken: 'ladies-only',
    phrasing: 'Purdah & Ladies-Only',
    reassurance:
      'Female floor camera operators, advance stage warning coordination (adab), and default zero social media exhibition (G7/R-11).',
    womenOnly: true,
    keywords: ['ladies only', 'female photographer', 'purdah', 'pardah', 'parda', 'women only'],
  },
  {
    id: 'luxury',
    slugs: ['luxury-', 'cinematic-'],
    slugToken: 'luxury',
    phrasing: 'Cinematic & Heirloom',
    reassurance:
      'High-definition cinema bodies, prime lenses, multi-camera gimbal coverage, and natural color grading.',
    keywords: ['luxury', 'cinematic', 'heirloom', 'premium', 'high end', 'platinum'],
  },
  {
    id: 'verified',
    slugs: ['best-', 'verified-'],
    slugToken: 'best',
    phrasing: 'Accredited Lead',
    reassurance:
      'Vetted studio heads, lead calendar lock (no date swapping), and Anti-Hostage Vault ingest within 24–48h.',
    keywords: ['best', 'top', 'top rated', 'verified', 'accredited', 'vetted'],
  },
  {
    id: 'halal',
    slugs: ['halal-friendly-'],
    slugToken: 'halal-friendly',
    phrasing: 'Culturally Grounded',
    reassurance:
      'Strict observance of family boundaries, prayer intervals, and dignified set decorum.',
    keywords: ['halal', 'halal friendly', 'islamic', 'modest', 'shariah'],
  },
];

// ============================================================
// Trie for keyword search
// ============================================================

interface TrieNode {
  children: Map<string, TrieNode>;
  /** Hits that complete at this node. */
  hits: KeywordHit[];
}

export interface KeywordHit {
  kind: 'client-type' | 'event' | 'city' | 'modifier';
  /** Stable id of the hit target. */
  id: string;
  /** Human label. */
  label: string;
  /** Best path the user could land on. */
  path?: string;
  /** Token that produced this hit (for debug). */
  token: string;
}

const normalize = (s: string): string =>
  s.toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const tokenize = (s: string): string[] => normalize(s).split(' ').filter(Boolean);

class KeywordTrie {
  private root: TrieNode = { children: new Map(), hits: [] };

  insert(phrase: string, hit: KeywordHit): void {
    const tokens = tokenize(phrase);
    if (tokens.length === 0) return;
    // Index each suffix of the phrase so partial queries still match.
    for (let start = 0; start < tokens.length; start++) {
      let node = this.root;
      for (let i = start; i < tokens.length; i++) {
        const tok = tokens[i];
        let child = node.children.get(tok);
        if (!child) {
          child = { children: new Map(), hits: [] };
          node.children.set(tok, child);
        }
        node = child;
      }
      node.hits.push({ ...hit, token: tokens.slice(start).join(' ') });
    }
  }

  /** Returns deduped hits whose phrase starts with the query tokens. */
  search(query: string, limit = 12): KeywordHit[] {
    const tokens = tokenize(query);
    if (tokens.length === 0) return [];
    let node: TrieNode | undefined = this.root;
    for (const tok of tokens) {
      node = node?.children.get(tok);
      if (!node) return [];
    }
    const seen = new Set<string>();
    const out: KeywordHit[] = [];
    const walk = (n: TrieNode) => {
      for (const hit of n.hits) {
        const key = `${hit.kind}:${hit.id}`;
        if (!seen.has(key)) {
          seen.add(key);
          out.push(hit);
          if (out.length >= limit) return true;
        }
      }
      for (const child of n.children.values()) {
        if (walk(child)) return true;
      }
      return false;
    };
    walk(node);
    return out;
  }
}

const trie = new KeywordTrie();

// Index client types
for (const ct of CLIENT_TYPES) {
  const hit: KeywordHit = { kind: 'client-type', id: ct.id, label: ct.label, path: ct.path, token: '' };
  trie.insert(ct.label, hit);
  trie.insert(ct.shortLabel, hit);
  for (const kw of ct.keywords) trie.insert(kw, hit);
}

// Index events with their labels and category synonyms
for (const ev of EVENTS) {
  const hit: KeywordHit = { kind: 'event', id: ev.id, label: ev.label, token: '' };
  trie.insert(ev.label, hit);
  trie.insert(ev.description, hit);
}

// Index cities (and neighbourhoods)
for (const city of Object.values(CITIES)) {
  const hit: KeywordHit = { kind: 'city', id: city.id, label: city.label, token: '' };
  trie.insert(city.label, hit);
  for (const syn of city.synonyms) trie.insert(syn, hit);
  for (const n of city.neighbourhoods) trie.insert(`${n} ${city.label}`, hit);
}

// Index intent modifiers
for (const mod of INTENT_MODIFIERS) {
  const hit: KeywordHit = { kind: 'modifier', id: mod.id, label: mod.phrasing, token: '' };
  for (const kw of mod.keywords) trie.insert(kw, hit);
  for (const slug of mod.slugs) trie.insert(slug.replace(/-$/, ''), hit);
}

export const searchKeywords = (query: string, limit = 12): KeywordHit[] =>
  trie.search(query, limit);

// ============================================================
// Landing-page builder (used by sitemap + runtime rendering)
// ============================================================

export interface LandingPageDescriptor {
  slug: string;
  clientTypeId: ClientTypeId;
  cityId?: CityId;
  eventId?: string;
  modifierId?: IntentModifierId;
  title: string;
  description: string;
  h1: string;
  keywords: string[];
}

/** Returns one descriptor per pillar hub. */
export const buildHubLandings = (): LandingPageDescriptor[] =>
  CLIENT_TYPES.map((ct) => ({
    slug: ct.path,
    clientTypeId: ct.id,
    title: `${ct.label} | Photo Studio · Pakistan's Golden Triangle`,
    description: `${ct.tagline} Serving Lahore, Islamabad, Rawalpindi, Sialkot & Gujranwala.`,
    h1: ct.label,
    keywords: ct.keywords.slice(0, 12),
  }));

// ============================================================
// Programmatic long-tail expansion
// city × event × modifier  →  LandingPageDescriptor[]
// ============================================================

const slugify = (s: string): string =>
  normalize(s)
    // Strip filler/disambiguation suffixes that make for ugly URLs.
    .replace(/\b(only|shoot|coverage|photography|photographer)\b/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

/** Pick the first title variant that fits the 30–60 char SEO window. */
const fitTitle = (variants: string[]): string => {
  for (const v of variants) {
    const t = v.replace(/\s+/g, ' ').trim();
    if (t.length >= 30 && t.length <= 60) return t;
  }
  return (variants[variants.length - 1] ?? '').replace(/\s+/g, ' ').trim();
};

/** Pick the first description variant that fits the 50–160 char SEO window. */
const fitDescription = (variants: string[]): string => {
  for (const v of variants) {
    const d = v.replace(/\s+/g, ' ').trim();
    if (d.length >= 50 && d.length <= 160) return d;
  }
  const last = (variants[variants.length - 1] ?? '').replace(/\s+/g, ' ').trim();
  if (last.length <= 160) return last;
  return last.slice(0, 157).replace(/\s+\S*$/, '').trim();
};

/**
 * Per-pillar config controlling which combinatorial axes get expanded into
 * long-tail landing slugs. Tuned to keep the sitemap focused rather than
 * blowing up to thousands of thin pages.
 */
interface PillarExpansion {
  /** Which event ids inside the pillar deserve their own city pages. */
  cityExpandEventIds: string[];
  /** Which intent modifiers we want to attach (kept tight to avoid spam). */
  modifiers: IntentModifierId[];
  /** Slug template: tokens {modifier} {event} {city} are replaced. */
  template: (parts: { modifier?: string; event: string; city: string }) => string;
}

const PILLAR_EXPANSION: Record<ClientTypeId, PillarExpansion> = {
  wedding: {
    cityExpandEventIds: ['wedding-full', 'mehndi', 'barat', 'walima', 'nikkah', 'engagement'],
    modifiers: ['verified', 'luxury', 'ladies-only', 'halal'],
    template: ({ modifier, event, city }) =>
      modifier ? `/${modifier}-${event}-photographer-${city}` : `/${event}-photographer-${city}`,
  },
  family: {
    cityExpandEventIds: ['maternity', 'newborn-aqiqah', 'birthday', 'anniversary'],
    modifiers: ['verified'],
    template: ({ modifier, event, city }) =>
      modifier ? `/${modifier}-${event}-photographer-${city}` : `/${event}-photographer-${city}`,
  },
  property: {
    cityExpandEventIds: ['real-estate', 'airbnb-hospitality', 'restaurant-cafe'],
    modifiers: ['luxury'],
    template: ({ modifier, event, city }) =>
      modifier ? `/${modifier}-${event}-photography-${city}` : `/${event}-photography-${city}`,
  },
  brand: {
    cityExpandEventIds: ['product-ecom', 'fashion-lookbook', 'corporate-headshots'],
    modifiers: ['verified'],
    template: ({ modifier, event, city }) =>
      modifier ? `/${modifier}-${event}-photographer-${city}` : `/${event}-photographer-${city}`,
  },
  event: {
    cityExpandEventIds: ['corporate-event', 'conference-stage', 'product-launch', 'concert-performance'],
    modifiers: ['verified'],
    template: ({ modifier, event, city }) =>
      modifier ? `/${modifier}-${event}-photographer-${city}` : `/${event}-photographer-${city}`,
  },
};

/**
 * Build the full long-tail descriptor list. Pure function — no I/O.
 * Called by the sitemap generator (build-time), the router (App.tsx) and the
 * runtime landing-page renderer.
 */
export const buildLongTailLandings = (): LandingPageDescriptor[] => {
  const out: LandingPageDescriptor[] = [];
  const seen = new Set<string>();

  // Display-friendly event label (strip ugly disambiguators like
  // " (only)", " (standalone)", " (multi-day)" that exist in the source
  // matrix only to disambiguate package SKUs but read poorly in H1s/URLs).
  const displayLabel = (label: string): string =>
    label
      .replace(/\s*\((?:only|full|standalone|multi-day)\)\s*/gi, ' ')
      .replace(/\s+\bOnly\b\s*/gi, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();

  for (const ct of CLIENT_TYPES) {
    const cfg = PILLAR_EXPANSION[ct.id];
    if (!cfg) continue;
    const events = getEventsForClientType(ct.id).filter((e) =>
      cfg.cityExpandEventIds.includes(e.id),
    );
    for (const ev of events) {
      const evDisplay = displayLabel(ev.label);
      const evSlug = slugify(evDisplay.replace(/photography|photographer/gi, '').trim());
      // §4 title pattern: "... Photography in {{City}}" unless the label
      // already carries the word (e.g. "Food & Menu Photography").
      const evHeadline = /photography/i.test(evDisplay) ? evDisplay : `${evDisplay} Photography`;
      for (const city of Object.values(CITIES)) {
        // Base (no modifier)
        const baseSlug = cfg.template({ event: evSlug, city: city.slug });
        if (!seen.has(baseSlug)) {
          seen.add(baseSlug);
          out.push({
            slug: baseSlug,
            clientTypeId: ct.id,
            cityId: city.id,
            eventId: ev.id,
            title: fitTitle([
              `${evHeadline} in ${city.label} | Photo Studio Network`,
              `${evHeadline} in ${city.label}`,
              `${evDisplay} — ${city.label}`,
            ]),
            description: fitDescription([
              `Book accredited ${evDisplay} photographers and cinematic filmmakers in ${city.label}. Verified lead calendar lock, raw data vault custody, and protected milestone protection.`,
              `Book accredited ${evDisplay} photographers in ${city.label}. Verified lead calendar lock, raw data vault custody, and protected milestone protection.`,
              `Book accredited ${evDisplay} photographers in ${city.label}. Lead calendar lock, raw data vault custody & protected milestone protection.`,
            ]),
            h1: `${evHeadline} in ${city.label}`,
            keywords: [
              `${evDisplay.toLowerCase()} ${city.label.toLowerCase()}`,
              ...ct.keywords.slice(0, 4).map((k) => `${k} ${city.label.toLowerCase()}`),
              ...city.neighbourhoods.slice(0, 3).map((n) => `${evDisplay.toLowerCase()} ${n.toLowerCase()}`),
            ],
          });
        }
        // Modifier variants
        for (const modId of cfg.modifiers) {
          const mod = INTENT_MODIFIERS.find((m) => m.id === modId);
          if (!mod) continue;
          const modSlug = cfg.template({
            modifier: mod.slugToken,
            event: evSlug,
            city: city.slug,
          });
          if (seen.has(modSlug)) continue;
          seen.add(modSlug);
          out.push({
            slug: modSlug,
            clientTypeId: ct.id,
            cityId: city.id,
            eventId: ev.id,
            modifierId: mod.id,
            title: fitTitle([
              `${mod.phrasing} ${evHeadline} in ${city.label} | Photo Studio Network`,
              `${mod.phrasing} ${evHeadline} in ${city.label}`,
              `${evHeadline} in ${city.label}`,
            ]),
            description: fitDescription([
              `Book accredited ${mod.phrasing} ${evDisplay} photographers and cinematic filmmakers in ${city.label}. Verified lead calendar lock, raw data vault custody, and protected milestone protection.`,
              `Book accredited ${mod.phrasing} ${evDisplay} photographers in ${city.label}. Verified lead calendar lock, raw data vault custody, and protected milestone protection.`,
              `Book accredited ${mod.phrasing} ${evDisplay} photographers in ${city.label}. Lead calendar lock, raw data vault custody & protected milestone protection.`,
            ]),
            h1: `${mod.phrasing} ${evHeadline} in ${city.label}`,
            keywords: [
              ...mod.keywords.map((k) => `${k} ${evDisplay.toLowerCase()} ${city.label.toLowerCase()}`),
              `${evDisplay.toLowerCase()} ${city.label.toLowerCase()}`,
            ],
          });
        }
      }
    }
  }
  return out;
};

/** Combined hubs + long-tails, deduped, used by the sitemap script. */
export const buildAllLandings = (): LandingPageDescriptor[] => {
  const hubs = buildHubLandings();
  const tails = buildLongTailLandings();
  const seen = new Set<string>();
  const all: LandingPageDescriptor[] = [];
  for (const d of [...hubs, ...tails]) {
    if (seen.has(d.slug)) continue;
    seen.add(d.slug);
    all.push(d);
  }
  return all;
};

// Lazy memoized index for runtime slug → descriptor lookup.
let _slugIndex: Map<string, LandingPageDescriptor> | null = null;
const getSlugIndex = (): Map<string, LandingPageDescriptor> => {
  if (!_slugIndex) {
    _slugIndex = new Map();
    for (const d of buildLongTailLandings()) _slugIndex.set(d.slug, d);
  }
  return _slugIndex;
};

/** Resolve a long-tail landing descriptor by URL path (e.g. "/best-mehndi-photographer-lahore"). */
export const findLongTailLanding = (path: string): LandingPageDescriptor | undefined => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return getSlugIndex().get(normalized);
};
