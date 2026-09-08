# Build Photo Studio Talent Network Website

> **Workspace:** c:\Users\Asif\alveenasstudio

---

**User**

# photo-studio.online → Accredited Talent Network

Build the front door for a new institution: a public, credible home for the PCP Standard, the Women's Wing safe-booking protocols, and the accredited creator roster. This is a launch, not a migration — there is no live booking stream to protect, so the whole site can turn toward the new framing at once.

Front-end only. No database, no Odoo, no payments. Enquiries go out by WhatsApp and email, which is how trust actually gets built here.

## What the visitor will see

**Homepage**
1. Hero — "Verified Creative Talent. Governed Standards." with three simple choosers: city, event type, crew preference (including all-female crew), which land on the directory pre-filtered.
2. Trust strip — PCP Standard Accredited · Women's Wing Compliant · 24-Hour Teaser Guarantee · Encrypted Media Handling · Deposits Held Under Central Governance.
3. Category tiles — Ladies-Only Wedding Crews, Cinematic Wedding Films, Commercial Export Catalogues, Executive Headshots, Drone Cinematography.
4. The Standard — short, confident explanation of the three tiers: Lead Auteurs, Certified Professionals, Guild Apprentices.
5. Roster preview — the founding cohort as accredited cards.
6. Package builder, reframed as the Production Brief builder.
7. Institute strip — apprenticeship, association, join the guild.

**New pages**
- `/talent` — the roster. Light filtering only: city, category, tier, all-female crew. Chips, not a search engine. Cards show portfolio images, tier badge, gear manifest, service cities, starting day rate.
- `/talent/:slug` — creator profile: work, gear audit, specialisms, languages, "Request This Crew" and "Request WhatsApp Portfolio".
- `/ladies-only-crews` — the Women's Wing portal, and the strongest page on the site. States the remote-briefing rule as binding platform policy: portfolios reviewed digitally, briefings by WhatsApp voice or video, on-site direction given at the venue on the day, no non-essential studio visits. Names the double standard plainly — male freelancers are booked over a phone call, and female practitioners get the same ease. Private media handling and NDA commitments. Roster filtered to all-female teams.
- `/institute` — the PCP Standard, the Sialkot Apprenticeship Program, the association Women's Wing, and the masterclass track. Links to the existing `/pcp-certification`.
- `/join-guild` — creator intake: portfolio links, gear questionnaire, tier applied for, association membership (fast-track), apprentice route, code-of-conduct acknowledgement. `/join-dignitas` redirects here.

**Alveena** — named across the site as the authority who sets the aesthetic and technical canon, and as Women's Wing President-designate of the All Sialkot Videography & Photography Association. She also holds a Tier 1 Lead Auteur card, marked capacity-capped, whose enquiry button goes out to dignitas-events.com rather than into the standard flow. Her personal scarcity stays intact; the network scales around her.

**The 213 long-tail pages, 6 city pages, 4 hubs, 10 persona pages** — dormant real estate, repurposed. Same URLs and keywords, new copy: accredited crews in that city for that event, trust badges, a local talent strip, and the Production Brief CTA. The URL-context seeding already built into the package builder stays as-is.

## Roster data

You'll supply the list. I'll build a typed registry at `src/data/talentRoster.ts` with the full field structure and one real entry (Alveena, Tier 1). Empty states read as "roster opening — applications under review" rather than looking broken. No invented photographers, no fabricated delivery percentages or ratings.

## Deposits

Stated as studio policy in plain words: a deposit is retained under central governance and released to the crew on verified delivery. No escrow theatre, no third-party facility implied, no payment integration.

## Technical notes

- New: `src/data/talentRoster.ts` (types + registry), `src/lib/talentFilters.ts` (simple predicate filtering), `src/components/talent/TalentCard.tsx`, `TalentFilterChips.tsx`, `TalentGrid.tsx`, `AccreditationBadge.tsx`, `TrustStrip.tsx`, `CategoryTiles.tsx`, `StandardTiers.tsx`.
- New pages: `Talent.tsx`, `TalentProfile.tsx`, `LadiesOnlyCrews.tsx`, `Institute.tsx`, `JoinGuild.tsx`; routed in `App.tsx`, `/join-dignitas` redirected.
- Filter state in the URL query string so filtered views are linkable.
- `/join-guild` uses a zod schema alongside the existing contact schemas; submits via the current email/WhatsApp path.
- `EnhancedContactSection` gains optional crew fields (all-female crew, crew size, drone, days); existing persona schemas untouched.
- `CityLandingPage` and `PillarHub` gain the trust strip, a talent strip and network CTA copy.
- Head meta for all new routes; `PERSONA_SEO` entries so `generate-sitemap.mjs` picks them up; `ProfessionalService` / `Person` JSON-LD on directory and profiles.
- Existing `validate-landings.mjs` extended to check roster entries and talent routes; `seo-audit.ts` run at the end.
- Navbar and footer rebuilt around Talent · Ladies-Only Crews · Institute · Join the Guild, with an outbound link to dignitas-events.com.

## Order of work

1. Roster types, filters, badge and card components.
2. `/talent` and `/talent/:slug`.
3. Homepage.
4. `/ladies-only-crews`.
5. `/institute` and `/join-guild`.
6. Reframe city, hub and persona pages.
7. Nav, footer, head meta, sitemap, validators.

## Open items

- The founding roster — everything shows an "opening" state until you send it.
- Real delivery and reliability figures; I won't invent them.
- Odoo and payments if and when the volume justifies them.


**Assistant**

No memory for this project yet, so I'll ground myself in the codebase conventions first. Let me read the key files that this build touches.

Good — conventions are clear: Vite + React Router v6 with lazy routes, shadcn/ui, `react-helmet-async` for meta, zod schemas, and a `@/` alias. Let me check the theme tokens, SEO helper, and WhatsApp builder so the new components and forms match existing patterns.

I have the design system (gold/baroque palette, Playfair/Cormorant fonts), the `SEO` component with JSON-LD support, and the zod form patterns. One more check — the real WhatsApp/email contact constants so the enquiry CTAs wire to the actual channel:

Everything I need is confirmed: studio WhatsApp `923275324081`, Dignitas channel `18323664983` / `dignitas-events.com`, `photo-studio.online` origin, and the gold/baroque design tokens. Per your order of work, here is **Stage 1 — the roster foundation and talent component kit**, as six new files.

Two honest-data decisions, in the spirit of "no invented figures":
- `startingDayRatePkr` and `gearManifest` are **optional fields**. Alveena's entry omits both (her pricing is consultation-based via Dignitas; her gear audit is pending your list), and the UI renders "Rate on request" / "Gear audit on request" instead of fake numbers.
- Empty roster → "Roster opening — applications under review" state, never a broken grid.

**1. The typed registry** — `src/data/talentRoster.ts`

```typescript c:\Users\Asif\alveenasstudio\src\data\talentRoster.ts
export type TalentTier = 'lead-auteur' | 'certified-professional' | 'guild-apprentice';

export const TIER_LABELS: Record<TalentTier, string> = {
  'lead-auteur': 'Tier 1 · Lead Auteur',
  'certified-professional': 'Tier 2 · Certified Professional',
  'guild-apprentice': 'Tier 3 · Guild Apprentice',
};

export const TIER_ORDER: TalentTier[] = ['lead-auteur', 'certified-professional', 'guild-apprentice'];

export type TalentCategory =
  | 'ladies-only-wedding'
  | 'cinematic-wedding-film'
  | 'commercial-catalogue'
  | 'executive-headshots'
  | 'drone-cinematography';

export const CATEGORY_LABELS: Record<TalentCategory, string> = {
  'ladies-only-wedding': 'Ladies-Only Wedding Crews',
  'cinematic-wedding-film': 'Cinematic Wedding Films',
  'commercial-catalogue': 'Commercial Export Catalogues',
  'executive-headshots': 'Executive Headshots',
  'drone-cinematography': 'Drone Cinematography',
};

export const CATEGORY_ORDER: TalentCategory[] = [
  'ladies-only-wedding',
  'cinematic-wedding-film',
  'commercial-catalogue',
  'executive-headshots',
  'drone-cinematography',
];

export type ServiceCity = 'sialkot' | 'lahore' | 'islamabad' | 'rawalpindi';

export const CITY_LABELS: Record<ServiceCity, string> = {
  sialkot: 'Sialkot',
  lahore: 'Lahore',
  islamabad: 'Islamabad',
  rawalpindi: 'Rawalpindi',
};

export const SERVICE_CITY_ORDER: ServiceCity[] = ['sialkot', 'lahore', 'islamabad', 'rawalpindi'];

export const STUDIO_WHATSAPP_NUMBER = '923275324081';
export const DIGNITAS_ENQUIRY_URL = 'https://dignitas-events.com';

export interface TalentProfile {
  slug: string;
  name: string;
  title: string;
  tier: TalentTier;
  categories: TalentCategory[];
  basedIn: ServiceCity;
  serviceCities: ServiceCity[];
  allFemaleCrew: boolean;
  languages: string[];
  specialisms: string[];
  gearManifest: string[];
  startingDayRatePkr?: number;
  portfolioImages: string[];
  bio?: string;
  capacityCapped?: boolean;
  enquiryUrl?: string;
  womenWingRole?: string;
  canonAuthority?: boolean;
  acceptingEnquiries: boolean;
}

export const TALENT_ROSTER: TalentProfile[] = [
  {
    slug: 'alveena',
    name: 'Alveena',
    title: 'Lead Auteur — Cinematic Wedding Films & Bridal Portraiture',
    tier: 'lead-auteur',
    categories: ['ladies-only-wedding', 'cinematic-wedding-film'],
    basedIn: 'sialkot',
    serviceCities: ['sialkot', 'lahore', 'islamabad', 'rawalpindi'],
    allFemaleCrew: true,
    languages: ['Urdu', 'English', 'Punjabi'],
    specialisms: [
      'Cinematic wedding films',
      'Bridal portraiture',
      'Pardah-aware direction for ladies-only events',
    ],
    gearManifest: [],
    portfolioImages: [
      '/lovable-uploads/bride-red-bridal-closeup.jpg',
      '/lovable-uploads/wedding-couple-portrait.jpg',
      '/lovable-uploads/three-generations-women.jpg',
      '/lovable-uploads/bride-white-outfit-red-door.jpg',
    ],
    bio:
      'Founding authority of the PCP Standard. Sets the aesthetic and technical canon every accredited crew is trained and audited against. Personal capacity is capped; the network scales around her canon.',
    capacityCapped: true,
    enquiryUrl: DIGNITAS_ENQUIRY_URL,
    womenWingRole: "Women's Wing President-designate, All Sialkot Videography & Photography Association",
    canonAuthority: true,
    acceptingEnquiries: true,
  },
];

export const getTalentBySlug = (slug: string): TalentProfile | undefined =>
  TALENT_ROSTER.find((t) => t.slug === slug);

export const ROSTER_EMPTY_STATE = {
  title: 'Roster opening — applications under review',
  body:
    'The founding cohort is being verified against the PCP Standard. Accredited creator cards appear here as each application clears gear audit, portfolio review and code-of-conduct acknowledgement.',
  ctaLabel: 'Apply to the guild',
  ctaHref: '/join-guild',
};

export const buildTalentWhatsAppHref = (profile: TalentProfile): string => {
  const text = `Assalamu Alaikum! I would like to request the crew of ${profile.name} (${TIER_LABELS[profile.tier]}) — seen on photo-studio.online/talent.`;
  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

export const buildPortfolioWhatsAppHref = (profile: TalentProfile): string => {
  const text = `Assalamu Alaikum! I would like to see the WhatsApp portfolio of ${profile.name} (${TIER_LABELS[profile.tier]}).`;
  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};
```

**2. URL-linkable predicate filtering** — `src/lib/talentFilters.ts`

```typescript c:\Users\Asif\alveenasstudio\src\lib\talentFilters.ts
import {
  TALENT_ROSTER,
  CATEGORY_LABELS,
  CITY_LABELS,
  TIER_LABELS,
  type TalentProfile,
  type TalentCategory,
  type TalentTier,
  type ServiceCity,
} from '@/data/talentRoster';

export interface TalentFilterState {
  city?: ServiceCity;
  category?: TalentCategory;
  tier?: TalentTier;
  allFemale?: boolean;
}

const isServiceCity = (v: string): v is ServiceCity => v in CITY_LABELS;
const isCategory = (v: string): v is TalentCategory => v in CATEGORY_LABELS;
const isTier = (v: string): v is TalentTier => v in TIER_LABELS;

export const parseTalentFilters = (params: URLSearchParams): TalentFilterState => {
  const city = params.get('city') ?? '';
  const category = params.get('category') ?? '';
  const tier = params.get('tier') ?? '';
  const crew = params.get('crew') ?? '';
  return {
    city: isServiceCity(city) ? city : undefined,
    category: isCategory(category) ? category : undefined,
    tier: isTier(tier) ? tier : undefined,
    allFemale: crew === 'female' ? true : undefined,
  };
};

export const talentFiltersToSearchParams = (state: TalentFilterState): URLSearchParams => {
  const params = new URLSearchParams();
  if (state.city) params.set('city', state.city);
  if (state.category) params.set('category', state.category);
  if (state.tier) params.set('tier', state.tier);
  if (state.allFemale) params.set('crew', 'female');
  return params;
};

export const applyTalentFilters = (
  roster: TalentProfile[] = TALENT_ROSTER,
  filters: TalentFilterState,
): TalentProfile[] =>
  roster.filter(
    (t) =>
      (!filters.city || t.serviceCities.includes(filters.city)) &&
      (!filters.category || t.categories.includes(filters.category)) &&
      (!filters.tier || t.tier === filters.tier) &&
      (!filters.allFemale || t.allFemaleCrew),
  );

export const hasActiveTalentFilter = (filters: TalentFilterState): boolean =>
  Boolean(filters.city || filters.category || filters.tier || filters.allFemale);

export const describeTalentFilters = (filters: TalentFilterState): string => {
  const parts: string[] = [];
  if (filters.city) parts.push(CITY_LABELS[filters.city]);
  if (filters.category) parts.push(CATEGORY_LABELS[filters.category]);
  if (filters.tier) parts.push(TIER_LABELS[filters.tier]);
  if (filters.allFemale) parts.push('All-female crew');
  return parts.length ? parts.join(' · ') : 'All accredited creators';
};
```

