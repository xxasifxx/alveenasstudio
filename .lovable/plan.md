## Strategy: organize the site by client type, win long-tail keyword search, and tune the contact form per customer

This is a marketing + IA + on-page SEO restructuring. We will set SMART objectives first, then execute them step-by-step against the codebase.

### SMART objectives (12 weeks)

1. **Specific** — Rank in the top 10 of Google.com.pk for at least 30 long-tail "[event type] photographer in [city/area]" queries inside Pakistan's Golden Triangle.
2. **Measurable** — Index ≥ 60 unique landing URLs (client-type × city × event combinations), with each page passing a baseline on-page SEO check (unique title, meta, H1, JSON-LD, ≥ 600 words of substantive copy).
3. **Achievable** — Programmatically generate the pages from a typed registry and a small set of templates so we don't hand-build 60 files.
4. **Relevant** — Each generated page maps directly to one client persona and routes them into a tuned contact form variant that asks only the questions that matter to that persona.
5. **Time-bound** — Phase 1 (this loop): foundation, registry, 4–6 hub pages, tuned contact form. Phase 2 (next loop): generated long-tail pages + sitemap + JSON-LD. Phase 3: analytics, A/B copy, internal linking polish.

### Client-type taxonomy (5 pillars + sub-segments)

This is the keyword skeleton. Each pillar gets a hub page; each sub-segment becomes a long-tail landing.

1. **Wedding & Cultural Ceremony Clients**
   - sub-segments: full multi-day wedding, mehndi-only, barat-only, walima-only, nikkah-only, engagement, dholki/mayun, ladies-only/pardah weddings, intimate court-style nikkah
2. **Family & Life-Moment Clients**
   - sub-segments: family portraits, anniversary, maternity, newborn/aqiqah, birthday, couple shoot
3. **Property & Hospitality Clients**
   - sub-segments: real estate listings, Airbnb / short-stay, hotels & guest houses, restaurants/cafés
4. **Brand & Commercial Clients**
   - sub-segments: product/e-commerce, food & menu, fashion/lookbook, corporate headshots, social media content day, commercial video / ad spot
5. **Event & Institutional Clients**
   - sub-segments: corporate event, conference/summit, product launch, school/graduation, sports event, NGO/documentary, political rally, concert/live

### "DSA" — keyword search-trie thinking

We will model the keyword universe as a structured graph, not free-form copy:

```text
[client-type] x [event-id] x [city/area] x [intent-modifier]
```

- `client-type`: pillar above (5)
- `event-id`: from existing `EVENTS` registry in `src/lib/packageOptions.ts` (already 30+ items)
- `city/area`: Lahore, Islamabad, Rawalpindi + neighbourhoods (DHA, Bahria Town, Gulberg, F-7, F-10, E-11, Saddar)
- `intent-modifier`: "best", "affordable", "luxury", "ladies only", "halal-friendly", "drone", "same-day"

Implementation:
- Create `src/lib/keywordGraph.ts` exporting:
  - `CLIENT_TYPES` registry (id, label, description, hero copy, schema type, default formFields)
  - `CITIES` registry (slug, label, neighbourhoods)
  - `INTENT_MODIFIERS` registry
  - helper `buildLandingPages()` that produces a typed list of `{ slug, title, description, h1, keywords, clientTypeId, cityId, eventId, modifierId? }`
  - helper `searchKeywords(query)` that uses a simple normalized-token trie/prefix index over (synonyms ∪ keywords) → returns matching client types/events. We use this both at build-time for sitemap generation and at runtime for an on-site search box.
- Trie keeps the "DSA" framing honest: O(prefix length) lookups across thousands of synonym tokens (e.g. "shaadi" → wedding-full, "rukhsati" → barat, "valima" → walima, "aqeeqa" → newborn-aqiqah, etc.).

### Site-tuning: focus on a subset, expose the rest

