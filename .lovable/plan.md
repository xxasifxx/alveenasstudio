You're right — the previous pass wired the prop in, but several entry points still feed the builder weak or wrong context, and a couple of behaviors don't match what was claimed. Here is what's actually broken and how to fix it.

## Real shortcuts found

1. **Homepage (`src/pages/Index.tsx`)** hard-codes `clientType: 'wedding'`. The homepage is multi-pillar — this silently hides family / property / brand / event cards from anyone landing on `/`. It must NOT pass a `clientType`, so the full event grid is shown.

2. **CityLandingPage (`src/components/CityLandingPage.tsx`)** does not pass `modifierId` (only `clientType`, `cityId`, `eventId`). Pages like `/luxury-wedding-photographer-lahore` therefore don't pre-bias the Gold tier or drone add-on the way long-tail pages do.

3. **PillarHub (`src/components/PillarHub.tsx`)** passes only `clientType` — fine for the hub root, but it ignores `eventId`/`modifier` even when the underlying `ct` descriptor exposes a canonical landing event. Acceptable as-is for pure pillar hubs, but we should at least set `sourcePath` to the actual route, not `ct.path` (which is the pillar root, not the current URL).

4. **`PackageBuilder.handleSelectEvent`** has dead code: `setStep(onlyOneDuration ? 'tier' : 'tier')` — both branches are the same. After picking an event we should jump to `tier` if multi-tier, otherwise straight to `duration` or `addons`, mirroring `resolveBuilderSeed`'s logic.

5. **Locked-context back-nav**: `goBack` blocks stepping back to `event`, but the **summary chip** for the event is still rendered as a `<button>` with a pencil icon when `lockedToContext`. The pencil is hidden but the click is only no-op'd silently. Make it a non-interactive chip (no button, no cursor-pointer) when locked so the affordance matches reality.

6. **Validator gap**: the script checks pre-resolution when `d.eventId` is present, but does not assert that descriptors **without** an `eventId` (pillar/city-only pages) still produce a non-empty filtered grid AND start on `'event'`. Add that case so we don't regress into "no events visible" silently.

7. **`audience` prop is now redundant on contextual pages** — `audienceMessage` already prefers `context.clientType`. Leave the prop for the legacy persona strings (alveena-referral, doctor-families) but stop passing `audience={ct.id}` / `audience={clientType}` from contextual entry points where it just duplicates what context already says. Minor, but it was claimed "replaces ad-hoc audience strings" and that's not actually true at the call sites.

## Changes

### `src/pages/Index.tsx`
- Remove `clientType: 'wedding'` from the `context` prop. Pass only `{ sourcePath: '/' }` so the homepage builder shows all pillars' events grouped by category.

### `src/components/CityLandingPage.tsx`
- Accept `modifierId` from the route resolver (already on the descriptor used to render the page) and forward it into `context`.
- Forward into `EnhancedContactSection` via `descriptorToFormInitialValues` instead of recomputing inline.

### `src/components/PillarHub.tsx`
- Set `sourcePath: location.pathname` (or the route prop already in scope) instead of `ct.path`.
- Drop redundant `audience={ct.id}`; let context drive the message.

### `src/components/PackageBuilder.tsx`
- Fix `handleSelectEvent`: compute the next step the same way `resolveBuilderSeed` does (multi-tier → `tier`; single tier + multi-duration → `duration`; else `addons`). Centralize in a `nextStepAfterEvent(event)` helper and reuse from the seed logic.
- When `lockedToContext`, render the event summary chip as a plain `<div>` (no button, no pencil, no hover state) so users don't see a fake affordance.
- Remove the now-unused `audience` defaulting where context covers the case; keep prop for backwards compat with explicit persona overrides only.

### `scripts/validate-landings.mjs`
- Add assertion: when `!d.eventId`, require `seed.initialStep === 'event'` AND `seed.allowedEvents.length >= 1`.
- Add assertion: every descriptor with `modifierId === 'luxury'` and a resolved event whose `allowedTiers` includes `Gold` must seed `initialTier === 'Gold'`. Same shape for `affordable` → cheapest, `drone` → `'Drone Coverage'` in `initialAddons` when allowed.
- Print a per-pillar breakdown of `(prefilled, pre-resolved-event, modifier-biased)` counts so regressions are obvious in CI logs.

### Acceptance
- `node scripts/validate-landings.mjs` exits 0 with the new assertions.
- Visiting `/` shows all four event categories in the picker.
- Visiting `/luxury-wedding-photographer-lahore` lands on the **tier** step with **Gold** highlighted.
- Visiting `/drone-wedding-photographer-islamabad` lands on the **tier** step and **Drone Coverage** is in the preselected add-ons.
- Visiting `/family-photographer-lahore` shows only family events (no wedding/property/brand/event cards) and the event-summary chip, once selected, is non-interactive.

No new files. Edits to: `src/pages/Index.tsx`, `src/components/CityLandingPage.tsx`, `src/components/PillarHub.tsx`, `src/components/PackageBuilder.tsx`, `scripts/validate-landings.mjs`.