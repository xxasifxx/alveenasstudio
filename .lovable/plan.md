# Terms, cancellation and language cleanup

Bring the public site in line with the operating directive: no "escrow" anywhere a client can read it, no internal code-words, and three clean legal pages carrying all the fine print.

## 1. Language sweep (client-facing only)

Replace "escrow" across every page, navigation label, footer link, page title and meta description:

- Money held for a booking → "Protected Milestone Payments" (short form: "milestone protection").
- The overall arrangement → "Secured Milestone Protocol".
- Footer link "Completion guarantee & escrow" → "Completion guarantee".
- Header link "Trust & Escrow" → "Trust & guarantees".

Remove theatrical and internal shorthand from anything visible: no "G7", "R-11", "§1.4", "air-gapped", "forensic", "anti-hostage". Replace with plain sentences, e.g. "Your files are stored on encrypted cloud storage the network controls" and "Your full-length film and gallery are delivered before the studio's final payment is released."

Internal engineering files under `src/lib/desk/` keep their names and comments; they are not user-facing. Only the strings that render on screen change.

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
- A check script greps the built page copy for banned words (escrow, air-gapped, forensic, G7, R-11, §) so they cannot creep back in.
