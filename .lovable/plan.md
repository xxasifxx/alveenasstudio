# Redesign: Dignitas Studio, one studio with a female-only team

## Decisions
- Name: **Dignitas Studio**. The small crest stays. "Photo Studio Network" and "a Dignitas project" go.
- No network. The 14 fictional studios, their pages, galleries, reviews and social profiles are deleted.
- **Alveena's Studio** is Dignitas's female-only production team. It gets its own page and an option in the builder.
- `/join-guild` becomes a hiring page: individual shooters and editors apply to work for Dignitas.

## Family path after the change
```text
Home → date + city + function → Package Builder (crew, days, finishing,
       Family side → "Women-only team (Alveena's Studio)") → WhatsApp brief to the desk
Home → "Editing only" → Builder with finishing items only → WhatsApp brief
Home → Alveena's Studio page → Builder with the Family side preselected for her team
```

## Pages
1. **Home**: one studio story. Remove spotlights, the directory teaser and the studio suite. Keep the date-first form and the specification preview. Add a section for Alveena's Studio.
2. **Alveena's Studio** (new, `/alveenas-studio`): her portrait, her own collages (Mehndi, Nikah, Baraat/Rukhsati, Walima), the album viewer, and the provenance line: founder, and President of the Women's Wing of the All Sialkot Photography and Movie Association. CTA: "Book Alveena's Studio" opens the builder with the Family side set to her women-only team.
3. **Package Builder**: the client books Dignitas Studio for the event. Inside the same day, when the Family side is set to women-only, Dignitas staffs that side with Alveena's Studio, and the Gents side gets the regular crew. No new toggle: the existing Family-side choice gets relabelled "Women-only team (Alveena's Studio)". Any crew member marked female is also supplied by her team. Prices do not change. The estimate and brief say which coverage Alveena's team handles.
3b. **Editing only**: the builder opens with a choice, "Shoot and edit" or "Editing only". Editing only hides days and crew. It shows the finishing items at their current prices: editing days, films, reels and album products. It also asks how much footage there is, roughly, and how it will arrive (drive, link). The brief tells the desk the footage comes from the client. A home page link and a `?mode=edit` builder link go straight to it.
4. **Match / brief**: drop studio matching and routing. The brief goes to the desk as now.
5. **Join (`/join-guild`)** becomes "Work with Dignitas": photographer, videographer, editor, other crew. Short form to WhatsApp. Remove the studio-principal path, membership tiers, bond, Originator Override and the vendor referral flow.
6. **About / Trust / Pricing / city and long-tail pages**: rewrite "network", "directory" and "studios" copy as one studio. Remove studio cards.
7. **Header, footer, SEO, Urdu**: new name in EN and UR. Nav: "Book", "Alveena's Studio", "Work with us". New Urdu lines flagged for native review.

## URLs (325 in the sitemap; these change)
- `/talent`, `/talent/:slug` and `/work` redirect: Alveena's slug → `/alveenas-studio`, everything else → `/`.
- `/ladies-only-crews`, `/ladies-only-events` → `/alveenas-studio`.
- The other redirects that point at `/talent` → `/`.
- Sitemap regenerated. Removed URLs drop out.

## Legal and price copy (shown as a diff for your approval before publishing)
- Terms, Vendor Terms and Privacy refer to a network, studios and a marketplace. They need rewording for one studio hiring crew. I will draft the changes and show them; I won't publish them unapproved.
- The payment ladder (25% / 70% by T-14 / 100% before first call time) stays word for word.

## Technical details
- Delete fictional entries from `src/data/suppliers.ts`, plus `socialProfiles.ts`, the review data and their files in `public/generated`. Keep Alveena's record.
- Remove `Talent.tsx`, `TalentProfile.tsx`, `TalentCard`, `StudioSuite`, `visitorCity` spotlights and `matcherRouting` studio selection. Keep `AlbumViewer` for her page.
- `quoteBuilder.ts`: no schema change. Derive "covered by Alveena's Studio" from the Family-side women-only setting and female-assigned crew. Show it in the estimate and the WhatsApp brief. Verify checks: Family women-only puts that coverage on her team, Gents coverage stays with the regular crew, and the totals don't change.
- `quoteBuilder.ts`: add `mode: 'shoot' | 'edit'` to the scope codec (old links decode as shoot). In edit mode, days are empty and the crew rules are skipped. Verify checks: an edit-only estimate has no crew lines, and its finishing prices match shoot mode.
- Update verify scripts that pin studio counts, reviews or the directory (`wave2-roots`, `wave1-matcher`, `validate-landings`, `generate-sitemap`). Rewrite retired pins to the new law; don't delete them.
- `BrandLockup`: text "Dignitas Studio". Update the AGENTS.md product truth to drop the directory and network wording.
- Gate chain: tsc, `verify:all`, build, `sitemap:generate`, then a browser pass at 360, 390 and 1280px in EN and UR.
