# Photo Studio Network — Build Spec v2

Supersedes `Build Photo Studio Talent Network Website.md` (retained as history; do not build from it).
All decisions below were locked with the owner in Q&A, September 2026.
Launch: Alveena's oath-taking as Women's Wing President, All Sialkot Movie & Photographer Association — **~1 week out**. Critical path: the Guild path.

---

## 1. The Model

**One network, many channels, one desk.**

- Demand arrives through many channels — city SEO pages, the matcher, corporate/real-estate/hospitality volume, experiential work — and is fulfilled by ONE accredited supplier network.
- A commission-taking **desk** sits between clients and suppliers. The desk holds booking deposits (client-facing trust feature: *"Book through the network — your deposit is held by the network, released on delivery."*) and confirms availability, proposing alternatives when a requested supplier is unavailable.
- **Dignitas** (dignitas-events.com) is a separate brand, invisibly supplied by this network. No Dignitas branding appears on this site.
- Brand: **Photo Studio Network** (domain: photo-studio.online). Visual system: keep the gold DNA, **lighten the chrome** — airier pages, photos carry the luxury, UI gets out of the way.
- **PCP** = Pakistani Creative Professional. Expand the acronym wherever it appears.
- Alveena's mark: a one-line **founding note on home** (*"Founded by Alveena of Alveena's Photography, Women's Wing President, All Sialkot Movie & Photographer Association"*) plus her exemplar profile in the directory. Nothing more.
- **Women-only is a capability, not a product.** Clients have women-only events and areas (mehndi, nikkah, pardah-observing households); the network's value is fielding independently-qualified female artists for those segments. It surfaces as a supplier capability flag, a directory filter, and a matcher toggle — never as an "all-female crew" product page.

## 2. Journeys

### Client (bride arriving from Google)
1. Lands on a city page or home → sees real photos, the network explained in three steps, verified suppliers.
2. Clicks **Get matched** → `/match` (prefilled with city or supplier context).
3. Fills the light 8-field step 1 → optional step 2 refinement.
4. Submit compiles a **plain-English WhatsApp brief** to the desk (923275324081) — no email, no bracket tags, no internal codes.
5. Desk confirms the match, holds the deposit, booked.

### Guild applicant (photographer in the oath-taking hall)
1. Scans the **QR code** on screen → `/join-guild`.
2. Reads the ladder in plain words, what badges mean, why the network exists; applies through the **light web form**.
3. Submit compiles a plain-English WhatsApp brief to the desk.
4. Desk runs the assessment conversation (association membership verified here), **confirms the self-declared experience level**, assigns tier internally.
5. Applicant is listed with a badge — **Network-verified**, or **Association-verified — accreditation in progress** for founding members awaiting full accreditation. *Everyone applies; nobody is seeded.*

## 3. Route Map, Redirects & Harvest Map

### Live routes

| Route | Label | Purpose |
|---|---|---|
| `/` | Home | Pure client funnel (see §4) |
| `/match` | Book Now | The matcher (steps 1–2, WhatsApp submit) |
| `/talent` | Network | Supplier directory + profiles (`/talent/:slug`) |
| `/work` | Work | Curated, credited work grid |
| `/join-guild` | Join Guild | Hub: why · ladder · standards · training · apply |
| `/cities/*` pillars | — | Sialkot + Lahore rich rewrite first; other pillars lean v1 |
| 213 long-tail pages | — | Keep all; one shared lean template (from-rates, matcher CTA) |

### Routes that die (301s) and where their gold lands

| Dying route | Redirect | Harvested into |
|---|---|---|
| Family segments (Premium/Professional/Budget/Loyalty) | `/talent` | Budget tiers → matcher budget options; loyalty → matcher's *"booked with us before?"* line |
| `/ladies-only-crews` | `/talent` with women-only filter pre-applied | Privacy assurance language → matcher toggle explainer |
| `/institute`, `/pcp-certification`, `/dignitas-vision` | `/join-guild` | Training/apprenticeship detail, PCP standards, the "why this network exists" block |
| Dignitas experience pages (adventures, getaways, gatherings) | `/` | Event types → matcher's Experiences group |
| Hospitality proposal, real-estate, PackageBuilder demo | `/match` | B2B event types → matcher's Business & volume group |

