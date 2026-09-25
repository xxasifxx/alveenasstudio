# Site issues and redesign

The site's main job is intake for families and studios. This redesign fixes every audit failure and cuts the site back to that job.

## Issues found

### WCAG 2.1 AA failures
| # | Issue | Where | Criterion |
|---|---|---|---|
| 1 | No `lang` on `<html>` | All pages | 3.1.1 |
| 2 | Heading levels skip (2→4, 1→3) | /, /talent, /trust, /join-guild, /terms, /privacy | 1.3.1 |
| 3 | Nav text is the same colour as its ivory background (1.00:1) | /, /join-guild | 1.4.3 |
| 4 | Footer grey on ink (1.70:1) | Every page | 1.4.3 |
| 5 | Bronze on ink (3.44:1) used for small text | /terms, /talent | 1.4.3 |
| 6 | Bronze on bronze (1.39:1) and green on bronze (1.11:1) | /pricing cards | 1.4.3 |
| 7 | White text on white spans (1.00:1) | /trust, /privacy | 1.4.3 |
| 8 | Ink on near-black (1.92:1) | /about | 1.4.3 |
| 9 | Two selects have no label | /join-guild form | 4.1.2, 1.3.1 |
| 10 | Name, phone and city fields have no autocomplete | /match, /join-guild | 1.3.5 |
| 11 | No skip link and no single `<main>` landmark | All pages | 2.4.1, 1.3.1 |
| 12 | Focus rings missing on custom links and album controls | Home, album viewer | 2.4.7 |
| 13 | Album zoom and page-turn run with no reduced-motion option | Album viewer | 2.3.3 |
| 14 | Icon-only album and WhatsApp buttons may have no name | Album viewer, nav | 4.1.2 |

### Navigation and discovery
- Studios have no way into /join-guild from the header. The only link is in the footer.
- The header offers four client links. Two of them (Pricing and Trust) send people away from the brief.
- City pages exist for search traffic only but also show up in the footer. The homepage already picks studios by the visitor's location, so the footer city list is noise.
- Footer headings use insider words: "Standards", "The collective", "Completion guarantee".
- Every page ends with two calls to action, and some sections have them too.

### Content and structure
- Payment rules are written in Terms, Trust, Pricing, Overseas and the city pages. Each copy can drift from the others.
- Old files are still in the code: `Navbar.tsx` (gold and yellow), `NarrativeOverlay.tsx` (hard-coded white) and the unused layout components. They fight the ivory and ink design.
- Colours are set by hand in some places (`stone-*`, `green-*`, `yellow-*`) instead of the theme colours. This is what causes most of the contrast failures.
- Pages are still long: Trust is about 6,600px on a phone and Privacy about 7,400px.

## Redesign

### Site structure (intake first)
```text
Header:  Logo | Find a studio | For studios | [Brief the desk]
Home:    Studios near you -> Why book through the desk (6 items) -> Brief the desk
Studio:  Profile -> Album -> Reviews -> Book this studio
For studios (/join-guild): Pitch -> Two tracks -> Apply
Footer:  Find a studio, Brief the desk, For studios | Client terms, Studio terms, Privacy
```
- Pricing and Trust move out of the header. Each becomes one short section linked from the home page and the brief.
- City pages stay in the sitemap but come out of the footer.
- Each page has one main button. WhatsApp is a text link.

### Visual system
- Keep ivory, ink, bronze and sand with Newsreader and Atkinson Hyperlegible.
- Add two theme colours: a darker bronze (`--bronze-strong`) for small text on ivory, and a lighter bronze (`--bronze-on-ink`) for text on ink. Both must reach 4.5:1.
- Footer and dark sections use `--ink-foreground` at 85% or more. Grey on ink is no longer used.
- Pricing cards use ink text on sand, with bronze kept for borders only.
- Every page follows one heading order: one H1, then H2 for sections, then H3 for items.
- Focus is shown with a 2px bronze outline and a 2px offset on every clickable element.

### Content
- Payment and cancellation rules live only in Terms. Other pages carry one line and a link.
- Merge Trust into one home section plus a short page of about 3 sections.
- Rename footer items in plain words.

## Verification
- Re-run the WCAG script on every page: 0 contrast, heading, label, lang and name failures.
- Tab through the home page, an album, the brief and the join form using only the keyboard.
- Take phone (390) and desktop (1280) screenshots of each page and compare page lengths before and after.
- Run typecheck, landing validation, verify:all and the build.

## Technical details
- `index.html`: add `<html lang="en">`.
- `src/index.css`: add `--bronze-strong`, `--bronze-on-ink`, `--ink-foreground`; a global `:focus-visible` style; a `prefers-reduced-motion` block that turns off page-turn and zoom transitions; a `.skip-link` class.
- `tailwind.config.ts`: map the new colours.
- `App.tsx`: add a layout with a skip link and one `<main id="content">` around the routes. Remove `<main>` from individual pages.
- `ScrollAwareNavbar.tsx`: new link set, a "For studios" link, contrast fix, and an aria-label on the WhatsApp icon.
- `SiteFooter.tsx`: drop CIRCUITS, rename labels, and replace `text-stone-700` with the ink-foreground colour.
- Sweep `*.tsx` for `stone-*`, `green-*`, `yellow-*`, `text-white`, `bg-black` and replace them with theme colours.
- Fix heading levels in Index, Talent, Trust, JoinGuild, Terms and Privacy (including LedgerItem and StudioSuite).
- `JoinGuild.tsx` and `Match.tsx`: connect Radix Select triggers with `aria-labelledby` and add `autoComplete` values `name`, `tel`, `email` and `address-level2`.
- `AlbumViewer.tsx`: add aria-labels to icon buttons and a live region for "Page x of y".
- Delete the dead files `Navbar.tsx`, `NarrativeOverlay.tsx`, `components/layouts/*` and other unused components after checking nothing imports them.
- Trim Trust.tsx, Pricing.tsx, Overseas.tsx and LongTailLanding.tsx payment blocks down to a link to /terms.
- Add these tasks to `roadmap.md` at the start of the build.
