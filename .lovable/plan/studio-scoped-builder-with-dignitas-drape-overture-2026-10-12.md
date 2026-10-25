# Studio-scoped package builder: Dignitas drape opening, seeded with Alveena's rate list

The builder stops being a top-level page. It becomes a subpath of the studio it
belongs to, opens with one authored moment (stage drapes carrying the Dignitas
logo parting to reveal the studio), and is seeded with that studio's own rate
list. First seed: Alveena Asif.

Source rulings: user instructions in chat, 2026-10-12. Reading this as: Operate
surface with one Persuade overture, for families and the keynote room,
redesign of the entry moment. Second ruling: the old top-level address must
not fall back to one studio's builder, and the builder's flow must shed
clicks (the current design is time consuming to work with).

## Current state (facts this plan builds on)

- `/package-builder` is a top-level route (`App.tsx`). The page is a generic
  engine over `PackageDef` data; `standard-wedding` is the default surface,
  `corridor-wedding` is reachable only by desk links (`?p=&c=`).
- `BUILDER_PATH = "/package-builder"` (`lib/packageBuilder/catalog.ts`) is used
  to mint share links.
- `Invitation.tsx` already holds the "greeting before the ledger" concept for
  family share links, and the page budget allows one authored motion moment.
- `suppliers.ts` carries Alveena's character: slug `alveena`, women-only
  two-person crew, three-camera kit, Sialkot home, director portrait,
  showroom USPs, 25/70/100 terms, album note.
- `scripts/verify/package-builder.ts` pins the registry law (generic default,
  link-only client packages, no family itinerary on public surfaces).

## 1. Route: the builder moves under the profile

- New route `/talent/:slug/build`. `PackageBuilder.tsx` reads `slug`, resolves
  the supplier, and 404s (existing profile-not-found pattern) when the studio
  has no builder seed. No top-level `/package-builder` remains.
- The route is data-gated, not hardcoded: `Supplier` gains an optional
  `builder: { packageId: string }` field. Only seeded studios expose the
  route; future studios opt in by adding a seed, not by touching the router.
- Old address gets a 301 in `vercel.json` and a `<Navigate>` fallback to
  `/match`, the neutral date-first estimate entry. It never falls back to one
  studio's builder (user ruling): a generic address must not land on a
  specific studio's branded surface.
- Profile pages gain one entry point, in the same slot for every studio that
  has a seed: a "Build your plan" action next to the existing booking CTA.
  Studios without a seed render nothing there, so profile structure stays
  identical across the roster.
- Builder pages stay noindex (tool, not SEO surface). Run
  `npm run sitemap:generate` since routes changed.

The corridor-wedding package is retired this task. It is the over-indexing
offense named by the user: one event's cities, drive times and flat
commute-or-lodge quotes baked into package data, which blew the price up.
Live corridor links get re-minted as desk preseeds (section 4). The private,
unlisted, noindex mount stays for desk links only, now carrying preseeds
instead of a baked package.

## 2. Alveena's package seed

- New file `lib/packageBuilder/packages/alveena-wedding.ts`, a `PackageDef`
  authored from her published profile facts:
  - Days follow her functions: dholki and mayun optional, mehndi, nikah and
    rukhsati, walima. Segregated/mixed declarations per day, matching her
    women-only practice.
  - Home city Sialkot. Travel is parametric, never a baked itinerary: the
    family enters total distance in kilometres and ticks whether the crew
    stays over (section 4).
  - Crew rates follow the desk law of 2026-10-12: shooter charges are
    gender-equal, assistant charges are half the shooter charge by rule.
    Her two-person women-only crew is two shooters, the only shape she
    offers, so a covered day prices at twice the shooter charge.
  - Album row echoes her published album words (12x16, 30 pages, lay-flat,
    velvet hardback, gold foil names).
- Rate list rule: reuse only numbers already established on the site (desk
  rate card, her bio, her `fromRatePKR`). Every new figure (travel quotes,
  any Alveena-specific option price) needs the desk's number before it ships.
  Where a number is missing the row ships as "quoted on confirmation", never
  as an invented figure.
