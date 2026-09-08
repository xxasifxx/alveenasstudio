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
