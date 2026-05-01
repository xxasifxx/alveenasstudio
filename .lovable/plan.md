# Fix the Package Builder matrix so URL intent controls the flow

You're right: the issue is not simply that the first builder page has too many options. The deeper bug is that the quote matrix is blind to the URL/path descriptor. A visitor on `/family-photographer-lahore`, `/maternity-photographer-lahore`, or `/real-estate-photography-islamabad` should not be asked to re-declare the entire business category from scratch.

## Goal

Turn the Package Builder from a generic global chooser into a contextual estimator whose available path is derived from the landing-page intent:

```text
URL / descriptor intent
→ client type / city / event / modifier
→ package matrix constraints
→ builder starts at the first unresolved decision
→ contact form receives the same resolved context
```

## What to build

### 1. Add a contextual builder input model

Update `PackageBuilder` to accept a `context` prop, for example:

```ts
interface PackageBuilderContext {
  clientType?: ClientTypeId;
  cityId?: CityId;
  eventId?: string;
  modifierId?: IntentModifierId;
  sourcePath?: string;
}
```

The builder will no longer infer intent from `audience` strings. `audience` can remain for legacy copy, but the decision tree must use the new structured context.

### 2. Filter the event matrix by client type

When `context.clientType` is present:

- `wedding` shows only wedding + ceremony events.
- `family` shows only family events.
- `property` shows only property/hospitality events.
- `brand` shows only brand/commercial-shoot events.
- `event` shows only institutional/event coverage events.

This uses the existing `getEventsForClientType(clientType)` from `keywordGraph.ts`, so the Package Builder and SEO keyword graph share the same taxonomy.

### 3. Skip the event screen when the URL already specifies an event

If `context.eventId` exists and resolves to a valid allowed event, initialize the builder with that event and start at `tier`, not `event`.

Examples:

```text
/maternity-photographer-lahore
→ eventId = maternity
→ builder opens at: Choose your Maternity package tier

/affordable-nikkah-photographer-islamabad
→ eventId = nikkah, modifierId = affordable
→ builder opens at: Choose your Nikkah package tier

/real-estate-photography-islamabad
→ eventId = real-estate or clientType = property
→ builder opens at tier if exact event known; otherwise shows only property choices
```

### 4. Collapse the first screen when only a small persona set remains

For pages with only `clientType` but no exact event, the first builder panel should not be the giant global matrix.

Instead:

- Show only the filtered persona events.
- Use a compact title like `What kind of family session?`, `What kind of property shoot?`, etc.
- No unrelated categories appear.
- If filtered event count is 1, auto-select it and start at `tier`.

### 5. Carry URL modifiers into package defaults

Use route modifiers to bias sensible defaults:

- `affordable` → default tier should be the lowest allowed tier, usually Bronze.
- `luxury` / `best` → default tier should be the highest sensible allowed tier, usually Gold/Platinum depending on event.
- `drone` → preselect `Drone Coverage` if the event allows it.
- `same-day` → preselect `Same-day Highlights` or `Same-day Edit Delivery` if allowed.
- `ladies-only` / `halal-friendly` do not change price matrix directly, but should remain in contact-form initial values.

This means a URL like `/drone-real-estate-photography-islamabad` lands in a package flow that already reflects drone intent instead of burying drone as a later add-on.

### 6. Pass context from every landing type

Update all builder placements:

- `LongTailLanding.tsx`
  - Use the descriptor directly: `clientTypeId`, `cityId`, `eventId`, `modifierId`, `slug`.
  - Insert contextual PackageBuilder before the contact form if it is not already present.
  - Pass selected package into `EnhancedContactSection`.

- `CityLandingPage.tsx`
  - Convert `service` to a real `clientType` as already started.
  - Add a preferred event when obvious:
    - Wedding city pages → `wedding-full`
    - Family city pages → `family-portraits`
    - Real Estate city page → `real-estate`
  - Start the builder at tier for those city pages rather than a persona chooser.

- `PillarHub.tsx`
  - Pass `{ clientType: clientTypeId }`.
  - Builder first screen shows only that pillar's event choices.

- `Index.tsx`
  - Keep homepage behavior broad, but make it intentionally broad: either no context or `{ clientType: 'wedding' }` depending on whether we want the homepage to remain wedding-first.
  - Since the homepage SEO is wedding-first, use `{ clientType: 'wedding' }` so the homepage builder also stops showing irrelevant commercial/family/property options first.

### 7. Synchronize builder context with the contact form

When the builder has a contextual event/city/modifier, contact form `initialValues` should receive the same mapped values. The current mapping exists in `LongTailLanding.tsx`; it should be extracted into a reusable helper so both builder and contact form agree.

Create in `src/lib/landingContext.ts`:

- `mapLandingDescriptorToFormInitialValues(descriptor)`
- `mapClientTypeToPackageEvents(clientType)`
- `resolvePackageBuilderContext(...)`
- `deriveModifierDefaults(...)`

This avoids hidden, duplicated mapping tables.

### 8. Upgrade validation script to catch this exact bug

Update `scripts/validate-landings.mjs` so it verifies not only zod/contact-field labels, but also Package Builder context:

For every descriptor:

- `clientTypeId` maps to at least one package event.
- `eventId`, if present, exists in the package matrix.
- `eventId` belongs to the descriptor's `clientTypeId` allowed events.
- modifier defaults only preselect add-ons/tier values valid for that event.
- any exact-event landing would start at `tier`, not at the global event selector.

This prevents future regressions where URLs index correctly but the estimator ignores intent.

## Files to edit

- `src/components/PackageBuilder.tsx`
  - Add structured context prop.
  - Filter matrix by client type.
  - Initialize event/tier/days/add-ons from URL intent.
  - Start at the first unresolved step.
  - Render compact contextual event chooser instead of global matrix.

- `src/lib/landingContext.ts`
  - New shared helper layer for descriptor → builder/contact context.

- `src/pages/LongTailLanding.tsx`
  - Add contextual PackageBuilder above contact form.
  - Use shared initial-value helper.

- `src/components/CityLandingPage.tsx`
  - Pass client type + preferred event into builder.

- `src/components/PillarHub.tsx`
  - Pass client type context into builder.

- `src/pages/Index.tsx`
  - Make homepage builder wedding-first instead of global-everything-first.

- `scripts/validate-landings.mjs`
  - Add matrix-context validation so URL intent and package matrix cannot drift.

## Expected result

The first builder screen is no longer a generic catalog. It becomes route-aware:

```text
/family-photographer-lahore
→ Family Portraits selected or only family session choices shown
→ tier/duration/add-ons next

/maternity-photographer-lahore
→ Maternity selected
→ tier is first decision

/drone-real-estate-photography-islamabad
→ Real Estate selected
→ Drone Coverage preselected
→ tier is first decision

/
→ wedding-first builder, not commercial/property/family soup
```

This restores the actual strategy: long-tail page intent should reduce cognitive load and make the estimator feel like it already understands why the visitor arrived.