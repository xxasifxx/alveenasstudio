# photo-studio.online → Governed Talent Marketplace

Reposition the site from "book Alveena" to "book an accredited crew, vetted under the PCP Standard". Front-end only this phase: no database, no Odoo, no payments. Inquiries continue to go out by email/WhatsApp, now carrying full crew-matching detail.

## What the visitor will see

**Homepage** becomes a talent marketplace:
1. Hero — "Verified Creative Talent. Governed Standards." with three inline filters: city, event type, crew preference (including All-Female Crew), which jump into the directory.
2. Institutional trust strip — PCP Standard Accredited, Women's Wing Compliant, 24-Hour Teaser Guarantee, Encrypted Media Storage, Escrow-Backed Deposits.
3. Curated category tiles — Ladies-Only Wedding Crews, Cinematic Wedding Films, Commercial Export Catalogues, Executive Headshots, Drone Cinematography.
4. Talent roster preview — accreditation-badged creator cards.
5. Package builder (existing, reframed as the Production Brief builder).
6. Institute strip — apprenticeship, association, join the guild.

**New pages**
- `/talent` — searchable directory. Filters: city, event type, tier, all-female crew, drone, budget band. Each card shows portfolio thumbnails, PCP tier badge, gear manifest, on-time delivery figure, starting daily rate, languages, service cities.
- `/talent/:slug` — full creator profile: reel, gear audit, reliability metrics, specialisms, availability note, "Request Crew" and "Request WhatsApp Portfolio" actions.
- `/ladies-only-crews` — Women's Wing safe-booking portal. All-female crew booking flow, the remote-briefing policy stated as platform rule, private media handling and NDA commitments, and a directory pre-filtered to all-female teams.
- `/institute` — hub for the PCP Standard, the Sialkot Apprenticeship Program, the association Women's Wing, and the upskilling masterclasses. Links to existing `/pcp-certification`.
- `/join-guild` — creator onboarding: portfolio links, gear audit questionnaire, tier applied for, association membership (fast-track), apprentice intake, code-of-conduct acknowledgement. Existing `/join-dignitas` redirects here.

**Alveena's position** — named across the site as accreditation authority and Women's Wing President-designate who sets the aesthetic canon. She also holds a Tier 1 Lead Auteur card in the roster, flagged capacity-capped, whose enquiry button links out to dignitas-events.com rather than into the standard booking flow.

**Existing SEO pages** — the 213 long-tail landings, six city pages, four pillar hubs and ten persona pages keep their URLs and keywords. Their copy and CTAs change from "book our studio" to "matched accredited crews in {city} for {event}", each gaining a filtered strip of local talent and the trust badges. Package builder seeding from URL context stays exactly as built.

## Creator data

You said you will supply the roster. I will build a typed registry at `src/data/talentRoster.ts` holding one real entry (Alveena, Tier 1) and the full field structure documented, so adding creators is one object each. The directory renders an honest empty state per filter until you send the list — no invented photographers, no fabricated ratings or delivery percentages. Anything unavoidably illustrative gets marked as sample.

## Escrow and Partner OS

Escrow is presented as stated policy: a trust badge plus a short explainer page section describing 50% held centrally and released on verified delivery. No payment integration. Partner OS / Odoo is out of scope; the enquiry payload is structured so it can later be posted to a CRM without reshaping the forms.

## Technical notes

- New: `src/data/talentRoster.ts` (types + registry), `src/lib/talentSearch.ts` (filter/sort), `src/components/talent/TalentCard.tsx`, `TalentFilters.tsx`, `TalentGrid.tsx`, `TrustStrip.tsx`, `AccreditationBadge.tsx`, `CategoryTiles.tsx`.
- New pages: `Talent.tsx`, `TalentProfile.tsx`, `LadiesOnlyCrews.tsx`, `Institute.tsx`, `JoinGuild.tsx`; routes added in `App.tsx`, `/join-dignitas` redirected.
- Filter state lives in the URL query string so filtered directory views are linkable and indexable.
- `EnhancedContactSection` gains optional crew-requirement fields (all-female crew, crew size, drone, days) via a new zod schema variant; existing persona schemas untouched.
- `CityLandingPage` and `PillarHub` gain a talent strip and marketplace CTA copy; `PackageBuilder` output labelled "Production Brief" with a matched-crew summary block.
- `personaSEO.ts` descriptions rewritten to marketplace framing; new routes added to `PERSONA_SEO` so `generate-sitemap.mjs` picks them up automatically. Directory and profile pages get Helmet meta plus `ProfessionalService` / `Person` JSON-LD.
- `scripts/validate-landings.mjs` extended to assert every roster entry has required fields and every talent route resolves; `scripts/seo-audit.ts` run after.
- Navbar and footer restructured around Talent, Ladies-Only Crews, Institute, Join the Guild, with a link out to dignitas-events.com.

## Order of work

1. Roster types, search lib, badge and card components.
2. `/talent` and `/talent/:slug`.
3. Homepage rebuild.
4. `/ladies-only-crews`.
5. `/institute` and `/join-guild`.
6. Reframe city, hub and persona pages; contact form crew fields.
7. Nav/footer, SEO, sitemap, validators.

## Open items

- The creator roster itself — everything renders empty-state until you supply it.
- Real delivery/reliability statistics; I will not invent figures.
- Odoo credentials and a payment provider, if you later want lead injection and real escrow.
