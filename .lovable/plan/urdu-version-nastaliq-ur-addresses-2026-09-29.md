# Urdu version (Nastaliq, /ur/ addresses)

## Goal
Every page gets an Urdu twin at `/ur/...`, reached by a toggle in the navbar. Urdu reads like a Lahore studio owner talking to a client on WhatsApp: everyday words, English loanwords where Pakistanis actually use them (booking, package, album, shoot, editing, drone, advance). No Hindi vocabulary, no Persianized officialese.

## Voice rules (written down and enforced)
- Use: بکنگ، پیکج، البم، شوٹ، ایڈوانس، کیمرہ، سٹوڈیو، مہندی، بارات، ولیمہ، نکاح۔
- Avoid Hindi: vishesh, suvidha, samay, anubhav, sampark, dhanyavad (and Devanagari-derived spellings).
- Avoid stiff formal Urdu: برائے مہربانی رابطہ فرمائیں، بذریعہ، مذکورہ، ہٰذا۔ Prefer: ہم سے واٹس ایپ پر بات کریں۔
- Brand names, prices (Rs), city names in common spelling (لاہور، اسلام آباد، سیالکوٹ).
- A validation script fails the build if a banned word appears in Urdu copy.
- Every string I am unsure of is marked for your reviewer, and a review sheet (CSV: page, English, Urdu, flag) is exported for them.

## Rollout order
1. Foundation: language switch, right-to-left layout, Nastaliq font, `/ur/` routing, hreflang tags, Urdu sitemap entries.
2. Homepage + Package Builder.
3. Join guild (studio pitch).
4. City and event pages (templated, so 300+ pages come from one translated template plus translated city/event names).
5. Legal pages. Marked "Urdu for convenience; English version governs" until a lawyer checks them.

Talent profiles, reviews and album captions: names stay as-is; labels and captions translated.

## Technical details
- Font: Noto Nastaliq Urdu (Google Fonts), larger line-height (~2.2) for Urdu blocks; numbers stay Western digits.
- `LanguageProvider` reads the `/ur` prefix; `<html lang="ur" dir="rtl">` toggled on route change. Tailwind logical utilities (`ms-/me-/ps-/pe-`, `start/end`) replace left/right where layout mirrors; album page-turn direction stays left-to-right (photos, not text).
- Strings in typed dictionaries `src/i18n/en.ts` and `src/i18n/ur.ts`; TypeScript forces every English key to have an Urdu entry. Registries (cities, events, packages, legal sections) get `ur` fields beside existing English.
- Routes: each existing route mirrored under `/ur`. Helmet sets Urdu title/description/canonical and `hreflang` en/ur/x-default pairs. Sitemap generator emits both URLs.
- WhatsApp briefs sent to the desk stay in English so the desk reads them consistently; the client-facing preview text is Urdu.
- New checks added to `verify:all`: key parity, banned-word scan, no leftover English on `/ur` pages (Playwright), RTL overflow check at mobile and desktop.
- Glossary of approved terms saved to project memory.
