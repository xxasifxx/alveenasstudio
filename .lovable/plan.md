# Drop the studio count and the region claim

Two things on the homepage still make the network look tiny and Punjab-only: a printed count of accredited studios, and a row of city buttons plus a "Punjab" label.

## What changes

**Hero eyebrow** — "Accredited studios · Punjab" becomes "Accredited studios" with no region attached. Nothing in the hero names a fixed geography.

**Directory strip** — the line currently reads "3 accredited studios, booking across Punjab." Remove both the number and the region. It becomes a single standing line about the directory itself, e.g. "Every accredited studio, searchable by city, ceremony and crew," with the link into the directory.

**City buttons** — remove the chip row entirely. Search and filtering belong in the directory, which already does it properly and does not embarrass itself when the roster is small or when a city has one studio. The strip keeps one clear action: open the directory.

**Featured section** — keep the earned spotlight framing, but nothing in the heading or copy implies a set number of studios. The section renders however many are flagged featured.

## Result

No number, no fixed city list, no province. The homepage reads the same whether there are three studios or three hundred, and the directory is the only place that counts anything.

## Technical notes

- `src/components/home/DirectoryStrip.tsx`: drop `supplierCount` and `citiesWithSuppliers` usage and the chip map; keep the section as a single line plus the directory link.
- `src/components/home/HeroShowroom.tsx`: eyebrow text only.
- `src/pages/Index.tsx`: check the featured-section heading and subline for any count language.
- No data or routing changes.