- Desk travel law, supplied by the user on 2026-10-12:
  - Transport: PKR 40 per kilometre, plus the vehicle and driver fee,
    PKR 8,000 on early booking and PKR 12,000 otherwise.
  - Lodging: PKR 5,000 per male room-night, PKR 10,000 per female
    room-night. A room holds at most 3 crew of one gender and rooming is
    never mixed: rooms = ceiling(crew of that gender / 3).
  - Crew charge law, same ruling: the builder's crew figures are studio
    charges, not direct pay. Shooters of either gender acquire at
    PKR 6,000 to 15,000 a day, assistants at PKR 3,000 to 6,000. Proposed
    charges, pending desk confirmation: shooter PKR 15,000 a day, either
    gender; assistant PKR 7,500 a day, half by rule, which keeps the
    charge above the worst-case acquisition of both ranges. This retires
    the old gendered 25,000 and 20,000 law; its verify pins get rewritten,
    never deleted.
- Registry gains the seed; the generic `standard-wedding` stays as the
  engine's development fixture and loses its public route with the move.

Path shape confirmed by user (`/talent/alveena/build`). Default: the drapes
play once per session; say the word to make them play on every load.

## 3. Builder UX: arrive priced, adjust in a few taps

Audit of the current flow (ritual mode, desktop). A family wanting the common
shape, three core functions plus a dholki, one highlight film, priority
delivery and one album, pays roughly 16 to 19 clicks: three "Tick all", two
to add and cover the dholki, one to open each of four drawers just to see
what they are declining, four in deliverables (open, highlight stepper twice,
priority), three to five in albums (open, stepper per unit), one more for
privacy, then Book. The quote begins empty, so every family hand-composes
the most common shape. The mode toggle ("Count the crew") puts a desk
question before a family question. Per-day chrome repeats fields most
families never touch: two time selects, a date field, the segregated/mixed
toggle, two crew steppers, a drone checkbox. On Alveena's page the crew
steppers and the gathering toggle are pure noise: her crew is fixed, two
women, segregated days always.

Redesign rules, all data-driven flavour on the shared engine, not a fork:

1. **Arrive priced.** The seed defines default coverage: the three core
   functions arrive covered at her standard shape with standard times. A
   real estimate is on screen from first paint; the family adjusts away
   from it. Which rows pre-tick is desk-approved data on the package, never
   an invented claim.
2. **Functions as chips.** One "Your functions" row: Dholki, Mayun, Mehndi,
   Nikah and Rukhsati, Baraat, Walima. Core three pre-on. Tapping a chip
   adds or removes a whole day with its standard moments, standard times
   and her crew. Add, date, tick-all and times collapse into one tap.
3. **Fixed crew, declared once.** Flavour flags `segregatedOnly` and
   `fixedCrew: { women: 2 }` remove the men column, the gathering toggle
   and the per-day steppers. One line states the fact: "Alveena's two-woman
   crew covers each day." An optional third shooter stays as one
   coverage-level stepper.
4. **Drawers become sections on desktop.** At 1024px and up nothing folds:
   Your functions, Travel, Coverage and keepsakes, Privacy flow as one page
   beside the live rail. Discovery clicks drop to zero. Mobile keeps
   folding, each day collapsed to a summary line with an "Adjust" action;
   the sticky total bar already carries the CTA.
5. **Chips, not steppers, for small counts.** Albums (0 to 3) and highlight
   films (0 to 4) render as count chips: one tap per unit.
6. **Quiet by default.** Per-day date and time controls live behind
   "Adjust this day"; until touched the day shows its standard shift as
   text. Optional days stay "date to confirm" with no field rendered.
7. **No mode toggle on the studio surface.** `quickMode: false` on her
   flavour. The crew-count workflow stays in the engine for the private
   desk mount.
