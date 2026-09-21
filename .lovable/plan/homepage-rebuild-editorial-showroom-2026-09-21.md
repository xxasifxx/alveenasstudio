# Homepage rebuild: editorial showroom

The site reads like a template because the copy is long. Long copy needs boxes, boxes need grids, grids repeat. The copy gets cut to one headline and one sentence per section, and the layout becomes an editorial showroom.

## Look

- Palette: warm ivory `#FAF9F7`, deep ink `#1C1917`, bronze `#8A6A2F` accent, sand `#EFECE6` for rules and dividers. No gold gradients.
- Type: editorial serif headlines (Newsreader, Cormorant Garamond fallback), Barlow for body. Playfair retired.
- One accent only. Bronze carries links and the single primary action.
- Detail text lives in drawers that link out to `/trust`, `/cancellation`, `/privacy`, `/about`. No policy essays on the homepage.
- Internal reference codes — "G7/R-11", "§1.4", "§2.2", "§3.2" — stripped from every visible label. They mean nothing to a visitor.

## Four beats

**1. Hero showroom entry**
Full-bleed ceremony photograph, natural light. Eyebrow "Photo Studio Network · Accredited Studios". Headline: Pakistan's independent wedding studios, backed by central production guarantees. One sentence beneath. Primary button "Brief the Desk" to `/match`; secondary "Explore Featured Studios" smooth-scrolls to beat 2. A compact area filter and a WhatsApp link sit under the buttons.

**2. Featured studio suites**
Three studios, each owning a full-width row, three columns:
- Left — wordmark, accreditation badge, lead director portrait, base city, one-sentence style note, link to the studio profile.
- Middle — studio-set terms: lead attendance policy, crew options, deliverables, deposit retainer and timeline rules, starting rate, escrow note. Button: check dates on WhatsApp.
- Right — a photograph of the studio's real physical album cover, captioned "Tap to open sample album".

Tapping the cover expands the row to full viewport width and flips the cover open in 3D (`perspective: 1400px`, `rotateY(-180deg)`), then slides horizontally through four to six double-page spreads. A bottom bar holds spread indicators, arrows, the WhatsApp action and close. Escape and arrow keys work; reduced-motion users get a plain cross-fade.

**3. The commercial ledger**
Three numbered lines, claim visible, detail in a drawer:
1. Equipment stability and reliable crews — published rate floors fund gear maintenance and skilled teams.
2. Two-stage deposit ladder — lock the date early, adjust coverage and upgrades up to T-14.
3. Central escrow and master vault — deposits held by the desk; camera files backed up within 24–48 hours.

**4. Intake and directory search**
Two doors side by side: a button straight into the filterable directory, and an inline WhatsApp brief bar (city, event type, studio) that composes the message and hands off.

## Chrome

Navbar stops trying to be a navbar, a modal and a footer at once: wordmark left, four links centre (Studios by City, Visual Archive, Pricing Guide, Trust & Escrow), "Brief the Desk" right. The mobile panel mirrors exactly those items plus WhatsApp — no separate policy block, no longer duplicate labels. Footer trimmed to three columns and a legal bar.

## Album content

The three featured studios and their spreads come from a typed entry in the supplier registry — album cover photo, spread images, captions. Where a studio has no album photographed yet, the cover slot shows its strongest portfolio frame and the open action is hidden rather than faked.

## Technical notes

- Tokens in `src/index.css` and `tailwind.config.ts`; Newsreader and Barlow loaded, Playfair removed. All colour through semantic tokens.
- New: `HeroShowroom.tsx`, `StudioSuite.tsx`, `AlbumViewer.tsx` (3D open plus spread slider), `LedgerItem.tsx`, `IntakeBar.tsx`.
- `Index.tsx` rebuilt to the four beats; `ScrollAwareNavbar.tsx` and `SiteFooter.tsx` simplified.
- Featured-studio fields added to `src/data/suppliers.ts`; no change to matcher logic, `packageOptions.ts`, `keywordGraph.ts` or desk config.
- WhatsApp composition reuses `src/lib/whatsapp.ts`.
- After the rebuild: `scripts/validate-landings.mjs` and `scripts/seo-audit.ts` to confirm routing and indexing still hold.

## Order of work

1. Tokens, fonts, shared editorial components.
2. Hero and ledger.
3. Studio suites and the 3D album viewer.
4. Intake bar.
5. Navbar and footer.
6. Validation, then the same treatment outward to `/talent`, `/work`, `/match`, `/trust` and the city pages in a following pass.

## Open items

- Photographs of the real physical album covers and spreads for the three featured studios.
- Which three studios lead the showroom.
