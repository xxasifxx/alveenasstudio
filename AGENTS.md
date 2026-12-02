# Current model (2 Dec 2026, supersedes the network/guild sections below)

- One studio, Dignitas Studio; Alveena's Studio is its female-led team, not a separate booking path. No directory, guild or network publicly. Why: owner's brief.
- Public conversion is WhatsApp only, via `src/lib/studio/contact.ts`; the number lives in `src/lib/contactNumber.ts`. No forms before contact. Why: no forced questionnaire.
- Public pages are data in `src/content/studio/landings.ts`; `index: false` pages are noindex and out of the sitemap. Why: no thin doorway pages.
- Landings pick a `layout` family in `src/components/studio/families/`; families share chrome and tokens, not composition. Why: each page is its own first page.
- The builder, matcher, guild and directory are not routed. `/package-builder` and `/desk/costing` render a closed notice. Why: no staff sign-in yet.
- Never import `quoteBuilder`, `PackageBuilder` or rate data into a public route. Why: the SPA bundle is public.
- Site photos are AI-generated; label them. Why: no implied client work.
- Sections below headed "Product truth" and "Keynote demo path" are historical.

# Architecture rules

- Urdu lives at `/ur/...`: language is detected once per load in `src/i18n`, and the router mounts with basename `/ur`, so internal links need no changes. Why: one route table serves both languages.
- Copy is co-located as `copy({ en, ur })` with `ur` typed to `en`'s shape. Why: a missing Urdu line is a type error.
- Pages join Urdu by being listed in `URDU_READY`; unlisted pages render English under `/ur`, noindexed, with a notice. Why: no half-translated pages in search.
- `npm run verify:urdu` (in `verify:all`) blocks Devanagari and banned Hindi/officialese words. Why: keeps the register conversational.
- Modular builder state resolves through the commercial catalog and a versioned scope codec; legacy adapters remain intact for existing consumers and verification.

# Dignitas Media Group: product and design law

The old builder packs in `docs/` and the root-level spec files are not law. `docs/DMG.txt` is background reading and must be checked against the user's rulings.

## Product truth

- Dignitas Media Group (Pvt) Ltd is the only brand.
  - It is openly named as Prime Contractor and Merchant of Record.
  - "Photo Studio Network" is the public brand (ruled 2 Nov 2026): the site presents as "Photo Studio Network — a Dignitas project", with the founder's crest as the mark. "Collection Agent" stays retired: never add it.
- What it is: a managed directory of Pakistani event studios.
  - Families browse studios, each with its own character.
  - Every booking runs through Dignitas: estimate, secured scope, reconciled final quote.
  - Funds are secured before capacity is reserved.
- First audience: a conference of studio owners watching the keynote. Second: families planning weddings (mehndi, baraat, nikah, walima) and other functions, mostly on phones.
- Voice:
  - Calm, exact, confident.
  - Short declarative sentences. Concrete verbs.
  - The product's own nouns: studio, function, date, scope, deposit, final quote, Guild.

### Money and legal copy (exact; never paraphrase into new promises)

- Payment ladder:
  - 25% at booking.
  - 70% by T-14.
  - 100% before the first call time.
- The grace path (90/100 gates, `CLIENT_MILESTONE_STAGES`) appears **only** in Terms.
- Never state the 100/0 rule publicly.
- The relief reserve is discretionary and is **not insurance**. The vault is a stated intention, not a product.
- Join Guild pilot tiers:
  - PKR 2k / 5k / 10k, or custom.
  - 30-day refund.
- Dual-card is a platinum-only scope increase. `tvcRubric.ts` / TN-003 resolves to this; correct it on touch without asking.
- Studio profiles may show direct contacts, but the only call to action is "Book through Dignitas".
- "Accredited" is banned everywhere until the user rules otherwise; rewrite existing uses on touch.
- Verify pins that encode retired law (DIGN-002/005 `PREMIUM_MARKS`) are **rewritten** to the new law, never deleted.
- Changes to published factual, legal or price copy appear as reviewable diffs for approval; never add or paraphrase claims, numbers, guarantees or testimonials without one.

