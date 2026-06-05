# Hero CTA Simplification + Portfolio Teaser

## Problem
Analytics show visitors spend ~1 minute on `/` but rarely click. The hero has two competing buttons (Portfolio + Book) and no visual proof of the work before the Package Builder appears. People want to *see* before they commit.

## Solution
1. **Slim the hero's CTA row** to one primary action.
2. **Insert a compact portfolio teaser strip** directly below the hero so visitors get instant visual proof.
3. **Follow the strip with one focused CTA** ("Book Your Session" → WhatsApp).
4. Leave the rest of the hero (service cards, contact row) untouched as requested.

## Changes

### 1. `src/components/Hero.tsx`
- Replace the two-button row with a **single** primary CTA: "Book Your Session" (WhatsApp). Demote "View Portfolio" to a small underlined text link beneath it ("or browse recent work ↓") that smooth-scrolls to the new teaser section.
- Keep the service highlight cards and contact info block as-is.

### 2. New `src/components/HeroPortfolioTeaser.tsx`
- A tight horizontal strip of **6 hand-picked images** from `/public/lovable-uploads/` (bride, mehndi, baraat, couple, family, nikah).
- Layout: responsive grid — 2 cols on mobile, 3 on tablet, 6 on desktop. Square aspect, subtle gold border, hover lift.
- Section id: `portfolio-teaser` (target for the hero text link).
- Below the grid: one bold centered CTA button "Book Your Session →" (same WhatsApp link as hero), plus a small "See full portfolio on Instagram" link.
- Styling uses existing baroque-gold tokens (`border-yellow-400/20`, `gold-text-gradient`, `font-playfair`) — no new colors.

### 3. `src/pages/Index.tsx`
- Mount `<HeroPortfolioTeaser />` immediately after `<Hero />`, before `<ClientTypeRail />`.

## Visual structure
```text
┌──────────────────────────┐
│ HERO                     │
│  headline                │
│  subtitle                │
│  [ Book Your Session ]   │  ← single primary CTA
│  or browse recent work ↓ │  ← small text link
│  service cards (kept)    │
│  contact row (kept)      │
└──────────────────────────┘
┌──────────────────────────┐
│ PORTFOLIO TEASER (new)   │
│  [img][img][img][img][img][img]
│  [ Book Your Session → ] │  ← second focused CTA
│  see more on Instagram   │
└──────────────────────────┘
│ ClientTypeRail …          │
│ City quick-links …        │
│ PackageBuilder …          │
```

## Out of scope
- No changes to Package Builder, ClientTypeRail, city links, or footer.
- No new analytics events (can be added in a follow-up if you want click-through tracking on the new CTA).
- No design-system token changes.