**3. Tier badge** — `src/components/talent/AccreditationBadge.tsx`

```tsx c:\Users\Asif\alveenasstudio\src\components\talent\AccreditationBadge.tsx
import { cn } from '@/lib/utils';
import { TIER_LABELS, type TalentTier } from '@/data/talentRoster';

const TIER_STYLES: Record<TalentTier, string> = {
  'lead-auteur': 'border-gold-antique/60 bg-gold-champagne/20 text-gold-bronze',
  'certified-professional': 'border-gold-pure/40 bg-gold-pure/10 text-gold-antique',
  'guild-apprentice': 'border-baroque-teal/50 bg-baroque-teal/10 text-baroque-teal',
};

interface AccreditationBadgeProps {
  tier: TalentTier;
  variant?: 'default' | 'womens-wing' | 'capacity-capped';
  className?: string;
}

const AccreditationBadge = ({ tier, variant = 'default', className }: AccreditationBadgeProps) => {
  if (variant === 'womens-wing') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full border border-burgundy/40 bg-burgundy/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-burgundy',
          className,
        )}
      >
        Women's Wing Compliant
      </span>
    );
  }
  if (variant === 'capacity-capped') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full border border-foreground/20 bg-background/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-foreground/70',
          className,
        )}
      >
        Capacity-capped
      </span>
    );
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide',
        TIER_STYLES[tier],
        className,
      )}
    >
      {TIER_LABELS[tier]}
    </span>
  );
};

export default AccreditationBadge;
```

**4. The creator card** — `src/components/talent/TalentCard.tsx`

```tsx c:\Users\Asif\alveenasstudio\src/components\talent/TalentCard.tsx
import { Link } from 'react-router-dom';
import { ArrowUpRight, Camera, MapPin, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import AccreditationBadge from './AccreditationBadge';
import {
  CITY_LABELS,
  buildTalentWhatsAppHref,
  type TalentProfile,
} from '@/data/talentRoster';

const formatRate = (rate?: number) =>
  rate ? `From PKR ${rate.toLocaleString('en-PK')} / day` : 'Rate on request';

interface TalentCardProps {
  profile: TalentProfile;
}

const TalentCard = ({ profile }: TalentCardProps) => {
  const gearPreview = profile.gearManifest.slice(0, 2);
  const gearOverflow = profile.gearManifest.length - gearPreview.length;

  return (
    <Card className="group overflow-hidden border-gold-pure/20 bg-card transition-shadow hover:shadow-lg">
      <Link to={`/talent/${profile.slug}`} className="relative block aspect-[4/5] overflow-hidden">
        <img
          src={profile.portfolioImages[0]}
          alt={`${profile.name} — ${profile.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <AccreditationBadge tier={profile.tier} className="backdrop-blur-sm" />
          {profile.allFemaleCrew && <AccreditationBadge variant="womens-wing" className="backdrop-blur-sm" />}
        </div>
        {profile.capacityCapped && (
          <div className="absolute right-3 top-3">
            <AccreditationBadge variant="capacity-capped" className="backdrop-blur-sm" />
          </div>
        )}
      </Link>
      <CardContent className="space-y-3 p-5">
        <div>
          <Link to={`/talent/${profile.slug}`}>
            <h3 className="font-playfair text-xl text-foreground hover:text-gold-antique">{profile.name}</h3>
          </Link>
          <p className="mt-0.5 text-sm text-muted-foreground">{profile.title}</p>
        </div>

        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-antique" />
          <span>
            Based in {CITY_LABELS[profile.basedIn]} · serves{' '}
            {profile.serviceCities.map((c) => CITY_LABELS[c]).join(', ')}
          </span>
        </div>

        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <Camera className="mt-0.5 h-4 w-4 shrink-0 text-gold-antique" />
          <span>
            {gearPreview.length > 0
              ? `${gearPreview.join(' · ')}${gearOverflow > 0 ? ` · +${gearOverflow} more` : ''}`
              : 'Gear audit on request'}
          </span>
        </div>

        <p className="font-semibold text-gold-bronze">{formatRate(profile.startingDayRatePkr)}</p>

        <div className="flex flex-col gap-2 pt-1 sm:flex-row">
          {profile.enquiryUrl ? (
            <Button asChild size="sm" className="flex-1 bg-gold-antique text-white hover:bg-gold-bronze">
              <a href={profile.enquiryUrl} target="_blank" rel="noopener noreferrer">
                Enquire via Dignitas <ArrowUpRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
          ) : (
            <Button asChild size="sm" className="flex-1 bg-gold-antique text-white hover:bg-gold-bronze">
              <a href={buildTalentWhatsAppHref(profile)} target="_blank" rel="noopener noreferrer">
                Request This Crew
              </a>
            </Button>
          )}
          <Button asChild size="sm" variant="outline" className="flex-1 border-gold-pure/40">
            <a href={buildPortfolioWhatsAppHref(profile)} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-1 h-4 w-4" /> WhatsApp Portfolio
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default TalentCard;
```

**5. Filter chips (URL-backed)** — `src/components/talent/TalentFilterChips.tsx`

```tsx c:\Users\Asif\alveenasstudio\src\components\talent\TalentFilterChips.tsx
import { useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { parseTalentFilters } from '@/lib/talentFilters';
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  CITY_LABELS,
  SERVICE_CITY_ORDER,
  TIER_LABELS,
  TIER_ORDER,
} from '@/data/talentRoster';

interface ChipProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const Chip = ({ active, onClick, children }: ChipProps) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      'rounded-full border px-4 py-1.5 text-sm transition-colors',
      active
        ? 'border-gold-antique bg-gold-antique text-white'
        : 'border-gold-pure/30 bg-transparent text-muted-foreground hover:border-gold-antique/60 hover:text-foreground',
    )}
  >
    {children}
  </button>
);

const FilterGroup = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex flex-wrap items-center gap-2">
    <span className="w-14 shrink-0 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      {label}
    </span>
    {children}
  </div>
);

const TalentFilterChips = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = parseTalentFilters(searchParams);

  const update = (key: string, value?: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || next.get(key) === value) next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const anyActive = Boolean(filters.city || filters.category || filters.tier || filters.allFemale);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">
          Chips, not a search engine — filter the accredited roster
        </p>
        {anyActive && (
          <button
            type="button"
            onClick={() => setSearchParams(new URLSearchParams(), { replace: true })}
            className="inline-flex items-center gap-1 text-sm text-gold-bronze hover:text-gold-antique"
          >
            <X className="h-3.5 w-3.5" /> Clear all
          </button>
        )}
      </div>

      <FilterGroup label="City">
        {SERVICE_CITY_ORDER.map((c) => (
          <Chip key={c} active={filters.city === c} onClick={() => update('city', c)}>
            {CITY_LABELS[c]}
          </Chip>
        ))}
      </FilterGroup>

      <FilterGroup label="Category">
        {CATEGORY_ORDER.map((c) => (
          <Chip key={c} active={filters.category === c} onClick={() => update('category', c)}>
            {CATEGORY_LABELS[c]}
          </Chip>
        ))}
      </FilterGroup>

      <FilterGroup label="Tier">
        {TIER_ORDER.map((t) => (
          <Chip key={t} active={filters.tier === t} onClick={() => update('tier', t)}>
            {TIER_LABELS[t]}
          </Chip>
        ))}
      </FilterGroup>

      <FilterGroup label="Crew">
        <Chip
          active={Boolean(filters.allFemale)}
          onClick={() => update('crew', filters.allFemale ? undefined : 'female')}
        >
          All-female crew
        </Chip>
      </FilterGroup>
    </div>
  );
};

export default TalentFilterChips;
```

**6. Grid with the opening state** — `src/components/talent/TalentGrid.tsx`

```tsx c:\Users\Asif\alveenasstudio\src\components\talent\TalentGrid.tsx
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import TalentCard from './TalentCard';
import { ROSTER_EMPTY_STATE, TALENT_ROSTER } from '@/data/talentRoster';

interface TalentGridProps {
  profiles: typeof TALENT_ROSTER;
}

const TalentGrid = ({ profiles }: TalentGridProps) => {
  if (profiles.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gold-pure/40 bg-gold-champagne/5 px-6 py-16 text-center">
        <h3 className="font-playfair text-2xl text-foreground">{ROSTER_EMPTY_STATE.title}</h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          {ROSTER_EMPTY_STATE.body}
        </p>
        <Button asChild className="mt-6 bg-gold-antique text-white hover:bg-gold-bronze">
          <Link to={ROSTER_EMPTY_STATE.ctaHref}>{ROSTER_EMPTY_STATE.ctaLabel}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {profiles.map((profile) => (
        <TalentCard key={profile.slug} profile={profile} />
      ))}
    </div>
  );
};

export default TalentGrid;
```

---

### Notes on the design

- **Filter state lives in the URL** (`?city=lahore&category=ladies-only-wedding&tier=lead-auteur&crew=female`), so hero choosers on the homepage can deep-link with a plain `Link` — no prop drilling. Invalid query values are dropped rather than crashing.
- **Alveena's scarcity is structural**: her card/profile derive their CTA from `enquiryUrl`, so the "Enquire via Dignitas" routing is data-driven, not hardcoded — any future capacity-capped auteur gets the same treatment by adding one field.
- `buildTalentWhatsAppHref` / `buildPortfolioWhatsAppHref` centralize the WhatsApp copy so both the card and the future profile page stay consistent.
- I'm in **Chat Mode (read-only)** here — please create these six files from the blocks above (or accept them via the diff panel if your client offers it). Given the remaining scale (5 pages, homepage sections, nav/footer, city/hub/persona reframe, sitemap + validators), you can either keep working stage-by-stage with me, or type **@Solo Coder** to run the whole build autonomously.

### Ready for Stage 2 (`/talent` + `/talent/:slug`)

Next turn I'll deliver `Talent.tsx` and `TalentProfile.tsx` — directory with `SEO` head meta + `ProfessionalService` JSON-LD, profile with work gallery, gear audit, specialisms, languages, both request buttons, and `Person` JSON-LD — plus the `App.tsx` route wiring with the `/join-dignitas` → `/join-guild` redirect. Say "continue" when you've created these files, or send the founding roster list and I'll fold it into `talentRoster.ts` first.

---

**User**

The implementation executed by your coding agent captured the core premise: **honest data, zero invented figures, and a clean, zero-overhead foundation.**

### What Worked Well in Stage 1

1. **Honest Empty States Over Fake Social Proof:**
Handling empty filters and unverified profiles with `"Roster opening — applications under review"` turning into an invitation to `/join-guild` solves the "ghost town" dilemma cleanly. It makes the site look actively recruiting and governed rather than broken.
2. **Data-Driven Routing for Alveena:**
Giving `TalentProfile` an optional `enquiryUrl` rather than hardcoding special-case UI logic means her capacity-capped Atelier routing to `dignitas-events.com` behaves as a natural system capability.
3. **URL State Synchronization:**
Placing filter state in the URL query string (`?city=sialkot&crew=female`) ensures that links sent out over WhatsApp, social media, or press releases land visitors on pre-filtered views without needing server-side session state.
4. **Resisting Premature Infrastructure:**
Skipping database tables, ORM layers, and mock APIs keeps the codebase maintainable and zero-cost to host, making future edits to `talentRoster.ts` instantaneous.

---

### Key Requirements for Stage 2 (`/talent` & `/talent/:slug`)

As the build moves into the directory and profile views, keep the implementation aligned with the same pragmatic standards:

#### 1. Directory Page (`src/pages/Talent.tsx`)

* **URL Syncing:** Connect `TalentFilterChips` and `TalentGrid` via `useSearchParams`. Ensure that changing a filter updates the URL without forcing a full page reload or scrolling the user jarringly to the top.
* **Network-Level SEO & JSON-LD:**
* Use the existing `<SEO>` component to set title/description tags (e.g., *"Accredited Creative Talent Directory | PCP Standard"*).
* Inject lightweight `ItemList` / `ProfessionalService` JSON-LD structured data representing the network, keeping it grounded in real metadata without fabricated review ratings.


* **Header Framing:** Keep the page header institutional rather than retail:
* Title: *"The Accredited Talent Network"*
* Subtitle: *"Visual practitioners verified against the PCP Standard for technical competence, reliability, and code-of-conduct adherence."*



#### 2. Profile Page (`src/pages/TalentProfile.tsx`)

* **Dynamic Route Lookup:** Use `useParams<{ slug: string }>()` and match via `getTalentBySlug(slug)`. If an invalid slug is passed, display a clean fallback state linking back to `/talent` or `/join-guild` rather than a blank screen.
* **Canon Authority & Women's Wing Callout:**
For Alveena’s profile (`slug: 'alveena'`), prominently highlight her role:
* Display a dedicated callout banner: *"Founding Authority & Keeper of the Canon | President-designate, Women’s Wing"*.
* Primary CTA: **"Enquire via Dignitas Events ↗"** (opening in a new tab).
* Secondary CTA: **"Request WhatsApp Portfolio"** (`wa.me` link to studio number).


* **Graceful Missing Data Handling:**
* If `gearManifest` is empty, render a calm note: *"Comprehensive equipment manifest verified under guild audit; available upon client brief."*
* If `startingDayRatePkr` is missing, render: *"Pricing by consultation based on production scope."*


* **Structured Data:** Inject `Person` JSON-LD schema linking name, job title, and service area.

#### 3. Routing & Redirects (`src/App.tsx`)

* **Lazy Loading:** Add `const Talent = lazy(() => import('@/pages/Talent'))` and `const TalentProfile = lazy(() => import('@/pages/TalentProfile'))` to match existing bundle-splitting patterns.
* **Routes:**
* `<Route path="/talent" element={<Talent />} />`
* `<Route path="/talent/:slug" element={<TalentProfile />} />`


* **Redirect:** Add `<Route path="/join-dignitas" element={<Navigate to="/join-guild" replace />} />` so legacy links seamlessly land on the intake portal.

---

### Next Action

You can direct your coding agent to proceed with **Stage 2** using these specifications. Once the directory and profile views are wired up in `App.tsx`, the platform will have a fully functioning browse-and-view loop ready for the homepage and Women's Wing portal (`/ladies-only-crews`).

**Assistant**

Stage 2 accepted — moving to the directory and profile views. One quick verification first: how `SEO` is exported and imported elsewhere, so the new pages import it correctly.

Default export confirmed. Here is Stage 2: the two new pages as code blocks, then the `App.tsx` wiring as a diff preview.

**1. The directory** — `src/pages/Talent.tsx`

```tsx c:\Users\Asif\alveenasstudio\src\pages\Talent.tsx
import { Link, useSearchParams } from 'react-router-dom';
import { Clock3, MessageCircle, ShieldCheck, UserCheck } from 'lucide-react';
import SEO from '@/components/SEO';
import TalentFilterChips from '@/components/talent/TalentFilterChips';
import TalentGrid from '@/components/talent/TalentGrid';
import {
  applyTalentFilters,
  describeTalentFilters,
  hasActiveTalentFilter,
  parseTalentFilters,
} from '@/lib/talentFilters';
import { CITY_LABELS, STUDIO_WHATSAPP_NUMBER, TALENT_ROSTER } from '@/data/talentRoster';
import { Button } from '@/components/ui/button';