The homepage is currently trying to speak to everyone. Per the user's instruction:
- **Primary subset on homepage**: Wedding & Cultural Ceremony clients in the Golden Triangle. Hero, package builder default, testimonials, schema and meta will all lean wedding-first.
- **"Are you here for something else?" rail**: a clearly visible section under the hero with 4 cards linking to the other 4 pillar hubs. Each card is keyword-optimized and uses the new client-type icons. No hidden navigation — they exist as siblings, not as buried links.
- **Pillar hub pages** (new):
  - `/weddings` (or keep `/` as the hub since that's the focus)
  - `/family-photography`
  - `/property-photography`
  - `/brand-commercial`
  - `/events-institutional`
- Each hub:
  - Keyword-rich H1, intro, benefits.
  - Lists its sub-events with internal links to the city-specific landing pages.
  - JSON-LD `Service` + `BreadcrumbList`.
  - Routes the contact form with `clientType` so the form re-shapes itself.

### Contact form: tuned per client type

Replace the single one-size-fits-all form with a typed form schema driven by `clientType`.

- New module `src/lib/contactFormSchemas.ts`:
  - Exports `getContactSchema(clientType)` returning a zod schema (validated client-side) and a field list.
  - Common fields: `name`, `phone`, `email`, `eventDate`, `message`, `cityId`, `referralSource`.
  - Wedding-specific: `eventType` (mehndi/barat/walima/nikkah/full), `daysOfCoverage`, `venue`, `guestCount`, `dressCode` ("modest/ladies-only?" boolean), `bridalPrep` boolean.
  - Family-specific: `sessionType`, `familySize`, `kidsAges` (free-text, capped), `locationPreference` (studio/outdoor/home).
  - Property-specific: `propertyType` (Airbnb/listing/hotel/restaurant), `bedrooms`, `address`, `listingPlatforms` (multiselect), `droneAccessOk` boolean, `floorPlanNeeded` boolean.
  - Brand-specific: `brandName`, `instagramHandle`, `productCount`, `usageRights` (web/print/ads), `deliveryDeadline`.
  - Event-specific: `eventName`, `expectedAttendance`, `streamingNeeded` boolean, `multiCameraNeeded` boolean, `speakerCount`.
- All schemas use **zod**: trim, length caps, regex on phone (Pakistani format), email validation, enum validation on selects.
- `EnhancedContactSection` becomes a renderer that takes a `clientType` prop, fetches the schema, and renders only those fields. Submit handler validates against the schema before any external call (email/WhatsApp) and uses `encodeURIComponent` on every URL parameter.
- Hero, package builder, and pillar hubs all pass `clientType` so the form is always tuned to the right persona by the time the visitor reaches it.

### On-page SEO upgrades (foundation, this phase)

- Make `SEO.tsx` accept `lang`, `geo`, `serviceArea`, and richer JSON-LD (`LocalBusiness` + `Service` + `FAQPage`).
- Add per-client-type hreflang attributes (`en-PK`).
- Generate `public/sitemap.xml` programmatically from `keywordGraph` at build time (script in `scripts/generate-sitemap.ts`).
- Add an FAQ block per pillar with 4–6 questions answered in body copy and mirrored as `FAQPage` JSON-LD (cheap long-tail wins).

### What we actually build in this loop (phase 1, scoped)

Phase 1 has to ship something useful and not balloon. We will:

1. Add `src/lib/keywordGraph.ts` — full registries (client types, cities, modifiers) and the trie-based `searchKeywords` helper.
2. Add `src/lib/contactFormSchemas.ts` — zod schemas + field lists for all 5 pillars.
3. Refactor `EnhancedContactSection.tsx`:
   - Accept `clientType` prop (default `'wedding'`).
   - Replace its hand-rolled validation with the schema renderer.
   - Validate before WhatsApp/email; use `encodeURIComponent` on all URL params; cap message length.
4. Update `Index.tsx` (homepage):
   - Tune copy/SEO/keywords to wedding pillar (the chosen subset).
   - Add a "Are you here for something else?" rail with 4 pillar cards.
   - Default contact form to `clientType='wedding'`.
5. Add 4 pillar hub pages: `/family-photography`, `/property-photography`, `/brand-commercial`, `/events-institutional`. Each uses a shared `<PillarHub />` component so we don't repeat ourselves.
6. Add `<PillarHub />` component that takes a `clientType` and renders: SEO+JSON-LD, hero, sub-event grid, internal links to relevant city pages, and the tuned contact form.
7. Update `App.tsx` routing and `public/sitemap.xml` to include the 4 new hubs.

Phase 2 (next loop) will programmatically generate the city × event × modifier long-tails and the build-time sitemap script.

### Files to create

- `src/lib/keywordGraph.ts`
- `src/lib/contactFormSchemas.ts`
- `src/components/PillarHub.tsx`
- `src/components/ClientTypeRail.tsx`
- `src/pages/hubs/FamilyPhotography.tsx`
- `src/pages/hubs/PropertyPhotography.tsx`
- `src/pages/hubs/BrandCommercial.tsx`
- `src/pages/hubs/EventsInstitutional.tsx`

### Files to update

- `src/components/EnhancedContactSection.tsx` (driven by zod schema + `clientType`)
- `src/pages/Index.tsx` (wedding-tuned + client-type rail)
- `src/App.tsx` (4 new routes)
- `public/sitemap.xml` (add the 4 hubs)
- `src/components/SEO.tsx` (allow extra `LocalBusiness` JSON-LD; non-breaking)

### Dependencies

- `zod` (add). `react-hook-form` would be nice but isn't required; we'll do a thin schema-driven render to avoid scope creep.

### Out of scope this loop

- Programmatic generation of every city × event landing page.
- Backend storage of leads (still email/WhatsApp).
- A/B testing instrumentation.
- Analytics dashboard for ranking tracking.

These are explicitly Phase 2/3.