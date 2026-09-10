// Keyword graph for SEO and on-site search.
// Models: client-type x event x city x modifier
// Backed by a normalized trie so we can do O(prefix) keyword lookups across
// thousands of synonym tokens (e.g. "shaadi" -> wedding-full, "valima" -> walima).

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
    tagline: 'Mehndi, Nikkah, Barat & Walima — captured with grace.',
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
// Cities & neighbourhoods (Pakistan's Golden Triangle + nearby)
// ============================================================

export type CityId = 'lahore' | 'islamabad' | 'rawalpindi' | 'gujranwala';

export interface City {
  id: CityId;
  label: string;
  slug: string;
  /** Search synonyms users actually type. */
  synonyms: string[];
  /** Notable neighbourhoods for long-tail keywords. */
  neighbourhoods: string[];
  /** Existing per-pillar landing paths if available. */
  paths: Partial<Record<ClientTypeId, string>>;
}

export const CITIES: City[] = [
  {
    id: 'lahore',
    label: 'Lahore',
    slug: 'lahore',
    synonyms: ['lahore', 'lhr'],
    neighbourhoods: ['DHA', 'Bahria Town', 'Gulberg', 'Model Town', 'Cantt', 'Johar Town'],
    paths: {
      wedding: '/lahore-wedding-photographer',
      family: '/family-photographer-lahore',
    },
  },
  {
    id: 'islamabad',
    label: 'Islamabad',
    slug: 'islamabad',
    synonyms: ['islamabad', 'isb', 'isloo'],
    neighbourhoods: ['F-7', 'F-8', 'F-10', 'F-11', 'E-11', 'DHA Islamabad', 'Bahria Enclave'],
    paths: {
      wedding: '/islamabad-wedding-photographer',
      family: '/family-photographer-islamabad',
      property: '/real-estate-photography-islamabad',
    },
  },
  {
    id: 'rawalpindi',
    label: 'Rawalpindi',
    slug: 'rawalpindi',
    synonyms: ['rawalpindi', 'pindi', 'rwp'],
    neighbourhoods: ['Saddar', 'Bahria Town Phase 1-8', 'DHA Rawalpindi', 'Gulraiz'],
    paths: {
      wedding: '/rawalpindi-wedding-photographer',
    },
  },
  {
    id: 'gujranwala',
    label: 'Gujranwala',
    slug: 'gujranwala',
    synonyms: ['gujranwala', 'gjw'],
    neighbourhoods: ['Model Town', 'Satellite Town', 'Wapda Town', 'Civil Lines', 'Cantt'],
    paths: {},
  },
];

export const getCity = (id: CityId): City | undefined => CITIES.find((c) => c.id === id);

// ============================================================
// Intent modifiers (long-tail multipliers)
// ============================================================

export type IntentModifierId =
  | 'best' | 'affordable' | 'luxury' | 'ladies-only'
  | 'halal-friendly' | 'drone' | 'same-day';

export interface IntentModifier {
  id: IntentModifierId;
  label: string;
  /** Modifier phrasings inserted into title/H1. */
  phrasing: string;
  keywords: string[];
}

