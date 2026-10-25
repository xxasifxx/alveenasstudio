# Dignitas design doctrine

Design law for every UI task on this project. Precedence: the user's latest instruction, then AGENTS.md, then this file. Installed skills (impeccable first) are workflow and reference; where any skill conflicts with AGENTS.md or this file, they lose. Read this file before editing any UI surface.

## 1. Visual floor: confident minimalist luxury

**Restraint does the work: space, one accent, real type, real images.** When torn between refined and committed, commit.

**Colour**

- Gold is the one accent: CTAs, focus rings, the diamond motif. Never body text. No gradient text; gold gradients appear only inside the logo asset.
- Neutrals come from the logo palette; muted tinted neutrals only. No pure #000 or #fff. Cream-paper backgrounds stay banned as a default.
- Contrast: 4.5:1 for body, 3:1 for large text. Check every CTA, form field, placeholder and anything set over a photo (use a scrim).

**Shape and depth**

- One radius scale, written down in the token plan.
- Shadows only where elevation means something. Shadows must have offset and blur, and be tinted.
- Never use: hard offset shadows, decorative glass, neon glow, coloured side borders over 1px.

**Layout**

- Grid over flex math. Use `min-h-[100dvh]`, never `h-screen`.
- Leave more space above a heading than below it.
- Every multi-column block declares its `<768px` collapse.
- Never use: nested cards; same-size icon+heading+text card grids as page structure; three equal feature cards; the hero-metric template; split-header (big headline left, small paragraph right); more than 2 zigzag sections in a row; the same layout family twice on one page; a modal where inline UI would do.
- Hero: at most 4 text elements; headline of 2 lines or fewer; subtext of 20 words or fewer; CTA visible without scrolling; top padding at most `pt-24`.
- Nav: one line on desktop, 72px or less.
- The specification preview must be a real, working mini-component.

**Labels and decoration (banned)**

Eyebrows or kickers above headings; section numbers (01 / 02); "Step 1 / Stage 1" labels; decorative status dots; pills over images; scroll cues; version stamps; locale or weather strips; decorative hairline grids; div-built fake screenshots.

**States**

- Every interactive element has hover, focus-visible, active, disabled and loading states.
- Every data view has empty and error states.
- Loading uses skeletons that match the final layout.
- Tap targets are 44px or larger. Labels sit above inputs; never use a placeholder as the label.
- Theme the browser surfaces: `::selection`, `caret-color`, `accent-color`, scrollbar, focus ring, underline offset; `tabular-nums` on prices and dates.

**Copy**

- No em or en dashes in any user-visible string in EN or UR. Use a period, comma, colon or parentheses instead; ranges use a hyphen. Fix existing ones in any file you touch. Code comments are exempt.
- Banned words and patterns: "Elevate", "Seamless", "Unleash", "Next-gen", "Game-changer", "Delve", "Revolutionize", "Quietly trusted by", poetic section labels.
- No placeholder names; use realistic Pakistani names and studio names.
- No invented numbers, ratings or counts presented as real.
- No emoji, and no unicode symbols used as icons.
- One label per intent across the page: every booking CTA reads "Book through Dignitas".
- CTA labels are 3 words or fewer where possible, and never wrap on desktop.

## 2. Type, Urdu and RTL

**Roles**

- One display serif that echoes the DIGNITAS classical capitals; Newsreader and Cormorant Garamond are the current candidates. One text sans; Atkinson Hyperlegible is the current candidate. Noto Nastaliq Urdu for Urdu. No other families. The final choice is made in the token plan.
- Fraunces and Instrument Serif are banned. Dignitas is heritage luxury; the wordmark is classical serif capitals.
- One theme, locked site-wide, chosen by use scene in the token plan. Dark mode is not required.

**Loading**

- Self-host as woff2 with `font-display: swap`; load only the weights actually used; metric-compatible fallbacks so the swap does not shift layout; remove the Google Fonts `<link>` once self-hosted.

**Scale**

- Body at least 16px (Urdu body at least 18px). Measure 65-75ch.
- Display at most 6rem; tracking no tighter than -0.04em.
- Italic display type with descenders needs `leading-[1.1]` or more.
- Never block zoom.

**Urdu**

- Line-height 2 or more for body and 1.9 for headings (as already set in `index.css`).
- Never letter-spacing, `uppercase`, tracking utilities, italic or faux-bold on Urdu; strip these with `:lang(ur)` overrides wherever an English style carries them.
- Urdu headings use Nastaliq, not the Latin serif.
- The register is conversational, as enforced by `verify:urdu`.

**RTL**

- Logical properties only: `ms-/me-/ps-/pe-`, `start/end`, `text-start`.
- Mirror directional icons (arrows, chevrons) under `[dir=rtl]`. Do not mirror the logo, media controls or numerals.
- Test every changed surface at `/ur` at 360px, where Nastaliq is tall and wide.

## 3. Imagery

**Source**

- No real client or portfolio photos until the user confirms privacy clearance for each set. Until then, stock or AI-generated images only, from a written brief per studio (`r9` briefs).
- Never present a generated image as a studio's real work. Gallery captions say "Sample style", not a client name, venue or date.
- No picsum, Unsplash hotlinks or random URLs.

**Dress and subject (non-negotiable)**

- Conservative Pakistani wedding dress: covered shoulders and arms, full-length garments, dupatta worn or draped. Men in sherwani, shalwar kameez or suits.
- Functions shown truthfully: mehndi (yellow/green, floral), baraat (red/maroon, gold work), nikah (restrained, white/pastel), walima (pastels, jewel tones).
- No revealing styling, no Western bridal gowns as defaults, no alcohol, no Indian-coded props or sindoor.
- Prefer hands, details, décor, venues, silhouettes and groups over close bridal portraits.
- Women-only team studios show women behind the camera.

