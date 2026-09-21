# Visual rebuild: editorial, image-led, short-form

The site reads like a template because the copy is long. Long copy needs boxes, boxes need grids, grids repeat. So the copy gets cut first and the layout follows.

## Look

- Palette: warm ivory `#faf9f7`, ink `#1c1917`, bronze `#8a6a2f`, sand `#d6c9ae`. No yellow gradients, no gold buttons.
- Type: Bebas Neue for headlines (tall condensed caps), Barlow for everything else. Playfair is retired site-wide.
- Editorial devices instead of cards: rules, numerals, wide letter-spaced labels, generous whitespace, full-bleed photography.
- One accent only. Bronze is used for links and the single primary action, nothing else.

## Copy rule

Every section gets one headline and one sentence. Anything longer becomes a drawer: the drawer shows two or three lines and a link to the page that holds the full text (`/trust`, `/cancellation`, `/privacy`, `/about`). No policy essay lives on a marketing page.

Internal reference codes — "G7/R-11", "§1.4", "§2.2", "§3.2" — are stripped from every user-facing label and comment header. They mean nothing to a visitor.

## Homepage sequence

1. **Sell the studio.** Full-bleed photograph, a short condensed headline, one line beneath. Primary action: start the matcher. Secondary: browse the studios.
2. **Proof of range.** A run of work images at varying sizes, captioned by event type and city, making the point that whatever the event is, the network covers it.
3. **The roster.** Studios shown as an index — portrait, name, city, craft, tier — not as three equal cards. Enough of them visible to read as a network.
4. **The three guarantees.** A numbered ledger: claim on one line, detail in a drawer, link to the full policy page.
5. **Regional desks.** A compact list, not boxes.
6. **The matcher.** The page closes by opening the intake directly, with a short line about the reply window.

## Navigation

The navbar stops trying to be three things. Top bar: wordmark, four links, one action. The mobile panel mirrors those same items plus WhatsApp — no separate policy section, no duplicated longer labels. Policy links live in the footer, which is where people look for them. Footer is trimmed to three columns and loses the repeated escrow paragraph.

## Rest of the site

Same treatment applied outward, in order: `/talent`, `/work`, `/match`, `/pricing`, `/trust`, `/about`, `/join-guild`, `/overseas`, `/partners`, then the four city pages and the generated city/event landings, which share components and so update largely on their own.

## Technical notes

- Tokens rewritten in `src/index.css` and `tailwind.config.ts`; Bebas Neue and Barlow loaded, Playfair removed. All new colour usage goes through semantic tokens.
- New shared pieces: `EditorialHero`, `SectionLabel`, `LedgerItem` (claim + drawer + policy link), `WorkStrip`, `RosterIndex`.
- `Index.tsx` rebuilt to the sequence above; `ScrollAwareNavbar.tsx` and `SiteFooter.tsx` simplified.
- Copy trimming is presentation only — `packageOptions.ts`, `keywordGraph.ts`, matcher logic, schemas and desk config are untouched.
- Reference-code strings removed from nav, footer and page copy.
- After the rebuild: `scripts/validate-landings.mjs` and `scripts/seo-audit.ts` to confirm nothing routed or indexed broke.

## Order of work

1. Tokens, fonts, shared editorial components.
2. Homepage.
3. Navbar and footer.
4. Talent, Work, Match.
5. Trust, About, Pricing, Join Guild, Overseas, Partners.
6. City and long-tail pages, then validation.