export const INTENT_MODIFIERS: IntentModifier[] = [
  { id: 'best', label: 'Best',                phrasing: 'Best',                       keywords: ['best', 'top', 'top rated', 'award winning'] },
  { id: 'affordable', label: 'Affordable',    phrasing: 'Affordable',                 keywords: ['affordable', 'cheap', 'budget', 'low cost'] },
  { id: 'luxury', label: 'Luxury',            phrasing: 'Luxury',                     keywords: ['luxury', 'premium', 'high end', 'platinum'] },
  { id: 'ladies-only', label: 'Ladies-only',  phrasing: 'Ladies-only',                keywords: ['ladies only', 'female photographer', 'pardah', 'parda', 'women only'] },
  { id: 'halal-friendly', label: 'Halal-friendly', phrasing: 'Halal-friendly',        keywords: ['halal', 'islamic', 'modest', 'shariah'] },
  { id: 'drone', label: 'Drone',              phrasing: 'Drone-equipped',             keywords: ['drone', 'aerial'] },
  { id: 'same-day', label: 'Same-day',        phrasing: 'Same-day delivery',          keywords: ['same day', 'same-day', 'fast turnaround', 'rush'] },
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
for (const city of CITIES) {
  const hit: KeywordHit = { kind: 'city', id: city.id, label: city.label, token: '' };
  trie.insert(city.label, hit);
  for (const syn of city.synonyms) trie.insert(syn, hit);
  for (const n of city.neighbourhoods) trie.insert(`${n} ${city.label}`, hit);
}

// Index intent modifiers
for (const mod of INTENT_MODIFIERS) {
  const hit: KeywordHit = { kind: 'modifier', id: mod.id, label: mod.label, token: '' };
  for (const kw of mod.keywords) trie.insert(kw, hit);
}

export const searchKeywords = (query: string, limit = 12): KeywordHit[] =>
  trie.search(query, limit);

// ============================================================
// Landing-page builder (used by sitemap + future generation)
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

/** Returns one descriptor per pillar hub. The full long-tail expansion ships in phase 2. */
export const buildHubLandings = (): LandingPageDescriptor[] =>
  CLIENT_TYPES.map((ct) => ({
    slug: ct.path,
    clientTypeId: ct.id,
    title: `${ct.label} | Photo Studio · Pakistan's Golden Triangle`,
    description: `${ct.tagline} Serving Lahore, Islamabad and Rawalpindi.`,
    h1: ct.label,
    keywords: ct.keywords.slice(0, 12),
  }));

// ============================================================
// Phase 2 — Programmatic long-tail expansion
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
 * long-tail landing slugs. Tuned to keep the sitemap focused (≈ 60–120 URLs)
 * rather than blowing up to thousands of thin pages.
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
    modifiers: ['best', 'luxury', 'affordable', 'ladies-only', 'halal-friendly'],
    template: ({ modifier, event, city }) =>
      modifier ? `/${modifier}-${event}-photographer-${city}` : `/${event}-photographer-${city}`,
  },
  family: {
    cityExpandEventIds: ['maternity', 'newborn', 'birthday', 'anniversary', 'aqiqah'],
    modifiers: ['best', 'affordable'],
    template: ({ modifier, event, city }) =>
      modifier ? `/${modifier}-${event}-photographer-${city}` : `/${event}-photographer-${city}`,
  },
  property: {
    cityExpandEventIds: ['real-estate', 'airbnb-hospitality', 'restaurant-cafe'],
    modifiers: ['drone', 'luxury'],
    template: ({ modifier, event, city }) =>
      modifier ? `/${modifier}-${event}-photography-${city}` : `/${event}-photography-${city}`,
  },
  brand: {
    cityExpandEventIds: ['product-ecom', 'fashion-lookbook', 'corporate-headshots'],
    modifiers: ['best', 'affordable'],
    template: ({ modifier, event, city }) =>
      modifier ? `/${modifier}-${event}-photographer-${city}` : `/${event}-photographer-${city}`,
  },
  event: {
    cityExpandEventIds: ['corporate-event', 'conference-stage', 'product-launch', 'concert-performance'],
    modifiers: ['best'],
    template: ({ modifier, event, city }) =>
      modifier ? `/${modifier}-${event}-photographer-${city}` : `/${event}-photographer-${city}`,
  },
};

/**
 * Build the full long-tail descriptor list. Pure function — no I/O.
 * Called by both the sitemap generator (build-time) and any future runtime
 * landing-page renderer.
 */
export const buildLongTailLandings = (): LandingPageDescriptor[] => {
  const out: LandingPageDescriptor[] = [];
  const seen = new Set<string>();

  // Display-friendly event label (strip ugly disambiguators like
  // " Only", " (only)", " (full)" that exist in the source matrix only to
  // disambiguate package SKUs but read poorly in landing-page H1s/URLs).
  const displayLabel = (label: string): string =>
    label
      .replace(/\s*\((?:only|full)\)\s*/gi, ' ')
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
      for (const city of CITIES) {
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
              `${evDisplay} in ${city.label} | ${ct.shortLabel}`,
              `${evDisplay} Photographer in ${city.label} | ${ct.shortLabel}`,
              `${evDisplay} in ${city.label}`,
            ]),
            description: fitDescription([
              `${evDisplay} services across ${city.label}${city.neighbourhoods.length ? ` (${city.neighbourhoods.slice(0, 3).join(', ')})` : ''}. ${ct.tagline}`,
              `${evDisplay} services across ${city.label}. ${ct.tagline}`,
            ]),
            h1: `${evDisplay} in ${city.label}`,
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
            modifier: mod.id,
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
              `${mod.phrasing} ${evDisplay} in ${city.label}`,
              `${mod.phrasing} ${evDisplay} Photographer in ${city.label}`,
            ]),
            description: `${mod.phrasing} ${evDisplay.toLowerCase()} in ${city.label}. ${ct.tagline}`,
            h1: `${mod.phrasing} ${evDisplay} — ${city.label}`,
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
