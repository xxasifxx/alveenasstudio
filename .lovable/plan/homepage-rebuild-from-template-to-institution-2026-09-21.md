# Homepage rebuild: from template to institution

This plan covers every complaint raised, not just the album layout. Nothing is built until you approve.

## 1. Hero

- Cut copy to one headline plus one short line. Target under 260px of text block on a phone.
- Fix contrast: darker bronze-to-ink gradient scrim behind the text, plus a crop that keeps the bride's face and bright jewellery out from under the headline on narrow screens.
- Keep "Brief the desk" as the single primary action. Directory browse becomes a quiet text link. City picker moves out of the hero into the directory strip.

## 2. Featured studios = earned spotlight

- Featured slots are selected from the `/talent` directory, not hardcoded. Any number of studios, any number of cities; the homepage shows the current spotlight set and links to the full filterable directory.
- A visible "Featured this month" marker so studios understand placement is earned.
- City list is derived from the roster, not a fixed five.

## 3. Studio card layout

Wide screens, three columns in one row:

```text
| logo + key facts | USPs, requirements, base rates | album cover |
```

Clicking the album expands it inline to the full row width; the left and middle columns collapse away. Phones open the album full screen instead.

Card treatment: layered background panel with texture, distinct display type for the studio name, USP badges sitting on top of the middle column so they read instantly. No flat white boxes.

## 4. Real album, not a lightbox

- Embossed album cover in the traditional style, closed by default.
- Opens to two-page spreads, one ceremony per spread: Mehndi, Barat, Walima, and so on.
- Each spread is a collage of several photos, not a single image.
- Page-turn interaction with a paper-edge feel rather than a slideshow.
- Studios with no shot album show nothing at all; the grey "not photographed yet" placeholder is removed.

## 5. Why book through the desk

Replace the generic ledger with plain-language protections drawn from how the guild actually supports members and clients:

- A backup crew on call if someone cannot make the day.
- Spare cameras and lights held centrally, so a failure does not end the coverage.
- Delivery dates locked in writing, with the guild chasing edits.
- Price agreed up front; no extra charges for your own raw files.
- Female crews available on request, with strict privacy rules on set.
- Deposit sits with the desk until delivery.

Tone: calm and matter-of-fact. No disaster talk, no big words, no untranslated terms.

## 6. Structure and cleanup

- Retire `/work`. Photos and films live inside studio profiles and albums. Redirect `/work` to `/talent`.
- Remove the duplicated selectors in the bottom intake bar; keep one short brief line and WhatsApp.
- Fix the album modal layering so the sticky header stops bleeding through.

## 7. Character

- Heavier archival display type for headings, tighter body text, real dividers instead of card outlines.
- Paper and ink surface textures, asymmetric section rhythm, no eyebrow badges or evenly spaced icon grids.
- Section pacing alternates between full-bleed image and tight text, so the page does not read as a stack of identical blocks.

## Technical notes

- Files changed: `src/pages/Index.tsx`, `src/components/home/HeroShowroom.tsx`, `StudioSuite.tsx`, `AlbumViewer.tsx`, `LedgerItem.tsx`, `IntakeBar.tsx`, `src/data/suppliers.ts`, `src/index.css`, `src/App.tsx` (work redirect).
- `suppliers.ts` gains a `featured` flag and ceremony-grouped album spreads; `featuredStudios()` reads the flag instead of slicing the first three.
- Album spreads typed as `{ ceremony: string; images: string[] }[]`; collage layout chosen by image count.
- No backend, no new dependencies. Intake stays WhatsApp and email.

## Order of work

1. Data model and tokens (suppliers, featured flag, spreads, CSS textures/type scale).
2. Album viewer.
3. Studio card three-column layout with inline expansion.
4. Hero.
5. Protections section and intake bar.
6. `/work` retirement and layering fix.
7. Mobile and desktop screenshot pass.