**Delivery**

- AVIF with WebP fallback, via `<picture>`; explicit `width`/`height` or `aspect-ratio` on every image (CLS).
- One LCP image per page: preloaded, `fetchpriority="high"`, never lazy. Everything below the fold is `loading="lazy"` and `decoding="async"`.
- Responsive `srcset` at 480 / 960 / 1600 widths.
- Alt text in EN and UR through `copy({ en, ur })`; decorative images use `alt=""`.
- Text over photos always gets a scrim and passes 4.5:1. No pills, badges or labels on images.

## 4. Motion

**Budget:** one authored motion moment per page (e.g. the spec preview transition or the directory filter result). Everything else is feedback, not spectacle. If an animation has no job, the first remedy is deleting it.

**Frequency**

- Keyboard actions, typing, filters toggled repeatedly, tab switches: no animation, or opacity only under 150ms.
- Occasional (menus, dialogs, drawers): short and functional.
- Rare (first view of the landing, booking confirmation): the one place for an authored moment.

**Easing and duration** (define once as CSS variables, reuse everywhere)

- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for entering and most UI.
- `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` for on-screen movement.
- `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` for sheets and drawers.
- Never `ease-in` for UI. Never `linear` except for progress and spinners.
- Press 100-160ms; tooltip 125-200ms; dropdown 150-250ms; modal and drawer 200-500ms. UI motion stays under 300ms. Exits are faster than entrances.

**Transforms**

- Never animate from `scale(0)`. Enter from `scale(0.95)` plus opacity.
- Buttons get `scale(0.97)` on `:active`.
- Popovers and dropdowns scale from their trigger (`transform-origin`), not the centre. Modals stay centred.
- Stagger lists 30-80ms per item, capped so the whole list settles under 400ms.

**Performance**

- Animate only `transform`, `opacity`, and `clip-path`. Never `transition: all`; never animate width, height, top, left, margin or box-shadow.
- In framer-motion, prefer full `transform` strings over `x`/`y`/`scale` shorthands for anything that must stay on the compositor; prefer CSS transitions for simple state changes.
- No `window.addEventListener('scroll')`. Use `useInView` (`once: true, margin: "-100px"`) or IntersectionObserver.
- Animations must be interruptible: a reversed hover or a re-opened menu continues from its current state.

**Accessibility**

- `prefers-reduced-motion`: replace movement with opacity, do not remove feedback entirely.
- Hover effects only under `@media (hover: hover) and (pointer: fine)`.
- Nothing auto-plays, loops or parallaxes behind reading content.

## 5. Studio character system

Each studio must feel like itself while the site still feels like Dignitas. Character comes from a **fixed preset vocabulary** stored per studio in `suppliers.ts`, never from free-form styling in components.

**Preset fields (typed unions, not strings)**

- `tone`: one of a small set of tinted neutrals (e.g. ivory, slate, rosewood, jade, ink) used for the cover background and card wash. Tones are muted; gold remains the only accent and the only CTA colour.
- `coverLayout`: one of 3-4 cover compositions (e.g. full-bleed, offset frame, diptych, centred portrait). Neighbouring cards in a grid must not share a layout.
- `headingStyle`: display serif upright, display serif italic, or sans small-caps. Urdu always uses Nastaliq regardless.
- `signature`: one sentence in the studio's voice, EN and UR, 14 words or fewer, no superlatives.
- `functions`: which of mehndi, baraat, nikah, walima, corporate, other the studio covers. Drives filters and galleries.
- `womenOnlyTeam`: boolean. Drives the filter and is shown in the trust row only when true.

**Cards (directory)**

- Show, in this order: cover image, studio name, signature, city and functions, trust row, then "Book through Dignitas".
- Trust row: only verified facts (Dignitas-managed booking, deposit secured, women-only team when true). No invented badges.
- Ratings and reviews: omit counts until the user names a source; never fabricate.

**Profiles**

- Cover in the studio's `coverLayout` and `tone`; galleries grouped by function; reviews; direct contacts as plain text or links; one primary CTA, "Book through Dignitas", repeated only as the same label.
- Profile pages vary in character, not in structure: section order, nav and CTA placement stay identical across studios.

## 6. Performance and finish

- Targets on a mid-range Android over 4G: LCP under 2.5s, INP under 200ms, CLS under 0.1.
- Route-level code splitting with `React.lazy`; no new dependency over 30KB gzipped without approval.
- One z-index scale in a constants file or Tailwind theme (base, dropdown, sticky, overlay, modal, toast). No arbitrary `z-[999]`.

## 7. Surface dials

- Marketing pages (landing, pricing, partnerships): VARIANCE 6 / MOTION 3 / DENSITY 3.
- Directory, booking and Join flows: 4 / 2 / 5.
- The dials steer the layout, motion and density choices above; never raise them to justify decoration.

## 8. Pre-flight before finishing a UI task

- Walk the touched surfaces against this file: banned templates, labels and decoration; state coverage; contrast; hero and nav limits.
- Copy self-audit of every visible string in EN and UR: dashes, banned words, one label per intent, `tabular-nums` on prices and dates. Mark new Urdu strings for native review in the reply.
- **Done means:** the keynote path works on a 360px phone and a 1280px projector, in EN and at `/ur`; the gate chain passes; the pre-flight is clean; and the reply lists anything still imperfect.