8. **Parametric travel, no flat alternatives.** The route strip and its
   Option A / Option B quotes die with the corridor package. Travel is two
   fields that ride beside the crew controls: total distance in kilometres
   and a "crew stays over" tick. Quote lines derive from the desk's
   per-kilometre and per-night rates, so the price scales with the family's
   reality instead of carrying one event's fixed quote. Drive-time overtime
   and the seasonal advisory retire with the alternatives.

Result: the same family lands priced (0), adds a dholki (1), adds a
highlight film (1), counts an album (1), books (1): about five interactions
where 16 to 19 stood, and none of them open a hidden drawer.

```ts
/** Optional flavour on PackageDef; generic package ships without it,
 *  so existing verify pins keep their law. */
interface BuilderFlavor {
  /** Ritual keys covered on arrival. */
  precovered?: string[];
  segregatedOnly?: boolean;
  fixedCrew?: { women: number };
  quickMode?: boolean; // default true
  /** Desktop sections, in order; mobile folds these. */
  sections?: ("days" | "travel" | "coverage" | "privacy")[];
}
```

Doctrine checks: Operate, density 5, MOTION 2. Sections are flowing page
structure, not cards; chip and section transitions are opacity under 150ms;
`aria-live` totals, focus handling and MobileQuote's dialog pattern stay as
built; every chip and Adjust control keeps hover, focus-visible, disabled
and loading states.

## 4. Event-agnostic engine and the desk preseed

The engine's own law already says it (`packages/types.ts`): a package is
data the desk supplies, and the engine never names a client, city or date.
The corridor package broke that spirit with its baked route and fixed
quotes; this task enforces the law.

- Packages carry only a studio's rate list and its function vocabulary.
  Event specifics (functions chosen, dates, times, crew shape, kilometres,
  lodging) live in builder state alone, never in package data.
- State model: `travel` (an alternative id) becomes `travelKm: number |
  null` and `travelLodging: boolean`. The state codec (`code.ts`) gains the
  two fields so a share link carries them. Pricing derives the travel lines
  from the desk rates; nights ticked with lodging default to covered days
  minus one, shown on the line so the family sees the arithmetic:
  - `transport = 40 * km + vehicleDriverFee`, the fee 8,000 on early
    booking and 12,000 otherwise. Working rule: "early" is the same T-14
    cutoff the priority option already locks by, pending desk confirmation.
  - `lodging = nights * rooms`, `rooms = ceil(male / 3) + ceil(female / 3)`,
    male room-night 5,000, female room-night 10,000, never mixed. Alveena's
    two-woman crew is one room at 10,000 a night; the ceiling math makes a
    4-person male crew two rooms, automatically.
  - The fee is modelled as one vehicle with its driver for the whole
    booking. Per-day or per-vehicle variants need the desk's word.
- The desk preseed flow, the exact way the desk fits a family to the
  builder without touching data, and the keynote talking point:
  1. Open the studio's builder (`/talent/alveena/build` today).
  2. Set the family's functions, dates, crew shape, kilometres, lodging.
  3. "Copy link to this quote" mints a `?p=&c=` link scoped to the package.
  4. Send it over WhatsApp. The family opens to the Invitation greeting,
     sees the desk's estimate already priced, and edits freely from there.
- The desk never edits package data to fit an event. If a figure is
  missing, the row says "quoted on confirmation" until the desk supplies
  the number.

## 5. The overture: drapes, then the studio

One authored motion moment for the whole page, spent on the entry sequence.
Everything after is feedback.

- New `components/packageBuilder/Overture.tsx`, rendered as an overlay above
  the already-mounted builder (the page is interactive underneath; the
  overture never gates data, and a visible Skip sits in the corner from the
  first frame).
- Beat 1, Dignitas: a deep-ink stage with two drape panels meeting at centre.
  The DIGNITAS classical serif wordmark with the diamond motif sits centred
  across both panels, gold on ink. The panels part outward
  (`translateX`, `--ease-drawer`, about 900ms) and the overlay lifts.
