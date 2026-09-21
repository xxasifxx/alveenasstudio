# Complete the studio album interaction

## Required studio row

Keep the structure already specified:

```text
| logo + key studio facts | USPs, special requirements + base rates | album cover |
```

The cover belongs to that studio row. The album must not become a detached modal, a generic viewer, or a separate box elsewhere on the page.

## Opening the album

- Clicking the cover expands that same studio row in place.
- The left and middle columns collapse completely.
- The album takes the full available row width.
- As soon as expansion starts, move the viewport to the top of the expanded row so the viewer is immediately visible.
- Do not leave the user at the old scroll position below the album.
- Do not render an extra ceremony-link strip below the visible area.

## Album layout

- Start with the physical Indian album cover, then open into a large two-page spread.
- Show one ceremony per spread, using its collage pages without cropping the pre-composed sheets.
- Put previous and next controls on the left and right edges of the spread.
- Show only the current ceremony name, page position, and close control around the album.
- Keep the spread and essential controls within the current viewport height; no navigation should require scrolling.
- Use a restrained page-turn transition, with a reduced-motion fallback.

## Closing and changing studios

- Closing collapses the album back into its original three-column studio row.
- Restore the viewport to that studio's album cover, not to an arbitrary page position.
- Only one studio album may be open at a time.
- Opening another studio closes the current album before expanding the new row.

## Phone behavior

- Preserve the same in-place relationship to the studio row: opening the cover expands the row and directs the viewport to it.
- Use the full screen width and available screen height, but do not create a disconnected overlay.
- Keep close and page-turn controls fixed within the visible album area.
- Support swipe between spreads as an additional control, not as the only control.

## Verification

Test the complete interaction at 390×600 and desktop:

1. Scroll to a studio and open its cover.
2. Confirm the viewport lands at the expanded row.
3. Confirm facts and terms are gone and the spread owns the full row.
4. Confirm all navigation is visible without scrolling.
5. Turn through every ceremony.
6. Close and confirm the cover returns in the same row and the viewport remains correctly positioned.
7. Repeat with another studio and confirm no previous album remains open.

## Technical scope

- `src/components/home/StudioSuite.tsx`: row-owned expansion, refs, viewport movement, collapse/restore behavior.
- `src/components/home/AlbumViewer.tsx`: full-row spread, edge controls, compact status, page turns, swipe.
- `src/pages/Index.tsx`: coordinate the single open studio state so two albums cannot remain open.
- No modal portal, no detached full-screen overlay, no ceremony button list, no backend or data changes.