**No dedicated B2B page, ever** — the matcher's event-type list covers business demand.

## 4. Page Contracts

### Home (`/`) — clients only
1. **Hero**: real photos (from the 31 in `/public/lovable-uploads/`) + one CTA: **Get matched** → `/match`.
2. Directory preview ("Who you can book").
3. Work preview.
4. How it works — 3 steps: *tell us → matched with a verified supplier → deposit held by the network, released on delivery.*
5. City links.
6. Anonymized quote strip (from the registry).
7. Founding note (one line).
No Join Guild section — nav carries it.

### Matcher (`/match`)
**Step 1 — 8 fields:**
1. City
2. Event type — grouped: **Celebrations** (wedding, mehndi/nikkah-only, engagement, walima) · **Portraits & family** · **Business & volume** (corporate, real-estate, hospitality) · **Experiences** (adventure, getaway, cultural) · Other
3. Date
4. Budget — Under 100k / 100–250k / 250k+ / advise me *(bands exist ONLY here; never public pricing)*
5. **"Does your event include women-only segments?"** toggle + one-line explainer carrying the privacy assurance (female crew for women-only areas, no male staff where families observe pardah, discreet photo handling)
6. Guest count (rough)
7. Venue status (booked / deciding)
8. Contact (phone or WhatsApp)
Plus the loyalty line: *"booked with us before?"*
URL params supported: `?city=`, `?supplier=` (profile CTA prefills "Requesting: [name]").

**Step 2** — reworked PackageBuilder refinement (coverage, deliverables, style). May ship lighter or days later.
**Submit** → compiles a plain-English WhatsApp brief → `wa.me/923275324081`. Confirmation screen repeats the deposit trust line. EmailJS is removed entirely.

### Directory (`/talent`, labeled "Network")
- Cards: photo / name / city · verification badge · craft chips + "from PKR X" · women-only capability chip. Whole card clicks to profile.
- Filters live from day one (even against 3 profiles): city · craft · women-only · **verified only** (accreditation level — tier names never appear).
- Empty results: honest emptiness ("The network is growing — more verified artists soon").

### Supplier profile (`/talent/:slug`)
Real photo gallery grid · 3–4 anonymized quotes · about · cities served · crafts · from-rate · capability line · **Request this supplier** CTA → `/match?supplier=slug`. Alveena's profile is the exemplar template.

### Work (`/work`)
Curated, credited grid — launch small: 12–18 photos from the existing 31. Credit format: supplier name + city. Grows via the standing photo intake (below).

### Join Guild hub (`/join-guild`) — launch-critical
1. **Why this network exists** (short block; the institutional narrative lives here, not on home)
2. **The ladder, in plain words**: join → get assessed → get booked → (newer artists) train under working professionals
3. **Standards & what badges mean** (Network-verified vs Association-verified — accreditation in progress)
4. **Training & apprenticeship detail**: paid training under working professionals, Punjab Apprenticeship Act 2021 framing, who qualifies *(staged depth allowed)*
5. **Apply door** — the light web form

**Guild application fields**: name · city · **cities you can work in (multi-select)** · phone/WhatsApp · craft/discipline · experience in plain words (the self-declaration the desk confirms) · links to work (optional) · women-only segment capability · availability. No gear manifest, no essay, no tier names. Submit → plain-English WhatsApp brief to the desk.

### City pillars (`/cities/*`)
Rewritten, not preserved: registry-driven anonymized quotes (3–4) · per-supplier from-rates (old priced collections die) · FAQs re-voiced for the network · CTA stack: prefilled matcher primary, WhatsApp secondary. Sialkot + Lahore get the full rich pass first; remaining pillars ship lean v1.

### Long-tail template (213 pages)
One shared lean template: local intro · how it works · from-rates · matcher CTA. Richer later.

## 5. Data Shapes

