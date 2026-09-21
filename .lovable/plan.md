# Homepage: real albums, restored authority, deeper hierarchy

Three problems, one plan. The albums are not built like albums. The network's own founding story is missing from the front page. And the page still reads flatter than it should.

---

## 1. The album is rebuilt as a real album

Today every photo is dropped onto a page and two pages are stuck side by side. That is why Alveena's spreads came out ultrawide: her nine photographs are already finished, designed collage sheets — each one is a whole open spread — and the viewer was gluing two of them together.

The album gets two kinds of spread, and it can tell them apart:

**Finished sheets.** A pre-composed collage (Alveena's nine) is one spread. It is shown whole, at its own shape, never paired, never cropped, never stretched. Nothing is placed next to it.

**Loose photographs.** Everything else is arranged the way an album designer would: one ceremony per spread, a large frame anchoring one side, smaller frames stepped against it, a little breathing paper, deliberately off-centre. Three set compositions, chosen by how many photographs the ceremony has and whether they are tall or wide:

```text
 3 photos            4 photos            2 photos
+---------+-------+ +--------+--------+ +-----------+-----+
|         |       | |        |   |    | |           |     |
|  hero   +-------+ |  hero  +---+----+ |   hero    |     |
|         |       | |        |   |    | |           |     |
+---------+-------+ +--------+---+----+ +-----------+-----+
```

The tall photographs (most of the loose set) go to the anchor slot; the wide ones fill the stepped slots. Slots are filled by shape, so no face gets cut in half and no frame gets squeezed.

**The paper itself.** A spread is a landscape sheet at album proportions — two pages of a 12×16 book, so roughly three wide to two tall. Warm paper, a soft shadow down the centre fold, faint page edges stacked behind, and the paper sized to the space available instead of a fixed height. A finished panoramic sheet keeps its own 3:1 shape inside that paper.

**Reading it.** Opens inside the studio's own row, full width, with the row brought to the top of the screen. Pinch, double-tap and scroll-wheel zoom stay, and zoom now works against the paper so a detail is readable at any size. Page turns by tap on either edge, swipe, or arrow keys. One compact bar above: studio, ceremony, position. One line below: binding note and a WhatsApp date check. Nothing else under it.

On a phone, a spread is still a spread — the whole sheet, fitted to the screen, zoomable — not one photo at a time.

---

## 2. The institution comes back to the front page

The network's name and origin are wrong or missing in several places. Correct name everywhere: **All Sialkot Photography and Movie Association**. Alveena Asif is **President, Women's Wing**, and the network was founded through that office.

- A provenance line on the homepage, between the hero and the featured studios: who founded this, under which association, and that accreditation is held there — one sentence, not a section.
- Her studio row and profile carry the office plainly.
- Fix the name in the supplier record, the association registry, the Sialkot city page, the guild joining page and the privacy page.

---

## 3. Hierarchy, and the parts still reading as a template

- **Studio rows.** Name and portrait dominate; the facts list recedes to a quiet ledger; the rate sits as the one strong figure in the middle column; booking terms drop to footnote weight. The album cover on the right reads as a physical object on a dark ground, not a picture in a box.
- **Separation.** Each studio owns its band outright — alternating ground, generous air between rows, no shared card frame — so they are never read as a set of three.
- **Protections.** The numbered list stays plain: a crew always turns up, spare cameras, delivery date in writing, the price agreed, female crews and nothing posted, deposit held until delivery. Lead item larger; the rest quieter.
- **Hero.** Keep the brief as the main action. Cut the headline block down so the first screen breathes on a phone.
- No counts of studios, no province, no fixed list of cities anywhere on the page.

---

## Technical notes

- `src/data/suppliers.ts`: `AlbumSpread` gains a kind — `sheet` (finished composite, rendered whole) or `frames` (loose photographs, auto-composed). Alveena's nine 1600×533 collages become `sheet` spreads grouped by ceremony; Rana's and Sobia's stay `frames`. A small helper reads each image's shape to pick the composition.
- `src/components/home/AlbumViewer.tsx`: rewritten around a spread renderer instead of a left/right pager — paper container at album proportions, fold and page-edge treatment, composition layouts, zoom transform applied to the paper.
- `src/components/home/StudioSuite.tsx`: hierarchy and cover treatment; inline expansion and scroll behaviour unchanged.
- `src/components/home/HeroShowroom.tsx`, `src/pages/Index.tsx`: hero density, provenance line.
- Name corrections in `src/data/associationSets.ts`, `src/pages/cities/SialkotWedding.tsx`, `src/pages/JoinGuild.tsx`, `src/pages/Privacy.tsx`.
- Verified in the browser at phone, tablet and wide widths, with a finished-sheet album and a loose-photo album both opened.

## Not in this plan

- Retiring `/work` and the directory rebuild at `/talent` — separate pass.
- Any new photography or fabricated album covers.
