# Make the site easier to read for people with weak vision

## What changes
- Body text switches to **Atkinson Hyperlegible**, a typeface designed for low-vision readers (distinct letter shapes, open counters, no confusable I/l/1).
- Headlines keep the editorial serif but move to a heavier weight (500–600) and never go thin. If they still read poorly, they switch to Atkinson Hyperlegible Bold too.
- Decorative script fonts (Ballet, Dancing Script, Allura) are removed from every page they still appear on (nav, about, services and a few older sections).
- Minimum text size: 16px for body, 13px for small labels. The 72 places using 9–11px text and the tiny uppercase tracked labels are raised.
- Line height 1.6 for body text; letter-spacing on uppercase labels reduced so words hold together.
- Faded text (grey-400/500, 50–70% white on dark) is darkened or brightened to meet WCAG AA contrast (4.5:1).

## Technical details
- `index.html`: replace the Barlow font load with Atkinson Hyperlegible 400/700; drop unused script fonts.
- `tailwind.config.ts`: point `barlow`/`manrope` aliases at Atkinson Hyperlegible; point `ballet`/`script` aliases at the same face so legacy usages degrade safely; bump the base font size.
- `src/index.css`: body 16px / 1.6; headings weight 500+; remove script-font classes (lines ~460–500).
- Sweep `*.tsx`: `text-[9px|10px|11px]` → `text-[13px]`, `text-xs` → `text-sm` where it is reading text, `font-light` removed, `tracking-[0.3em+]` → `tracking-[0.15em]`, low-contrast colour tokens raised.
- Verify with Playwright screenshots of home, a studio profile, an open album, join page and terms at desktop and phone, and check no layout overflow.
