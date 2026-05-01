I agree: the current builder is still structurally wrong. It should not reveal lower sections or auto-scroll. It should behave like a single in-place guided decision flow with explicit back/edit controls, and the available choices must be generated from a valid event matrix so impossible combinations cannot appear.

Plan:

1. Replace stacked scroll flow with a single active-step interface
- Remove the `scrollIntoView` effects and step refs from `PackageBuilder.tsx`.
- Show only one decision panel at a time inside the same card area:
  - Step 1: Event
  - Step 2: Package tier
  - Step 3: Duration / coverage details when relevant
  - Step 4: Add-ons when relevant
  - Step 5: Review / estimate
- Add clear Back and Start over controls.
- Add an always-visible compact summary row for completed choices, with “Edit” actions that jump back to that exact step.
- If the user edits an earlier answer, downstream selections will be cleared or reconciled according to the event matrix, not silently retained.

2. Model the builder as a finite-state logic puzzle
- Create a single source-of-truth configuration for valid event types and their valid follow-up choices.
- Each event will define:
  - Whether it is a standalone event or part of a wedding sequence.
  - Valid day/coverage options.
  - Valid tiers.
  - Valid add-ons.
  - Default/recommended choices.
  - Event-specific copy and price multiplier.
- The UI will render only choices allowed by the current state. No hidden stale values. No nonsensical leftovers.

3. Expand event taxonomy so “every truly possible event exists”
- Replace the four broad events with a fuller Pakistan wedding/family/event set, grouped so users can find the right thing without being overwhelmed:
  - Wedding sequence / multi-day: Full Wedding, Mehndi, Barat/Rukhsati, Walima, Nikah + Walima, Mehndi + Barat, Barat + Walima, Full 3-day Wedding, Extended 4–5 day Wedding.
  - Standalone ceremonies: Nikkah, Engagement, Dholki, Mayun, Bridal Shower, Reception/Walima-only.
  - Family / portrait: Family Portraits, Couple Shoot, Anniversary, Birthday, Maternity, Newborn/Aqiqah.
  - Commercial where relevant to the site: Real Estate / Property Shoot.
- Each event will have its own allowed duration pattern. For example:
  - Anniversary cannot show 3–5 wedding days.
  - Standalone Nikkah cannot show bridal prep unless explicitly allowed.
  - Real estate cannot show wedding albums or bridal prep.
  - Multi-day wedding combinations can show 2–5 day choices and wedding-specific add-ons.

4. Make changing choices sane
- Selecting an option advances the active step in place, not by scrolling.
- Clicking an already-completed choice summary lets the user edit it.
- Back returns to the previous step without losing earlier answers.
- Changing event recalculates the rest of the path:
  - Keep compatible selections only if still valid.
  - Clear incompatible selections.
  - Show the user they are choosing again rather than quietly mutating state.

5. Align contact form options with the same event matrix
- Update `EnhancedContactSection.tsx` so its event type dropdown uses the same valid event labels as the builder.
- When a package selection exists, keep the package details locked as a summary rather than allowing contradictory contact form values.
- If there is no package selection, the form should still only show valid event types from the shared matrix.

6. Technical implementation details
- Introduce typed constants in `PackageBuilder.tsx` or a small shared module such as `src/lib/packageOptions.ts` for:
  - event definitions
  - tiers
  - add-ons
  - pricing multipliers
  - validation helpers
- Add a `currentStep` state instead of using DOM position as the progress mechanism.
- Add helper functions like:
  - `getAllowedTiers(eventId)`
  - `getAllowedDurationOptions(eventId)`
  - `getAllowedAddons(eventId, tier)`
  - `sanitizeSelection(previousSelection, nextEventId)`
  - `canReview(selection)`
- Use `AnimatePresence` for in-place panel transitions, but avoid page scrolling.

7. Verification checklist
- Wedding events can show multi-day options; non-wedding events cannot.
- Standalone events never show impossible wedding-specific choices.
- Commercial/property shoots never show wedding/family add-ons.
- Changing the event from a complex wedding package to a simple event clears incompatible tier/duration/add-ons.
- Back/edit works without visual disorientation.
- The builder never renders multiple active decision components below each other.
- The final estimate cannot be generated unless the current state is valid.

Files to update:
- `src/components/PackageBuilder.tsx`
- `src/components/EnhancedContactSection.tsx`
- Optionally add `src/lib/packageOptions.ts` if extracting the shared event matrix keeps the logic cleaner.