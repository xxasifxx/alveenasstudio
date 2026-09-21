# Anonymised imagery and a 15-studio network

Every photograph on the public site is replaced with generated stand-ins, the image library grows so all 15 studios have full galleries, and the homepage features studios near the visitor.

## 1. Replace all public photography

- 37 images are currently published (27 loose wedding photos, 9 finished collage sheets, 1 album cover).
- Each real photo becomes the input to an image edit that keeps the framing, ceremony, wardrobe, light and mood, and produces different, non-identifiable people. Same shape and size, so no layout shifts.
- The 9 collage sheets are regenerated sheet by sheet, preserving the designed panel layout so they still read as finished album pages.
- Generated files go to `public/generated/` with descriptive names. The original photographs are removed from the published folder so nothing real ships.
- Alt text is rewritten to describe the scene without naming a real person.

## 2. Supplement the library so every profile is full

- 37 stand-ins are not enough for 15 studios. Each is generated in two to three variations (different couple, venue, palette, time of day), lifting the library to roughly 100 to 120 frames.
- Gaps are filled with fresh generations for scenes the current set lacks: qawwali night, dholki, sangeet, mayun, walima stage, outdoor mountain shoot, beach walima for Karachi, drone venue wide, studio portrait, corporate and property work for the studios whose crafts include them.
- Every profile ends up with a gallery of 8 to 12 frames, a director portrait, and a spotlight studio also gets an album cover plus 3 to 4 ceremony spreads. No frame is reused as two studios' own work.

## 3. Rebuild the roster: Alveena plus 14 fictional studios

- Alveena Asif stays exactly as she is: real name, real city, her association office, her album.
- Rana Azaz, HS Film Productions and Sobia Mughal are removed everywhere — registry, verification scripts, testimonials, docs.
- 14 fictional studios are added with brand names and a named lead director each, spread across Sialkot, Lahore, Islamabad, Rawalpindi, Gujranwala, Faisalabad, Multan, Sargodha, Karachi and Peshawar; several cover multiple cities.
- A handful of leads are listed as also shooting for another studio, so the working relationships in the network are visible.
- Memberships appear only on Alveena. No other studio claims association office.
- Every studio gets showroom content, so any of them can appear on the homepage.

## 4. Homepage features chosen by visitor location

- On load the site looks up the visitor's approximate city from their IP through a free public geolocation endpoint, entirely in the browser — nothing stored, no backend.
- Studios serving the nearest network city are shortlisted, then shuffled, and three or four are shown as that visit's spotlights. A different visit shows a different set, so placement rotates fairly.
- Visitors outside the covered cities, or where the lookup fails or is blocked, get a random shortlist from the full roster. Nothing hangs waiting for the lookup: the page renders a default set immediately and swaps in the local one when the answer arrives.
- A quiet line above the spotlights says which city they are near, with a link to the full directory.

## 5. Prices and selling points from the real transaction history

`business_analysis.csv` (45 past bookings) sets the shape: Bronze / Silver / Gold tiers, 3 to 4 day weddings, PKR 30,000 photo and video day rates, 15,000 to 25,000 editing, add-ons 10,000 to 20,000, package totals 180,000 to 245,000.

- Each studio gets a starting rate from that band, varied by city and standing — Karachi and Islamabad above Gujranwala and Sargodha.
- Selling points are concrete per studio: crew size, camera count, female floor coverage, drone, same-day teaser, album stock, delivery window.
- Booking terms stay on the agreed network schedule: 25% to hold the date, up to 70% at fourteen days, the last 30% on the first shooting day.

## 6. About 100 client reviews

- Around 100 reviews spread over the 15 studios (6 to 8 each), written from the events and tiers in the CSV: weddings, nikahs, mehndis, walimas, family shoots, 2021 through 2026.
- Family-name attribution only, in the existing style ("Malik family — mehndi, 2024").
- They render on studio profiles and feed the existing quote surfaces.
- These are illustrative for the cohort pitch, not real client words. They carry an `illustrative` flag in the data so they can be swapped for genuine quotes later, and the publication gate keeps treating real quotes as requiring consent on file.

## 7. Files touched

`src/data/suppliers.ts`, `src/data/quoteRegistry.ts`, `src/data/work.ts`, `src/content/WeddingImageAssets.ts`, `src/components/HeroPortfolioTeaser.tsx`, `src/components/FeaturedWeddingAlbum.tsx`, `src/components/CityLandingPage.tsx`, `src/components/home/HeroShowroom.tsx`, `src/pages/Index.tsx`, `src/pages/Work.tsx`, `src/pages/JoinGuild.tsx`, the four city pages, a new `src/lib/visitorCity.ts` for the location lookup, and the verification scripts naming the removed studios (`scripts/verify/wave1-matcher.ts`, `scripts/verify/wave2-roots.ts`, `scripts/exercises/wave3-ops-drills.ts`).

## 8. Checks before it is called done

Typecheck, landing validation, `verify:all`, sitemap generation, production build, and a browser pass over the homepage (including the location fallback path), `/talent`, several new profiles and `/pricing` — confirming no reference to a removed photo or a removed studio, and no console errors.