## Keynote demo path (the acceptance test)

The site must perform this sequence live, on a phone and on a projector:

1. **Landing.** It must make the offer understandable and show a specification preview (tile vs production).
   - The working date-first action (date + city + function) sits **on the landing itself**, not behind a link.
2. **Directory** (`/talent`): filter by date, city, function and women-only team.
   - Cards carry studio character, rating and a trust row.
3. **Managed booking preview:** estimate, then secured scope, then 25% deposit, then reconciled final quote.
4. **Urdu toggle** (`/ur`) and **Join Guild** with the pilot tiers.

Every design decision is judged by whether it makes this path faster, clearer or more credible to a room of studio owners.

## Working process

- **Refining keeps what is there; redesigning replaces it.** If you are unsure which applies, ask once.
- **Never change silently:** URLs and slugs (325 sitemap URLs), primary nav labels, form field names or order, the logo, legal copy.
- **New surfaces get a token plan before code:** 4 to 6 hex values derived from the logo gold, type roles, an ASCII layout at 390px and 1280px, three principles taken from the brief. Check the plan against the doctrine, then build.
- **Check package.json before importing anything.** A missing library gets an install command and a reason, then the user's approval. No new dependency over 30KB gzipped without approval.
- **Bounded verification:** one batched round at 360, 390 and 1280px, then fix; at most one more round; then report what is still imperfect. Do not loop.
- **Gate chain.** Structural, route or published-copy changes: `npx.cmd tsc --noEmit -p tsconfig.app.json`, then `npm.cmd run verify:all`, then `npm.cmd run build`, plus `npm.cmd run sitemap:generate` when routes change. Small edits need only the tsc pass and lint. The full chain also runs in CI on push and pull request.
- **Before finishing a UI task:** the doctrine pre-flight, then a copy self-audit of every visible string in EN and UR.

## Design law (short form)

Full design doctrine (visual floor, type and Urdu rules, imagery, motion, studio character system, surface dials, pre-flight) lives in `docs/design-doctrine.md`. It is law for any UI task; read it before editing UI. This file and the user's latest instruction outrank it.

- Stack: Vite + React 18 SPA, Tailwind 3.4, `framer-motion` 12 (never `motion`), shadcn/ui, react-router 6.
- Icons: lucide-react only, `strokeWidth={1.5}`. No other icon family.
- Gold is the one accent (CTAs, focus rings, the diamond motif), never body text, no gradient text outside the logo asset. No pure #000 or #fff. One theme, locked site-wide.
- Contrast 4.5:1 body, 3:1 large text, checked on every CTA, field, placeholder and photo overlay (scrims).
- Surface dials: marketing pages 6/3/3, directory, booking and Join flows 4/2/5 (VARIANCE / MOTION / DENSITY).
- Skills: impeccable is the single workflow skill. Its launcher binary is deliberately not installed: skip its Setup step 1, never create PRODUCT.md or DESIGN.md, never install its scripts, hooks or live mode unless the user asks. design-taste-frontend, emil-design-eng, frontend-design and review-animations are reference only; where any skill conflicts with this file or the doctrine, they lose. No scripted opening or fallback sentences.
- Defaults that replace pending rulings: omit rating and review counts until the user names a source; use generated or stock imagery only until privacy clearance is confirmed per set; mark new Urdu strings for native review in the reply.
- Hard-cost and managed-wholesale benchmarks live only in `scripts/internal/`; `buildCatalog({ internalCosts })` merges them for checks. Why: the SPA bundle is public, so confidential costs must never be in `src/`.
- Public crew level labels come from `PUBLIC_LEVEL_NAMES` in the builder; workbook rows keep source names. Why: the ladder was renamed without changing role permissions or prices.
