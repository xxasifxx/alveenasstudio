# Close the five audit gaps across the client funnel and /join-guild

Source: uploaded audit "Looking closely across the live screens". All copy in English and Urdu, conversational register, no banned terms. No backend work.

## 1. Dignitas Events bridge (client-facing)

Clients currently never learn the events arm exists.

- Add a slim bridge band on the homepage, after the protections section: one headline + one sentence pitching full event coordination (venues, decor, catering, hospitality) through Dignitas Events.
- CTA opens a WhatsApp brief to the desk ("Tell the desk about your event") using a new prefill in `src/lib/whatsapp.ts` — not a bare link, since dignitas-events.com is not live.
- Add the same line + CTA to the site footer (`SiteFooter.tsx`) so it appears on every page.
- Urdu translations for both.

## 2. Trade-form placeholder bug

`src/i18n/join.ts` line 158: the "Your work" placeholder asks caterers how long they've "shot".

- Give the vendor path its own experience label/placeholder: "Your work" → placeholder about capacity and inventory, e.g. "Guests you can cater for, marquee sizes, your stock and crew."
- Keep the photography wording for studio/operator paths. Urdu equivalent for both.

## 3. Membership figures and the physical audit

`/join-guild` mentions "Refundable bond" and "Zero net fee" with no numbers and no explanation of what the fee buys.

- State the figures plainly, keeping the two charges distinct:
  - **Registration bond: PKR 10,000, one-time, refundable.** It unwinds protection if an operator shows gross negligence or makes a large claim before surviving their first month.
  - **Annual fee: PKR 1,000–5,000 per month (annual fee split into monthly payments), rebated against successful bookings** — so an active studio's net fee tends to zero.
- Add one line on why the pot exists: at ~20 studios the bond and fee pool lets the network resolve a valued operator's significant early loss fast, without touching booking-fee collections. Frame it as the network standing behind its own — do not call it insurance.
- Add one membership item explaining the physical audit: a representative visits the studio, logs equipment serial numbers, verifies NADRA identity and receipts. Frame it as the barrier that keeps frauds out.
- Urdu translations.

## 4. Heritage Vault client pitch

The vault is only pitched to studios, never to families.

- Add one homepage section (or a protections-style ledger item) aimed at the book-early family: permanent vaulting of the event film and photos, plus digitization of old family tapes and DVDs — contrasted with a freelancer's 30-day Drive link, stated plainly without sneering.
- Link to `/trust` (or a vault anchor) for detail. Urdu translation.

## 5. Trade economics on the vendor path

Other trades see two value props and no numbers.

- Add a short "How money works for your trade" block to the vendor flow: secured milestones, a producer on the floor, mobilization advances for stock and materials — with the honest line that advance timing and the desk's share are set per trade at accreditation, confirmed in writing before the first booking.
- No invented percentages. Urdu translation.

## Technical notes

- Files touched: `src/pages/Index.tsx`, `src/components/SiteFooter.tsx`, `src/i18n/join.ts`, `src/pages/JoinGuild.tsx`, `src/lib/whatsapp.ts` (new prefill keys).
- All new copy goes through `copy({ en, ur })` so Urdu stays type-checked; `npm run verify:urdu` must pass.
- Homepage sections follow the existing one-headline-one-sentence discipline; no new routes, no backend.

## Verification

- `npx tsgo --noEmit`, `npm run verify:all`, `npm run build`.
- Playwright pass on `/`, `/join-guild` (all three paths), `/ur`, `/ur/join-guild` at desktop and mobile widths: bridge CTA opens WhatsApp with the event prefill, vendor form shows the new placeholder, membership figures and audit copy visible, vault section renders in both languages.
