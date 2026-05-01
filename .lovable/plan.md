# Production-Ready + Golden Triangle SEO Overhaul

Custom domain: **photo-studio.online**
Target market: Pakistan's Golden Triangle — **Lahore, Islamabad, Rawalpindi** (with surrounding satellites: DHA, Bahria Town, Gulberg, Defence, F-sectors, Saddar).

Two intertwined goals:
1. **Capture local search intent** in Lahore / Islamabad / Rawalpindi for wedding, family, real estate, and event photography.
2. **Make the site production-grade** — fast, indexable, robust, brand-consistent.

---

## Part A — Strategic Repositioning (Golden Triangle)

### A.1 Geo-pivot

The current site repeatedly anchors to **Gujranwala / Sialkot / Punjab**. To rank for the Golden Triangle, we shift the *primary* service-area to Lahore-Islamabad-Rawalpindi while keeping Gujranwala/Sialkot as secondary served areas (so we don't lose existing equity).

Files affected (content rewrites, no design overhaul):
- `src/content/HeroContent.ts`, `ServicesContent.ts`, `LeadCaptureContent.ts`, `StoryContent.ts`, `PortfolioContent.ts`, `ContactContent.ts`, `PropertyMarketingContent.ts`
- `src/pages/Atelier.tsx` (currently says "Gujranwala's premier studio")
- `src/pages/PropertyMarketingPartnership.tsx` (already Lahore-anchored — good)
- `index.html` JSON-LD `address` / `geo` / `serviceArea`
- All landing pages' Helmet metadata

### A.2 Keyword targets (researched, high-intent, low-competition mix)

**Primary (head terms):**
- wedding photographer Lahore / Islamabad / Rawalpindi
- best wedding photographer in Lahore
- family photographer Islamabad
- nikah photographer Rawalpindi

**Long-tail / cultural (less competitive, higher conversion):**
- mehndi photographer DHA Lahore
- baraat photography Bahria Town Islamabad
- walima photographer Gulberg
- ladies-only wedding photographer Lahore
- Islamic wedding photographer Pakistan
- Punjabi wedding photographer Rawalpindi
- pre-wedding shoot Lahore Fort / Badshahi Mosque
- couple portraits Margalla Hills

**Commercial (B2B):**
- real estate photographer Lahore / Islamabad
- property photographer DHA / Bahria Town
- Zameen.com listing photography

**Branded + transactional:**
- photo-studio.online
- wedding photography prices Lahore
- wedding photography packages Islamabad PKR

### A.3 New city landing pages (the SEO heavy lifters)

Create dedicated, indexable pages — each with unique content, JSON-LD `LocalBusiness`/`Service`, FAQ schema, and 600+ words of locally relevant copy referencing real venues, neighborhoods, and cultural details.

```
/lahore-wedding-photographer       → primary Lahore page
/islamabad-wedding-photographer    → primary Islamabad page
/rawalpindi-wedding-photographer   → primary Rawalpindi page
/family-photographer-lahore
/family-photographer-islamabad
/real-estate-photography-islamabad (companion to existing Lahore page)
```

Each page covers: hero w/ city-specific H1 → "Why families in [city] choose us" → notable venues we shoot at (e.g., Lahore: Royal Palm, Pearl Continental, Faletti's, Mughal heritage sites; Islamabad: Serena, Marriott, Monal, Saidpur Village; Rawalpindi: Pearl Continental Rwp, Army Auditorium) → packages → testimonials → FAQ → contact CTA.

### A.4 Content/copy shifts on existing pages

- Hero subtitle: replace "Founding member of Dignitas..." with a search-friendly H1 like *"Wedding & Family Photographer · Lahore · Islamabad · Rawalpindi"* and keep the brand line as supporting text.
- Replace "Trusted by Gujranwala's elite" → "Trusted by families across Lahore, Islamabad & Rawalpindi" (keep Gujranwala in a secondary "also serving" line).
- Add a "Service Areas" footer block listing all cities + neighborhoods (DHA Phase 1-8, Bahria Town, Gulberg, Model Town, F-6/F-7/F-8/F-10, Blue Area, Saddar, etc.) — these are the long-tail goldmine.
- Audit testimonials so at least half cite Lahore / Islamabad / Rawalpindi clients.

---

## Part B — Technical SEO Foundation

### B.1 Domain & canonical alignment
Switch the entire site's canonical/OG/JSON-LD origin to **https://photo-studio.online** (currently a mix of `your-domain.lovable.app`, `alveenastudio.vercel.app`, and `alveenasstudio.lovable.app` — broken).

Files: `index.html`, `public/robots.txt`, `public/sitemap.xml`, every page's Helmet canonical.

### B.2 Reusable `<SEO>` component
`src/components/SEO.tsx` accepting `title`, `description`, `canonical`, `ogImage`, `noindex`, `keywords`, `jsonLd`, `breadcrumbs`. Used by every page. Currently `Index.tsx`, `NotFound.tsx`, and several landing pages have **no Helmet at all**.

### B.3 Structured data (JSON-LD)
- `index.html`: fix `LocalBusiness` (replace `ProfessionalService`) — multiple `areaServed` entries (Lahore, Islamabad, Rawalpindi), correct phone `+92-346-034-6072`, correct Instagram handle, valid OG image URL (current one has a literal space → broken).
- Each city page: `LocalBusiness` + `Service` + `BreadcrumbList`.
- Pages with Q&A: `FAQPage` schema.
- Home: `Organization` + `WebSite` (with `SearchAction`).

### B.4 Sitemap & robots
- Rebuild `public/sitemap.xml` against `https://photo-studio.online`, adding the new city pages and missing existing routes (`/professional-families`, `/budget-conscious`, `/family-loyalty`, `/premium-families`, `/atelier`).
- Remove `/admin`, `/package-builder-demo` from the sitemap; `Disallow` them in `robots.txt`.
- Fix `robots.txt` Sitemap URL (currently points to old vercel domain).

### B.5 Per-page Helmet metadata
Unique title (≤60 chars) + description (≤160 chars) + canonical for **all** routes. Internal pages (`/admin`, `/atelier` if private, `/package-builder-demo`) get `noindex, nofollow`.

### B.6 Image SEO
- Add descriptive `alt` text on all portfolio/hero images using location + ceremony keywords (e.g., `alt="Mehndi celebration at DHA Lahore – henna ceremony"`).
- Add `width`/`height` attributes to prevent CLS.
- Add `loading="lazy"` to below-fold images.
- Provide a real `og-image.jpg` in `/public` (current OG image URL is broken — has a space).

### B.7 Semantic HTML
- Single `<h1>` per page (audit: many pages currently use `<h1>` for both nav and hero).
- Proper heading hierarchy.
- `aria-label` on icon-only buttons.

---

## Part C — Production Hardening

### C.1 Error boundary
Top-level `<ErrorBoundary>` in `App.tsx` with a branded fallback so a crashing page doesn't show a white screen.

### C.2 Code hygiene
- Remove unused imports (`PortfolioModal`, `ContactModal` in `Hero.tsx` — they're no longer triggered).
- Strip stray `console.log` calls; keep `console.error`.
- Trim Google Fonts (currently loading 5 families: Allura, Cormorant Garamond, Manrope, Ballet, Playfair Display) — keep the 2-3 actually used. Saves ~100 KB on first load.

### C.3 Custom 404
Rebrand `NotFound.tsx` (dark + gold theme, links to home and top city pages) and emit `noindex`.

### C.4 Forms reliability
`EnhancedContactSection` uses EmailJS — add graceful failure toast + WhatsApp fallback link if email send fails.

### C.5 Navbar consistency
Phone/WhatsApp number is `+92 346 034 6072` everywhere. The old `Navbar.tsx` (unused?) still has `+92 333 456 7890` — fix or remove.

### C.6 Custom domain wiring
After publish, connect `photo-studio.online` via Project Settings → Domains (A records to `185.158.133.1`, plus the `_lovable` TXT record). Add `www.photo-studio.online` as well, set root as primary.

---

## Part D — Light analytics & tracking (optional, deferred until you provide IDs)

- Placeholder for **Google Search Console verification meta tag** in `index.html` (you'll paste the verification token).
- Placeholder for **Plausible** or **GA4** snippet (commented; enabled when you provide tracking ID).
- After deploy: submit `sitemap.xml` to Google Search Console + Bing Webmaster Tools.

---

## Implementation Order (one pass)

```text
1. Domain & metadata foundation
   ├─ index.html (canonical, JSON-LD, OG image, fonts trim)
   ├─ public/robots.txt
   ├─ public/sitemap.xml
   └─ public/og-image.jpg (use existing portfolio asset)

2. Reusable SEO + ErrorBoundary
   ├─ src/components/SEO.tsx
   └─ src/components/ErrorBoundary.tsx (wired into App.tsx)

3. New city landing pages (6 pages)
   └─ src/pages/cities/{Lahore,Islamabad,Rawalpindi}{Wedding,Family}.tsx
       + RealEstateIslamabad.tsx
   + routes added to App.tsx

4. Content geo-pivot
   ├─ Content files in src/content/* (Lahore/Islamabad/Rawalpindi primary)
   ├─ Hero H1 + subtitle
   └─ Footer service-areas block

5. Per-page Helmet pass (all ~25 routes)

6. Polish: 404 rebrand, navbar number cleanup, alt-text audit,
   form fallback, console.log cleanup
```

---

## Out-of-scope unless you ask

- No design/visual overhaul — pure content, metadata, and a few new pages reusing existing components.
- No paid analytics until you give a GA4/Plausible ID.
- No Urdu-language pages yet (high-value future step — say the word and I'll add `/ur/` mirror routes).
- No backend/Cloud changes.

## Before I start, two quick confirmations

1. **Primary city to lead with on the home page?** Lahore is biggest market; Islamabad has highest disposable income. I'll lead Hero with all three but want to know which gets top billing in copy/testimonials.
2. **Keep `alveenasstudio.lovable.app` redirecting to photo-studio.online?** I'll set canonicals to point to photo-studio.online either way; just confirming you want the new domain as the public face everywhere.

Approve and I'll execute the full plan in one pass.
