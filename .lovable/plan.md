# Anonymised imagery and a 15-studio network

Every photograph on the public site is replaced with a generated stand-in, the roster grows to Alveena plus 14 fictional studios across the country, and each profile gains prices, selling points and client reviews.

## 1. Replace all public photography

- 37 images are currently published (27 loose wedding photos, 9 finished collage sheets, 1 album cover).
- Each real photo becomes the input to an image edit that keeps the framing, ceremony, wardrobe, light and mood, and produces different, non-identifiable people. Same shape and size, so no layout shifts.
- The 9 collage sheets are regenerated sheet by sheet, preserving the designed panel layout so they still read as finished album pages.
- Generated files go to `public/generated/` with descriptive names (`mehndi-hands-01.jpg`). The original photographs are removed from the published folder so nothing real ships.
- Alt text is rewritten to describe the scene without naming a real person.

## 2. Rebuild the roster: Alveena plus 14 fictional studios

- Alveena Asif stays exactly as she is: real name, real city, her association office, her album.
- Rana Azaz, HS Film Productions and Sobia Mughal are removed everywhere — registry, verification scripts, testimonials, docs.
- 14 fictional studios are added with brand names and a named lead director each, spread across Sialkot, Lahore, Islamabad, Rawalpindi, Gujranwala, Faisalabad, Multan, Sargodha, Karachi and Peshawar; several cover multiple cities.
- A handful of leads are listed as also shooting for another studio, so the working relationships in the network are visible.
- Memberships appear only on Alveena. No other studio claims association office.
- The 37 generated images are distributed across the studios so no photo appears in two galleries as the studio's own work.
- 4 to 5 studios carry a homepage spotlight with an album; the rest are directory profiles.

## 3. Prices and selling points from the real transaction history

`business_analysis.csv` (45 past bookings) sets the shape: Bronze / Silver / Gold tiers, 3 to 4 day weddings, PKR 30,000 photo and video day rates, 15,000 to 25,000 editing, add-ons 10,000 to 20,000, package totals 180,000 to 245,000.

- Each studio gets a starting rate drawn from that band, varied by city and tier — Karachi and Islamabad above Gujranwala and Sargodha.
- Selling points per studio are concrete: crew size, camera count, female floor coverage, drone, same-day teaser, album stock, delivery window.
- Booking terms stay on the network schedule already agreed: 25% to hold the date, up to 70% at fourteen days, the last 30% on the first shooting day.

## 4. About 100 client reviews

- Around 100 review entries spread over the 15 studios (6 to 8 each), written from the events and tiers in the CSV: weddings, nikahs, mehndis, walimas, family shoots, across 2021 to 2026.
- Family-name attribution only, in the existing style ("Malik family — mehndi, 2024").
- Reviews render on studio profiles and feed the existing quote surfaces.
- These are illustrative for the cohort pitch, not real client words. They carry an `illustrative` flag in the data so they can be swapped for genuine quotes later without hunting through files, and the publication gate keeps treating real quotes as requiring consent on file.

## 5. Files touched

`src/data/suppliers.ts`, `src/data/quoteRegistry.ts`, `src/data/work.ts`, `src/content/WeddingImageAssets.ts`, `src/components/HeroPortfolioTeaser.tsx`, `src/components/FeaturedWeddingAlbum.tsx`, `src/components/CityLandingPage.tsx`, `src/components/home/HeroShowroom.tsx`, `src/pages/Work.tsx`, `src/pages/JoinGuild.tsx`, the four city pages, and the verification scripts that name the removed studios (`scripts/verify/wave1-matcher.ts`, `scripts/verify/wave2-roots.ts`, `scripts/exercises/wave3-ops-drills.ts`).

## 6. Checks before it is called done

Typecheck, landing validation, `verify:all`, sitemap generation, production build, and a browser pass over the homepage, `/talent`, several new profiles and `/pricing` — confirming no reference to a removed photo or a removed studio, and no console errors.
