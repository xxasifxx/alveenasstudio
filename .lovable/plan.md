# Honest affiliations, real associations only, no "apprentice"

Four corrections, all of them about the site telling the truth about who belongs to what.

## 1. Show who people actually work with

Right now every studio presents as an island. Nothing on the site shows that Sobia also shoots as a named creative for Alveena, so every working relationship inside the network is invisible.

Two new optional fields on each roster entry:

- **Memberships** — organisations the person actually belongs to, with the office they hold. Only Alveena gets one: President, Women's Wing, All Sialkot Photography and Movie Association. Everyone else has none, and nothing is shown for them.
- **Also shoots for** — other studios where this person works as a named creative, linked to that studio's profile when it is on the network. Sobia lists Alveena Asif's studio. Rana lists nothing.

Where they appear:

- Directory card: a single quiet line, "Also shoots for Alveena Asif".
- Profile page: a short "Affiliations" block under the studio facts, listing memberships and named-creative credits.
- Homepage studio row: the same one-line credit next to the studio facts.

No word like apprentice, trainee, junior or student anywhere. Apprenticeship is a regulated arrangement that does not describe freelance creatives, and clients hear it as "a learner is practising on my wedding".

## 2. Stop inventing trade bodies

`associationSets.ts` currently lists a "Twin-City Wedding Photographers Association" and a "Lahore Wedding Photographers Guild". Neither exists. Both come out, leaving only the All Sialkot association.

Consequence: Lahore, Islamabad and Rawalpindi lose their association-backed price floor. Those floors stay on the page as demo numbers but get a new, honest provenance label — desk-set, not association-backed — so no page claims a price is underwritten by a body that does not exist. Cities with no registered floor already fall back to "the desk confirms coverage personally"; that behaviour is unchanged.

## 3. Fix the accreditation claim and the bios

- Homepage banner: it currently reads as though every listed studio holds All Sialkot accreditation. Rewrite so the network vets and accredits the studios, and the association is stated strictly as Alveena's own office in Sialkot.
- Sobia's bio: remove "accredited through the network's professional mentorship program" and "equipment syndicate"; state plainly what she shoots and that she also works as a named creative for Alveena.
- Rana's bio: remove the "full guild accreditation is finalized" line that contradicts his listed status.
- Sobia's homepage badge "Mentored" and the term line "Mentored and reviewed under network accreditation" get replaced with the named-creative credit.

## 4. Remove "apprentice" from the code as well

The internal grading code `guild-apprentice` is never shown to a visitor, but the word should not be in the project. Rename it to `solo-practitioner`, which matches the label it already renders internally.

## 5. Payment lands on the first day of shooting

The balance is currently collected 14 days before the event. Change it so the booking is settled in full on the first day of shooting — not at the end of it, and not two weeks out.

- 25% at booking stays exactly as it is: the earned Reservation & Management Service Fee.
- The 14-day mark stays as the point where the exact quote is fixed, but no money moves then.
- The remaining balance is collected on the first day of shooting, before the crew's first call time.
- Studio payouts are still held until raw media reaches the vault and the client approves the final edit.
- Cancellation windows are unchanged, including the inside-14-days rule.

This wording has to change everywhere it appears: client terms, the trust page, pricing, the matcher, studio profiles, the overseas page, the long-tail landing template, and the studio booking terms on the roster.

## Technical notes

- `src/data/suppliers.ts`: add `memberships?: { organization: string; role?: string }[]` and `alsoShootsFor?: { studio: string; slug?: string; credit?: string }[]`; fill Alveena, Rana, Sobia; rename the `TalentTier` member `guild-apprentice` → `solo-practitioner`; edit the two bios.
- Rename propagation: `src/lib/matcherRouting.ts` (tier maps and comments), `scripts/verify/wave1-matcher.ts` assertions, `docs/copy-inventory.md` mention.
- `src/components/TalentCard.tsx`, `src/pages/TalentProfile.tsx`, `src/components/home/StudioSuite.tsx`: render the two new fields. `associationRole` becomes derived from `memberships` so there is one source of truth.
- `src/data/associationSets.ts`: keep only `asva-sialkot`; drop `rcta-twin` and `lwpg-lahore`.
- `src/lib/cityFloors.ts`: add a `{ kind: 'desk-set' }` source variant and move Lahore/Islamabad/Rawalpindi onto it; Sialkot keeps its association provenance.
- `scripts/verify/wave1-matcher.ts` and `scripts/verify/wave2-roots.ts` assert `ASSOCIATION_SETS.length === 3`; update to 1. `scripts/exercises/wave3-ops-drills.ts` asserts length 0 and is already stale — align it to the registry.
- `src/config/deskConfig.ts` comments referencing the removed sample sets get corrected.
- Payment wording: `src/pages/Terms.tsx`, `Trust.tsx`, `Pricing.tsx`, `Match.tsx`, `Overseas.tsx`, `TalentProfile.tsx`, `LongTailLanding.tsx`, and the `terms` lines in `src/data/suppliers.ts`. Check `src/config/deskConfig.ts` and `src/lib/desk/paymentWindow.ts` for the pinned collection point and adjust the anchor from T-14 to first shooting day, keeping the cancellation ladder intact.
- Verification: typecheck, `validate-landings`, the wave verify scripts, sitemap generation, production build, and a browser pass over `/`, `/talent`, `/talent/sobia-mughal`, `/talent/alveena`.