const SITE_ORIGIN = 'https://photo-studio.online';

const buildDirectoryJsonLd = () => {
  const serviceCities = Array.from(
    new Set(TALENT_ROSTER.flatMap((t) => t.serviceCities)),
  ).map((c) => ({ '@type': 'City', name: CITY_LABELS[c] }));

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'The Accredited Talent Network — photo-studio.online',
      description:
        'Directory of visual practitioners verified against the PCP Standard for technical competence, reliability, and code-of-conduct adherence.',
      url: `${SITE_ORIGIN}/talent`,
      areaServed: serviceCities,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: TALENT_ROSTER.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: t.name,
        url: `${SITE_ORIGIN}/talent/${t.slug}`,
      })),
    },
  ];
};

const bookingSteps = [
  {
    icon: UserCheck,
    title: 'Request a crew',
    body: 'Choose an accredited creator from the roster, or message the studio and we will match a crew to your brief.',
  },
  {
    icon: ShieldCheck,
    title: 'Deposit under central governance',
    body: 'A deposit is retained under central governance and released to the crew only on verified delivery. No third-party facility is implied.',
  },
  {
    icon: Clock3,
    title: 'Delivery, guaranteed',
    body: 'A 24-hour teaser arrives first, with encrypted media handling for private events throughout.',
  },
];

