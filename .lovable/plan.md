# Anonymised imagery, a 15-studio network, and a pitch built for the first cohort

Every photograph becomes a generated stand-in, the roster grows to Alveena plus 14 studios with full galleries and designed albums, the homepage features studios near the visitor, and the join page becomes a real pitch.

## 1. Replace all public photography

- 37 images are currently published (27 loose photos, 9 finished collage sheets, 1 album cover).
- Each real photo becomes the input to an image edit that keeps framing, ceremony, wardrobe, light and mood, and produces different, non-identifiable people. Same shape and size, so no layout shifts.
- Generated files go to `public/generated/`. The original photographs are removed from the published folder so nothing real ships.
- Alt text is rewritten to describe the scene without naming a real person.

## 2. Supplement the library so every profile is full

- Each stand-in is generated in two to three variations (different couple, venue, palette, hour), lifting the library to roughly 100 to 120 frames.
- Fresh generations fill the gaps: dholki, mayun, qawwali night, walima stage, rukhsati, mountain shoot, Karachi beach walima, drone venue wide, studio portrait, plus commercial and property frames for studios whose crafts include them.
- Every profile ends with 8 to 12 gallery frames, a director portrait, an album cover and 3 to 4 ceremony spreads.

## 3. Album sheets: real collage grammar, randomized, with a studio signature

The nine analysed sheets follow recognisable patterns: one dominant emotional frame with a vertical vignette strip, ritual detail triptychs, jewellery and hand close-ups against a wide portrait, tearful rukhsati sequences read as a row.

- A library of about 8 sheet layouts is built from those patterns — hero plus vignette column, triptych, offset asymmetric grid, full-bleed with insets, detail filmstrip over a wide frame, diptych with caption band, stacked ritual sequence, portrait pair with corner detail.
- Each studio draws its own mix of layouts, seeded by studio so the album is stable between visits but different from its neighbours. No two studios show the same ceremony in the same arrangement.
- Each studio also gets a design signature: gutter width, page edge treatment, corner radius, caption typography and paper tone. Albums read as different designers' work.
- This replaces the current hardcoded pairing logic in the album viewer.

## 4. Homepage features chosen by visitor location

- On load the site reads the visitor's approximate city from their IP through a free public lookup, in the browser. Nothing stored, no backend.
- Studios serving the nearest network city are shortlisted, shuffled, and three or four become that visit's spotlights, so placement rotates instead of being fixed.
- Outside the covered cities, or when the lookup fails or is blocked, a random shortlist from the full roster is shown. The page renders a default set immediately and swaps in the local one when the answer arrives.
- A quiet line names the city the spotlights are near, with a link to the full directory.

## 5. Prices, selling points, and reviews

`business_analysis.csv` (45 bookings, Nov 2021 onward) sets the shape: Bronze / Silver / Gold tiers, 3 to 4 day weddings, PKR 30,000 photo and video day rates, 15,000 to 25,000 editing, add-ons 10,000 to 20,000, totals 180,000 to 245,000. The real operating rhythm gives the fiction its rigor.

- Each studio's starting rate comes from that band, varied by city and standing — Karachi and Islamabad above Sargodha and Gujranwala.
- Selling points are concrete: crew size, camera count, female floor coverage, drone, same-day teaser, album stock, delivery window.
- Booking terms stay on the agreed schedule: 25% to hold the date, up to 70% at fourteen days, the last 30% on the first shooting day.
- About 100 reviews spread across the 15 studios (6 to 8 each), drawn from the event types and seasons in the history, attributed by family name only. They carry an `illustrative` flag in the data so genuine quotes can replace them later.

## 6. Rebuild the join page as the cohort pitch

Four arguments, each with its own section and real numbers on the page:

- **Demand** — enquiries by city and month, the wedding season curve, dates still open this season.
- **Payment certainty** — the payment schedule shown as a timeline, protected milestones, payout released after media ingest and edit approval, no chasing families for balances.
- **Crew sharing** — borrow female shooters, second units, drone and gear from other members; be borrowed and paid.
- **Shopfront** — the profile itself: album, reviews, rates, city pages carrying their name into search.

Closing with the existing application route into the desk.

## 7. Roster changes

- Alveena Asif unchanged: real name, real city, her association office, her album.
- Rana Azaz, HS Film Productions and Sobia Mughal removed everywhere, including verification scripts and docs.
- 14 studios added with brand names and named lead directors across Sialkot, Lahore, Islamabad, Rawalpindi, Gujranwala, Faisalabad, Multan, Sargodha, Karachi and Peshawar; several cover multiple cities and some leads shoot for another studio, so relationships are visible.
- Memberships stay only on Alveena.

## 8. Files touched

`src/data/suppliers.ts`, `src/data/quoteRegistry.ts`, `src/data/work.ts`, `src/content/WeddingImageAssets.ts`, `src/components/home/AlbumViewer.tsx`, `src/components/home/StudioSuite.tsx`, `src/components/home/HeroShowroom.tsx`, `src/components/HeroPortfolioTeaser.tsx`, `src/components/FeaturedWeddingAlbum.tsx`, `src/components/CityLandingPage.tsx`, `src/pages/Index.tsx`, `src/pages/Work.tsx`, `src/pages/JoinGuild.tsx`, the four city pages, new `src/lib/albumLayouts.ts` and `src/lib/visitorCity.ts`, and the verification scripts naming the removed studios.

## 9. Checks before it is called done

Typecheck, landing validation, `verify:all`, sitemap generation, production build, and a browser pass over the homepage (including the location fallback), `/talent`, several profiles, an opened album at desktop and phone width, `/pricing` and the join page — no reference to a removed photo or studio, no console errors.
