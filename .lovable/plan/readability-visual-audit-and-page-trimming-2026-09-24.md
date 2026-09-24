# Readability, visual audit and page trimming

## Audit findings (desktop 1280, phone 390)

| Page | Phone length | Words | Tiny text (<13px) | Main problem |
|---|---|---|---|---|
| Home | 10,900px | 956 | 44 | Fine structure, small labels |
| Studios | 14,200px | 965 | 88 | Tiny card labels throughout |
| About | 9,900px | 1,180 | 56 | 7 sections restate the pitch; stale lines ("Merchant of Record", "segregated account", "Hostage Footage", "guaranteed lead locks") |
| Trust | 12,100px | 1,512 | 21 | Longest page; repeats payment steps, refunds and privacy covered by Terms/Privacy |
| Pricing | 6,800px | 692 | 35 | Repeats milestones and family-council FAQ from Trust |
| Privacy | 9,300px | 1,219 | 18 | Three sections say the same privacy promise three ways |
| Overseas | 8,700px | 1,010 | 34 | Repeats payment and FAQ from Trust/Pricing |
| Partners | 10,800px | 1,178 | 57 | Four sales blocks before the form |
| Join | 8,800px | 914 | 9 | Acceptable after rebuild |
| Terms / Studio terms | 4,500px | ~700 | 3 | Good; keep as the single source for money rules |

Visual issues seen everywhere: Barlow at light weight in grey on ivory, 9–11px uppercase labels with very wide letter-spacing, faded text on dark heroes, pill badges with 12px text, and two stacked calls-to-action per section.

## What changes

### 1. Readable type
- Body text becomes **Atkinson Hyperlegible** (built for low-vision readers). Headlines keep the serif at weight 500+.
- Body 17px, line height 1.6. Nothing below 14px. Uppercase labels get normal-ish spacing.
- Grey and faded text darkened/brightened to pass WCAG AA contrast.
- Remove leftover script fonts (Ballet, Dancing Script, Allura).

### 2. One job per page, no repeats
Payment milestones, refunds and privacy live in Terms and Privacy. Other pages get one short line and a link.
- **About**: cut to 3 sections — who founded it, what the network does for families and studios, one call to action. Remove stale and theatrical lines.
- **Trust**: cut to 3 sections — what is protected, a 3-step payment summary linking to Terms, one call to action. Target about 40% of current length.
- **Pricing**: keep city rates and the estimator; drop the repeated milestones and family FAQ.
- **Privacy**: merge the three overlapping promise sections into one list.
- **Overseas**: keep remote-lead and currency sections; payment and FAQ become a link.
- **Partners**: merge four sales blocks into one, then the form.
- **Home / Studios**: type and label fixes only.
- One primary button per section; the WhatsApp link becomes a text link.

### 3. Verify
Screenshots of every page at desktop and phone before/after, word counts and page heights compared, tiny-text count should reach 0, banned-word validation and build pass.

## Technical details
- `index.html`: load Atkinson Hyperlegible 400/700, drop Barlow and script fonts.
- `tailwind.config.ts`: `barlow`/`manrope`/`ballet`/`script` aliases point to Atkinson Hyperlegible; raise `fontSize` scale floor.
- `src/index.css`: body size/line-height, heading weight, remove script classes, raise `--muted-foreground` contrast.
- Sweep `*.tsx`: `text-[9–11px]` → `text-sm`, `text-xs` on reading text → `text-sm`, remove `font-light`, `tracking-[0.3em+]` → `tracking-[0.12em]`, `text-background/50–70` → `/85`, `text-stone-400/500` → `text-stone-700`.
- Trim `About.tsx`, `Trust.tsx`, `Pricing.tsx`, `Privacy.tsx`, `Overseas.tsx`, `Partners.tsx`; move nothing new into Terms.
- Update `roadmap.md` with these tasks at build start.