- Beat 2, the studio: beneath the drapes the page is already composed with
  the studio's identity; the reveal staggers it in (portrait, name, city,
  women-only crew line, her signature sentence), about 600ms, settling with
  focus moving to the h1.
- Order is the product story: Dignitas secures the frame, the studio fills
  it. The managed-booking trust reads before the studio's character shows.
- Rules honoured: transform and opacity only; `prefers-reduced-motion` gets
  an opacity crossfade with no movement and no lost feedback; nothing loops
  or parallaxes; total sequence under 2.2s; once per session via
  `sessionStorage`; the logo asset is used as-is (gold gradients live only
  inside it; never mirrored).
- The family share-link Invitation keeps its own quiet greeting and shows
  instead of the overture when a share code is present.

## 6. Studio skin on the builder

- The `pb-*` token set (`--pb-ink`, `--pb-paper`, `--pb-rule`, `--pb-stone`)
  is themed per studio from its character preset in `suppliers.ts` (a small
  typed `tone` union, muted tinted neutrals). Gold stays the only accent and
  the only CTA colour everywhere.
- Header becomes studio-voiced: her portrait, name, city, crew fact, and one
  signature line above the existing h1. Owner flourish uses only published
  facts (President of the Women's Wing, three-camera kit) with no invented
  numbers or titles.
- The booking CTA label stays "Book through Dignitas", the only label for
  that intent on the page.

## 7. Copy law

- No em or en dashes in any visible string. No banned words. Short
  declarative sentences in the product's own nouns (studio, function, date,
  scope, deposit, final quote).
- English only: the path is not added to `URDU_READY`, so under `/ur` it
  renders English, noindexed, with the existing notice. Urdu follow-up is a
  separate task after native review.

## 8. Files touched

- `src/App.tsx` (route move, redirect)
- `src/pages/PackageBuilder.tsx` (slug param, seed resolution, skin, overture,
  flavour-aware sections)
- `src/components/packageBuilder/Overture.tsx` (new)
- `src/components/packageBuilder/DayBlock.tsx`, `OptionsSections.tsx`,
  `controls.tsx` (flavour-aware day rows, coverage section, count chips),
  `TravelParams.tsx` (new; `TravelChoice.tsx` and the route strip retired)
- `src/lib/packageBuilder/packages/types.ts` (parametric travel model:
  `travelKm`, `travelLodging`, two desk rates on `Rates`;
  `TravelPlan`/`TravelAlternative`/`RouteGeometry` retired)
- `src/lib/packageBuilder/state.ts` (travel fields, flavour defaults),
  `pricing.ts` (travel lines derive from kilometres and nights; flavour
  only pre-ticks), `code.ts` (codec carries the two travel fields)
- `src/lib/packageBuilder/packages/alveena-wedding.ts` (new, with flavour)
- `src/lib/packageBuilder/packages/corridor-wedding.ts` (retired)
- `src/lib/packageBuilder/packages/index.ts`, `catalog.ts` (registry, path helper)
- `src/data/suppliers.ts` (optional `builder` seed field, `tone` preset)
- `src/pages/TalentProfile.tsx` (data-gated entry action)
- `vercel.json` (301 to `/match`), `scripts/verify/package-builder.ts` (pins
  rewritten to the new law, never deleted)
- `sitemap` regeneration output

## Verification

1. `npx.cmd tsc --noEmit -p tsconfig.app.json`
2. `npm.cmd run verify:all` (builder pins rewritten for the new path law)
3. `npm.cmd run build`, plus `npm.cmd run sitemap:generate`
4. One batched round at 360, 390 and 1280px: overture plays and skips,
   builder arrives priced with her default coverage, chips add and remove
   whole days, fixed-crew line replaces per-day steppers, kilometres and
   the lodging tick move the travel lines live, share links mint and decode
   with travel fields on the new path, old URL redirects to `/match`,
   profile entry shows only on seeded studios.
5. Taste pre-flight on the touched surfaces, then a copy self-audit of every
   visible string.