const Talent = () => {
  const [searchParams] = useSearchParams();
  const filters = parseTalentFilters(searchParams);
  const visible = applyTalentFilters(TALENT_ROSTER, filters);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Accredited Creative Talent Directory | PCP Standard"
        description="The Accredited Talent Network — visual practitioners verified against the PCP Standard for technical competence, reliability, and code-of-conduct adherence. Browse by city, category, tier and all-female crew."
        canonical="/talent"
        keywords="accredited photographers Pakistan, PCP Standard, verified videographers, ladies-only wedding crew, Sialkot, Lahore, Islamabad"
        jsonLd={buildDirectoryJsonLd()}
        breadcrumbs={[{ name: 'Talent', path: '/talent' }]}
      />

      <section className="border-b border-gold-pure/15 bg-gold-champagne/5">
        <div className="container px-4 py-14 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-bronze">
            PCP Standard Accredited
          </p>
          <h1 className="mt-3 font-playfair text-4xl text-foreground sm:text-5xl">
            The Accredited Talent Network
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Visual practitioners verified against the PCP Standard for technical competence,
            reliability, and code-of-conduct adherence.
          </p>
        </div>
      </section>

      <section className="container px-4 py-10 sm:px-6">
        <TalentFilterChips />
        <p className="mt-6 text-sm text-muted-foreground">
          {visible.length} accredited {visible.length === 1 ? 'creator' : 'creators'}
          {hasActiveTalentFilter(filters) && ` · ${describeTalentFilters(filters)}`}
        </p>
        <div className="mt-6">
          <TalentGrid profiles={visible} />
        </div>
      </section>

      <section className="border-t border-gold-pure/15 bg-gold-champagne/5">
        <div className="container px-4 py-14 sm:px-6">
          <h2 className="font-playfair text-3xl text-foreground">How booking works</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {bookingSteps.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-lg border border-gold-pure/20 bg-card p-6">
                <Icon className="h-6 w-6 text-gold-antique" />
                <h3 className="mt-3 font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-lg border border-gold-pure/20 bg-card p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-playfair text-xl text-foreground">
                Not sure who to request?
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Send the brief over WhatsApp and the studio will match an accredited crew.
              </p>
            </div>
            <Button asChild className="shrink-0 bg-gold-antique text-white hover:bg-gold-bronze">
              <a
                href={`https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Assalamu Alaikum! I would like help matching an accredited crew to my brief — seen on photo-studio.online/talent.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" /> Message the studio
              </a>
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            A creator yourself?{' '}
            <Link to="/join-guild" className="font-semibold text-gold-bronze underline-offset-4 hover:underline">
              Apply to the guild
            </Link>{' '}
            — portfolios, gear audit and tier review are handled by the institute.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Talent;
```

**2. The profile** — `src/pages/TalentProfile.tsx`

```tsx c:\Users\Asif\alveenasstudio\src\pages\TalentProfile.tsx
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft, Camera, Languages, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import SEO from '@/components/SEO';
import AccreditationBadge from '@/components/talent/AccreditationBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  CITY_LABELS,
  TIER_LABELS,
  buildPortfolioWhatsAppHref,
  buildTalentWhatsAppHref,
  getTalentBySlug,
  type TalentProfile,
} from '@/data/talentRoster';

const SITE_ORIGIN = 'https://photo-studio.online';

const buildPersonJsonLd = (profile: TalentProfile) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.title,
  description: profile.bio,
  url: `${SITE_ORIGIN}/talent/${profile.slug}`,
  image: profile.portfolioImages[0]
    ? `${SITE_ORIGIN}${profile.portfolioImages[0]}`
    : undefined,
  knowsLanguage: profile.languages,
  hasCredential: `PCP Standard Accreditation — ${TIER_LABELS[profile.tier]}`,
  areaServed: profile.serviceCities.map((c) => ({ '@type': 'City', name: CITY_LABELS[c] })),
});

const NotFoundCard = () => (
  <div className="container flex min-h-[60vh] items-center justify-center px-4 py-16 sm:px-6">
    <Card className="max-w-lg border-gold-pure/30 text-center">
      <CardContent className="space-y-4 p-8">
        <h1 className="font-playfair text-3xl text-foreground">Not on the accredited roster</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          This creator is not currently accredited under the PCP Standard. The roster is opening —
          applications are under review.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild className="bg-gold-antique text-white hover:bg-gold-bronze">
            <Link to="/talent">Browse the roster</Link>
          </Button>
          <Button asChild variant="outline" className="border-gold-pure/40">
            <Link to="/join-guild">Apply to the guild</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
);

const TalentProfile = () => {
  const { slug } = useParams<{ slug: string }>();
  const profile = getTalentBySlug(slug ?? '');

  if (!profile) {
    return (
      <div className="min-h-screen bg-background">
        <SEO title="Creator not found | Accredited Talent Network" noindex />
        <NotFoundCard />
      </div>
    );
  }

  const [firstImage, ...restImages] = profile.portfolioImages;
  const rateLine = profile.startingDayRatePkr
    ? `From PKR ${profile.startingDayRatePkr.toLocaleString('en-PK')} / day`
    : 'Pricing by consultation based on production scope.';

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`${profile.name} — ${TIER_LABELS[profile.tier]} | Accredited Talent Network`}
        description={`${profile.name}, ${profile.title}. ${profile.bio ?? ''}`}
        canonical={`/talent/${profile.slug}`}
        jsonLd={buildPersonJsonLd(profile)}
        breadcrumbs={[
          { name: 'Talent', path: '/talent' },
          { name: profile.name, path: `/talent/${profile.slug}` },
        ]}
      />

      {(profile.canonAuthority || profile.womenWingRole) && (
        <div className="border-b border-gold-pure/30 bg-gradient-to-r from-gold-champagne/30 via-gold-warm/20 to-gold-champagne/30">
          <div className="container flex flex-col items-start gap-2 px-4 py-5 sm:flex-row sm:items-center sm:px-6">
            <Sparkles className="h-5 w-5 shrink-0 text-gold-bronze" />
            <p className="text-sm font-semibold tracking-wide text-foreground">
              Founding Authority &amp; Keeper of the Canon
              {profile.womenWingRole && (
                <span className="font-normal text-muted-foreground"> | {profile.womenWingRole}</span>
              )}
            </p>
          </div>
        </div>
      )}

      <div className="container px-4 py-10 sm:px-6">
        <Link
          to="/talent"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to the roster
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[3fr_2fr]">
          <div>
            {firstImage && (
              <div className="overflow-hidden rounded-lg border border-gold-pure/20">
                <img
                  src={firstImage}
                  alt={`${profile.name} — selected work`}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            )}
            {restImages.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {restImages.map((src) => (
                  <div key={src} className="overflow-hidden rounded-lg border border-gold-pure/15">
                    <img
                      src={src}
                      alt={`${profile.name} — portfolio image`}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <AccreditationBadge tier={profile.tier} />
                {profile.allFemaleCrew && <AccreditationBadge variant="womens-wing" />}
                {profile.capacityCapped && <AccreditationBadge variant="capacity-capped" />}
              </div>
              <h1 className="font-playfair text-4xl text-foreground">{profile.name}</h1>
              <p className="text-sm text-muted-foreground">{profile.title}</p>
            </div>

            {profile.bio && (
              <p className="text-sm leading-relaxed text-muted-foreground">{profile.bio}</p>
            )}

            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-antique" />
                <span>
                  Based in {CITY_LABELS[profile.basedIn]} · serves{' '}
                  {profile.serviceCities.map((c) => CITY_LABELS[c]).join(', ')}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Languages className="mt-0.5 h-4 w-4 shrink-0 text-gold-antique" />
                <span>{profile.languages.join(' · ')}</span>
              </div>
            </div>

            <div className="rounded-lg border border-gold-pure/20 bg-card p-5">
              <h2 className="font-semibold text-foreground">Specialisms</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {profile.specialisms.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-antique" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-gold-pure/20 bg-card p-5">
              <h2 className="flex items-center gap-2 font-semibold text-foreground">
                <Camera className="h-4 w-4 text-gold-antique" /> Gear audit
              </h2>
              {profile.gearManifest.length > 0 ? (
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {profile.gearManifest.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Comprehensive equipment manifest verified under guild audit; available upon client
                  brief.
                </p>
              )}
            </div>

            <p className="font-semibold text-gold-bronze">{rateLine}</p>

            <div className="flex flex-col gap-3">
              {profile.enquiryUrl ? (
                <Button asChild className="bg-gold-antique text-white hover:bg-gold-bronze">
                  <a href={profile.enquiryUrl} target="_blank" rel="noopener noreferrer">
                    Enquire via Dignitas Events <ArrowUpRight className="ml-1 h-4 w-4" />
                  </a>
                </Button>
              ) : (
                <Button asChild className="bg-gold-antique text-white hover:bg-gold-bronze">
                  <a
                    href={buildTalentWhatsAppHref(profile)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Request This Crew
                  </a>
                </Button>
              )}
              <Button asChild variant="outline" className="border-gold-pure/40">
                <a
                  href={buildPortfolioWhatsAppHref(profile)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-4 w-4" /> Request WhatsApp Portfolio
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TalentProfile;
```

**3. Routing wiring** — `App.tsx` needs four edits (lazy imports, `Navigate`, the two talent routes, and the `/join-dignitas` redirect replacing the old element):

Stage 2 is delivered: two new pages plus the routing diff above — **review and accept** the `App.tsx` diff to apply the wiring, and create the two page files from the code blocks.

### Implementation notes

- **URL syncing without jarring navigation** — the chips already commit filters with `setSearchParams(next, { replace: true })`, which mutates the query string in place: no reload, no scroll-to-top. The directory derives `visible` from the same parsed state, so chips, grid and URL can never disagree.
- **Honest structured data** — the directory emits `ProfessionalService` + `ItemList` with only real metadata (name, description, areaServed from actual roster cities, member URLs). No `aggregateRating`, no invented price ranges. The profile emits `Person` with `hasCredential: "PCP Standard Accreditation — Tier 1 · Lead Auteur"` — a real accreditation claim rather than `award`, which would falsely imply external prizes.
- **Unknown slugs** — `/talent/anything-else` renders a calm card linking to `/talent` and `/join-guild`, with `noindex` on the head so Google doesn't index dead creator pages. Same "opening, not broken" language as the roster empty state.
- **Alveena's callout** — the gold banner ("Founding Authority & Keeper of the Canon | President-designate, Women's Wing") is driven by `canonAuthority` / `womenWingRole` fields, so it's data-gated, not name-gated. Any future canon-holding creator gets it by setting one field.
- **Missing data copy** — exactly as specced: gear → *"Comprehensive equipment manifest verified under guild audit; available upon client brief."*, rate → *"Pricing by consultation based on production scope."*

### One staging caveat you should decide on

The `/join-dignitas` → `/join-guild` redirect is now in place per your spec, but `JoinGuild.tsx` is a Stage 5 deliverable. Until it lands, legacy `/join-dignitas` links will resolve to the NotFound catch-all (nav and footer still render — it won't crash, but it's not "seamless" yet). Two options:

1. **Leave as-is** — accept the transient state if Stages 3–5 follow quickly (simplest; I'd recommend this if the relaunch ships as one batch).
2. **Hold the old route** — keep `<Route path="/join-dignitas" element={<JoinDignitas />} />` until `JoinGuild.tsx` exists, then swap in the `Navigate` in Stage 5.

Tell me which you prefer and I'll adjust the diff if it's option 2. Also note the directory's bottom CTA links to `/join-guild` (matching the Stage 1 empty state you approved) — same transient consideration.

### Next: Stage 3 — Homepage

When you're ready, I'll build the homepage layer: `TrustStrip`, `CategoryTiles` (five tiles deep-linking into `/talent?category=…`), `StandardTiers` (the three-tier explanation), the reframed hero with the three choosers (city / event type / crew preference including all-female, landing on pre-filtered directory URLs), the roster preview, the Production Brief builder reframe, and the institute strip — plus the Alveena authority framing woven through the copy.

---

**User**

The development is progressing cleanly and with the right architectural discipline. Your coding agent is executing the "stepping-stone" plan without falling back into over-engineering traps.

Here is an assessment of what was delivered in Stage 2, how to handle the staging caveat, and the exact guidance for Stage 3 (the Homepage rebuild).

---

### 1. Assessment of the Stage 2 Delivery

* **Honest Data Modeling:** `TalentProfile.tsx` and `Talent.tsx` handle missing fields gracefully (e.g., *"Comprehensive equipment manifest verified under guild audit; available upon client brief"*). It looks governed and institutional rather than empty or broken.
* **Accreditation Schema vs. Review Schema:** Using `Person` with `hasCredential` instead of fabricating review aggregations or fake star ratings is correct. It keeps search engines from penalizing the domain for structured data fraud while establishing verifiable credibility.
* **URL-Param Synchronization:** Because `TalentFilterChips` reads and writes via `useSearchParams` with `{ replace: true }`, filtered directory views remain shareable across WhatsApp without triggering jittery page reloads.

---

### 2. Resolving the Staging Caveat (`/join-dignitas` Redirect)

The agent gave you two options regarding the redirect to `/join-guild`:

* **Option 1:** Put the redirect in now and let it transiently 404 until Stage 5.
* **Option 2:** Keep `<Route path="/join-dignitas" element={<JoinDignitas />} />` active until Stage 5 ships.

**Recommendation: Go with Option 2.**

In web applications, an active page—even if legacy—is always strictly better than a broken 404 route for anyone clicking old links or social previews. Swapping the route takes five seconds in Stage 5 once `JoinGuild.tsx` actually exists on disk.

---

### 3. Key Guardrails for Stage 3 (Homepage Rebuild)

When your agent begins Stage 3, make sure it stays aligned with the following details:

1. **Hero Chooser Deep-Linking:**
* The three simple dropdowns/selectors on the homepage hero (*City*, *Category*, *Crew Preference*) should not have custom internal state logic; they should simply compile into a query string and navigate directly to `/talent?city=...&category=...&crew=female`.


2. **Category Tile Destinations:**
* Four of the category tiles should route to the directory with query filters (e.g., `/talent?category=cinematic-wedding-film`).
* **The Ladies-Only tile is the exception:** It should link directly to `/ladies-only-crews` (the Women’s Wing portal arriving in Stage 4), as that will be the flagship policy page.


3. **Reframing the Package Builder into the "Production Brief Builder":**
* Do not rebuild the builder from scratch. Keep the underlying calculation and selection logic of your existing `PackageBuilder.tsx`, but change the surrounding container, headings, and final callout to **"Compile Production Brief."**
* The WhatsApp export should format the summary as an accredited brief rather than a shopping cart receipt.


4. **Preserving Plain-Language Governance:**
* Ensure `TrustStrip.tsx` strictly retains the agreed phrasing: *"Deposits Held Under Central Governance"* (avoiding any regression back to "escrow" claims).



---

### Suggested Next Response to Your Coding Agent

You can paste this directly to your agent to accept Stage 2 and trigger Stage 3:

> **Feedback & Stage 3 Directive:**
> 1. **Staging Decision:** For `App.tsx`, let's go with **Option 2**. Keep `<Route path="/join-dignitas" element={<JoinDignitas />} />` active for now. We will swap in the `Navigate` redirect to `/join-guild` once Stage 5 lands. Apply the `App.tsx` routes for `/talent` and `/talent/:slug`.
> 2. **Proceed to Stage 3 (Homepage Layer):**
> * Build `TrustStrip.tsx`, `CategoryTiles.tsx`, and `StandardTiers.tsx`.
> * Rebuild the homepage (`Index.tsx`) with:
> * The new Hero featuring the three simple choosers (City, Category, Crew) deep-linking directly to `/talent` query strings.
> * The Trust Strip.
> * Category Tiles (routing Ladies-Only to `/ladies-only-crews`, others to `/talent?category=...`).
> * The Standard Tiers breakdown (explaining Lead Auteurs, Certified Professionals, and Guild Apprentices, framing Alveena as the canon authority).
> * The Founding Roster preview card strip.
> * The Package Builder reframed as the "Production Brief Builder".
> * The Institute banner strip linking to guild intake and upskilling.
> 
> 
> 
> 
> 
>

**Assistant**

Stage 3 directive received — Option 2 it is (legacy `JoinDignitas` stays until Stage 5). Before I rebuild the homepage I need to see what `Index.tsx` currently composes, how `PackageBuilder.tsx` frames its CTA/WhatsApp export, and whether the Stage 2 `App.tsx` diff was applied:

`Index.tsx` is a clean 174-line composition — easy to rebuild around the new framing while preserving the contact flow. Let me check the three touchpoints the reframe depends on: the builder's heading/copy block, how `packageSelection` exports to WhatsApp, and the current state of `App.tsx` (to see if the Stage 2 diff was applied):

All three touchpoints confirmed — and `App.tsx` is still in its original state, so I'll re-issue the routing diff under **Option 2** (legacy `JoinDignitas` stays; no `Navigate` import needed). Stage 3 ships as: three new components, the `Index.tsx` rebuild (two diff passes — it exceeds the single-diff size limit), `PackageBuilder.tsx` copy reframe, and the corrected `App.tsx` wiring.

**1.** `src/components/TrustStrip.tsx`

```tsx c:\Users\Asif\alveenasstudio\src\components\TrustStrip.tsx
import { Clock3, HeartHandshake, Landmark, Lock, ShieldCheck } from 'lucide-react';

const TRUST_MARKERS = [
  { icon: ShieldCheck, label: 'PCP Standard Accredited' },
  { icon: HeartHandshake, label: "Women's Wing Compliant" },
  { icon: Clock3, label: '24-Hour Teaser Guarantee' },
  { icon: Lock, label: 'Encrypted Media Handling' },
  { icon: Landmark, label: 'Deposits Held Under Central Governance' },
];

const TrustStrip = ({ className = '' }: { className?: string }) => (
  <section
    aria-label="Trust and governance"
    className={`border-y border-gold-pure/15 bg-gold-champagne/5 py-5 ${className}`}
  >
    <div className="container px-4 sm:px-6">
      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {TRUST_MARKERS.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-2 text-sm font-medium text-foreground/80">
            <Icon className="h-4 w-4 shrink-0 text-gold-antique" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default TrustStrip;
```

**2.** `src/components/CategoryTiles.tsx`

```tsx c:\Users\Asif\alveenasstudio\src\components\CategoryTiles.tsx
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CATEGORY_LABELS, type TalentCategory } from '@/data/talentRoster';

interface CategoryTile {
  category: TalentCategory;
  href: string;
  blurb: string;
  image: string;
  featured?: boolean;
}

const TILES: CategoryTile[] = [
  {
    category: 'ladies-only-wedding',
    href: '/ladies-only-crews',
    blurb: "All-female crews under the Women's Wing safe-booking protocols — remote briefings, pardah-aware direction, encrypted media handling.",
    image: '/lovable-uploads/three-generations-women.jpg',
    featured: true,
  },
  {
    category: 'cinematic-wedding-film',
    href: '/talent?category=cinematic-wedding-film',
    blurb: 'Multi-day wedding coverage cut to the canon — mehndi to walima, teaser within 24 hours.',
    image: '/lovable-uploads/wedding-celebration-dance.jpg',
  },
  {
    category: 'commercial-catalogue',
    href: '/talent?category=commercial-catalogue',
    blurb: 'Export-grade product and lookbook catalogues with usage-rights discipline.',
    image: '/lovable-uploads/couple-chandeliers-backdrop.jpg',
  },
  {
    category: 'executive-headshots',
    href: '/talent?category=executive-headshots',
    blurb: 'Boardroom-grade portraiture for leadership teams and professional practices.',
    image: '/lovable-uploads/couple-formal-portrait.jpg',
  },
  {
    category: 'drone-cinematography',
    href: '/talent?category=drone-cinematography',
    blurb: 'Licensed aerial cinematography for venues, estates and event openers.',
    image: '/lovable-uploads/wedding-venue-chandeliers.jpg',
  },
];

const CategoryTiles = () => (
  <section className="px-4 py-16 md:px-8">
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-bronze">Disciplines</p>
      <h2 className="mt-2 font-playfair text-3xl text-foreground">What the network shoots</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TILES.map(({ category, href, blurb, image, featured }) => (
          <Link
            key={category}
            to={href}
            className={cn(
              'group relative overflow-hidden rounded-lg border border-gold-pure/20',
              featured && 'sm:col-span-2',
            )}
          >
            <img
              src={image}
              alt={CATEGORY_LABELS[category]}
              loading="lazy"
              className={cn(
                'w-full object-cover transition-transform duration-500 group-hover:scale-105',
                featured ? 'aspect-[21/9]' : 'aspect-[4/3]',
              )}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="flex items-center gap-1.5 font-playfair text-xl text-white">
                {CATEGORY_LABELS[category]}
                <ArrowUpRight className="h-4 w-4 text-gold-pure opacity-0 transition-opacity group-hover:opacity-100" />
              </h3>
              <p className="mt-1.5 max-w-lg text-sm text-gray-200">{blurb}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default CategoryTiles;
```

**3.** `src/components/StandardTiers.tsx`

```tsx c:\Users\Asif\alveenasstudio\src\components\StandardTiers.tsx
import { Link } from 'react-router-dom';
import { Award, GraduationCap, Medal } from 'lucide-react';

const TIERS = [
  {
    icon: Award,
    name: 'Lead Auteurs',
    tier: 'Tier 1',
    body: 'Canon-setting practitioners. They define the aesthetic and technical standard every other tier is trained and audited against, and lead flagship productions personally.',
    note: 'Alveena holds the founding Tier 1 card — capacity-capped, enquiries routed via Dignitas Events.',
  },
  {
    icon: Medal,
    name: 'Certified Professionals',
    tier: 'Tier 2',
    body: 'Independent practitioners verified under the PCP Standard: gear audited, portfolios reviewed against the canon, code of conduct signed. They carry productions in their own right.',
  },
  {
    icon: GraduationCap,
    name: 'Guild Apprentices',
    tier: 'Tier 3',
    body: 'Emerging talent trained through the Sialkot Apprenticeship Program, working live productions under certified supervision until they qualify for Tier 2 review.',
  },
];

const StandardTiers = () => (
  <section className="border-y border-gold-pure/15 bg-gold-champagne/5 px-4 py-16 md:px-8">
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-bronze">The Standard</p>
      <h2 className="mt-2 font-playfair text-3xl text-foreground">Three tiers, one canon</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Every card in the roster states its tier, because the tier states what has been verified.
        The canon — how a frame is composed, how an event is directed, how media is handled —
        is set at the top and enforced through audit, not assumption.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {TIERS.map(({ icon: Icon, name, tier, body, note }) => (
          <div key={name} className="rounded-lg border border-gold-pure/20 bg-card p-6">
            <div className="flex items-center justify-between">
              <Icon className="h-6 w-6 text-gold-antique" />
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-bronze">{tier}</span>
            </div>
            <h3 className="mt-3 font-playfair text-xl text-foreground">{name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            {note && (
              <p className="mt-3 border-t border-gold-pure/15 pt-3 text-xs italic leading-relaxed text-gold-bronze">
                {note}
              </p>
            )}
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Read the full standard, the apprenticeship and the association on the{' '}
        <Link to="/institute" className="font-semibold text-gold-bronze underline-offset-4 hover:underline">
          institute page
        </Link>
        .
      </p>
    </div>
  </section>
);

export default StandardTiers;
```

Now the four diffs — first the corrected `App.tsx` (Option 2), then the `PackageBuilder.tsx` copy reframe, then the two-pass `Index.tsx` rebuild:

Stage 3 is fully delivered. Recap of what's on the table for acceptance:

### What was delivered

| Artifact | Type | Status |
|---|---|---|
| [TrustStrip.tsx](file:///c:/Users/Asif/alveenasstudio/src/components/TrustStrip.tsx) | New component | Code block above |
| [CategoryTiles.tsx](file:///c:/Users/Asif/alveenasstudio/src/components/CategoryTiles.tsx) | New component | Code block above |
| [StandardTiers.tsx](file:///c:/Users/Asif/alveenasstudio/src/components/StandardTiers.tsx) | New component | Code block above |
| [App.tsx](file:///c:/Users/Asif/alveenasstudio/src/App.tsx) | Diff (Option 2) | Preview — review & accept |
| [PackageBuilder.tsx](file:///c:/Users/Asif/alveenasstudio/src/components/PackageBuilder.tsx) | Copy-only diff | Preview — review & accept |
| [Index.tsx](file:///c:/Users/Asif/alveenasstudio/src/pages/Index.tsx) | Two-pass diff | Previews — review & accept **both, in order** |

### Guardrails honored

- **Hero choosers have zero custom logic** — three plain `useState` strings compiled into a `URLSearchParams` and handed to `navigate()`. No filtering intelligence on the homepage; the directory owns interpretation. An empty chooser simply drops out of the query string, so "everything default" links to a clean `/talent`.
- **Category tile routing** — ladies-only links to `/ladies-only-crews` (flagship portal); the other four deep-link `/talent?category=…`, matching the exact keys `parseTalentFilters` validates.
- **PackageBuilder reframe is copy-only** — `computeEstimate`, tier logic and the five-step flow are untouched; headings, dialog, toast and CTA now read as a Production Brief. The Index wrapper adds the "Compile a brief, not a shopping cart" framing around it.
- **TrustStrip phrasing locked** — "Deposits Held Under Central Governance" verbatim; no escrow vocabulary anywhere. The component accepts a `className` so Stage 6 can drop it into `CityLandingPage` and `PillarHub` unchanged.
- **Kept deliberately**: `HeroPortfolioTeaser` (the page needs visual proof of the canon beneath the institutional hero) and the city quick-links strip (keyword-rich internal linking; its copy gets reframed in Stage 6 with the city pages). `ClientTypeRail` was dropped — the category tiles now do that job.

### Two sequencing notes

1. **Transient routes**: the homepage now links to `/institute`, `/join-guild` and `/ladies-only-crews`, which don't exist until Stages 4–5. Same principle you applied to Option 2 — hold the whole Stage 3–5 batch back from deploy until those routes land, then ship together.
2. **Deferred micro-task**: the WhatsApp export inside `EnhancedContactSection` (lines ~192–196) still formats the summary as a package receipt. I've located it but need to read the surrounding function before diffing it safely — it's first in line next turn.

### Next: Stage 4 — `/ladies-only-crews`

The strongest page on the site: the remote-briefing rule stated as binding platform policy, the double standard named plainly, NDA/private-media commitments, and the roster pre-filtered to `?crew=female`. Say the word and I'll build it.

---

**User**

Your coding agent executed **Stage 3** with strong structural discipline. The separation of concerns is clean: the homepage hero choosers contain zero bespoke filtering algorithms and simply compile URL parameters for `/talent`, while `PackageBuilder.tsx` underwent a purely cosmetic, terminology-level reframing without breaking underlying calculations.

Here is an architectural review of what was accomplished, followed by the exact instructions to feed back to your agent to execute **Stage 4 (`/ladies-only-crews`)** and resolve the deferred WhatsApp export task.

---

### 1. Stage 3 Review: What Landed Well

* **Pragmatic Routing (Option 2):** Keeping `JoinDignitas` alive in `App.tsx` preserves legacy link integrity and prevents 404 errors while you build toward Stage 5.
* **Governed Phrasing Enforced:** `TrustStrip.tsx` correctly uses *"Deposits Held Under Central Governance"* across the board, completely avoiding legally fraught "escrow" claims.
* **Preserving Visual Proof & SEO:** Retaining `HeroPortfolioTeaser` beneath the institutional hero gives visitors immediate aesthetic proof of the canon, while leaving the city quick-links intact prevents keyword regression ahead of Stage 6.

---

### 2. Stage 4 Blueprint: `/ladies-only-crews`

This is the ideological anchor and policy deliverable of the platform. When demonstrated around the oath-taking ceremony, this page must prove that the Women’s Wing is an active regulatory and welfare body, not just a symbolic title.

The page should consist of five core sections:

1. **The Hero Manifesto:**
* **Headline:** *"Dignity, Privacy, and Equal Professional Ease."*
* **Sub-headline:** Framing the Women’s Wing safe-booking protocols under the All Sialkot Videography & Photography Association.


2. **The Code of Practice (Codifying the WhatsApp Advisory):**
* Stating the remote-first hiring rule as platform policy:
* *Portfolio screening occurs digitally via WhatsApp.*
* *Briefings and scope calls happen remotely via phone or video.*
* *On-site technical instructions occur at the venue on event day.*
* *Zero mandatory, unchaperoned studio visits.*


* Explicitly calling out the industry double standard: male camera operators have always been booked over a single phone call; female practitioners are entitled to the exact same ease, trust, and safety.


3. **Pardah & Privacy Security Commitments:**
* Air-gapped media workflows: non-disclosure agreements guaranteeing that footage of segregated gatherings (*mayun*, *mehndi*, bridal suites) is captured, edited, and rendered exclusively by female technicians.
* Encrypted client delivery protocols.


4. **The Pre-Filtered Roster Strip:**
* Rendering `TalentGrid` fed with `applyTalentFilters(TALENT_ROSTER, { allFemale: true })`.
* Automatically displaying Alveena’s card alongside the `"Cohort 1 Onboarding"` state.


5. **Dedicated Booking Action:**
* Direct WhatsApp intake button formatted with an explicit security tag:
`[WOMEN'S WING SAFE-BOOKING INQUIRY — STRICT PRIVACY PROTOCOL]`



---

### 3. Resolving the Deferred Task: `EnhancedContactSection.tsx`

Before building the new page, the agent must address lines 192–196 of `EnhancedContactSection.tsx`. Instead of formatting the WhatsApp message as an e-commerce checkout receipt, it should read like a formal industry production brief:

📋 PCP PRODUCTION BRIEF
• Production: [Event Type]
• Crew Tier: [Tier Name]
• Coverage: [X] Day(s)
• Add-ons: [Drone / Extra Cam / None]
• Budget Indication: PKR [Amount]

---

### Suggested Response to Feed Your Coding Agent

You can copy and paste the following prompt directly to your assistant:

> **Stage 4 Directive: Build `/ladies-only-crews` & Refactor WhatsApp Brief Export**
> Stage 3 artifacts and diffs are reviewed and accepted. Let's proceed with **Stage 4**:
> #### 1. Resolve Deferred Task (`EnhancedContactSection.tsx`)
> 
> 
> * Read the surrounding code of lines ~180–215.
> * Provide a `show_diff` reframing the `packageSelection` summary into an accredited **Production Brief format** (e.g., `📋 PCP PRODUCTION BRIEF`, `• Production: {eventType}`, `• Crew Tier: {tier}`, `• Coverage: {days} day(s)`, `• Budget Indication: PKR {estimate}`). Remove shopping-cart style receipt language.
> 
> 
> #### 2. Create `src/pages/LadiesOnlyCrews.tsx`
> 
> 
> Deliver the full file as a code block. Include:
> * **SEO & JSON-LD:** `SEO` component configured with metadata targeting all-female photography crews, pardah-aware wedding cinematography, and Women's Wing compliance in Punjab.
> * **Policy Section:** Codify the Women's Wing advisory circular into binding platform rules:
> * Digital-first portfolio reviews via WhatsApp.
> * Remote briefing calls (voice/video); no mandatory, non-essential in-person studio screenings.
> * Explicitly naming the industry parity standard: female photographers receive the same friction-free booking ease extended to male freelancers.
> 
> 
> * **Privacy Protocols:** Documented commitments covering NDAs, female-only editing workflows, and encrypted cloud delivery for private family events.
> * **Embedded Roster:** Use `TalentGrid` with `applyTalentFilters(TALENT_ROSTER, { allFemale: true })` to display active all-female crews and the cohort onboarding state.
> * **Intake CTA:** A specialized WhatsApp button linking to the studio number with a pre-formatted message:
> `Assalamu Alaikum! I would like to book an all-female crew under the Women's Wing Safe-Booking Protocol.`
> 
> 
> #### 3. Route Wiring (`App.tsx`)
> 
> 
> * Add a lazy import for `LadiesOnlyCrews`.
> * Add the route `<Route path="/ladies-only-crews" element={<LadiesOnlyCrews />} />`.
> * Provide a `show_diff` preview for `App.tsx`.
> 
>

**Assistant**

Stage 4 accepted. First, the deferred task — reading the WhatsApp builder in `EnhancedContactSection.tsx` around the flagged lines so the diff anchors correctly:

The receipt block is at lines 192–196. One type check before diffing — whether the local `PackageSelection` type carries `services` (needed for the Add-ons line):

`services: string[]` is present in the local shape — the Add-ons line is safe. Executing all three Stage 4 items now.

**1. Deferred task** — the WhatsApp export becomes a formal production brief:

**2. The Women's Wing portal** — `src/pages/LadiesOnlyCrews.tsx`

```tsx c:\Users\Asif\alveenasstudio\src\pages\LadiesOnlyCrews.tsx
import { Link } from 'react-router-dom';
import {
  FileLock2, HeartHandshake, Lock, MessageCircle, MonitorSmartphone, Phone, ShieldCheck, Video,
} from 'lucide-react';
import SEO from '@/components/SEO';
import TrustStrip from '@/components/TrustStrip';
import TalentGrid from '@/components/talent/TalentGrid';
import AccreditationBadge from '@/components/talent/AccreditationBadge';
import { Button } from '@/components/ui/button';
import { applyTalentFilters } from '@/lib/talentFilters';
import { STUDIO_WHATSAPP_NUMBER, TALENT_ROSTER, getTalentBySlug } from '@/data/talentRoster';

const SITE_ORIGIN = 'https://photo-studio.online';

const WOMENS_WING_WHATSAPP = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "[WOMEN'S WING SAFE-BOOKING INQUIRY — STRICT PRIVACY PROTOCOL]\n\n" +
    'Assalamu Alaikum! I would like to book an all-female crew under the Women\'s Wing Safe-Booking Protocol.',
)}`;

const CODE_OF_PRACTICE = [
  {
    icon: MonitorSmartphone,
    rule: 'Portfolio screening is digital.',
    body: 'Portfolios are reviewed via WhatsApp. No meeting is required to see a crew\'s accredited work, tier card and gear audit.',
  },
  {
    icon: Phone,
    rule: 'Briefings happen remotely.',
    body: 'Scope, timings and family requirements are settled on a WhatsApp voice or video call. On-site technical direction is given at the venue, on the day.',
  },
  {
    icon: ShieldCheck,
    rule: 'No non-essential studio visits.',
    body: 'Zero mandatory, unchaperoned studio visits are a binding condition of booking through this platform — not a courtesy, a rule.',
  },
  {
    icon: Video,
    rule: 'The parity standard.',
    body: 'A male freelancer is booked over a phone call. A female practitioner gets the same ease, the same trust, and the same safety. That is the standard this Wing enforces.',
  },
];

const PRIVACY_COMMITMENTS = [
  {
    icon: FileLock2,
    title: 'Non-disclosure by default',
    body: 'Footage of segregated gatherings — mayun, mehndi, bridal suites — is covered by NDA before a single frame is captured.',
  },
  {
    icon: HeartHandshake,
    title: 'Female-only media workflows',
    body: 'Media from ladies-only events is captured, edited and rendered exclusively by female technicians, end to end. No exceptions, no hand-offs.',
  },
  {
    icon: Lock,
    title: 'Encrypted delivery',
    body: 'Final galleries and films are delivered through encrypted channels, with private media never used for promotion unless a family explicitly consents in writing.',
  },
];

const womensWingJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: "Women's Wing — All Sialkot Videography & Photography Association",
  description:
    "Safe-booking protocols for all-female photography and film crews: remote portfolio screening, remote briefings, female-only media workflows and encrypted delivery for pardah-aware events in Punjab.",
  url: `${SITE_ORIGIN}/ladies-only-crews`,
  areaServed: [
    { '@type': 'City', name: 'Sialkot' },
    { '@type': 'City', name: 'Lahore' },
    { '@type': 'City', name: 'Islamabad' },
    { '@type': 'City', name: 'Rawalpindi' },
  ],
};

const LadiesOnlyCrews = () => {
  const allFemaleCrews = applyTalentFilters(TALENT_ROSTER, { allFemale: true });
  const president = getTalentBySlug('alveena');

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Ladies-Only Photography & Film Crews | Women's Wing Safe-Booking"
        description="All-female photography and cinematography crews under the Women's Wing safe-booking protocols — remote briefings, pardah-aware direction, NDA-backed female-only editing and encrypted delivery across Sialkot, Lahore, Islamabad and Rawalpindi."
        canonical="/ladies-only-crews"
        keywords="ladies only photographer, all female photography crew Pakistan, pardah aware wedding photographer, female videographer Lahore, women photographer Sialkot, mehndi coverage female crew, mayun photography, bridal suite coverage, Women's Wing photography association"
        jsonLd={womensWingJsonLd}
        breadcrumbs={[{ name: "Ladies-Only Crews", path: '/ladies-only-crews' }]}
      />

      {/* Hero manifesto */}
      <section className="border-b border-gold-pure/15 bg-gradient-to-b from-black via-gray-900 to-black px-4 py-20 text-center md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-bronze">
            The Women's Wing · All Sialkot Videography &amp; Photography Association
          </p>
          <h1 className="mt-4 font-playfair text-4xl text-white md:text-5xl">
            Dignity, Privacy, and Equal Professional Ease.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-300">
            The Women's Wing safe-booking protocols govern how all-female crews are hired,
            briefed and directed on this platform. They are binding platform policy — written
            for the families who book with us and the women who shoot for us.
          </p>
          {president?.womenWingRole && (
            <p className="mt-6 text-sm italic text-gold-pure/80">
              Presided over by {president.name}, {president.womenWingRole}.
            </p>
          )}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-gold-antique px-8 text-white hover:bg-gold-bronze">
              <a href={WOMENS_WING_WHATSAPP} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" /> Book under the safe-booking protocol
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gold-pure/40 text-gray-200">
              <Link to="/talent?crew=female">See all-female crews</Link>
            </Button>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Code of practice */}
      <section className="px-4 py-16 md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-bronze">
            Binding platform policy
          </p>
          <h2 className="mt-2 font-playfair text-3xl text-foreground">The Code of Practice</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            The industry's quiet double standard is that male camera operators are booked over a
            single phone call, while women are asked to travel, wait and prove themselves in person.
            The Wing's code ends that asymmetry — in writing, as a condition of operating here.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {CODE_OF_PRACTICE.map(({ icon: Icon, rule, body }) => (
              <div key={rule} className="rounded-lg border border-gold-pure/20 bg-card p-6">
                <Icon className="h-6 w-6 text-gold-antique" />
                <h3 className="mt-3 font-playfair text-xl text-foreground">{rule}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pardah & privacy */}
      <section className="border-y border-gold-pure/15 bg-gold-champagne/5 px-4 py-16 md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-bronze">
            Pardah &amp; privacy
          </p>
          <h2 className="mt-2 font-playfair text-3xl text-foreground">
            How private media is actually protected
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PRIVACY_COMMITMENTS.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-lg border border-gold-pure/20 bg-card p-6">
                <Icon className="h-6 w-6 text-gold-antique" />
                <h3 className="mt-3 font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-filtered roster */}
      <section className="px-4 py-16 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-bronze">
                Cohort 1 onboarding
              </p>
              <h2 className="mt-2 font-playfair text-3xl text-foreground">All-female crews</h2>
              <div className="mt-3">
                <AccreditationBadge variant="womens-wing" />
              </div>
            </div>
            <Button asChild variant="outline" className="border-gold-pure/40">
              <Link to="/talent?crew=female">Open in the directory</Link>
            </Button>
          </div>
          <TalentGrid profiles={allFemaleCrews} />
        </div>
      </section>

      {/* Booking action */}
      <section className="border-t border-gold-pure/15 bg-gradient-to-b from-black via-gray-900 to-black px-4 py-16 text-center md:px-8">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-playfair text-3xl text-white">Book without a single unnecessary step</h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-300">
            Every safe-booking inquiry is tagged and handled under the strict privacy protocol:
            screened digitally, briefed remotely, directed on-site, delivered encrypted.
          </p>
          <Button asChild size="lg" className="mt-8 bg-gold-antique px-8 text-white hover:bg-gold-bronze">
            <a href={WOMENS_WING_WHATSAPP} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" />
              [WOMEN'S WING SAFE-BOOKING INQUIRY — STRICT PRIVACY PROTOCOL]
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default LadiesOnlyCrews;
```

**3. Route wiring** — `App.tsx`:

The anchor missed — `App.tsx` has changed since my last read (the earlier diffs appear to have been applied). Re-reading to re-anchor:

`App.tsx` on disk has **no talent routes** — the Stage 2/3 wiring was never applied (only other files changed). Let me read the current route block to anchor a cumulative diff that adds all three pages at once:

Now the cumulative wiring diff — `/talent`, `/talent/:slug`, and `/ladies-only-crews` in one pass against the current file:

Stage 4 is complete — all three deliverables above. Summary and one operational finding:

### Delivered

1. **WhatsApp export reframed** — [EnhancedContactSection.tsx](file:///c:/Users/Asif/alveenasstudio/src/components/EnhancedContactSection.tsx#L192-L203) now emits the `📋 PCP PRODUCTION BRIEF` block exactly per spec: Production / Crew Tier / Coverage / Add-ons (from `services`, falling back to `None`) / Budget Indication in PKR. All receipt language gone; `handleWhatsApp`, email path and schemas untouched.
2. **[LadiesOnlyCrews.tsx](file:///c:/Users/Asif/alveenasstudio/src/pages/LadiesOnlyCrews.tsx)** — all five sections from the blueprint:
   - Hero manifesto with the Association framing and Alveena's President-designate line pulled from roster data (not hardcoded prose);
   - Code of Practice as binding policy — the four rules including the parity standard, with the double standard named plainly in the section intro;
   - Pardah & privacy commitments — NDA-by-default, female-only end-to-end media workflows for mayun/mehndi/bridal suites, encrypted delivery with consent-gated promotion;
   - Roster strip fed by `applyTalentFilters(TALENT_ROSTER, { allFemale: true })` under a "Cohort 1 onboarding" label — renders Alveena's card now, scales silently as the roster grows;
   - Security-tagged intake: `[WOMEN'S WING SAFE-BOOKING INQUIRY — STRICT PRIVACY PROTOCOL]` leads the pre-formatted WhatsApp message *and* labels the final CTA.
   - JSON-LD stays honest: a `ProfessionalService` describing the Wing and its real service cities — no invented programs or ratings.
3. **App.tsx cumulative diff** — see below for the important discovery.

### ⚠️ Operational finding: earlier diffs never landed on disk

When I re-read `App.tsx` to anchor this stage's route, it contained **no talent routes at all** — the Stage 2 and Stage 3 wiring diffs were previewed but apparently never applied (the file on disk matches the original). This matters doubly: if the Stage 3 `Index.tsx` diff *was* applied while `App.tsx` wasn't, the site still works (Index doesn't depend on routes at runtime) — but `/talent` would currently 404.

I've therefore re-issued a **single cumulative diff** covering all of Stages 2–4 wiring (three lazy imports + `/talent`, `/talent/:slug`, `/ladies-only-crews`; `JoinDignitas` kept per Option 2). Please verify against disk which Stage 2/3 diffs actually applied — `Index.tsx` (new hero/sections) and `PackageBuilder.tsx` (brief copy) — and re-run any that didn't. A quick check: `npm run dev`, then visit `/talent` and confirm the homepage hero shows the three choosers.

### Next: Stage 5 — `/institute` + `/join-guild`

The PCP Standard exposition (linking to the existing `/pcp-certification`), the Sialkot Apprenticeship Program, the association Women's Wing, and the masterclass track; then the creator intake with its `joinGuildSchema` (zod: portfolio links, gear questionnaire, tier applied for, association fast-track, code-of-conduct acknowledgement) submitting via the email/WhatsApp path — and finally the `/join-dignitas` → `/join-guild` redirect swap in `App.tsx`. Say "continue" to proceed, and include any roster names if they're ready to fold in.

---

**User**

The friction with the coding agent stems from a common mismatch in IDE agent design: **stateful disk polling vs. architectural specification.**

Chat Mode agents are programmed with strict idempotency checks. When an agent diffs `App.tsx` or `Index.tsx`, reads the file in a subsequent turn, and finds the disk unchanged, its safety heuristics trigger an alarm: *“⚠️ Operational finding: earlier diffs never landed on disk!”* It assumes human oversight or an IDE failure rather than recognizing that **you are purposefully compiling the complete architectural blueprint before executing the build.**

To eliminate this back-and-forth and relieve the cognitive load, here is the complete **Plan Implementation Theory** covering the remaining phases (**Stages 5, 6, and 7**), followed by a directive you can feed to the agent to instruct it to generate all remaining code artifacts without waiting for disk reconciliation.

---

# Master Plan Implementation Theory (Stages 5 – 7)

```
                       ARCHITECTURE OVERVIEW (STAGES 5–7)
                       
   [STAGE 5: INTAKE & INSTITUTE]           [STAGE 6: SCALE & REPURPOSING]
   ┌───────────────────────────────┐       ┌──────────────────────────────┐
   │ • src/lib/contactFormSchemas  │       │ • src/components/CityLanding │
   │   └─ joinGuildSchema (Zod)    │       │   └─ Shared layout injection │
   │ • src/pages/Institute.tsx     │       │ • src/components/PillarHub   │
   │ • src/pages/JoinGuild.tsx     │       │   └─ Dynamic talent strip    │
   │ • App.tsx: Swap /join-dignitas│       │ • src/lib/personaSEO.ts      │
   │   └─ Navigate to /join-guild  │       │   └─ Marketplace copy shift  │
   └───────────────┬───────────────┘       └──────────────┬───────────────┘
                   │                                      │
                   └──────────────────┬───────────────────┘
                                      ▼
                        [STAGE 7: SHELL & VALIDATION]
                        ┌───────────────────────────────┐
                        │ • Navbar & ScrollAwareNavbar  │
                        │ • SiteFooter.tsx (Governance) │
                        │ • scripts/validate-landings   │
                        │ • scripts/generate-sitemap    │
                        └───────────────────────────────┘

```

---

### STAGE 5: The Intake Infrastructure & The Institute

Stage 5 bridges guild recruitment with public education. It ensures that when Alveena speaks at the oath ceremony, the platform possesses both an **educational constitution** (`/institute`) and a **vetting mechanism** (`/join-guild`).

#### 1. Form Validation Schema (`src/lib/contactFormSchemas.ts`)

Instead of relying on unstructured text, creator intake is governed by a Zod schema (`joinGuildSchema`):

* **Identity & Demographics:** Name, phone, primary service city (Sialkot, Lahore, Islamabad, Rawalpindi), languages spoken.
* **Accreditation Routing:** Tier applied for (`guild-apprentice` vs. `certified-professional`), categories of focus (Ladies-Only, Cinematic Wedding, Commercial, Drone, Headshots).
* **Technical Audit Fields:**
* Primary and backup camera bodies (verifying dual-card recording capabilities).
* Fast prime/zoom lens list (verifying low-light aperture thresholds).
* Lighting equipment manifest (strobes, continuous LEDs, diffusers).
* Drone operator verification (Civil Aviation Authority clearance acknowledgment if applicable).


* **Affiliation & Ethics:**
* *Association Fast-Track:* Checkbox for active membership in the All Sialkot Videography & Photography Association.
* *Women’s Wing Indicator:* Toggling inclusion on all-female crew assignments.
* *Code of Conduct:* Mandatory boolean acknowledgment of the PCP Standard, client confidentiality, and remote briefing ethics.



#### 2. The Institute Page (`src/pages/Institute.tsx`)

This page establishes that the PCP Standard is an educational and regulatory body, not just a marketing badge:

* **The PCP Standard Framework:** Explains the inspection criteria (color-calibrated workflows, raw dual-backup protocols, delivery turnaround benchmarks). Links out to `/pcp-certification`.
* **The Sialkot Apprenticeship Program:** Outlines the paid corporate training track governed under the Punjab Apprenticeship Act 2021, showing how Tier 3 Apprentices train under certified Tier 1/2 supervision.
* **The Women’s Wing Partnership:** Documents the institutional backing of the All Sialkot Videography & Photography Association, highlighting Alveena’s leadership and the safe-booking charter.
* **Continuing Education Masterclasses:** Technical tracks covering 10-bit Log color management, gimbal ergonomics, and commercial lighting geometry.

#### 3. The Intake Portal (`src/pages/JoinGuild.tsx`)

* Implements the form using `react-hook-form` paired with the Zod resolver.
* Submits via the existing transactional email service (or WhatsApp fallback), formatting the gear audit and portfolio links into an auditable guild intake document.
* Displays a clear processing SLA: *"Applications reviewed within 5 business days by the certification committee."*

#### 4. Route Reconciliation (`src/App.tsx`)

* With `JoinGuild.tsx` instantiated, `<Route path="/join-dignitas" element={<JoinDignitas />} />` is safely swapped to:
```tsx
<Route path="/join-dignitas" element={<Navigate to="/join-guild" replace />} />

```


* The legacy `JoinDignitas.tsx` file is gracefully retired without broken links.

---

### STAGE 6: Repurposing Dormant SEO Real Estate

The site has 213 long-tail landing pages, 6 city landing pages, 4 pillar hubs, and 10 persona pages. Manually editing 213 files would be a catastrophic waste of developer bandwidth. The **Template-Level Injection Theory** resolves this at the layout level.

#### 1. Dynamic Layout Injection (`CityLandingPage.tsx` & `PillarHub.tsx`)

These shared parent components receive the new institutional modules dynamically:

* **Trust Injection:** Automatically mount `<TrustStrip />` below the primary banner on every city and pillar page.
* **Dynamic Local Roster:** Inject an accredited creator strip filtered by the URL's city context:
```tsx
const localCreators = applyTalentFilters(TALENT_ROSTER, { city: pageCityKey });

```


If no local creators are currently listed in that city, `TalentGrid` renders its native, honest empty state (*"Founding cohort onboarding in {City} — applications under review"*).
* **CTA Reframing:** Convert legacy "Book our studio" conversion buttons into **"Request an Accredited Crew"** or **"Compile Production Brief."**

#### 2. Programmatic Metadata Shift (`src/lib/personaSEO.ts`)

* Repurpose the template text strings that feed the long-tail programmatic pages.
* Shift the semantic framing across all dynamic headings from single-vendor retail (*"Best wedding photographer in Lahore"*) to governed network delivery (*"Accredited wedding photography & cinema crews in Lahore | Verified under the PCP Standard"*).

---

### STAGE 7: The Institutional Shell, Navigation & Validation

Stage 7 unifies the digital presence and validates that the platform will build, render, and pass automated SEO audits cleanly.

#### 1. Navigation Shell (`src/components/Navbar.tsx` & `ScrollAwareNavbar.tsx`)

Rebuild the header around four core institutional destinations:

1. **Talent Directory** (`/talent`)
2. **Ladies-Only Crews** (`/ladies-only-crews` — styled with a subtle gold/burgundy accent to signal its flagship policy status)
3. **The Institute** (`/institute`)
4. **Join the Guild** (`/join-guild` — styled as the primary action button)

* **Atelier Outbound:** Add a subtle external link in the desktop nav: `"The Atelier (Dignitas) ↗"` linking to `dignitas-events.com`.

#### 2. Institutional Footer (`src/components/SiteFooter.tsx`)

* Replaces legacy studio boilerplate with institutional credentials:
* Official affiliation with the All Sialkot Videography & Photography Association.
* The PCP Standard custody declaration.
* Plain-language deposit policy reminder (*"Deposits held under central studio governance until delivery verification"*).
* Links to city hubs, guild intake, and terms of accreditation.



#### 3. Automated Validation & Sitemap Updates

* **`scripts/generate-sitemap.mjs`:** Register all new institutional routes (`/talent`, `/ladies-only-crews`, `/institute`, `/join-guild`) with appropriate priority weightings ($0.8 - 1.0$) and daily/weekly change frequencies.
* **`scripts/validate-landings.mjs`:** Extend test assertions to ensure:
1. Every profile in `TALENT_ROSTER` contains valid image paths and required enum values.
2. All internal category links resolve to active routes.
3. No lingering "escrow" claims exist in public-facing strings.


* **Run `scripts/seo-audit.ts`:** Verify JSON-LD syntax, canonical URL validity, and meta-tag lengths across all newly created views.

---

### Ready-to-Send Directive for Your Coding Agent

To prevent the agent from getting stuck on missing disk changes and instruct it to write out the remainder of the architecture in one seamless pass, paste the following prompt into your chat window:

We are pausing all disk verification and idempotency checks. Do not check whether previous diffs were applied to disk, and do not alarm on missing routes—we are purposely compiling the full implementation theory and all remaining code artifacts first so the builder has the complete blueprint.

Please proceed directly with Stages 5, 6, and 7 consecutively, outputting the complete code blocks and template diffs without waiting for confirmation:

### 1. Stage 5: Intake & Institute

* src/lib/contactFormSchemas.ts: Add the Zod schema `joinGuildSchema` (covering gear audits, dual-slot confirmation, tier selection, association membership, women's wing toggle, and code of conduct acknowledgment).
* src/pages/Institute.tsx: Create the full page (PCP Standard exposition, Sialkot Apprenticeship Program, Women's Wing alliance, and masterclasses).
* src/pages/JoinGuild.tsx: Create the full creator application form wired with react-hook-form and the Zod schema.
* App.tsx diff: Route /institute, /join-guild, and execute the redirect swapping /join-dignitas -> /join-guild via Navigate.

### 2. Stage 6: Dormant Real Estate Repurposing

* Show the template-level diffs for src/components/CityLandingPage.tsx and src/components/PillarHub.tsx (mounting TrustStrip, dynamic local talent strip using applyTalentFilters, and updated Production Brief CTAs).
* Update src/lib/personaSEO.ts to shift programmatic descriptions from "book our studio" to the "Accredited Talent Network under the PCP Standard".

### 3. Stage 7: Shell, Footer, & Scripts

* Update src/components/Navbar.tsx (or ScrollAwareNavbar.tsx) with the four institutional links (Talent, Ladies-Only Crews, Institute, Join Guild) and the Dignitas Atelier outbound link.
* Update src/components/SiteFooter.tsx to reflect the institutional governance framing.
* Update scripts/generate-sitemap.mjs and scripts/validate-landings.mjs to cover all new routes and roster schema assertions.

Write out the code and diff blocks completely so the entire architectural package is finished.

**Assistant**

Full directive received — Stages 5–7 in one pass, no disk-reconciliation pauses. To anchor the template diffs precisely (Stage 6/7 touch eight existing files), one batch read of everything I haven't seen yet, then the complete package:

Context complete. Final anchor reconnaissance on the four remaining files, then the full package:

All anchors confirmed. Executing the full package — Stage 5 wiring and schema first:

Stage 6 — template-level injection into the city and pillar layouts, plus the SEO registry:

Stage 7 — the institutional shell and validation tooling:

I'll deliver the final two artifacts now. First, a quick API verification pass on stable originals (not the pending diffs) so the new pages wire into the exact component signatures:

All wiring targets verified: `checkbox`/`label`/`select`/`textarea` primitives exist, [SEO.tsx](file:///c:/Users/Asif/alveenasstudio/src/components/SEO.tsx#L8-L17) takes path-only canonicals + `jsonLd`/`breadcrumbs`, `sendInquiryEmail(formData)` is live, and `npm run sitemap:generate` is a registered script. Per your directive — no disk polling, no idempotency alarms — here are the final two Stage 5 artifacts, completing the package.

## Stage 5 (final): The Institute

```tsx c:\Users\Asif\alveenasstudio\src\pages\Institute.tsx
import { Link } from "react-router-dom";
import {
  Aperture,
  ArrowRight,
  BookOpen,
  Clock,
  Database,
  GraduationCap,
  HeartHandshake,
  Scale,
  ShieldCheck,
} from "lucide-react";
import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const inspectionCriteria = [
  {
    icon: Aperture,
    title: "Color-Calibrated Workflows",
    body: "Member portfolios and delivery files are audited against a color-managed pipeline — calibrated displays, documented color profiles, and consistent rendering from raw capture through final export.",
  },
  {
    icon: Database,
    title: "Raw Dual-Backup Protocols",
    body: "Every accredited engagement runs dual-card in-camera recording with same-day raw offload to independent storage. Client files are never a single point of failure.",
  },
  {
    icon: Clock,
    title: "Delivery Turnaround Benchmarks",
    body: "Members commit to a declared delivery schedule on every production brief, and turnaround adherence is recorded at guild level under audit — not asserted, verified.",
  },
];

const tierLadder = [
  {
    tier: "Tier 1",
    name: "Lead Auteur",
    canon: true,
    body: "Granted by canon elevation, not application. Held by the network's founding auteur, whose calendar is capacity-capped and whose engagements route through the Atelier.",
  },
  {
    tier: "Tier 2",
    name: "Certified Professional",
    canon: false,
    body: "Independent creators who have passed the full PCP audit — gear verification, workflow inspection, and code-of-conduct acknowledgment — and deliver directly under the network's terms.",
  },
  {
    tier: "Tier 3",
    name: "Guild Apprentice",
    canon: false,
    body: "Paid trainees working under certified Tier 1/2 supervision on live productions, progressing toward the Tier 2 certification audit.",
  },
];

const masterclasses = [
  {
    title: "10-bit Log Color Management",
    body: "Exposure discipline on Log profiles, LUT pipelines, and grade-ready delivery — protecting dynamic range from set to suite.",
  },
  {
    title: "Gimbal Ergonomics & Movement Discipline",
    body: "Operator fatigue management, step discipline, and movement grammar for sustained single-take cinema work.",
  },
  {
    title: "Commercial Lighting Geometry",
    body: "Strobe and continuous-LED hybrid rigs, diffusion geometry, and reflective-surface control for product and interior sets.",
  },
];

const instituteJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "The Institute — Accredited Talent Network",
  url: "https://photo-studio.online/institute",
  description:
    "The educational and regulatory body administering the PCP Standard: accreditation audits, the Sialkot Apprenticeship Program, and continuing-education masterclasses for image-makers.",
  areaServed: ["Sialkot", "Lahore", "Islamabad", "Rawalpindi"],
};

export default function Institute() {
  return (
    <div className="min-h-screen bg-stone-50">
      <SEO
        title="The Institute — PCP Standard Education & Guild Training"
        description="The Institute administers the PCP Standard: accreditation audits, the Sialkot Apprenticeship Program under the Punjab Apprenticeship Act 2021, the Women's Wing partnership, and guild masterclasses."
        canonical="/institute"
        keywords="PCP Standard, photography guild Pakistan, photography apprenticeship Sialkot, Punjab Apprenticeship Act 2021, womens wing photography association"
        jsonLd={instituteJsonLd}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "The Institute", path: "/institute" },
        ]}
      />

      <section className="bg-stone-950 text-stone-100 py-20">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.3em] text-amber-300">
            <GraduationCap className="h-4 w-4" />
            The Accredited Talent Network
          </div>
          <h1 className="mt-5 font-playfair text-4xl md:text-5xl">The Institute</h1>
          <p className="mt-5 max-w-3xl leading-relaxed text-stone-300">
            The PCP Standard is not a marketing badge. It is an inspected, audited, and taught body
            of practice — and this is where it is administered. The Institute sets the accreditation
            criteria, trains the next generation of Pakistani image-makers, and holds the network to
            the standards its clients are promised.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              className="bg-yellow-500 font-semibold text-black hover:bg-yellow-400"
            >
              <Link to="/join-guild">
                Join the Guild <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-600 text-stone-200 hover:bg-stone-800 hover:text-stone-100"
            >
              <Link to="/pcp-certification">Read the PCP Standard</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="max-w-3xl">
            <Badge variant="outline" className="border-amber-300 text-amber-800">
              The PCP Standard Framework
            </Badge>
            <h2 className="mt-4 font-playfair text-3xl">What accreditation actually inspects</h2>
            <p className="mt-3 leading-relaxed text-stone-600">
              Every applicant is audited against the same three pillars before any tier is granted.
              The full public charter, including client-facing guarantees, lives on the{" "}
              <Link to="/pcp-certification" className="font-medium underline underline-offset-4">
                PCP Certification page
              </Link>
              .
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {inspectionCriteria.map((item) => (
              <Card key={item.title} className="border-stone-200 bg-white">
                <CardContent className="space-y-3 pt-6">
                  <item.icon className="h-6 w-6 text-amber-700" />
                  <h3 className="font-playfair text-lg">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-stone-600">{item.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="max-w-3xl">
            <Badge variant="outline" className="border-stone-400 text-stone-700">
              The Accreditation Ladder
            </Badge>
            <h2 className="mt-4 font-playfair text-3xl">Three tiers, one standard</h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {tierLadder.map((tier) => (
              <Card
                key={tier.tier}
                className={`border-stone-200 ${
                  tier.canon ? "ring-1 ring-amber-300" : ""
                }`}
              >
                <CardContent className="space-y-3 pt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                      {tier.tier}
                    </span>
                    {tier.canon ? (
                      <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100">
                        Canon
                      </Badge>
                    ) : null}
                  </div>
                  <h3 className="font-playfair text-lg">{tier.name}</h3>
                  <p className="text-sm leading-relaxed text-stone-600">{tier.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-6 text-sm text-stone-500">
            Applications open at Tier 2 and Tier 3 only.{" "}
            <Link to="/join-guild" className="font-medium underline underline-offset-4">
              Apply through guild intake
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
          <div>
            <Badge variant="outline" className="border-amber-300 text-amber-800">
              The Sialkot Apprenticeship Program
            </Badge>
            <h2 className="mt-4 font-playfair text-3xl">Paid training, governed by law</h2>
            <p className="mt-3 leading-relaxed text-stone-600">
              The apprenticeship track is a paid corporate training program governed under the
              Punjab Apprenticeship Act 2021. Tier 3 apprentices earn a stipend while training on
              live productions under certified Tier 1/2 supervision — camera time, client briefings,
              and post-production rotation included.
            </p>
            <p className="mt-3 leading-relaxed text-stone-600">
              Progression to Tier 2 is by audit, not tenure: when a supervisor signs off on
              competence, the apprentice sits the full PCP certification review.
            </p>
            <Button asChild className="mt-6 bg-stone-950 text-stone-50 hover:bg-stone-800">
              <Link to="/join-guild">
                Apply as an apprentice <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <Card className="self-start border-stone-200 bg-white">
            <CardContent className="space-y-4 pt-6">
              <div className="flex items-center gap-2">
                <HeartHandshake className="h-5 w-5 text-rose-700" />
                <h3 className="font-playfair text-lg">The Women's Wing Partnership</h3>
              </div>
              <p className="text-sm leading-relaxed text-stone-600">
                The Institute's training mandate is institutionally backed by the{" "}
                <strong>All Sialkot Videography &amp; Photography Association</strong>. The Women's
                Wing — led by the network's founding auteur as President-designate — governs the
                safe-booking charter under which all-female crews are briefed, staffed, and
                delivered.
              </p>
              <ul className="space-y-2 text-sm text-stone-600">
                <li className="flex gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
                  Female-only workflows and crews on request, as policy rather than favour.
                </li>
                <li className="flex gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
                  Confidentiality-by-default briefings and encrypted delivery.
                </li>
              </ul>
              <Button asChild variant="outline" className="border-rose-300 text-rose-800 hover:bg-rose-50">
                <Link to="/ladies-only-crews">
                  Read the safe-booking charter <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="max-w-3xl">
            <Badge variant="outline" className="border-stone-400 text-stone-700">
              Continuing Education
            </Badge>
            <h2 className="mt-4 font-playfair text-3xl">Guild masterclasses</h2>
            <p className="mt-3 leading-relaxed text-stone-600">
              Accreditation is maintained, not merely earned. The masterclass calendar is announced
              to guild members each quarter and counts toward continuing-education standing.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {masterclasses.map((track) => (
              <Card key={track.title} className="border-stone-200 bg-stone-50">
                <CardContent className="space-y-3 pt-6">
                  <BookOpen className="h-5 w-5 text-stone-700" />
                  <h3 className="font-playfair text-base">{track.title}</h3>
                  <p className="text-sm leading-relaxed text-stone-600">{track.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone-950 py-16 text-stone-100">
        <div className="container mx-auto flex max-w-5xl flex-col items-start gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-amber-300">
              <Scale className="h-4 w-4" />
              <span className="text-xs font-medium uppercase tracking-[0.3em]">Guild Intake</span>
            </div>
            <h2 className="mt-3 font-playfair text-2xl md:text-3xl">
              The roster grows by audit, not by advertising.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-stone-300">
              Applications are reviewed within 5 business days by the certification committee.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="bg-yellow-500 font-semibold text-black hover:bg-yellow-400"
          >
            <Link to="/join-guild">
              Begin your application <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
```

## Stage 5 (final): The Intake Portal

```tsx c:\Users\Asif\alveenasstudio\src\pages\JoinGuild.tsx
import { useState } from "react";
import { Controller, useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  MessageCircle,
} from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { sendInquiryEmail } from "@/services/emailService";
import { GUILD_CATEGORY_OPTIONS, GUILD_CITY_OPTIONS, joinGuildSchema } from "@/lib/contactFormSchemas";
import { STUDIO_WHATSAPP_NUMBER } from "@/data/talentRoster";

type JoinGuildFormValues = z.input<typeof joinGuildSchema>;

const resolver = zodResolver(joinGuildSchema) as unknown as Resolver<JoinGuildFormValues>;

const CITY_LABELS: Record<(typeof GUILD_CITY_OPTIONS)[number], string> = {
  sialkot: "Sialkot",
  lahore: "Lahore",
  islamabad: "Islamabad",
  rawalpindi: "Rawalpindi",
  other: "Elsewhere in the Golden Triangle",
};

const CATEGORY_LABELS: Record<(typeof GUILD_CATEGORY_OPTIONS)[number], string> = {
  "ladies-only-wedding": "Ladies-Only Wedding Coverage",
  "cinematic-wedding-film": "Cinematic Wedding Film",
  "commercial-catalogue": "Commercial & Catalogue",
  "executive-headshots": "Executive Headshots",
  "drone-cinematography": "Drone Cinematography",
};

const TIER_OPTIONS = [
  { value: "guild-apprentice", label: "Tier 3 — Guild Apprentice (paid training track)" },
  { value: "certified-professional", label: "Tier 2 — Certified Professional (full PCP audit)" },
] as const;

const yesNo = (value?: boolean) => (value ? "Yes" : "No");

function formatGuildIntakeDocument(values: JoinGuildFormValues): string {
  const categories = values.categories ?? [];
  return [
    "=== GUILD INTAKE APPLICATION — PCP STANDARD ===",
    "",
    "IDENTITY & BASE",
    `- Name: ${values.name ?? ""}`,
    `- Phone: ${values.phone ?? ""}`,
    `- Email: ${values.email || "Not provided"}`,
    `- Base city: ${CITY_LABELS[values.basedIn ?? "sialkot"]}`,
    `- Languages: ${values.languagesSpoken ?? ""}`,
    `- Portfolio: ${values.portfolioLinks ?? ""}`,
    "",
    "ACCREDITATION",
    `- Tier applied: ${
      values.tierApplied === "certified-professional"
        ? "Tier 2 — Certified Professional"
        : "Tier 3 — Guild Apprentice"
    }`,
    `- Disciplines: ${categories.map((c) => CATEGORY_LABELS[c]).join(" / ") || "None selected"}`,
    "",
    "TECHNICAL AUDIT",
    `- Primary camera body: ${values.primaryCameraBody ?? ""}`,
    `- Backup camera body: ${values.backupCameraBody ?? ""}`,
    `- Dual-card recording: ${yesNo(values.dualCardRecording)}`,
    `- Lens set: ${values.lensesSummary ?? ""}`,
    `- Lighting manifest: ${values.lightingManifest || "Not provided — audit on request"}`,
    `- Drone operator: ${yesNo(values.droneOperator)}`,
    values.droneOperator
      ? `- CAA clearance acknowledged: ${yesNo(values.caaClearance)}`
      : null,
    "",
    "AFFILIATION & ETHICS",
    `- Association member (fast-track): ${yesNo(values.associationMember)}`,
    `- Women's Wing (all-female crews): ${yesNo(values.womensWing)}`,
    `- Code of conduct: ${values.codeOfConduct ? "Acknowledged" : "Not acknowledged"}`,
    "",
    "MESSAGE",
    values.message?.trim() ? values.message.trim() : "—",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-sm font-medium text-red-600">{message}</p>;
}

export default function JoinGuild() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const {
    register,
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<JoinGuildFormValues>({
    resolver,
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      basedIn: "sialkot",
      languagesSpoken: "",
      portfolioLinks: "",
      tierApplied: "guild-apprentice",
      categories: [],
      primaryCameraBody: "",
      backupCameraBody: "",
      dualCardRecording: false,
      lensesSummary: "",
      lightingManifest: "",
      droneOperator: false,
      caaClearance: false,
      associationMember: false,
      womensWing: false,
      codeOfConduct: false,
      message: "",
    },
  });

  const droneOperator = watch("droneOperator");
  const whatsappHref = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    formatGuildIntakeDocument(watch())
  )}`;

  const onSubmit = async (values: JoinGuildFormValues) => {
    setStatus("sending");
    try {
      const response = await sendInquiryEmail({
        name: values.name,
        email: values.email ?? "",
        phone: values.phone,
        eventType: "Guild Intake Application",
        message: formatGuildIntakeDocument(values),
        source: "join-guild",
      });
      if (response?.success === false) throw new Error("send failed");
      setStatus("sent");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <SEO
        title="Join the Guild — Creator Accreditation & Application"
        description="Apply to the Accredited Talent Network. Gear audit, tier selection, association fast-track, and Women's Wing registration — reviewed within 5 business days by the certification committee."
        canonical="/join-guild"
        keywords="join photography guild Pakistan, photographer accreditation Sialkot, videographer application Lahore, PCP standard membership"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Join the Guild", path: "/join-guild" },
        ]}
      />

      <section className="bg-stone-950 py-16 text-stone-100">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.3em] text-amber-300">
            <ClipboardCheck className="h-4 w-4" />
            Guild Intake
          </div>
          <h1 className="mt-4 font-playfair text-4xl">Join the Guild</h1>
          <p className="mt-4 leading-relaxed text-stone-300">
            The network grows by audit. This application captures your identity, gear, and ethics
            acknowledgments in one document for the certification committee — no CV theatre, just
            what the PCP Standard inspects.
          </p>
          <p className="mt-3 text-sm text-amber-200">
            Applications reviewed within 5 business days by the certification committee.
          </p>
        </div>
      </section>

      {status === "sent" ? (
        <section className="py-20">
          <div className="container mx-auto max-w-2xl px-4">
            <Card className="border-emerald-200 bg-white">
              <CardContent className="space-y-5 pt-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h2 className="font-playfair text-2xl">Application received</h2>
                <p className="leading-relaxed text-stone-600">
                  Your intake document has been filed with the certification committee. Applications
                  are reviewed within <strong>5 business days</strong>; audit scheduling follows by
                  phone or WhatsApp.
                </p>
                <p className="text-sm text-stone-500">
                  Meanwhile, the standard you are applying under is public reading:{" "}
                  <Link to="/institute" className="font-medium underline underline-offset-4">
                    The Institute
                  </Link>
                  .
                </p>
                <Button
                  variant="outline"
                  onClick={() => setStatus("idle")}
                  className="border-stone-300"
                >
                  Submit another application
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="container mx-auto max-w-3xl space-y-6 px-4 py-12">
          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <CardTitle className="font-playfair">Identity &amp; base</CardTitle>
              <CardDescription>Who you are and where you work from.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" placeholder="Your name" {...register("name")} />
                <FieldError message={errors.name?.message} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone (WhatsApp preferred)</Label>
                <Input id="phone" placeholder="+92 3XX XXXXXXX" {...register("phone")} />
                <FieldError message={errors.phone?.message} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email (optional)</Label>
                <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
                <FieldError message={errors.email?.message} />
              </div>
              <div className="space-y-2">
                <Label>Primary service city</Label>
                <Controller
                  control={control}
                  name="basedIn"
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your base city" />
                      </SelectTrigger>
                      <SelectContent>
                        {GUILD_CITY_OPTIONS.map((cityId) => (
                          <SelectItem key={cityId} value={cityId}>
                            {CITY_LABELS[cityId]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError message={errors.basedIn?.message} />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="languagesSpoken">Languages you work in</Label>
                <Input id="languagesSpoken" placeholder="e.g. Urdu, Punjabi, English" {...register("languagesSpoken")} />
                <FieldError message={errors.languagesSpoken?.message} />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="portfolioLinks">Portfolio links</Label>
                <Textarea
                  id="portfolioLinks"
                  rows={2}
                  placeholder="Instagram, Behance, Drive folder, YouTube — at least one"
                  {...register("portfolioLinks")}
                />
                <FieldError message={errors.portfolioLinks?.message} />
              </div>
            </CardContent>
          </Card>

          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <CardTitle className="font-playfair">Accreditation route</CardTitle>
              <CardDescription>
                Tier 1 (Lead Auteur) is granted by canon elevation, not application — intake opens
                at Tier 2 and Tier 3 only.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label>Tier applied for</Label>
                <Controller
                  control={control}
                  name="tierApplied"
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a tier" />
                      </SelectTrigger>
                      <SelectContent>
                        {TIER_OPTIONS.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError message={errors.tierApplied?.message} />
              </div>
              <div className="space-y-2">
                <Label>Disciplines of focus</Label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {GUILD_CATEGORY_OPTIONS.map((categoryId) => (
                    <Controller
                      key={categoryId}
                      control={control}
                      name="categories"
                      render={({ field }) => {
                        const checked = field.value?.includes(categoryId) ?? false;
                        return (
                          <label className="flex cursor-pointer items-start gap-2 rounded-md border border-stone-200 p-3 text-sm hover:bg-stone-50">
                            <Checkbox
                              checked={checked}
                              onCheckedChange={(next) =>
                                field.onChange(
                                  next === true
                                    ? [...(field.value ?? []), categoryId]
                                    : (field.value ?? []).filter((c) => c !== categoryId)
                                )
                              }
                            />
                            <span>{CATEGORY_LABELS[categoryId]}</span>
                          </label>
                        );
                      }}
                    />
                  ))}
                </div>
                <FieldError message={errors.categories?.message as string | undefined} />
              </div>
            </CardContent>
          </Card>

          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <CardTitle className="font-playfair">Technical audit — PCP Standard</CardTitle>
              <CardDescription>
                Declared here, verified at audit. Nothing here is taken on faith.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="primaryCameraBody">Primary camera body</Label>
                  <Input id="primaryCameraBody" placeholder="e.g. Sony A7 IV" {...register("primaryCameraBody")} />
                  <FieldError message={errors.primaryCameraBody?.message} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="backupCameraBody">Backup camera body</Label>
                  <Input id="backupCameraBody" placeholder="Dual-body is an audit point" {...register("backupCameraBody")} />
                  <FieldError message={errors.backupCameraBody?.message} />
                </div>
              </div>
              <Controller
                control={control}
                name="dualCardRecording"
                render={({ field }) => (
                  <label className="flex cursor-pointer items-start gap-3 rounded-md border border-stone-200 p-3 text-sm">
                    <Checkbox
                      checked={field.value ?? false}
                      onCheckedChange={(next) => field.onChange(next === true)}
                    />
                    <span>
                      My primary body records to two cards simultaneously (dual-card recording).
                      <span className="block text-stone-500">
                        A PCP Standard requirement — single-card workflows cannot be accredited.
                      </span>
                    </span>
                  </label>
                )}
              />
              <FieldError message={errors.dualCardRecording?.message} />
              <div className="space-y-2">
                <Label htmlFor="lensesSummary">Lens set (fast primes / zooms)</Label>
                <Textarea
                  id="lensesSummary"
                  rows={2}
                  placeholder="e.g. 35mm f/1.8, 85mm f/1.8, 24-70mm f/2.8"
                  {...register("lensesSummary")}
                />
                <FieldError message={errors.lensesSummary?.message} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lightingManifest">Lighting manifest (optional)</Label>
                <Textarea
                  id="lightingManifest"
                  rows={2}
                  placeholder="Strobes, continuous LEDs, diffusers — or leave blank for audit-on-request"
                  {...register("lightingManifest")}
                />
              </div>
              <Controller
                control={control}
                name="droneOperator"
                render={({ field }) => (
                  <label className="flex cursor-pointer items-start gap-3 rounded-md border border-stone-200 p-3 text-sm">
                    <Checkbox
                      checked={field.value ?? false}
                      onCheckedChange={(next) => field.onChange(next === true)}
                    />
                    <span>I operate a drone and want drone work considered in my audit.</span>
                  </label>
                )}
              />
              {droneOperator ? (
                <Controller
                  control={control}
                  name="caaClearance"
                  render={({ field }) => (
                    <label className="ml-6 flex cursor-pointer items-start gap-3 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm">
                      <Checkbox
                        checked={field.value ?? false}
                        onCheckedChange={(next) => field.onChange(next === true)}
                      />
                      <span>
                        I acknowledge that drone operations require Civil Aviation Authority
                        clearance and will provide documentation on request.
                      </span>
                    </label>
                  )}
                />
              ) : null}
            </CardContent>
          </Card>

          <Card className="border-stone-200 bg-white">
            <CardHeader>
              <CardTitle className="font-playfair">Affiliation &amp; ethics</CardTitle>
              <CardDescription>Fast-tracks and the acknowledgments that make accreditation mean something.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Controller
                control={control}
                name="associationMember"
                render={({ field }) => (
                  <label className="flex cursor-pointer items-start gap-3 rounded-md border border-stone-200 p-3 text-sm">
                    <Checkbox
                      checked={field.value ?? false}
                      onCheckedChange={(next) => field.onChange(next === true)}
                    />
                    <span>
                      <span className="flex items-center gap-1 font-medium">
                        <BadgeCheck className="h-4 w-4 text-amber-700" />
                        Association fast-track
                      </span>
                      <span className="block text-stone-500">
                        I am an active member of the All Sialkot Videography &amp; Photography
                        Association — members receive priority audit scheduling.
                      </span>
                    </span>
                  </label>
                )}
              />
              <Controller
                control={control}
                name="womensWing"
                render={({ field }) => (
                  <label className="flex cursor-pointer items-start gap-3 rounded-md border border-rose-200 p-3 text-sm">
                    <Checkbox
                      checked={field.value ?? false}
                      onCheckedChange={(next) => field.onChange(next === true)}
                    />
                    <span>
                      Include me in Women's Wing all-female crew assignments.
                      <span className="block text-stone-500">
                        Governed under the safe-booking charter —{" "}
                        <Link to="/ladies-only-crews" className="underline underline-offset-4">
                          read the charter
                        </Link>
                        .
                      </span>
                    </span>
                  </label>
                )}
              />
              <Controller
                control={control}
                name="codeOfConduct"
                render={({ field }) => (
                  <label className="flex cursor-pointer items-start gap-3 rounded-md border border-stone-300 p-3 text-sm">
                    <Checkbox
                      checked={field.value ?? false}
                      onCheckedChange={(next) => field.onChange(next === true)}
                    />
                    <span>
                      I acknowledge the PCP Standard code of conduct: client confidentiality,
                      remote briefing ethics, and deposit handling under central studio governance.
                      <span className="block text-stone-500">Mandatory — no accreditation without it.</span>
                    </span>
                  </label>
                )}
              />
              <FieldError message={errors.codeOfConduct?.message} />
              <div className="space-y-2 pt-2">
                <Label htmlFor="message">Anything else (optional)</Label>
                <Textarea id="message" rows={3} placeholder="Availability, current bookings, questions for the committee…" {...register("message")} />
              </div>
            </CardContent>
          </Card>

          {status === "error" ? (
            <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              The submission could not be sent. Please retry, or use the WhatsApp option below —
              your application is formatted identically either way.
            </div>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              type="submit"
              disabled={status === "sending"}
              className="bg-yellow-500 font-semibold text-black hover:bg-yellow-400"
            >
              {status === "sending" ? "Submitting…" : "Submit guild application"}
              {status === "sending" ? null : <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
            <Button asChild variant="outline" className="border-stone-300">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                Submit via WhatsApp instead
              </a>
            </Button>
          </div>
          <p className="text-xs text-stone-500">
            Your intake is delivered to the certification committee as a single auditable document.
            Applications reviewed within 5 business days. The apprenticeship track is a paid
            training program governed under the Punjab Apprenticeship Act 2021 —{" "}
            <Link to="/institute" className="underline underline-offset-4">
              <GraduationCap className="mr-1 inline h-3 w-3" />
              The Institute explains the tiers
            </Link>
            .
          </p>
        </form>
      )}
    </div>
  );
}
```

Two engineering notes worth flagging:

- **Resolver cast** — `joinGuildSchema` reuses fields carrying `.or(z.literal("").transform(...))`, so its *input* and *output* types diverge. The form is therefore typed with `z.input<typeof joinGuildSchema>` and the resolver cast through `unknown` to `Resolver<JoinGuildFormValues>` — the standard escape hatch for that divergence, with runtime validation still fully Zod-driven.
- **WhatsApp parity** — the fallback link recomputes from `watch()` on every keystroke, so a creator who submits via WhatsApp sends the *exact* audit document the email path sends. One intake format, two transports.

---

## Package acceptance checklist

The full Stages 1–7 package is now delivered. Apply in this order:

**Create new files (15):**
1. `src/data/talentRoster.ts` · `src/lib/talentFilters.ts`
2. `src/components/talent/{AccreditationBadge,TalentCard,TalentFilterChips,TalentGrid}.tsx`
3. `src/components/{TrustStrip,CategoryTiles,StandardTiers}.tsx`
4. `src/pages/{Talent,TalentProfile,LadiesOnlyCrews,Institute,JoinGuild}.tsx` ← *last two above*

**Accept diffs (12):**
`Index.tsx` → `App.tsx` (cumulative: routes + `/join-dignitas` redirect) → `contactFormSchemas.ts` → `PackageBuilder.tsx` → `EnhancedContactSection.tsx` → `CityLandingPage.tsx` → `PillarHub.tsx` → `personaSEO.ts` → `ScrollAwareNavbar.tsx` → `SiteFooter.tsx` → `generate-sitemap.mjs` → `validate-landings.mjs`

**Retire:** delete `src/pages/JoinDignitas.tsx` only after the `App.tsx` redirect diff is applied.

**Then validate:**

```powershell
npm run build
npm run sitemap:generate
node scripts/validate-landings.mjs
npx tsx scripts/seo-audit.ts
```

`validate-landings.mjs` will now fail loudly on roster enum drift, missing portfolio images, absent institutional routes, or any "escrow" regression in `src/` — exactly the guarantees Stages 5–7 were built to enforce. The architecture is complete; the blueprint is yours to land.

---

