# Lift the Package Builder into the hero on city landing pages

## The problem

On `/family-photographer-lahore` (and every page rendered by `CityLandingPage.tsx` — Lahore/Islamabad/Rawalpindi wedding, Lahore/Islamabad family, Real-estate Islamabad), the visitor scrolls through six sections before reaching anything they can act on:

```
Hero (text + WhatsApp/Phone buttons)
→ Why families choose us (3 cards)
→ Venues & neighbourhoods (6 tiles)
→ Static packages (3 hard-coded tiers)         ← only conversion surface, far down
→ Testimonials
→ FAQ
→ CTA
```

There is no interactive Package Builder, no contact form, and the static price tiers duplicate what the homepage already does better. The page reads like a brochure, not a booking tool.

## What to change

Rebuild `src/components/CityLandingPage.tsx` so it mirrors the homepage rhythm: keyword-rich hero, **interactive Package Builder immediately**, **persona-tuned contact form right after**, and the slower trust/SEO content moved beneath.

### New section order

```
1. Compact hero          — H1, intro paragraph, breadcrumbs, single primary CTA that scrolls to builder
2. PackageBuilder        — interactive, audience prop derived from `service` (wedding/family/property)
3. EnhancedContactSection— clientType derived from `service`, pre-filled with city + selected package
4. Venues / neighbourhoods (kept — strong local SEO signal)
5. Why families choose us (kept, condensed to 3 inline bullets)
6. Testimonials          (kept)
7. FAQ                   (kept — JSON-LD stays)
8. ClientTypeRail        (cross-link other pillars)
9. SiteFooter
```

The static `packages` prop becomes optional and is no longer rendered as its own section — the live builder replaces it. We keep accepting it in the props to avoid breaking the six existing call-sites, but mark it deprecated in a comment.

### Wiring the Package Builder + form

- `service` ("Wedding" | "Family" | "Real Estate") → `clientType` map: `wedding`, `family`, `property`. Pass to both `PackageBuilder audience=` and `EnhancedContactSection clientType=`.
- Lift `selectedPackage` state into `CityLandingPage` (same pattern as `src/pages/Index.tsx`). When a package is picked, scroll to `#contact` and forward it to `EnhancedContactSection` via `packageSelection`.
- Pre-seed the contact form's city field with the page's `city` prop so the visitor doesn't retype it.

### Hero trim

Replace the giant Ballet-font hero block with a tighter version:
- Breadcrumb chip (`MapPin · {city} · Pakistan`)
- H1 unchanged (keyword-critical)
- Intro paragraph (2 lines max on desktop)
- One primary CTA: "Build your package" → smooth-scrolls to `#packages`
- Secondary text link: "Or chat on WhatsApp"

This drops first-meaningful-action from ~1100px down the page to ~600px on the current 886×1246 viewport.

### PillarHub note

`src/components/PillarHub.tsx` (used by `/family-photography`, `/property-photography`, etc.) has the same problem in milder form: hero → sub-events → city links → FAQ → contact form. Apply the same lift — insert `<PackageBuilder>` between the hero and the sub-events grid, before `EnhancedContactSection`. Its sub-event cards stay as SEO content lower on the page.

## Technical details

- **Files edited**
  - `src/components/CityLandingPage.tsx` — section reorder + PackageBuilder + EnhancedContactSection wiring; remove standalone static-packages section.
  - `src/components/PillarHub.tsx` — insert PackageBuilder above the events grid; pass `audience={clientTypeId}` to it.
- **Files unchanged but indirectly affected** (no API change required because `packages` prop becomes optional-and-ignored): `src/pages/cities/LahoreFamily.tsx`, `LahoreWedding.tsx`, `IslamabadWedding.tsx`, `IslamabadFamily.tsx`, `RawalpindiWedding.tsx`, `RealEstateIslamabad.tsx`.
- **Service → audience/clientType mapping** lives at the top of `CityLandingPage.tsx`:
  ```ts
  const SERVICE_MAP = {
    Wedding:     { audience: 'wedding',  clientType: 'wedding'  as const },
    Family:      { audience: 'family',   clientType: 'family'   as const },
    'Real Estate': { audience: 'property', clientType: 'property' as const },
  };
  ```
- **State pattern** copied from `Index.tsx`: `selectedPackage` lifted, `handlePackageSelect`, `handleConsultationRequest` scroll-to-`#contact`, render `EnhancedContactSection` always (not gated behind a click — visitors landing here have already declared intent via the URL).
- **JSON-LD**: keep both `LocalBusiness` and `FAQPage` schemas. The `priceRange` on LocalBusiness stays; we just stop rendering the static price grid.
- **Validation**: re-run `node scripts/validate-landings.mjs` afterwards to confirm the persona pre-fill still resolves for every long-tail descriptor.

## Out of scope

- No new long-tail URLs.
- No copy rewrites to the existing `intro` / `benefits` / `testimonials` props on the six city pages — only their position changes.
- No analytics/A-B work (still Phase 3).