```ts
type VerificationBadge = 'network-verified' | 'association-pending';

interface Supplier {
  slug: string;
  name: string;
  cities: string[];              // multi-city service
  crafts: string[];
  fromRatePKR: number;           // "from PKR X" — set by desk at accreditation
  badge: VerificationBadge;
  womenOnlyCapability: boolean;  // fields independently-qualified female artists
  gallery: string[];             // real photos only
  quoteRefs: string[];           // 3–4 from QuoteRegistry
  about: string;                 // written with supplier at accreditation
  tier: TalentTier;              // INTERNAL ONLY — never rendered publicly
}

interface WorkItem {
  image: string;
  supplierSlug: string;          // the credit
  city: string;
  eventType: string;
  year?: number;
}

interface QuoteRegistryEntry {
  id: string;
  quote: string;                 // harvested verbatim from old city pages
  attribution: string;           // anonymized by rule: "— Bride & groom, Royal Palm, Lahore"
  city: string;
  context: string;               // craft/event context
}
```

**Photo assets**: launch with the 31 real photos in `/public/lovable-uploads/`; a documented standing intake ("give the desk your photos") grows galleries without dev work. Placeholder imagery is forbidden.

## 6. Copy Rules

- Plain, warm English everywhere — including all WhatsApp prefills. No bracket tags, no internal routing codes.
- Desk number **923275324081** everywhere (fix `index.html` JSON-LD, which wrongly says +92-346-034-6072; also kill its stale `priceRange`).
- Deposit line (how-it-works + matcher confirmation): *"Book through the network — your deposit is held by the network, released on delivery."*
- Badge strings: **"Network-verified"** / **"Association-verified — accreditation in progress"**.
- Women-only: capability framing only; the assurance copy lives at the matcher toggle.
- Testimonials: anonymized by rule (first names die; role + venue survive).
- No public price bands, ever. Per-supplier from-rates on profiles/cards; bands only inside the matcher budget question.
- Tier vocabulary (lead-auteur / certified-professional / guild-apprentice) is trade-side; the public sorts by accreditation level only.

## 7. Deprecation List

- `/admin` mock dashboard (hardcoded revenue/leads) — route removed.
- Supabase client + `@supabase/supabase-js` dependency (dead).
- EmailJS: `emailService.ts`, `@emailjs/browser` dependency, hardcoded `to_email`, PII `console.log` — all removed; WhatsApp is the only submit channel.
- Navbar's four dead modals (Portfolio/Services/About/Contact) and their unreachable handlers.
- `ProgressiveLoadingProvider` + its dead tree (DOMReplacementService, BackgroundLoadingManager, PerformanceMonitoringService, useConnectionQuality) and `src/examples/`.
- `window.print()` "Save This Brief"; hidden contact-form state gate on home.
- All dying routes in §3; Tier chips in any public UI; `TalentFilterChips` replaced by the lean 4-filter set.
- No analytics at launch.

## 8. Build Order (Guild path first, ~1 week)

**Days 1–2 — Guild critical path (must be perfect on stage):**
`/join-guild` hub (why, ladder, standards, apply form) · plain-English WhatsApp brief plumbing · nav rebrand (wordmark + 4-item lean nav: Network · Work · Join Guild · Book Now) · phone/JSON-LD fixes · all §3 redirects · QR code asset → `photo-studio.online/join-guild`.

**Days 2–3 — Client path:**
`/match` step 1 (8 fields, grouped event types, toggle explainer, WhatsApp compile) · home rebuild (client funnel, hero photos, founding note) · Supplier data model + Alveena exemplar + directory with all four filters + honest emptiness.

**Days 3–4 — Content pass:**
City pillar rewrites (Sialkot, Lahore rich; rest lean) · long-tail re-template · testimonial harvest → registry → anonymization → quote strips.

**Days 4–5 — Proof & polish:**
`/work` (12–18 credited photos) · profile galleries · badge rendering · error/404 states · chrome-lightening pass across all pages.

**Allowed to lag past launch:** matcher step 2 depth · Guild training detail · non-flagship pillar richness · analytics (none) · long-tail richness.
