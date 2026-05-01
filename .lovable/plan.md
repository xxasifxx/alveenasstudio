## The problem

The Package Builder (which is the actual lead capture on the home page) is built naively. The four downstream steps — **tier**, **days**, **add‑ons**, and the **contact form** — are completely independent of the **event type** the user picked. That produces nonsense combinations:

- Pick **Anniversary** → still offered "5 Days · Grand Celebration" and "Mehndi, Nikah & Walima" copy.
- Pick **Nikkah** → can choose Platinum + 5 days + Drone + Bridal Preparation. A nikkah is a single ceremony.
- Pick **Engagement** → "Bridal Preparation Coverage" is shown as if it were a wedding day.
- Default **3 days** is preselected before the user ever picks an event, and the day card #3 is hard-labelled "Mehndi, Nikah & Walima" as the "Recommended" option for *everything*.
- "Bronze · Most Popular" is ring-highlighted as the default for every event, even though business data shows Weddings average ₨186K (Silver/Gold) and Anniversaries average ₨35K (Bronze).
- Switching event mid-flow (Wedding → Anniversary) silently keeps Platinum, 5 days, and all wedding-only add-ons. The estimate quietly recomputes against an event the user no longer wants.
- `EnhancedContactSection`'s event dropdown lists Wedding/Engagement/Nikkah/Anniversary, but `SmartLeadCapture` exposes 6 categories (religious, cultural, commercial…) that the package builder has no pricing for — leading to broken estimates if those forms ever feed into it.

## The fix

Make event type the **single source of truth** for what's shown next, and reset any selections that no longer apply when the event changes.

### 1. Event-driven config (single source of truth)

Add a small config map in `PackageBuilder.tsx` keyed by event type:

```text
Wedding     → days: [1,2,3,4,5], default 3, recommended 3, default tier Silver
              addons: Drone, Same-day Highlights, Premium Album,
                      Extended Family Portraits, Bridal Preparation
Engagement  → days: [1],          default 1, recommended 1, default tier Bronze
              addons: Same-day Highlights, Premium Album,
                      Extended Family Portraits
Nikkah      → days: [1],          default 1, recommended 1, default tier Bronze
              addons: Same-day Highlights, Premium Album,
                      Extended Family Portraits
Anniversary → days: [1],          default 1, recommended 1, default tier Bronze
              addons: Premium Album, Extended Family Portraits
```

Each day option also gets event-specific copy so we stop showing "Mehndi, Nikah & Walima" to anniversary clients. Wedding keeps the multi-day journey cards; the others just show "Single Day Coverage" with relevant description.

### 2. Reset state when event changes

`handleEventSelect` becomes:

- set the new event
- reset `selectedTier` to the event's default
- reset `selectedDays` to the event's default
- filter `selectedServices` to only those allowed for the new event
- recompute "Most Popular" ring on the tier card based on the event's default tier

This is the core of the fix — no stale wedding selections survive an event change.

### 3. Conditional rendering

- Days section: only render the day cards listed in the event's config. For non-wedding events that's a single card, so we can collapse the "Choose Your Celebration Journey" section into a one-line confirmation ("Single day coverage") and skip the grid entirely.
- Add-ons section: only render add-ons in the event's whitelist; "Bridal Preparation" is gone for everything except Wedding.
- Tier "Most Popular" badge moves dynamically based on event default.

### 4. Align downstream forms

- `EnhancedContactSection` event-type `<select>` reads the same 4 event types from the shared config (no more drift).
- When the contact form is opened from a package selection, the event type is locked (read-only) so the user can't change it to something incompatible with the package they're about to send.
- `SmartLeadCapture`'s 6 marketing categories stay for non-package contexts but are mapped down to the 4 priced events before any estimate logic runs (or routed to a "general inquiry" path with no estimate).

### 5. Guardrails

- The "Get My Package Estimate" CTA stays disabled until event + tier are both chosen (today it relies on `selectedTier` rendering, but a defensive check on the calculator is cheap).
- Add a tiny `console.warn` (dev only) if `calculateEstimate` is ever called with an event type that has no multiplier — surfaces drift if someone adds a new event later.

## Files to touch

- `src/components/PackageBuilder.tsx` — config map, event-driven days/addons/tier defaults, reset-on-event-change, conditional rendering.
- `src/components/EnhancedContactSection.tsx` — share event list, lock event when package is preselected.
- `src/components/SmartLeadCapture.tsx` — map marketing categories → priced events before estimate handoff (only relevant if/when this form feeds the package flow).

No new dependencies. No data model change. Pure UX/logic cleanup.

## What the user will notice

- Picking Anniversary no longer shows a 5-day wedding journey or Bridal Prep.
- Switching from Wedding to Nikkah resets days/tier/add-ons instead of carrying over Platinum + drone.
- "Most Popular" tier matches the event's actual booking average.
- The contact form's event type matches what they built — no more mismatches between the package they configured and the inquiry that gets sent.
