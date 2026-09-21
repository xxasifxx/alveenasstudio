# Finish the album experience

Opening an album today drops you into a small panel that is not brought into view, with a row of ceremony buttons stacked under it. This fixes the whole open-album experience on phone and desktop.

## 1. Opening an album takes over the screen properly

- Phone: the album opens as a full-screen reader, page locked behind it, opening from the cover you tapped. A single close control sits top right, always visible.
- Desktop: the album expands across the full studio row as intended, and the page moves so the album sits at the top of your screen the moment it opens. No hunting for it.
- Closing returns you to the exact spot in the page you came from, with the album cover back in place.

## 2. The page is the hero, not the chrome

- The spread fills the available height instead of sitting in a fixed short box, so photographs are the largest thing on screen.
- Header shrinks to the studio name and a close button. The long "Mehndi · Nikah · Baraat · Walima" button row is removed.
- Navigation becomes: large left/right page-turn areas on the image itself, arrow keys, swipe on phone, and a slim progress line with the current ceremony name. No wrapping list of links.

## 3. Turning pages feels like paper

- Left/right turn with a short paper-lift motion rather than a hard swap; reduced-motion users get a cross-fade.
- The ceremony name and short note sit quietly under the page, not competing with it.
- First and last pages make it obvious you are at the start or end instead of silently doing nothing.

## 4. One clear exit

- A single action at the end of the album: check dates for that studio on WhatsApp.
- Escape, the close button, swipe-down on phone, and clicking outside the page on desktop all close the album.

## Technical notes

- Files: `src/components/home/AlbumViewer.tsx` (layout, navigation, gestures, motion), `src/components/home/StudioSuite.tsx` (open/close handling, scroll-into-view and scroll restore, mobile portal/body lock).
- Inline mode keeps the current `lg:col-span-12` collapse; the fix is scroll positioning via a ref on the row plus `scrollIntoView({ block: 'start' })` on open, and restoring the prior scroll offset on close.
- Mobile path renders through a portal at the document root so no ancestor stacking context can clip it or let the sticky header bleed through.
- Stage height becomes viewport-driven (`min-h-[100svh]` mobile, `min-h-[80vh]` inline desktop) instead of `h-[46vh]`; the thumbnail button row is replaced by a progress indicator.
- Swipe via pointer events, no new dependencies. No data or routing changes.

## Order of work

1. Viewer layout and navigation rewrite.
2. Scroll-into-view, scroll restore, and mobile portal.
3. Page-turn motion and gestures.
4. Screenshot pass at 390px and desktop, cover → open → last page → close.
