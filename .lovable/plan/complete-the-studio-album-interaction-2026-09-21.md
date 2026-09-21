# Complete the studio album interaction

## Required studio row

Keep the structure already specified:

```text
| logo + key studio facts | USPs, special requirements + base rates | album cover |
```

The cover belongs to that studio row. The album must not become a detached modal or a separate box elsewhere on the page.

## Opening the album

- Clicking the cover expands that same studio row in place.
- The left and middle columns collapse completely.
- The album takes the full available row width.
- The viewport moves to the top of the expanded row as it opens, so the album is immediately in view.
- No ceremony-link strip stacked below the fold.

## The spread is a wide album, not a storybook page

- Each spread is landscape: two pages side by side across the full row, roughly 2:1, with a visible centre gutter and page edges.
- The whole spread fits the screen height at rest. Nothing oversized, nothing cut off.
- One ceremony per spread. Existing pre-composed collage sheets are re-laid as left and right pages of one wide spread rather than shown as single tall sheets.
- Where a ceremony has loose photos, they are composed into a wide asymmetric collage across both pages: one dominant frame, supporting frames, uneven margins — printed-album rhythm, not a uniform grid.

## Storybook feel

- Paper stock: warm off-white page with a soft inner shadow at the gutter and a subtle edge shadow so pages read as physical.
- Turning a page lifts and sweeps from the outer edge with the gutter shading following it; cross-fade for reduced motion.
- Ceremony name and short note set as a small printed caption on the page itself, not as interface text floating nearby.
- Cover opens into the first spread as one continuous motion.

## Zoom

- Pinch to zoom on touch, up to about 3x, with two-finger pan while zoomed.
- Double-tap or double-click zooms to the point touched, again to reset.
- Scroll-wheel with modifier zooms on desktop.
- Page turns are suspended while zoomed; a reset control returns to the fitted spread.

## Controls

- Previous and next sit on the left and right edges of the spread.
- A single close control, plus the current ceremony and page position, in one compact bar.
- Everything reachable without scrolling.

## Closing and switching studios

- Closing collapses the album back into the three-column row and returns the viewport to that studio's cover.
- Only one studio album open at a time; opening another closes the first.

## Phone

- The row still owns the album; the expanded row fills the screen width and available height.
- Landscape spread is preserved; the phone fits it to width and zoom/pan covers the detail.
- Swipe turns pages when not zoomed.

## Verification

At 390x600 and desktop: open a cover, confirm the viewport lands on the expanded row, the spread is wide and fully visible, pinch and double-tap zoom work, page turns feel like paper, close restores the cover, and opening another studio closes the first.

## Technical scope

- `src/components/home/StudioSuite.tsx`: row-owned expansion, refs, scroll-into-view and restore.
- `src/components/home/AlbumViewer.tsx`: wide two-page spread geometry, paper treatment, page-turn motion, zoom/pan via pointer events, edge controls.
- `src/pages/Index.tsx`: single-open-album coordination.
- `src/data/suppliers.ts`: regroup spread images into left/right page pairs per ceremony where needed.
- No new dependencies, no backend, no routing changes.
