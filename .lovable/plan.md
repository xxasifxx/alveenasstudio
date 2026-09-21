# Affiliations, association registry, payment day

Five changes to the roster data, the copy that renders it, and the payment schedule.

## 1. Affiliations on every profile

Two new optional fields per roster entry.

**Memberships** — organisations the person holds office in. Alveena: President, Women's Wing, All Sialkot Photography and Movie Association. Rana and Sobia: none, and nothing renders for them.

**Also shoots for** — other studios where this person works as a named creative, linked to that studio's profile when it is on the network. Sobia: Alveena Asif. Rana: none.

Rendering:

- Directory card — one line, "Also shoots for Alveena Asif".
- Profile page — an Affiliations block under the studio facts, listing memberships and named-creative credits.
- Homepage studio row — the same one-line credit beside the studio facts.

The vocabulary is "named creative", not apprentice, trainee or junior. Apprenticeship is a regulated employment arrangement and does not describe freelance creatives.

## 2. Association registry holds one entry

`associationSets.ts` keeps `asva-sialkot` and drops the Twin-City and Lahore entries.

Lahore, Islamabad and Rawalpindi floors stay at their current figures and move to a desk-set provenance. Sialkot keeps association provenance. Cities with no registered floor continue to route to the desk for coverage confirmation.

## 3. Accreditation attribution

- Homepage banner: the network accredits the listed studios; the All Sialkot association is Alveena's office in Sialkot.
- Sobia's bio: drop the mentorship-programme and equipment-syndicate lines; state her coverage and her named-creative credit with Alveena.
- Rana's bio: drop the "full guild accreditation is finalized" line, which contradicts his listed status.
- Sobia's homepage badge and terms line: replace "Mentored" with the named-creative credit.

## 4. Internal tier rename

`guild-apprentice` becomes `solo-practitioner`, matching the label it already renders internally.

## 5. Final balance lands on the first day of shooting

- 25% at booking: unchanged, the earned Reservation & Management Service Fee.
- Fourteen days out: the exact quote is fixed and the client tops up to 70% of it.
- First day of shooting, before first call time: the final 30% is collected. This replaces settlement at wrap.
- Studio payouts stay held until raw media reaches the vault and the client approves the final edit.
- Cancellation windows unchanged, including the inside-14-days rule.

Applies across client terms, trust, pricing, matcher, studio profiles, overseas, the long-tail template, and the studio booking terms on the roster.

## Technical notes

- `src/data/suppliers.ts`: add `memberships?: { organization: string; role?: string }[]` and `alsoShootsFor?: { studio: string; slug?: string; credit?: string }[]`; fill all three entries; rename the `TalentTier` member; edit the two bios and Sobia's showroom badge and terms.
- Rename propagation: `src/lib/matcherRouting.ts`, `scripts/verify/wave1-matcher.ts`, `docs/copy-inventory.md`.
- `src/components/TalentCard.tsx`, `src/pages/TalentProfile.tsx`, `src/components/home/StudioSuite.tsx`: render the new fields; derive `associationRole` from `memberships` so there is one source.
- `src/data/associationSets.ts`: keep `asva-sialkot` only.
- `src/lib/cityFloors.ts`: add a `{ kind: 'desk-set' }` source variant; move Lahore, Islamabad and Rawalpindi onto it.
- Registry-length assertions in `scripts/verify/wave1-matcher.ts` and `scripts/verify/wave2-roots.ts` go from 3 to 1; `scripts/exercises/wave3-ops-drills.ts` asserts 0 and gets aligned. Correct the sample-set comments in `src/config/deskConfig.ts`.
- Payment wording: `src/pages/Terms.tsx`, `Trust.tsx`, `Pricing.tsx`, `Match.tsx`, `Overseas.tsx`, `TalentProfile.tsx`, `LongTailLanding.tsx`, and the `terms` lines in `src/data/suppliers.ts`. Move the collection anchor in `src/config/deskConfig.ts` and `src/lib/desk/paymentWindow.ts` from T-14 to first shooting day, leaving the cancellation ladder intact.
- Verification: typecheck, `validate-landings`, the wave verify scripts, sitemap generation, production build, and a browser pass over `/`, `/talent`, `/talent/alveena`, `/talent/sobia-mughal`.
