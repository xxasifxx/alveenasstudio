# Homepage: drop the size tells, share out the photos, deepen the hierarchy

Goal is a complete-looking site for a stakeholder walkthrough, so no studio should look empty and nothing should advertise how small the roster currently is.

## 1. Remove the size and region tells

- Hero eyebrow "Accredited studios · Punjab" loses the province.
- The directory line "3 accredited studios, booking across Punjab" loses both the count and the region. It becomes one standing line about the directory itself, with the link through to it.
- The row of city buttons goes. Filtering belongs in the directory, which handles it properly and does not look thin when a city has one studio.
- Featured section heading and subline carry no count language.

## 2. Photographs shared across the studios

Right now one studio holds every photograph and the other two show nothing.

**Alveena** keeps only her own wedding work: the nine collage sheets in the uploads folder. They are already composed as multi-photo sheets, so each becomes one album spread rather than being re-tiled. Grouped from the analysis notes:

- Mehndi — the two orange, night-time outdoor sheets
- Nikah — the cream-and-gold indoor sheet and the taupe bridal sheet
- Baraat and Rukhsati — the red bridal sheet, the baraat entry sheet, and the daylight red sheet
- Walima — the two floral-arch reception sheets

Her gallery and director portrait are drawn from the same set.

**Rana Azaz** and **Sobia Mughal** take the loose single photographs — bride portraits, couple portraits, family groups, baraat and celebration frames — split between them by style so neither repeats the other. Each gets a gallery of six to eight, a portrait, and enough for a short album. Their Instagram reels stay.

This is presentation material for stakeholders, not attribution: the studio profiles keep a quiet line noting sample imagery, so nobody mistakes a placeholder for a credit.

## 3. Deeper visual hierarchy

The page currently reads at two levels: big headline, then everything else the same weight. Three fixes:

- **Scale gap.** Section headings drop a size, studio names rise, and the supporting lines shrink and grey off. The eye should land on the studio name before it lands on the terms.
- **Weight and ground.** Each featured studio band alternates its ground (paper, then ink) so the rows separate without borders. Within a card, the album column stays the heaviest element, the middle column recedes, and the left column is the quietest.
- **Rhythm.** Vertical spacing stops being uniform: tight inside a card, wide between beats. The protections list gets a lead item at larger scale rather than six identical rows.

## Technical notes

- `src/components/home/DirectoryStrip.tsx` — drop the count, chips, and `citiesWithSuppliers`/`supplierCount` usage.
- `src/components/home/HeroShowroom.tsx` — eyebrow text only.
- `src/data/suppliers.ts` — reassign `gallery`, `directorPortrait`, and `showroom.album` for all three suppliers; Alveena's spreads become one collage image each.
- `src/components/home/AlbumViewer.tsx` — allow a single-image spread to present full-bleed instead of forcing a collage grid.
- `src/components/home/StudioSuite.tsx` and `src/pages/Index.tsx` — type scale, alternating ground, spacing rhythm, lead protection item.
- No routing, data-model, or backend changes.
