# Terms, cancellation and language cleanup

Bring the site and its source in line with the operating directive: the word "escrow" leaves the project entirely, internal code-words leave the public pages, and three clean legal pages carry all the fine print.

## 1. Language sweep (whole project, not just visible text)

"Escrow" is a regulatory liability wherever it is written down — screen copy, file names, function names, comments, docs and commit-visible source all get read in due diligence. So the term is removed everywhere:

Client-facing wording:

- Money protected across a booking → "Protected Milestone Payments" (short form: "milestone protection").
- The overall arrangement → "Secured Milestone Protocol".
- Footer link "Completion guarantee & escrow" → "Completion guarantee".
- Header link "Trust & Escrow" → "Trust & guarantees".

Source code and docs:

- `src/lib/desk/escrowLadder.ts` → `milestoneLadder.ts`, with exported symbols and imports renamed to match.
- `ESCROW_ACCOUNT` in `src/config/deskConfig.ts` → `COLLECTION_ACCOUNT`; every other identifier, type, variable and comment carrying "escrow" renamed to milestone wording across `src/lib/desk/`, `src/lib/talent/`, `src/lib/postEvent/`, `src/data/` and the verification scripts.
- Markdown under `docs/` and the spec/governance files updated the same way.
- Archived files under `archive/` are left alone; they ship to nobody.

Remove theatrical and internal shorthand from anything visible: no "G7", "R-11", "§1.4", "air-gapped", "forensic", "anti-hostage". Replace with plain sentences, e.g. "Your files are stored on encrypted cloud storage the network controls" and "Your full-length film and gallery are delivered before the studio's final payment is released." Section references inside engineering comments may stay; they never render.

## 2. Platform role

Everywhere the site describes what it is, use: **Managed Marketplace Administrator and Authorized Collection Agent**. Never "directory", "listings site", or "classifieds". The desk collects payment, holds studio payouts, and enforces standards.

## 3. Payment mechanics shown to clients

State the same three steps on the pricing page, the brief flow and `/terms`:

1. 25% at booking — a **Reservation & Management Fee**, earned by the platform for coordination, desk administration and equipment cover. Not money held in trust.
2. 70% balance 14 days before the first event.
3. Studio payouts released only once raw media is in the network vault and the client has approved final edits.

## 4. Cancellation rules (corrected)

- Within 48 hours of booking: 100% refund of the booking fee.
- After 48 hours and before the 14-day mark: the 25% Reservation & Management Fee is 50% refundable. A studio may keep non-refundable components above that, but platform and studio together never retain more than 70% of the total invoice before the 14-day mark.
- Inside 14 days: balances are non-refundable, and may be moved to credit for another date if the studio has availability.

This replaces the current published wording. `/cancellation` becomes a redirect to `/terms#cancellation`.

## 5. Three legal pages in the footer

- **`/terms`** (new) — payment structure, the cancellation windows above, platform role, and liability capped at the total fees collected for that booking.
- **`/vendor-terms`** (new) — independent contractor status, CNIC identity verification, conduct and delivery standards, and the platform's right of set-off against a studio's payout for equipment damage the network covered.
- **`/privacy`** (rewrite) — encrypted cloud storage, how long files are kept, who can access them, non-disclosure for family media, and the privacy and modesty standards for shoots (female crews on request, no sharing without written consent).

Footer legal column becomes exactly: Client Terms, Studio Terms, Privacy & Vault. `/trust` stays as a plain-language guarantees page with no legal clutter and links down to `/terms`.

## Technical notes

- New pages `src/pages/Terms.tsx` and `src/pages/VendorTerms.tsx` follow the existing page shell (SEO component, navbar, footer, ivory/ink/bronze tokens, Newsreader headings).
- Routes added in `src/App.tsx`; `/cancellation` and `/trust/cancellation` redirect to `/terms`. Sitemap script picks up the two new evergreen URLs.
- Copy edits land in `Trust.tsx`, `Pricing.tsx`, `Match.tsx`, `About.tsx`, `Overseas.tsx`, `Partners.tsx`, `JoinGuild.tsx`, `Talent.tsx`, `TalentProfile.tsx`, `LongTailLanding.tsx`, `SiteFooter.tsx`, `ScrollAwareNavbar.tsx`, plus keyword/meta strings in `src/lib/keywordGraph.ts` and `src/lib/eiTriggers.ts`.
- A check script fails the build if "escrow" appears anywhere under `src/`, `docs/`, `scripts/` or `public/`, and if "air-gapped", "forensic", "anti-hostage", "G7" or "R-11" appear in rendered copy.
- The renames are mechanical: after them, a typecheck and the existing verification scripts must pass unchanged.
