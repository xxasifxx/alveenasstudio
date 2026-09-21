# Fix the opened-album experience

I walked the homepage and opened albums on desktop (1440) and phone (390). The site itself reads well. The album, once opened, is where the choices fall down.

## What is wrong

1. **Dead paper.** The page shape is fixed (3:2 for loose frames), but the frames inside only fill part of it. A ceremony with one or three photos prints a large empty area of cream paper. On the phone this is extreme: four small photos huddled in the top-left of a sheet with a third of it blank.
2. **The fold cuts the picture.** A single wide photo is printed straight across the centre fold, so the seam runs down the middle of a bride's face. Real albums never place a single image across a gutter like that.
3. **Wide empty margins on desktop.** A square photo sits in the middle of a very wide sheet with big cream borders left and right. It reads as a mistake, not as design.
4. **The phone spread is tiny.** The whole album is about a third of the screen height, images the size of stamps, while the screen below it is empty. Nothing to look at.
5. **The opened album breaks its row.** It sits over the card and clips the "Featured · 01" label above it, so it looks like a panel dropped on the page rather than the row opening.
6. **Controls are invisible.** Page arrows are faint chevrons in narrow strips at the extreme edges, overlapping the paper on the phone. There is no visible hint that you can zoom, and the last page just leaves a dead arrow with no sign you have reached the end.
7. **Caption and footer compete.** The ceremony caption under the sheet is faint and low-contrast, while a long binding note and a WhatsApp button sit beneath, pulling attention off the photographs.

## What I will change

**Page shape follows content.** The sheet sizes itself to what is on it. A finished collage keeps its own proportions with a thin, even paper border. A spread of loose photos gets a page height derived from the chosen layout so the frames fill the paper edge to edge inside the margin — no blank quadrants.

**Respect the fold.** Layouts place frames on one side or the other of the centre. Nothing straddles the seam unless it is a full-bleed image made for it, and the fold shading is softened so it reads as a crease, not a line through the photo.

**One frame gets the whole page.** When a ceremony has a single photograph, it prints as a full plate filling the page, not a small picture floating in cream.

**Phone gets a real album.** The expanded row fills the screen width and most of its height. The spread is fitted to width, the page is taller than wide when needed, and layouts drop to one or two frames per page so each photo is large. Swipe stays the way to turn pages.

**Clean expansion.** The opened album stays inside the studio row with its own top and bottom edges visible and the label above it intact, and the viewport lands on the top of the row.

**Visible controls.** Round page-turn buttons that sit clear of the paper, dimmed at the first and last page with a short "end of album" state instead of a dead arrow. A small zoom hint on first open. The ceremony name, page count and close sit in one bar.

**Quieter chrome.** The caption prints on the paper in higher-contrast ink. The binding note shortens to one line and the WhatsApp button moves to the bar so the photographs own the space.

## Verification

Screenshots at 1440 and 390 for three studios each: open the cover, step through every spread, confirm no blank paper regions, no image split by the fold, a phone spread that fills the screen, working page turns to a clear end state, and zoom in and out returning to a fitted spread.

## Technical scope

- `src/lib/albumLayouts.ts`: layouts return an intrinsic page ratio and a side (left page / right page / full bleed) per slot; add narrow-viewport template sets of one to two frames.
- `src/components/home/AlbumViewer.tsx`: content-driven `aspectRatio`, gutter-safe placement, full-plate single frames, viewport-aware layout selection, redesigned edge controls and end state, caption and footer rework, zoom hint.
- `src/components/home/StudioSuite.tsx`: expanded-row bounds and scroll target so the row is not clipped.
- No new dependencies, no data or routing changes.
