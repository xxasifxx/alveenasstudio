## Goal
Verify SEO requirements end-to-end across every page type and produce a single audit report with explicit pass/fail per page and per requirement (title ≤60, meta description ≤160, single canonical, OG/Twitter tags, JSON-LD validity, breadcrumbs, robots state, sitemap parity, single H1, image alts).

## Scope (page types)
1. Sitewide head — `index.html` (Organization + WebSite + LocalBusiness JSON-LD, default OG)
2. Home — `src/pages/Index.tsx` (uses `<SEO>`)
3. Pillar hubs — `src/components/PillarHub.tsx` consumed by `src/pages/hubs/*` (4 pages)
4. City landings — `src/components/CityLandingPage.tsx` consumed by `src/pages/cities/*` (6 pages)
5. Programmatic long-tail — `src/pages/LongTailLanding.tsx` × 213 routes from `keywordGraph.ts`
6. Persona / WBS pages — `Premium/Budget/Professional Families`, `FamilyLoyalty`, `BronzeDignity`, `DoctorFamilies`, `TimePressures`, `LadiesOnlyEvents`, `PlatinumWeddingFit`, `FamilyReturn`, `BudgetConstraints` (currently NO `<SEO>`)
7. Partnership / Dignitas / Atelier / PCP / Property Marketing pages (`<SEO>` present in most)
8. Consultation flow — surfaces inside Index/persona pages, not standalone routes
9. Internal — `/admin`, `/package-builder-demo` (must be `noindex` and disallowed in robots)
10. NotFound — `noindex` already present

## Verification Approach (read-only)
Three layers — static audit, schema validation, live crawl.

### Layer 1 — Static audit (extend `scripts/validate-landings.mjs`)
For each route in `App.tsx`:
- Resolve the rendered `<SEO>` props or `<Helmet>` tags via AST scan or by mounting the component in a JSDOM harness.
- Assert: title length 30–60, description length 50–160, canonical present and path-only matches route, single canonical (no duplicate from `index.html`), OG title/description/url/image, Twitter card, robots value (`index,follow` vs `noindex,nofollow`), keywords optional but unique.
- Assert: at least one JSON-LD block, parses as JSON, has `@context` and `@type`.
- Flag any route in `App.tsx` whose component does not import `SEO` or `Helmet` (catches the persona pages).

### Layer 2 — JSON-LD shape validation
- For each page, run schema-specific checks: `LocalBusiness` requires name/address/telephone/areaServed; `FAQPage` requires `mainEntity[].acceptedAnswer.text`; `Service` requires `serviceType` + `provider`; `BreadcrumbList` positions are 1..N contiguous; `Article` (none expected) flagged if appears.
- Validate against schema.org context using a local JSON-LD validator script (no network).

### Layer 3 — Live crawl QA
- Build the app, then `node` script that hits each route via the dev preview, parses returned HTML + post-hydration DOM (Playwright headless), and confirms:
  - exactly one `<title>`, one `<meta name="description">`, one `<link rel="canonical">`
  - canonical href equals expected absolute URL
  - exactly one `<h1>`
  - all `<img>` have non-empty `alt`
  - JSON-LD blocks parse
- Cross-check: every `Sitemap:` URL in `public/sitemap.xml` resolves and is `index,follow`; every `noindex` route is NOT in sitemap and IS in `robots.txt` Disallow; every indexable App route IS in sitemap.

## Deliverables
1. `docs/SEO_AUDIT_REPORT.md` — table of every route × every requirement, with PASS/FAIL/N/A and one-line evidence.
2. Extended `scripts/validate-landings.mjs` (or new `scripts/seo-audit.mjs`) so the audit can be re-run on every change. Exit non-zero on any FAIL.
3. Gap list with prioritized fixes (no fixes applied in this plan — verification only):
   - Persona / WBS pages missing `<SEO>` entirely (10 routes).
   - `index.html` ships a static `<link rel="canonical" href="https://photo-studio.online/" />` while every page also injects one via Helmet → potential duplicate canonical (per `head-meta` guidance, the static one should be removed).
   - Sitemap `lastmod` is hardcoded `2026-05-01`; verify generator vs. static state.
   - `/admin` and `/package-builder-demo` → confirm robots.txt Disallow already covers them (it does) and that the rendered pages also emit `noindex`.
   - Long-tail routes: confirm 213 sitemap entries match registry output exactly.

## Technical Details
- Route enumeration: parse `src/App.tsx` `<Route path>` literals + `buildLongTailLandings()` output.
- SEO prop extraction: import each page component in a Node ESM harness with a stub router/Helmet provider; collect Helmet state via `HelmetProvider`'s `helmetContext`.
- JSON-LD validator: small custom checker keyed by `@type`; no network calls.
- Live crawl: Playwright already not installed — propose adding as devDependency only if Layer 3 is wanted; otherwise Layers 1+2 cover ~95%.

## Out of Scope
- Any code fixes (this is a verification plan).
- Performance / Core Web Vitals audit.
- Backlink / off-page SEO.