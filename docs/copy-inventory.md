# Copy Inventory — Photo Studio Network

**Purpose:** every user-facing string on the site, with its exact position, so copy can be improved string-by-string and mapped back to source. Written for an external copywriting tool/person.

**How to read this document:**

- **Position** = route → on-page section → element role (eyebrow / H1 / sub / label / button / caption / table cell / placeholder / error / aria). Order follows visual top-to-bottom page order.
- **`{{…}}`** marks dynamic interpolation (names, numbers, cities). The appendix maps each to its source module.
- **[condition]** rows render only when the condition holds (hidden states, errors, gated panels). These matter: real users hit them.
- **🔒 pinned** = operationally or legally pinned wording. Improve rhythm/grammar only if meaning survives verbatim — these carry money, SLA, and consent commitments (2-hour first-reply SLA, deposit-held-until-delivery, 25%/70% milestone protection pins, §1.4 cancellation ladder, consent-gated publishing).

**Guardrails for any rewrite:**

1. Brand voice: "the desk" (the human booking desk), "the network" (the supplier collective), "members"/"the guild" (suppliers). Keep these nouns.
2. Never promise money movement beyond record-only framing (no payment processing claims).
3. "Verified" claims must stay tied to the two badge tiers (Network-verified / Association-verified) exactly as described.
4. Quotes/testimonials are consent-gated — never reword into guarantees.
5. WhatsApp is the action channel: all CTAs must keep their send-a-brief semantics, not "book online".

---

## 1. Home — `/` (src/pages/Index.tsx)

### Hero (full-viewport, bridal photo background)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Hero | image alt | "Bride in red photographed by a Photo Studio Network member" | screen-reader/alt text |
| Hero | eyebrow (uppercase, yellow) | Photo Studio Network | |
| Hero | H1 | Verified photographers and filmmakers across Pakistan. | |
| Hero | sub-paragraph | One desk, real people — first reply within {{2}} hours during business hours. Book through the network and your deposit is held by us — released to your photographer only on delivery. | 🔒 SLA + deposit claims; {{2}} = `SLA_RESPONSE_WINDOW_HOURS` |
| Hero | primary CTA button | Get matched | → `/match` |
| Hero | secondary CTA button | Browse the network | → `/talent` |
| Hero | trust badge 1 | Verified suppliers | |
| Hero | trust badge 2 | Deposit held until delivery | 🔒 |
| Hero | trust badge 3 | Reply within {{2}}h in business hours | 🔒 |

### Directory preview (3 member cards)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Directory preview | eyebrow | The network | |
| Directory preview | H2 | Accredited photographers & filmmakers | |
| Directory preview | section link (top-right, desktop) | See the full network | → `/talent` |
| Directory preview | section link (below grid, mobile) | See the full network | → `/talent` |
| Card | H3 | {{supplier name}} | from `data/suppliers.ts` |
| Card | badge chip | {{badge label}} | `BADGE_LABELS` — "Network-verified" or "Association-verified — accreditation in progress" |
| Card | headline line | {{supplier headline}} | from `data/suppliers.ts` |
| Card | meta line | {{home city}} · {{craft 1}} · {{craft 2}} | `CRAFT_LABELS`, max 2 crafts |
| Card | image alt | "{{name}} — {{headline}}" | |

### Work preview (6 photos)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Work preview | eyebrow | Recent work | |
| Work preview | H2 | Credited, always | |
| Work preview | section link (desktop) | All work | → `/work` |
| Work preview | section link (mobile) | All work | → `/work` |
| Work tile | caption overlay | {{work title}} | from `data/work.ts` |

### How booking works (3 steps)

| Position | Element | Copy | Notes |
|---|---|---|---|
| How it works | eyebrow | How booking works | |
| How it works | H2 | A desk that answers, and holds your deposit. | |
| Step 1 card | H3 | Tell the desk | |
| Step 1 card | body | Two minutes on WhatsApp — your city, occasion and dates. A person reads every request. | |
| Step 2 card | H3 | Get matched | |
| Step 2 card | body | The desk replies within {{2}} hours during business hours with verified photographers who fit your occasion and city. | 🔒 |
| Step 3 card | H3 | Book with confidence | |
| Step 3 card | body | Your deposit is held by the network and released to your photographer only when the work is delivered. | 🔒 |
| Below steps | CTA button | Start — two minutes | → `/match` |

### City desks

| Position | Element | Copy | Notes |
|---|---|---|---|
| Cities | eyebrow | Where we work | |
| Cities | H2 | City desks | |
| City tile 1 | title + sub | Lahore / Wedding photographers in Lahore | → `/lahore-wedding-photographer` |
| City tile 2 | title + sub | Islamabad / Wedding photographers in Islamabad | → `/islamabad-wedding-photographer` |
| City tile 3 | title + sub | Rawalpindi / Wedding photographers in Rawalpindi | → `/rawalpindi-wedding-photographer` |
| Below grid | coverage line | The network works across Pakistan — Sialkot, Gujranwala, Faisalabad, Multan, Karachi and beyond. | |
| Below grid | inline CTA link | Start with your city → | → `/match` |

### Quote strip — [condition: renders only when consent + evidence are on file (G7/R-11)]

| Position | Element | Copy | Notes |
|---|---|---|---|
| Quotes | eyebrow | In their words | section hidden entirely if no publishable quotes |
| Quotes | H2 | Families who trusted the network. | |
| Quote card | quote text | “{{quote}}” | from `quoteRegistry` (publishable only) |
| Quote card | attribution | {{attribution}} | uppercase small-caps style |

### Founding note (dark section)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Founding | image alt | "Bridal portrait in traditional jewellery" | |
| Founding | eyebrow | The founding | |
| Founding | H2 | Founded with the Women's Wing of the All Sialkot Movie & Photographer Association. | |
| Founding | paragraph 1 | Many of the photographers families already trust are women working ladies-only occasions. The network gives them a desk that answers the phone, holds deposits honestly, and pays on delivery. | |
| Founding | paragraph 2 | Our founding member is Alveena Asif, President-designate of the Women's Wing. | |
| Founding | link CTA | Meet Alveena | → `/talent/alveena` |

### SEO (head, not visible on page)

- **Title:** `Photo Studio Network | Verified Photographers in Pakistan`
- **Description:** "Verified wedding photographers, filmmakers and portrait artists across Pakistan. One desk, real people, replies within {{2}} hours during business hours — deposit held until delivery."
- **Keywords:** "verified photographer Pakistan, wedding photographer Sialkot, ladies only photographer, photographer network Lahore Islamabad, book filmmaker Pakistan"

---

## 2. Global chrome — appears on every page

### Navbar (src/components/ScrollAwareNavbar.tsx) — fixed top bar; transparent over hero pages, solid when scrolled

| Position | Element | Copy | Notes |
|---|---|---|---|
| Left | wordmark | Photo Studio **Network** | "Network" in yellow; links `/` |
| Center-right (desktop) | nav link | Network | → `/talent` |
| Center-right (desktop) | nav link | Work | → `/work` |
| Center-right (desktop) | nav link | Join Guild | → `/join-guild` |
| Right (desktop) | CTA pill button | Book Now | → `/match` |
| Right (mobile) | menu toggle aria-label | Toggle menu | screen reader only |
| Mobile menu | nav links | Network · Work · Join Guild | same targets |
| Mobile menu | CTA button | Book Now | → `/match` |
| Mobile menu | WhatsApp line | WhatsApp the desk · {{+92 327 532 4081}} | opens WhatsApp with pre-filled message: "Hello — I have a question about the Photo Studio Network." |

### Footer (src/components/SiteFooter.tsx) — minimal two-line footer

| Position | Element | Copy | Notes |
|---|---|---|---|
| Line 1 left | wordmark | Photo Studio **Network** | links `/` |
| Line 1 center | link | Trust | → `/trust` |
| Line 1 center | link | WhatsApp {{+92 327 532 4081}} | pre-filled message: "Hello — I'd like to ask about booking through the Photo Studio Network." |
| Line 1 center | link | Call | `tel:` link, no visible number |
| Line 2 | legal strip | © {{year}} Photo Studio Network · photo-studio.online · Deposits held by the network, released on delivery. | 🔒 deposit claim |

### Not rendered (legacy file, for completeness)

- `src/components/MobileContactBar.tsx` exists but is **never imported** — its copy ("WhatsApp / Quick Chat", "Call Now / Direct Line", "+92 327 532 4081 • Available 9 AM - 9 PM") never reaches users. Candidate for deletion, not for rewriting.

---

## 3. Network directory — `/talent` (src/pages/Talent.tsx)

### Page header

| Position | Element | Copy | Notes |
|---|---|---|---|
| Header | eyebrow | The network directory | |
| Header | H1 | Verified photographers and filmmakers, listed by name | |
| Header | sub-paragraph | Every member below was checked by the desk before listing — their work, their references, and how they treat a family's day. Browse freely, or let the desk match the right one to your brief. | |
| Header | primary CTA button | Get matched instead | → `/match` |
| Header | secondary CTA button | Ask the desk | WhatsApp; pre-filled: "Hello — I am browsing the directory and have a question." |

### Filter bar (white card)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Filter 1 | label | City | select; default option "All cities" + one `<option>` per city (city names themselves) |
| Filter 2 | label | Craft | select; default "All crafts" + `CRAFT_LABELS` options |
| Filter 3 | label | Crew preference | toggle button |
| Filter 3 | toggle button | Women-only crew | |
| Filter 4 | label | Verification | toggle button |
| Filter 4 | toggle button | Network-verified only | |
| Below filters | explainer | Women-only shows crews that offer ladies-only shoots. Nothing is shared publicly — it simply tells the desk what kind of crew you're comfortable with. | |

### Count line

| Position | Element | Copy | Notes |
|---|---|---|---|
| Above grid | count | Showing {{n}} of {{m}} {{member/members}} | "member" singular when m = 1 |
| Above grid | [condition: filters active] suffix | " matching your filters" | appended to count |
| Above grid | [condition: filters active] link | Clear filters | resets URL params |

### Member card (repeats per supplier)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Card image | aria-label | View {{name}}'s profile | link wrapper |
| Card image | alt | "{{name}} — {{headline}}" | placeholder camera icon when no gallery |
| Card | badge chip | {{badge label}} | `BADGE_LABELS` |
| Card | H3 | {{supplier name}} | |
| Card | headline | {{supplier headline}} | |
| Card | location line | Based in {{home city}} · works in {{city, city, city}} | cities comma-joined |
| Card | craft chips (max 3) | {{craft label}} | `CRAFT_LABELS` |
| Card | [condition: >3 crafts] chip | +{{n}} more | |
| Card | [condition: women-only] chip | Women-only crew available | rose styling |
| Card footer | link | View profile | → `/talent/{{slug}}` |
| Card footer | link | Request {{first name}} | → `/match?supplier={{slug}}` |

### Empty state — [condition: 0 results after filtering]

| Position | Element | Copy | Notes |
|---|---|---|---|
| Empty state | H2 | No members match those filters yet | |
| Empty state | body | The network is growing week by week and new members are verified continuously. Clear the filters to see everyone, or send your brief — the desk matches by hand and replies the same day. | |
| Empty state | button | Clear filters | clears params |
| Empty state | button | Send your brief | → `/match` |

### Recruitment strip (page bottom)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Bottom strip | line | Are you a working photographer or filmmaker? The guild is accepting applications. | |
| Bottom strip | button | Join the guild | → `/join-guild` |

### SEO (head)

- **Title:** `Verified Photographer Directory | Photo Studio Network`
- **Description:** "Browse verified photographers and filmmakers across Pakistan. Every member is checked by the desk before listing — deposits held until delivery."
- **Keywords:** "verified photographers Pakistan, wedding photographer directory, ladies-only crew, Sialkot, Lahore, Islamabad, filmmaker network"
- **JSON-LD:** ItemList named "Photo Studio Network — verified supplier directory"

---

## 4. Member profile — `/talent/:slug` (src/pages/TalentProfile.tsx)

### Not-found state — [condition: unknown slug]

| Position | Element | Copy | Notes |
|---|---|---|---|
| Not-found card | eyebrow | Member not found | |
| Not-found card | H1 | This profile doesn't exist | |
| Not-found card | body | The member you're looking for may have moved or been renamed. Browse the full directory instead — or send your brief and the desk will match you. | |
| Not-found card | button | Back to the directory | → `/talent` |
| Not-found card | button | Get matched | → `/match` |

### Association banner — [condition: supplier has `associationRole`]

| Position | Element | Copy | Notes |
|---|---|---|---|
| Top banner (amber) | line | {{association role text}} | e.g. Women's Wing role; from `data/suppliers.ts` |

### Header

| Position | Element | Copy | Notes |
|---|---|---|---|
| Top-left | back link | All members | → `/talent` |
| Header | H1 | {{supplier name}} | |
| Header | headline | {{supplier headline}} | |
| Header | badge chip | {{badge label}} | `BADGE_LABELS` |
| Header | [condition: women-only] chip | Women-only crew available | |
| Detail row 1 | dt + dd | Working in / Based in {{home city}} · {{city}} · {{city}} | |
| Detail row 2 | dt + dd | Crafts / {{craft}} · {{craft}} | `CRAFT_LABELS` |
| Detail row 3 | dt + dd | Languages / {{language}} · {{language}} | |

### Enquiry panel (right sidebar card)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Panel | H2 | Request {{first name}} | |
| Panel | body | {{From PKR {{n}} / Rate advised on enquiry}}. Tell the desk your date and city — you'll get a reply the same day. | rate line varies per supplier |
| Panel | primary button | Request this supplier | → `/match?supplier={{slug}}` |
| Panel | secondary button | Ask the desk on WhatsApp | pre-filled: "Hello — I'd like to ask about booking {{supplier name}}." |
| Panel | fine print | Your deposit is held by the network and released only on delivery. Line: {{+92 327 532 4081}}. | 🔒 |

### Gallery — [condition: supplier has gallery]

| Position | Element | Copy | Notes |
|---|---|---|---|
| Gallery | H2 | Selected work | |
| Gallery | link (top-right) | Browse the full archive | → `/work` |
| Gallery image | alt | "{{name}} — {{craft label lowercase}}, frame {{n}}" | |

### Films & reels — [condition: supplier has reels]

| Position | Element | Copy | Notes |
|---|---|---|---|
| Reels | H2 | Films & reels | |
| Reels | link (top-right) | @{{handle}} on Instagram | external |
| Reel | embed label | View this reel by {{name}} on Instagram | |
| Reel | [condition: caption] caption | {{reel caption}} | |

### About

| Position | Element | Copy | Notes |
|---|---|---|---|
| About | H2 | About {{first name}} | |
| About | body | {{supplier bio}} | from `data/suppliers.ts` |

### What families said — [condition: consent-gated quotes exist (G7/R-11)]

| Position | Element | Copy | Notes |
|---|---|---|---|
| Quotes | H2 | What families said | section hidden if none publishable |
| Quote card | blockquote | "{{quote}}" | from `quoteRegistry` |
| Quote card | figcaption | {{attribution}} · {{occasion}} | |

### Other members

| Position | Element | Copy | Notes |
|---|---|---|---|
| Others | H2 | Other members | |
| Others | link (top-right) | Full directory | → `/talent` |
| Other card | badge chip + H3 + line | {{badge label}} / {{name}} / {{headline}} | |

### SEO (head)

- **Title:** `{{name}} — {{headline}} | Photo Studio Network`
- **Description:** first 160 chars of "{{headline}} {{bio}}"
- **Keywords:** "{{name}}, {{craft labels}}, {{cities served}}, verified photographer"

---

## 5. Booking request (matcher) — `/match` (src/pages/Match.tsx)

Two-stage form. Stage 2 opens ONLY when an emotional-intelligence trigger fires; otherwise the brief compiles straight from Stage 1.

### Page header

| Position | Element | Copy | Notes |
|---|---|---|---|
| Header | eyebrow | Booking request | |
| Header | H1 | Tell the desk about your occasion. | |
| Header | sub-paragraph | Three things to start — what the occasion is, which city, and which days. A human reads every request. | |

### Requested-supplier notice — [condition: arrived via `?supplier=slug`]

| Position | Element | Copy | Notes |
|---|---|---|---|
| Yellow notice (below header) | line | Requested photographer: **{{name}}** — the desk confirms availability first. | |

### Stage indicator (hidden once result shows)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Pills row | pill 1 | 1 · The essentials — occasion, city, days | highlighted while active |
| Pills row | pill 2 | 2 · Context & preferences — opens when it helps | highlighted once Stage 2 open |

### Result panel — [condition: brief compiled]

| Position | Element | Copy | Notes |
|---|---|---|---|
| Result | H2 | Your brief is ready. | |
| Result | sub-line | Send it on WhatsApp ({{+92 327 532 4081}}) — a human reads it and replies within {{2}} hours during business hours. | 🔒 SLA |
| Result | brief preview box | {{compiled brief text}} | verbatim of the WhatsApp message — see §Appendix WhatsApp templates |
| Result | deposit note | Your deposit is held by the network — released only as the work is delivered and you accept it. | 🔒 |
| Detail card 1 | dt + dd | First reply / within {{2}} hours during business hours. | 🔒 |
| Detail card 2 | dt + dd | Booking fee / {{bookingFeeDisplay}} | "Confirmed by the desk with your quote." or "Booking fee: {{n}}% (coverage level)." — see §Appendix deskConfig |
| Detail card 3 | dt + dd | Rates / From PKR {{n}} — the bare minimum; any actual quote will be higher. | [condition: city has a rate floor] |
| Detail card 3 (alt) | dt + dd | Rates / Rates are quoted by the desk directly — never estimated here. | [condition: no floor for city] |
| Detail card 4 | dt + dd | Your city / {{city}} isn't on our own roster yet — the desk confirms arrangements there personally. | [condition: city under desk handoff] |
| Detail card 4 (alt) | dt + dd | Your city / Backed by {{roster set name}}. | [condition: city covered by a roster set] |
| Result actions | primary button | Send on WhatsApp | green WhatsApp-styled |
| Result actions | secondary button | Edit details | returns to form |

### Stage 1 — The essentials

| Position | Element | Copy | Notes |
|---|---|---|---|
| Card header | H2 + sub | The essentials / Occasion · city · days. That's all we ask to start. | numbered circle "1" |
| Field 1 | label | What is the occasion? | select |
| Field 1 | default option | Choose one… | |
| Field 1 | options | {{occasion labels}} | `NETWORK_SAFE_OCCASIONS` — see §Appendix matcherSchema |
| Field 1 | error (red) | {{occasion error}} | zod message |
| Field 1b — [condition: occasion = Other] | label | In a few words — what is it? | text input |
| Field 1b | placeholder | e.g. Aqeeqah for our son | |
| Field 1b | error (red) | {{other-occasion error}} | zod message |
| Field 2 | label | Which city? | select |
| Field 2 | default option | Choose your city… | options = `NETWORK_CITIES` (city names) |
| Field 2 | error (red) | {{city error}} | zod message |
| Field 2 | helper | Not listed? Choose the nearest city — the desk confirms what's possible personally. | |
| Field 3 | label | The days | day-table editor |
| Field 3 | helper | Add each day of the occasion — approximate dates are fine. On each day you can name the portions (e.g. the ladies' mehndi) and mark any portion women-only. | |
| Day row | label + input | Date | date input; zod error below in red |
| Day row | label + placeholder | Day name (optional) / e.g. Mehndi | |
| Day row | remove link | Remove day | [condition: >1 day] |
| Day row | sub-label | Portions of the day | |
| Day row | helper | e.g. the ladies' mehndi, the couple's portraits, the reception entrance. | |
| Day row | [condition: no portions] empty line | No portions yet — add one below. | |
| Portion row | placeholder | Portion {{n}} — name it | |
| Portion row | checkbox label | Women-only | |
| Portion row | icon button aria | Remove portion | screen-reader only |
| Day row | add link | Add portion | |
| Below days | add link | Add day | |
| Below days | error (red) | {{days error}} | zod message |
| Actions | button | Continue | validates; opens Stage 2 only on EI trigger, else compiles |
| Actions | helper | If nothing needs a closer look, your brief is ready right away — a short brief is a valid brief. | [condition: Stage 2 not open] |

### Stage 2 — Context & preferences — [condition: EI trigger fired]

| Position | Element | Copy | Notes |
|---|---|---|---|
| Card header | H2 + sub | Context & preferences / This opened because of what you've told us so far. Answer what feels right — skip the rest. | numbered circle "2" |
| Trigger panel(s) | H3 + body | {{panel.title}} / {{panel.body}} | live-detected; see §Appendix eiTriggers |
| Field | label | Who is this decision sitting with? | select |
| Field | default option | Choose, or leave blank… | |
| Field | options | {{tone profile labels}} | `TONE_PROFILES` — see §Appendix |
| [condition: chosen] tone box | line 1 + line 2 | {{stage2Line}} / {{respectLine}} | from `TONE_PROFILE_BY_ID` |
| Inline note | paragraph | You can name the portions of each day directly on the day rows above — and mark any portion women-only. | |
| Field | label | Anything else the desk should know? (optional) | textarea |
| Field | placeholder | In your own words — anything at all. | |
| Field | label | Any other family occasions around the same time? (optional) | input |
| Field | placeholder | e.g. A cousin's walima two days before | |
| Actions | button | Back | closes Stage 2 |
| Actions | submit button | Compile my brief | |

### Trust strip (page bottom)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Strip item 1 | line | Verified suppliers only. | |
| Strip item 2 | line | Deposit held until you accept the work. | 🔒 |
| Strip item 3 | line | First reply within {{2}} hours during business hours. | 🔒 |

### SEO (head)

- **Title:** `Find your photographer | Photo Studio Network`
- **Description:** "Tell the desk your occasion, city and days. A human reads every request — first reply within {{2}} hours during business hours. Deposit held until you accept the work."
- **Keywords:** "book photographer Pakistan, wedding photographer matcher, ladies only photographer, photography network Pakistan"

---

## 6. Work & credits — `/work` (src/pages/Work.tsx)

### Hero (venue photo background)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Hero | image alt | "Reception venue dressed with chandeliers, photographed by the Photo Studio Network" | |
| Hero | eyebrow | The network, at work | |
| Hero | H1 | Every frame credited to the photographer who made it. | |
| Hero | sub-paragraph | Weddings, mehndi nights, portraits and quiet family moments — from the verified members of the Photo Studio Network. | |

### Filters (pill buttons)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Filter row | pill 1 | All work | default active |
| Filter row | pills 2+ | {{category labels}} | `WORK_CATEGORY_LABELS` — see §Appendix work |

### Photo grid

| Position | Element | Copy | Notes |
|---|---|---|---|
| Tile | caption line 1 | {{work title}} | from `data/work.ts` |
| Tile | caption line 2 | {{city}} · {{supplier name (link) / Network photographer}} | credited per §G-crediting |
| Tile | image alt | "{{title}} — {{supplier or 'network photographer'}}, {{city}}" | |

### Films & reels — [condition: members have reels]

| Position | Element | Copy | Notes |
|---|---|---|---|
| Reels | eyebrow | Films & reels | |
| Reels | H2 | Moving frames, straight from the members. | |
| Reel | embed label | View this reel by {{name}} on Instagram | |
| Reel | figcaption | {{caption, or fallback "Reel"}} · {{supplier name}} @{{handle}} | handle links to Instagram |

### Closing CTA

| Position | Element | Copy | Notes |
|---|---|---|---|
| CTA | H2 | Your occasion could be next. | |
| CTA | body | Tell the desk what you're planning and get matched with a verified photographer — same-day reply, deposit held until delivery. | 🔒 deposit claim |
| CTA | button | Get matched | → `/match` |

### SEO (head)

- **Title:** `Work & Credits — Photo Studio Network`
- **Description:** "Credited photography and film from the Photo Studio Network: weddings, mehndi, portraits and family sessions across Sialkot, Lahore, Islamabad and Rawalpindi."
- **Keywords:** "wedding photography portfolio Pakistan, mehndi photography, bridal portraits Sialkot, family portraits Lahore"

---

## 7. Join the Guild — `/join-guild` (src/pages/JoinGuild.tsx) — supplier recruitment

### Hero (photo background)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Hero | eyebrow | The trade door | |
| Hero | H1 | Join the Guild | |
| Hero | sub-paragraph | The accredited network of photographers and filmmakers behind Photo Studio Network. The desk brings the bookings, holds the deposits, and protects your name — you do the work you are already great at. | |
| Hero | founding line | Founded with the Women's Wing of the All Sialkot Movie & Photographer Association. | |
| Hero | primary CTA | Apply now | anchor → `#apply` |
| Hero | secondary link | Why members join | anchor → `#why` |

### Why working photographers join (4 cards)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Section | H2 | Why working photographers join | |
| Card 1 | H3 + body | The bookings come to you / Clients brief the desk; the desk matches the work to verified members. You never chase a lead, quote blind, or haggle alone — the desk handles the client side. | |
| Card 2 | H3 + body | Your deposit is held, so you get paid / Clients pay through the network and the money is held until delivery — released on delivery. Clients book strangers confidently because of that milestone protection, and members are paid from funds the desk already holds. | 🔒 record-only framing |
| Card 3 | H3 + body | A badge that means something / Network-verified is earned through assessment, not bought. Because everyone applies and nobody is seeded, clients can actually trust what the badge says. | |
| Card 4 | H3 + body | Bigger productions, shared crew / Multi-day weddings, corporate volume, real-estate runs — the network assembles crews from members. The work scales because the bench is real. | |

### The ladder, in plain words (5 rungs)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Section | H2 + intro | The ladder, in plain words / There is no self-grading and no form asks you to rank yourself. You tell us what you have done; the desk decides where you stand. | |
| Rung 1 | H3 + body | You apply / Two minutes on this page. Your experience, in your own words — no gear manifest, no essays, no portfolio taxonomy. | |
| Rung 2 | H3 + body | The desk assesses / A conversation, a look at your work, a word with people who have seen you shoot. Everyone who enters is assessed — nobody is waved through. | |
| Rung 3 | H3 + body | Guild apprentice / New members work attached to experienced members on real bookings. You are paid for the work you deliver, covered by the network's continuity terms, and learning on live work — not in a classroom. | |
| Rung 4 | H3 + body | Certified professional / As delivered work accumulates and clients come back, the desk lifts you to certified professional — full briefs in your own name, Network-verified badge on your profile. | |
| Rung 5 | H3 + body | Studio Head / The network's top rung. Studio heads front the biggest productions and mentor the bench. The desk grants it on delivered proof. | |

### Standards & what the badges mean

| Position | Element | Copy | Notes |
|---|---|---|---|
| Section | H2 | Standards & what the badges mean | |
| Badge card 1 | title + kicker | Network-verified / THE BADGE CLIENTS SEE | kicker is uppercase small text |
| Badge card 1 | body | The desk has assessed your work, checked your references, and confirmed your standing. Your profile carries the badge and appears when clients filter for verified members only. | |
| Badge card 2 | title + kicker | Association-verified — accreditation in progress / THE BADGE WHILE FORMALITIES COMPLETE | |
| Badge card 2 | body | You are working in the network while the association's formal accreditation completes. Clients see exactly what is happening — no inflated claims, ever. | |
| Standard box | H3 | The standard every member holds | |
| Standard bullet 1 | li | You deliver what was agreed, by when it was agreed. | |
| Standard bullet 2 | li | You hold client privacy — absolutely, and especially on women-only assignments. | |
| Standard bullet 3 | li | Deposits are held by the desk and released on delivery — that is the trust clients book on, and it protects you too. | 🔒 |
| Standard bullet 4 | li | The badge is the network's name before it is yours. Keep both clean. | |

### Training & apprenticeship

| Position | Element | Copy | Notes |
|---|---|---|---|
| Section | H2 | Training & apprenticeship | |
| Section | body | Apprenticeships run under the **Punjab Apprenticeship Act 2021** — structured, legal, and paid. Apprentices shadow working members on real bookings; classroom hours are kept short, set hours are kept real. | |
| Note box | line | The full training calendar — intake dates, stipend terms, and the craft syllabus — is published as the programme firms up. Members hear first on the Guild WhatsApp line. | |

### Apply form

| Position | Element | Copy | Notes |
|---|---|---|---|
| Section | H2 + intro | Apply in two minutes / Everyone applies — nobody is seeded. This page is the network's unified talent gateway: one application path, one desk brief. Your application opens as a WhatsApp message to the desk, from your own number. | |
| Field 1 | label + placeholder | Your name / e.g. Ayesha Khan | error: "Your name, as clients should see it." |
| Field 2 | label + placeholder | Home city / Where are you based? | select; 12 Pakistan city names; aria "Home city"; error: "Select the city you are based in." |
| Field 3 | label + helper | Cities you can work in / Tick every city you can realistically take a booking in. | 12 city toggle chips; error: "Select at least one city you can work in." |
| Field 4 | label + placeholder | Phone / WhatsApp / 03xx xxxxxxx | error: "A phone or WhatsApp number the desk can reach you on." |
| Field 5 | label + placeholder | Your craft / What do you shoot? | select; options below; aria "Your craft"; error: "Select your main craft." |
| Field 5 options | options | Wedding photography · Wedding film & cinema · Portrait & family · Events & occasions · Commercial & brand · Real estate & architecture · Editing & retouching · Drone & aerial · Other | |
| Field 5b — [condition: craft = Other] | label + placeholder | Tell us your craft / e.g. food photography, album design… | |
| Field 6 | label + placeholder | Your experience, in your own words / e.g. I've shot about thirty weddings around Sialkot and Gujranwala over five years, mostly with one assistant. I edit my own work in Lightroom. | error: "A couple of lines in your own words is plenty — tell us what you have shot." |
| Field 7 | label + placeholder | Links to your work (optional) / Instagram, YouTube, Drive folder, website… | |
| Field 8 | label + helper | Availability / Tick all that apply. | toggle chips; error: "Select at least one that fits." |
| Field 8 options | options | Full-time · Freelance, per booking · Mostly weekends · Selective — a few bookings a month | |
| Consent checkbox | label | **I can take women-only assignments.** Many clients — brides, families, women's events — ask for women-only crews. This capability is shown on your profile; who sees it is always on your terms. | |
| Submit | button | Continue to WhatsApp | |
| Below submit | help line | Questions first? WhatsApp the desk at {{+92 327 532 4081}} — same-day replies. | |

### Success state — [condition: form submitted]

| Position | Element | Copy | Notes |
|---|---|---|---|
| Success card | H3 | Your application is ready to send | |
| Success card | body | Press the button below — WhatsApp will open with your application written out. Press send, and the desk will reply the same day (evening messages, next morning). | |
| Success card | brief preview | {{compiled application text}} | see §Appendix WhatsApp templates |
| Success card | primary button | Send on WhatsApp | |
| Success card | secondary button | Edit application | returns to form |

### SEO (head)

- **Title:** `Join the Guild — Photo Studio Network`
- **Description:** "Apply to the accredited network of photographers and filmmakers behind Photo Studio Network. Applications open to all — every badge is desk-verified."

---

## 8. Trust & policy — `/trust` (src/pages/Trust.tsx)

⚠️ **Highest pin density on the site.** All money/SLA/consent wording traces to Spec v3 §1.3/§1.4/§3.2/§4.3 and operator payment law — reword rhythm only, never the numbers or commitments.

### Hero (dark)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Hero | eyebrow | Trust & policy | |
| Hero | H1 | The rules we hold our own money to. | |
| Hero | paragraph 1 | These terms govern every booking: how your money is held, when it is refunded, what happens if a supplier stalls, and what consent means here. | |
| Hero | paragraph 2 | Payment of the 25% reservation deposit constitutes acceptance of the published terms on this page, versioned by date. Policy version 2026-09-12. | 🔒 |
| Hero | SLA chip | Published SLA: 2h response within business hours on matcher submissions | 🔒 |
| Hero | deputy chip | A designated deputy keeps the SLA alive when the founder is unreachable | 🔒 |

### The four guarantees

| Position | Element | Copy | Notes |
|---|---|---|---|
| Section | eyebrow + H2 | The guarantees / The four guarantees. | |
| Card 1 | H3 + body | No-show replacement / If a confirmed crew member fails to appear, the desk replaces them so the event proceeds. | 🔒 |
| Card 2 | H3 + body | Milestone refund governance / Refunds follow the published cancellation windows below — the same law for every booking, governed at each milestone protection milestone. | 🔒 |
| Card 3 | H3 + body | Desk-mediated acceptance / Acceptance is mediated by the desk: objective defects and subjective taste are differentiated, revision rounds are capped, and payout releases are binding. | 🔒 |
| Card 4 | H3 + body | Delivery-SLA takeover / If delivery exceeds the SLA, backup suppliers take over the work so it still completes. Continuity is guaranteed — see the takeover guarantee below. | 🔒 |

### Cancellation law (§1.4 ladder — verbatim pin)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Section | eyebrow + H2 | Cancellation law / Refunds follow the windows below. | |
| Explainer 1 | paragraph | "T-14" means fourteen days before your first scheduled event — the point where shift workers, equipment leases, and studio labor become non-refundable commitments. | 🔒 definition |
| Explainer 2 | paragraph | The law below is the same for every booking. The desk is the sole arbiter of disputes: objective defects and subjective taste are differentiated, revision rounds are capped, and payout releases are binding. | 🔒 |
| Window row 1 | window + rule | ≤ 48h after booking payment / 100% full refund — everything collected, including any stipulated fees, comes back. | 🔒 |
| Window row 2 | window + rule | 48h → T-14 / The network retains 50% of the initial deposit for calendar lock + setup, plus any supplier-stipulated fees in full. Everything else collected is refunded. | 🔒 |
| Window row 3 | window + rule | Inside T-14 / Refund only the excess above 70% of the quote in force. The 70% pool clears committed shift labor, equipment lease locks, and documented non-recoverable supplier preparations — stipulated fees sit inside this pool and are nonrefundable per stipulation. | 🔒 |
| Credit row (highlighted) | window + rule | Credit reconciliation / Any forfeited remainder converts to **transferable** platform credit at 50% of face value, net of receipted sunk costs (shift retainers, gear deposits, studio labor, stipulated fees). If sunk costs consume the pool, no credit is issued. Credit is fully transferable to family or friends. | 🔒 |

### Delivery-SLA takeover guarantee

| Position | Element | Copy | Notes |
|---|---|---|---|
| Section | eyebrow + H2 | The delivery-SLA takeover guarantee / If a supplier stalls, the work still completes. | |
| Paragraph 1 | body | If delivery exceeds the SLA, backup suppliers take over the work — billed to the slow supplier, paid from the held final 10%, and executing against the guild-held data backup. Continuity is guaranteed: the work completes even if the original supplier stalls. | 🔒 |
| Paragraph 2 | body | The mechanism already exists inside the milestone protection: the guild holds redundant backups of your data — a physical drive delivered to the studio plus a cloud copy of criticals and selects, verified before any final milestone releases — and the held final 10% funds the bench. Guild-held data plus the held final 10% *is* the takeover mechanism. | 🔒 |

### Client milestone protection ladder (table)

| Position | Element | Copy | Notes |
|---|---|---|---|
| Section | eyebrow + H2 | The client milestone protection ladder / Your money climbs five rungs — never a lump sum. | 🔒 |
| Paragraph 1 | body | 100% of your payment flows through the network into a dedicated segregated account — never mixed with personal or studio operating capital. The ladder releases against evidence at each gate, and the desk's own fee is taken once, at T-14 of the first scheduled event, within the spread between your quote and the supply-side booking. | 🔒 |
| Paragraph 2 | body | When a supplier stipulates a fee to lock their commitment, that fee is part of your invoice — it counts inside the 70% pool, not on top of it. It is nonrefundable once stipulated, because it secures the supplier's own costs. | 🔒 |
| Table header | th ×4 | Milestone Protection state / Milestone / Collected / Gate | |
| Row 1 | cells | RESERVED / Reservation / 25% / The estimate confirms a specific crew for a specific date. | 🔒 |
| Row 2 | cells | SECURED / After staff, equipment & transportation selection / 25% + nonrefundable fee / An updated quote is issued; a supplier may stipulate a nonrefundable fee to lock their commitment. | 🔒 |
| Row 3 | cells | FUNDED_70 / T-14 before first event / Top-up to 70% cumulative / 70% of the updated quote is due by T-14. Stipulated fees count inside this pool. | 🔒 |
| Row 4 | cells | PRODUCTION_PAID / After last production day / +20% (to 90%) / Gates edit/color/print pipeline start. | 🔒 |
| Row 5 | cells | ACCEPTED / On acceptance / +10% (to 100%) / At 100 you are at 100% invoice — client sign-off on digital media + heirloom prints. | 🔒 |
| Below table | note | **Missed T-14:** there is a ~72h grace window with direct outreach from Alveena. If non-payment continues, the crew hold is released and unrecoverable commitments are liquidated per the cancellation law above. | 🔒 |

### Private intake

| Position | Element | Copy | Notes |
|---|---|---|---|
| Section | eyebrow + H2 | Private intake / A separate door to the same catalog. | premium naming deliberately stripped (operator ruling) |
| Paragraph 1 | body | Some bookings are made through a private, conversational intake with the desk over WhatsApp — gathered directly with you, event by event. | |
| Paragraph 2 | body | Terms are bespoke per event and quoted by the desk — nothing is published in advance. | |

### Privacy & consent

| Position | Element | Copy | Notes |
|---|---|---|---|
| Section | eyebrow + H2 | Privacy & consent / Nothing publishes without declared consent and evidence. | 🔒 G7/R-11 |
| Paragraph 1 | body | Consent here is a two-step model. First, consent is **declared** — a family or supplier says yes. Second, the declaration is **evidenced** — the desk checks it against the record before anything goes public. A verbal nod alone never publishes. | 🔒 |
| Paragraph 2 | body | In practice: every published testimonial, image, and supplier entry maps to a consent record, and every gallery image traces to a per-event grant. Suppliers retain rights to their own work; the network curates solely from granted sets. | |
| Paragraph 3 | body | The guild-held backups tied to the milestone protection gates are for delivery continuity — they do **not** confer any publication rights. Testimonials are collected only at the acceptance milestone, when a project has fully resolved. | 🔒 |

### Closing CTA + sign-off strip

| Position | Element | Copy | Notes |
|---|---|---|---|
| CTA | H2 | Questions about a term on this page? Ask the desk directly. | |
| CTA | button | Start with the desk | → `/match` |
| Page bottom strip | fine print | Policy version 2026-09-12 · Operator sign-off: pending — Alveena | 🔒 literal placeholder pending R-12 |

### SEO (head)

- **Title:** `Trust & Guarantees | Photo Studio Network`
- **Description:** "The published terms of the Photo Studio Network: cancellation law, the client milestone protection ladder, the delivery-SLA takeover guarantee and our consent policy. Policy version 2026-09-12."
- **Keywords:** "photo studio network trust, cancellation policy, milestone protection deposit photography Pakistan, booking guarantees"

---

## 9. System states

Sources: `src/pages/NotFound.tsx`, `src/components/ErrorBoundary.tsx`, `src/components/LoadingFallbacks.tsx`.

### 9.1 404 — NotFound (`*` route)

Full-page centered card on `#faf9f7` background. SEO: `Page Not Found | Photo Studio Network` / `The page you were looking for couldn't be found.` / `noindex`.

| Position | Role | Copy |
| --- | --- | --- |
| Page, centered block | Eyebrow (uppercase) | `Photo Studio Network` |
| Below eyebrow | H1 (display serif, 7xl/8xl) | `404` |
| Below H1 | Body | `This page has moved or never existed. Let's get you back on track.` |
| Button row, 1st | Primary CTA → `/match` | `Get Matched` |
| Button row, 2nd | Secondary CTA → `/talent` | `Browse Members` |
| Button row, 3rd | Text link → `/` | `Return Home` |

Guardrail: both recovery CTAs keep existing network semantics (matching, directory) — no new channels.

### 9.2 Error boundary fallback (wraps all routes)

Rendered when any route component throws. Note: WhatsApp CTA is a hard-coded `https://wa.me/923275324081` link (no pre-filled text, unlike other WhatsApp CTAs).

| Position | Role | Copy |
| --- | --- | --- |
| Page, centered block | Eyebrow (uppercase) | `Photo Studio Network` |
| Below eyebrow | H1 | `Something went wrong` |
| Below H1 | Body | `This page failed to load. Refresh to try again, or message the network desk on WhatsApp and we'll help you directly.` |
| Button row, 1st | Primary CTA → `/` (plain anchor) | `Return Home` |
| Button row, 2nd | Secondary CTA → `wa.me/923275324081` (new tab) | `WhatsApp the Desk` |

Guardrail: "message the network desk" / "WhatsApp the Desk" wording must stay — it matches the desk-handoff model (no new channel implied).

### 9.3 Loaders — `LoadingFallbacks.tsx`

**Rendered on the site (live):**

- **`PageLoader`** — the route-level `Suspense` fallback in `App.tsx`. Dark gold/ornate spinner + camera icon with:
  - H2 (script font, gold gradient): `Sacred Moments`
  - Sub-line (italic serif): `Loading your story...`

**Exported but NOT rendered anywhere (dead code / deletion candidates — inventory for completeness only):**

| Export | Text if ever rendered | Status |
| --- | --- | --- |
| `ComponentLoader` | `Preparing...` | unused |
| `SectionLoader` | `Crafting beautiful moments...` | unused |
| `PortfolioSkeleton` | (pure skeleton, no text) | used only by `PortfolioSection.tsx`, which is itself never imported → dead |
| `ServicesSkeleton` | (skeleton, no text) | unused |
| `ContactSkeleton` | (skeleton, no text) | unused |
| `ImageModalSkeleton` | (skeleton, no text) | unused |
| `EmptyState` | defaults: title `No moments captured yet`, body `Your beautiful story is waiting to be told` | unused |
| `ComponentSkeleton` | alias of `ComponentLoader` (`Preparing...`) | unused |

Rewriter note: if the dead loaders are ever revived, `Sacred Moments` / `Loading your story...` / `Preparing...` / `Crafting beautiful moments...` / `No moments captured yet` are the strings to align with the site voice (they read differently from the desk-forward copy everywhere else).

## 10. City SEO landing pages (shared shell + 4 cities)

Sources: `src/components/CityLandingPage.tsx` (shared shell), `src/pages/cities/{Lahore,Islamabad,Rawalpindi,Sialkot}Wedding.tsx` (props only).

Routes: `/lahore-wedding-photographer`, `/islamabad-wedding-photographer`, `/rawalpindi-wedding-photographer`, `/sialkot-wedding-photographer`.

### 10.1 Shared shell — fixed copy (interpolates `{{city}}`, `{{service}}`, supplier data)

**Hero (photo background, bottom-aligned text):**

| Position | Role | Copy |
| --- | --- | --- |
| Hero eyebrow, with pin icon | Eyebrow (uppercase) | `{{city}} · Pakistan` |
| Below eyebrow | H1 | `{{h1}}` (per-city, see below) |
| Below H1 | Intro paragraph | `{{intro}}` (per-city) |
| CTA row, 1st | Primary CTA → `/match?city={{city}}` | `Get matched in {{city}}` |
| CTA row, 2nd | Secondary CTA → WhatsApp (pre-fill below) | `Chat with the desk` |

- Hero `<img>` alt pattern: `{{service}} photography in {{city}}, Photo Studio Network`. Default image fallback: `/lovable-uploads/wedding-venue-chandeliers.jpg`.
- WhatsApp pre-fill (both hero + final CTA): `Hello — I'd like to ask about {{service lowercase}} photography in {{city}}.`

**Trust-marker strip (white band, 3 items — 🔒 operationally pinned claims):**

1. `Same-day reply from a human desk` (SLA-adjacent)
2. `Deposit held by the network, released on delivery`
3. `Verified members only — no cold listings`

**Local members section:**

| Position | Role | Copy |
| --- | --- | --- |
| Section eyebrow | Eyebrow (uppercase) | `The network in {{city}}` |
| Section heading | H2 | `Verified members covering {{city}}` |
| Below H2 | Body | `Every member is checked by the desk before listing. Bookings run through the network — your deposit is held centrally and released only on delivery.` 🔒 |
| Member card | Badge chip | `{{BADGE_LABELS[m.badge]}}` (green = network-verified, amber = associate; see §12) |
| Member card | H3 | `{{m.name}}` |
| Member card | Body | `{{m.headline}}` |
| Member card link | CTA text | `View profile` |
| Card image alt | alt | `{{m.name}} — {{m.headline}}` |
| Below grid | Button → `/talent?city={{city}}` | `See all members covering {{city}}` |

Members are `activeSuppliers()` filtered to `citiesServed includes {{city}}`. Empty-city behavior: grid renders empty (no explicit empty-state copy).

**Venues section:**

| Position | Role | Copy |
| --- | --- | --- |
| Section heading | H2 | `Venues & neighbourhoods we cover in {{city}}` |
| Below H2 | Body | `From heritage estates to modern banquet halls — the network knows the lighting, the logistics and the traditions of every venue in {{city}}.` |
| Venue card | H3 + note | `{{v.name}}` / `{{v.note}}` (per-city, below) |

**Benefits section:**

| Position | Role | Copy |
| --- | --- | --- |
| Section heading | H2 | `Why {{city}} families book through the network` |
| Benefit cards ×3 | H3 + body | per-city (below) |

**Quotes section 🔒 (G7/R-11):** renders only when consented, evidenced quotes exist (`quoteIds` → `getQuoteById`, else first 3 `publishableQuotes()`).

| Position | Role | Copy |
| --- | --- | --- |
| Section heading | H2 | `What families said` |
| Quote figure | Blockquote | `“{{q.quote}}”` |
| Quote figure | Figcaption | `{{q.attribution}} · {{q.occasion}}` |

**FAQ section** (`<details>/<summary>`, also emitted as FAQPage JSON-LD): H2 `Frequently asked questions`; each `{{f.q}}` / `{{f.a}}` per-city below.

**Final CTA (dark band):**

| Position | Role | Copy |
| --- | --- | --- |
| Dark band heading | H2 | `Tell the desk about your day in {{city}}` |
| Below H2 | Body | `One brief, one reply — the same day. Book through the network and your deposit is held centrally, released only on delivery.` 🔒 |
| CTA row, 1st | Primary CTA → `/match?city={{city}}` | `Get matched in {{city}}` |
| CTA row, 2nd | Secondary CTA → WhatsApp | `WhatsApp the desk` |

**JSON-LD:** LocalBusiness name `Photo Studio Network — {{service}} Photographer {{city}}`; breadcrumb trail `Home` → `{{service}} Photography` → `{{city}}`; FAQPage mirrors visible Q/As.

### 10.2 Lahore (`/lahore-wedding-photographer`)

SEO: title `Wedding Photographer Lahore | Nikah, Mehndi & Walima` · description `Verified wedding photographers in Lahore. DHA, Bahria Town, Gulberg & heritage venues. Nikah, mehndi, baraat & walima coverage — deposit held until delivery.` 🔒 (deposit clause inside meta).

- H1: `Wedding Photography in Lahore`
- Intro: `From the gilded halls of Pearl Continental to the moonlit courtyards of Lahore Fort, the Photo Studio Network documents Lahori weddings with the cultural depth and editorial eye families remember for generations. Whether your celebration spans DHA, Bahria Town, Gulberg or the Walled City, every nikah, mehndi, baraat and walima is handled by a verified member of the network — with the discretion, modesty and reverence Lahori families expect.`
- quoteIds: `khan-nikah-2024`, `malik-mehndi-2024`, `syed-wedding-2023`

Benefits (H3 / body):
1. `Cultural fluency` / `Members work in Urdu and Punjabi and understand prayer-time considerations, modesty preferences, and the subtle hierarchies of extended Lahori families.`
2. `Venue specialists` / `The network knows the lighting at Royal Palm, the timings at Faletti's, and the hidden corners of Mughal heritage sites — no wasted shoot time.`
3. `Booked with confidence` / `Every booking runs through the network desk. Your deposit is held centrally and released only on delivery — no handshake risk.` 🔒

Venues (name / note): Pearl Continental Lahore / `Mall Road luxury venue — full ballroom & suites coverage`; Royal Palm Golf Club / `Outdoor mehndi & baraat magic, especially at sunset`; Faletti's Hotel / `Heritage walima venue with Mughal-era charm`; DHA Phase 5 / 6 / 8 / `Private home weddings & farmhouse celebrations`; Bahria Town Lahore / `Grand Jamia Mosque nikah, banquet halls & farmhouses`; Gulberg & Model Town / `Boutique hotels, family lawns and historic homes`; Lahore Fort & Badshahi / `Pre-wedding shoots in Mughal heritage settings`; Shalimar Gardens / `Garden ceremonies with imperial backdrops`; Walled City havelis / `Intimate authentic ceremonies in restored havelis`.

FAQs (q / a):
1. `Do you cover ladies-only wedding events in Lahore?` / `Yes. The network includes women-only crews for purdah-observing functions across Lahore. All ladies-only coverage is delivered exclusively to the bride's family with strict privacy controls.`
2. `How early should we book a Lahore wedding photographer?` / `For peak season (October–March) we recommend 4–6 months ahead. Off-season weddings can often be accommodated on shorter notice — send your brief and the desk will confirm the same day.`
3. `Do you travel to suburban Lahore venues like Bedian Road or Raiwind?` / `Absolutely. Travel within Lahore district is included. Members regularly cover farmhouses on Bedian Road, Raiwind Road and the Defence Raya farms.`
4. `Do you offer cinematic videography alongside photography?` / `Yes. Members shoot both photography and film, and highlight reels or full-length cinematic films can be added to any booking — tell the desk what you want in your brief.`
5. `How does booking and payment work?` / `You send one brief, the desk matches you with a verified member, and your deposit is held by the network — released only on delivery. Rates are advised on enquiry, matched to your coverage and budget band.` 🔒
6. `What is your typical delivery timeline after a Lahore wedding?` / `Sneak previews within 48 hours, full edited gallery within 3–4 weeks, album proofs within 6 weeks.`

### 10.3 Islamabad (`/islamabad-wedding-photographer`)

SEO: title `Islamabad Wedding Photographer | Serena & Marriott` · description `Verified wedding photographers in Islamabad. Serena, Marriott, Monal & F-sector coverage. Nikah, mehndi & walima — deposit held until delivery.`

- H1: `Wedding Photography in Islamabad`
- Intro: `Islamabad weddings deserve photography as refined as the city itself. From the Margalla-framed terraces of Serena Hotel to the diplomatic enclave's most discreet residences, verified members of the Photo Studio Network deliver editorial-grade coverage with the privacy, professionalism and cultural fluency expected by Islamabad's most particular families. Every shoot is planned with venue logistics, prayer timings and family hierarchy in mind.`
- quoteIds: `khan-nikah-2024`, `syed-wedding-2023`, `qureshi-bridal-2024`

Benefits:
1. `Discretion guaranteed` / `Members routinely work with diplomatic, government and corporate families in Islamabad. NDAs are available; photos are shared only with you.`
2. `Margalla light mastery` / `Islamabad's golden hour against the Margallas is unmatched — and timing it perfectly is the network's craft.`
3. `Booked with confidence` / `Every booking runs through the network desk. Your deposit is held centrally and released only on delivery — no handshake risk.` 🔒

Venues: Serena Hotel Islamabad / `Luxury indoor & outdoor wedding venues with Margalla views`; Islamabad Marriott / `Grand ballrooms for 500+ guest walimas`; Monal Restaurant / `Iconic mountainside engagements & couple sessions`; Saidpur Village / `Heritage backdrop for intimate nikah ceremonies`; Bahria Town Islamabad / `Banquet halls, Grand Mosque nikah & farmhouse weddings`; DHA Islamabad / `Private residence weddings with full event production`; F-6, F-7, F-8 sectors / `Embassy-area homes & boutique venues`; Centaurus & Kohinoor / `Modern banquet halls and rooftop ceremonies`; Faisal Mosque / `Iconic backdrop for couple portraits`.

FAQs:
1. `Can you cover diplomatic or government family weddings with discretion?` / `Yes. Members regularly sign NDAs and work with restricted-access venues across the diplomatic enclave. Only you control distribution of your photos.`
2. `Do you provide ladies-only photography in Islamabad?` / `Yes. The network includes women-only crews for purdah-observing functions across Islamabad, with full privacy and modesty protocols.`
3. `How do you handle multi-venue Islamabad weddings (mehndi in F-sector, walima in Bahria Town)?` / `One coordinated member team, one consistent visual style, and pre-event venue scouting at every location. Travel within Islamabad/Rawalpindi is included.`
4. `Do you offer same-day edited previews for social media?` / `Yes — same-day Instagram-ready edits can be added to any booking. Tell the desk you want social previews when you send your brief.`
5. `How does booking and payment work?` / `You send one brief, the desk matches you with a verified member, and your deposit is held by the network — released only on delivery. Rates are advised on enquiry, matched to your coverage and budget band.` 🔒
6. `How far in advance should we book?` / `For Serena, Marriott or peak-season (Oct–Mar) dates: 5–6 months ahead. Off-season dates are often available at shorter notice — the desk replies the same day.`

### 10.4 Rawalpindi (`/rawalpindi-wedding-photographer`)

SEO: title `Wedding Photographer Rawalpindi | PC & Bahria Town` · description `Verified wedding photographers in Rawalpindi. Pearl Continental, Army Auditorium, Bahria Town coverage. Nikah, mehndi & walima — deposit held until delivery.`

- H1: `Wedding Photography in Rawalpindi`
- Intro: `Rawalpindi weddings carry a deep-rooted family pride that the network knows how to honour — from the regimental dignity of the Army Auditorium to the close-knit warmth of Saddar's old family homes. Whether your celebration is at Pearl Continental Rawalpindi, a banquet hall in Bahria Town, or a heritage residence in Cantt, verified members of the Photo Studio Network bring cinematic photography rooted in Punjabi tradition and Islamic respect.`
- quoteIds: `syed-wedding-2023`, `malik-mehndi-2024`, `qureshi-bridal-2024`

Benefits:
1. `Military-family savvy` / `Members have covered numerous Army Auditorium and PAF Officers' Mess weddings. They respect protocol, ranks and ceremony.`
2. `Twin-city coverage` / `Mehndi in Pindi, walima in Islamabad? One member team, unified style — and no extra travel charges within the twin cities.`
3. `Booked with confidence` / `Every booking runs through the network desk. Your deposit is held centrally and released only on delivery — no handshake risk.` 🔒

Venues: Pearl Continental Rawalpindi / `The Mall — premier ballroom and outdoor lawn coverage`; Army Auditorium / GHQ / `Regimental weddings handled with full protocol`; Bahria Town Rawalpindi / `Phase 4–8 banquet halls & farmhouses`; DHA Rawalpindi / `Private home weddings with garden ceremonies`; Saddar & Lalkurti / `Heritage family homes & traditional functions`; Cantt area / `PAF Officers' Mess and military-family residences`; Gulrez & Chaklala / `Mid-size banquet halls and family lawns`; Ayub Park / `Outdoor pre-wedding shoots with greenery`; Adyala Road farmhouses / `Large-capacity destination-style celebrations`.

FAQs:
1. `Do you cover military-family weddings at Army Auditorium or Officers' Messes?` / `Yes — network members have extensive experience with regimental protocol, including dress codes, seating arrangements, and the ceremonial moments unique to military weddings.`
2. `Are Rawalpindi and Islamabad covered as twin cities?` / `Yes. Travel between Rawalpindi and Islamabad within the same wedding is included at no extra charge.`
3. `Do you offer ladies-only photographers in Pindi?` / `Yes — the network's women-only crews are available for purdah-observing functions throughout Rawalpindi.`
4. `How does booking, deposit and cancellation work?` / `Bookings run through the network desk. Your deposit secures the date and is held by the network — released only on delivery. Cancellation terms are confirmed in writing with your match, and genuine emergencies are always handled fairly.` 🔒
5. `Do you have backup photographers if there's an emergency?` / `Always. The desk keeps verified backup members on call, and every member carries full equipment redundancy. Your day will be covered.`

### 10.5 Sialkot (`/sialkot-wedding-photographer`)

SEO: title `Sialkot Wedding Photographer | Nikah, Mehndi & Walima` · description `Verified wedding photographers in Sialkot — the network's founding city. Chenab Club, Paris Road halls & Kotli Loharan farmhouses. Deposit held until delivery.`

- H1: `Wedding Photography in Sialkot`
- Intro: `Sialkot is where the Photo Studio Network began — and where its standards are set. From the lawns of Chenab Club to the marriage halls of Paris Road and the farmhouses of Kotli Loharan, the network documents Sialkoti weddings with the dignity, modesty and craft this city's families deserve. The network works hand-in-hand with the All Sialkot Movie & Photographer Association, so every member listed here is known by name and reputation — not just a profile on a page.`
- quoteIds: `khan-nikah-2024`, `malik-mehndi-2024`, `ahmed-heritage-2023`, `syed-wedding-2023`

Benefits:
1. `The founding city` / `The network was founded in Sialkot and its founding members sit within the All Sialkot Movie & Photographer Association. Local bookings get first priority and the closest attention.`
2. `Women-only crews` / `Sialkot families value purdah, and the network answers. Women-only crews cover ladies-only mehndi and dholki nights with complete privacy — footage delivered to the family alone.`
3. `Booked with confidence` / `Every booking runs through the network desk. Your deposit is held centrally and released only on delivery — no handshake risk with a stranger.` 🔒

Venues: Chenab Club Sialkot / `The city's premier club — lawns, halls & formal receptions`; Paris Road marriage halls / `The classic shaadi strip — every major hall covered`; Ugoki Road banquet venues / `Modern banquet halls for large walima gatherings`; Kotli Loharan farmhouses / `Destination-style celebrations on the city's edge`; Daska Road venues / `Family lawns and halls serving greater Sialkot`; Sambrial / `Community halls & private weddings on the Wazirabad side`; Sialkot Cantt / `Cantonment residences and officers' functions`; Iqbal Manzil & old city / `Heritage backdrops for pre-wedding couple sessions`.

FAQs:
1. `Are these photographers local to Sialkot?` / `Yes — the network was founded in Sialkot, and its core members live and work here. The desk also arranges coverage in Daska, Sambrial, Wazirabad and surrounding areas by verified members who know the venues.`
2. `Do you offer ladies-only wedding coverage in Sialkot?` / `Yes. Women-only crews are available for purdah-observing functions — mehndi, dholki and ladies-only walimas. Nothing is shared publicly; everything is delivered to the family in confidence.`
3. `How does booking and payment work?` / `You send one brief, the desk matches you with a verified member, and your deposit is held by the network — released only on delivery. Rates are advised on enquiry, matched to your coverage and budget band.` 🔒
4. `Can you cover multi-day events across Sialkot and nearby towns?` / `Yes. Nikah in the city, mehndi in Daska, walima at a Kotli Loharan farmhouse — one coordinated member team with a consistent style across every event.`
5. `Do you provide cinematic videography as well as photography?` / `Yes. Members shoot both stills and film; highlight reels and full-length cinematic films can be added to any booking — mention it in your brief.`
6. `How soon should we book for a peak-season date?` / `For peak season (October–March) and Chenab Club dates, 3–4 months ahead is wise. Off-season and weekday dates are often available at shorter notice — the desk replies the same day.`

## 11. Programmatic long-tail landings (`LongTailLanding` + `keywordGraph`)

Sources: `src/pages/LongTailLanding.tsx`, `src/lib/keywordGraph.ts` (`buildLongTailLandings()`).

These are template pages: the router mounts `LongTailLanding` for any path that resolves via `findLongTailLanding(path)`; unknown paths `<Navigate to="/404">`. All copy is generated from the keyword graph formulas below (~60–120 URLs by design).

### 11.1 Page template — fixed copy

**Hero (light, centered):**

| Position | Role | Copy |
| --- | --- | --- |
| Eyebrow | Link → pillar hub path | `{{ct.shortLabel}}` + (if city) ` · {{city.label}}` |
| Below eyebrow | H1 | `{{descriptor.h1}}` (formulas in 11.3) |
| Below H1 | Body | `{{descriptor.description}}` (formulas in 11.3) |
| Conditional (city w/ neighbourhoods) | Sub-line, with pin icon | `Serving {{city.label}} including {{n1}}, {{n2}}, {{n3}}, {{n4}} and beyond.` (first 4 neighbourhoods) |
| CTA row, 1st | Primary CTA → `/match[?city={{city.label}}]` | `Get matched{{ in {{city.label}}}}` |
| CTA row, 2nd | Secondary CTA → WhatsApp | `Chat with the desk` |

- WhatsApp pre-fill: `Hello — I'd like to ask about {{ct.shortLabel lowercase}} photography{{ in {{city.label}}}}.`
- Conditional (`ladies-only` modifier) footnote under CTAs: `Women-only coverage is handled by the network's ladies-only crews. Nothing is shared publicly — it simply tells the desk what kind of crew you're comfortable with.` 🔒 (consent/modesty framing)

**How it works (3 numbered cards):** H2 `How the network works`

1. `1. Send one brief` / `Tell the desk your date, venue and what matters most. Two minutes — no chasing studios for callbacks.`
2. `2. Get matched the same day` / `The desk replies with verified members who fit your event, city and budget band. Rates advised on enquiry.`
3. `3. Booked with confidence` / `Your deposit is held by the network and released only on delivery. No handshake risk with a stranger.` 🔒

**Members section:**

| Position | Role | Copy |
| --- | --- | --- |
| Section H2 | Conditional | `Members covering {{city.label}}` / (no city) `Network members` |
| Below H2 | Body | `Every member is checked by the desk before listing. Rates are set per member and advised on enquiry — matched to your coverage and budget band.` |
| Member card | Badge chip | `{{BADGE_LABELS[m.badge]}}` |
| Member card | H3 / body | `{{m.name}}` / `{{m.headline}}` |
| Member card rate line | Conditional | `From PKR {{m.fromRatePKR (en-PK format)}}` / (no rate) `Rate advised on enquiry` |
| Member card | Link text | `View profile` |
| Below grid | Button → `/talent[?city]` | `Browse the full directory` |

**Cross-city links** (only when page has a cityId): eyebrow `Same service, other cities`; one pill per other city in `CITIES` showing `{{c.label}}` + arrow (slug pattern-swap).

**Final CTA (dark band):**

| Position | Role | Copy |
| --- | --- | --- |
| Dark band H2 | Conditional | `Tell the desk about your day in {{city.label}}` / (no city) `Tell the desk what you need` |
| Below H2 | Body | `One brief, one reply — the same day. Deposits held by the network, released only on delivery.` 🔒 |
| CTA row, 1st | Primary CTA → `/match[?city]` | `Get matched{{ in {{city.label}}}}` |
| CTA row, 2nd | Secondary CTA → WhatsApp | `WhatsApp the desk` |

**JSON-LD:** `Service` with `serviceType: {{ct.schemaService}}`, `name: {{descriptor.h1}}`, `description: {{descriptor.description}}`, areaServed city or `['Lahore','Islamabad','Rawalpindi','Sialkot']`; breadcrumbs `Home` → `{{ct.shortLabel}}` → `{{h1}}`.

### 11.2 keywordGraph data feeding the copy (all user-facing somewhere)

**Pillars (`CLIENT_TYPES`) — shortLabel renders as hero eyebrow; label + tagline feed hub SEO:**

| id | shortLabel (on-page) | label (hub H1/title) | tagline (hub description) | schemaService |
| --- | --- | --- | --- | --- |
| wedding | `Weddings` | `Wedding & Cultural Ceremony Photography` | `Mehndi, Nikkah, Barat & Walima — captured with grace.` | `WeddingPhotography` |
| family | `Family & Life` | `Family & Life-Moment Photography` | `Anniversaries, maternity, newborn, birthdays & family portraits.` | `PhotographyService` |
| property | `Property & Hospitality` | `Property & Hospitality Photography` | `Real estate, Airbnb, hotels, restaurants & cafés.` | `PhotographyService` |
| brand | `Brand & Commercial` | `Brand & Commercial Photography` | `E-commerce, fashion, headshots, social content & ad spots.` | `PhotographyService` |
| event | `Events & Institutions` | `Event & Institutional Photography` | `Conferences, launches, schools, sports, NGOs & live shows.` | `PhotographyService` |

Hub meta template (`buildHubLandings`): title `{{label}} | Photo Studio · Pakistan's Golden Triangle`; description `{{tagline}} Serving Lahore, Islamabad and Rawalpindi.`

Rewriter note: the wedding tagline spells `Nikkah, Barat` while the rest of the site uses `Nikah, Baraat` (and city pages say `valima`→`walima` in keyword tokens). Pick one transliteration house-wide.

**Cities (`CITIES`)**: Lahore (DHA, Bahria Town, Gulberg, Model Town, Cantt, Johar Town), Islamabad (F-7, F-8, F-10, F-11, E-11, DHA Islamabad, Bahria Enclave), Rawalpindi (Saddar, Bahria Town Phase 1-8, DHA Rawalpindi, Gulraiz), Gujranwala (Model Town, Satellite Town, Wapda Town, Civil Lines, Cantt).

⚠️ Consistency flags for the rewriter/operator: this graph's city list includes **Gujranwala** (no dedicated city page exists) and omits **Sialkot**, even though Sialkot has a dedicated page and is called "the founding city". Reconcile before any copy pass touches these templates.

**Intent modifiers (`INTENT_MODIFIERS`) — `phrasing` renders in H1s/titles:**

| id | phrasing (rendered) | label |
| --- | --- | --- |
| best | `Best` | `Best` |
| affordable | `Affordable` | `Affordable` |
| luxury | `Luxury` | `Luxury` |
| ladies-only | `Ladies-only` | `Ladies-only` |
| halal-friendly | `Halal-friendly` | `Halal-friendly` |
| drone | `Drone-equipped` | `Drone` |
| same-day | `Same-day delivery` | `Same-day` |

(`same-day` exists in the list but is not attached to any pillar's expansion set.)

### 11.3 Copy-generation formulas

Slug templates per pillar (`{modifier}-{event}-photographer-{city}`; property uses `-photography-`):
- wedding events expanded: wedding-full, mehndi, barat, walima, nikkah, engagement · modifiers: best, luxury, affordable, ladies-only, halal-friendly
- family events: maternity, newborn, birthday, anniversary, aqiqah · modifiers: best, affordable
- property events: real-estate, airbnb-hospitality, restaurant-cafe · modifiers: drone, luxury
- brand events: product-ecom, fashion-lookbook, corporate-headshots · modifiers: best, affordable
- event events: corporate-event, conference-stage, product-launch, concert-performance · modifiers: best

(Event labels come from `EVENTS` in `packageOptions.ts`, cleaned by `displayLabel` — strips "(only)"/"(full)"/"Only" disambiguators before rendering.)

**Base page (no modifier):**

- H1: `{{Event display label}} in {{City}}`
- Title (first that fits 30–60 chars): `{{Event}} in {{City}} | {{shortLabel}}` → `{{Event}} Photographer in {{City}} | {{shortLabel}}` → `{{Event}} in {{City}}`
- Description (first that fits 50–160 chars): `{{Event}} services across {{City}}{{ (n1, n2, n3)}}. {{pillar tagline}}` → `{{Event}} services across {{City}}. {{pillar tagline}}`

**Modifier page:**

- H1: `{{Modifier phrasing}} {{Event display label}} — {{City}}`
- Title: `{{Modifier phrasing}} {{Event}} in {{City}}` → `{{Modifier phrasing}} {{Event}} Photographer in {{City}}`
- Description: `{{Modifier phrasing}} {{event lowercase}} in {{City}}. {{pillar tagline}}`

**Meta keywords** (not rendered on page): event+city combos, pillar keyword prefixes + city, event + top-3 neighbourhoods; modifier keywords + event + city on modifier pages.

## 12. Dynamic-copy appendix — config, templates, schema strings

Sources: `src/config/deskConfig.ts`, `src/lib/whatsapp.ts`, `src/lib/matcherSchema.ts`, `src/lib/eiTriggers.ts`, `src/data/suppliers.ts`, `src/data/work.ts`, `src/data/quoteRegistry.ts`.

Status note: per R-27 (Wave-4), desk-input slots are SAMPLE-FILLED for validation. No sample is desk-confirmed; the desk overwrites any sample with zero code change. 🔒 = spec-pinned.

### 12.1 `deskConfig.ts` — desk values that render as copy

| Export | Value / rendering | Where it surfaces |
| --- | --- | --- |
| `WHATSAPP` contact (see 12.2) | — | — |
| `SLA_RESPONSE_WINDOW_HOURS` | `2` 🔒 spec-pinned | feeds "within 2 hours during business hours" SLA lines |
| `DESK_BUSINESS_HOURS` | 10:00–19:00 desk clock (desk-adjustable) | SLA clock span |
| `bookingFeeDisplay(percent)` | `null` → `Confirmed by the desk with your quote` · else `Booking fee: {{p}}% (coverage level)` | Match result "Booking fee" card |
| `BOOKING_FEE_MATRIX` | 5% / 8% / 12% for COVERAGE_LEVEL_1/2/3 (SAMPLE R-27; structure locked 🔒) | via `bookingFeeDisplay` |
| `referralCreditDisplay(pkr)` | `null` → `Referral credit: set by the desk after the referred project resolves (§1.7.5)` · else `Referral credit: PKR {{n (en-PK)}}` | loyalty surfaces (not on current pages) |
| `REFERRAL_CREDIT_PKR` | `5000` (SAMPLE R-27) | — |
| `DEPOSIT_TARGET_FLOOR/CEILING_PERCENT` | `25` / `70` 🔒 spec-pinned (§A2.2) | deposit machinery, not client copy |
| `DEPOSIT_SLIDING_FACTORS` | `PEAK_MONTH → 40%` (SAMPLE) | — |
| `TALENT_RATE_CARD` | per-city/tier day-rate floors (Sialkot 35k/50k/75k; Lahore 50k/65k/90k; Islamabad+Rawalpindi 45k/60k/85k CORE/SENIOR/PRINCIPAL — SAMPLE) | floors, not quotes; no direct client copy |
| `TVC_ASSOCIATION_CONFIG` | pass scores 80/85/75/70 across FILE_METADATA / DUAL_SLOT_REDUNDANCY / RAW_TURNAROUND / PROXY_SPEED (SAMPLE) | desk-side vetting |
| `COLLECTION_ACCOUNT.ref` | `HBL-0142-PKR-ALVS-COLLECT-01` (SAMPLE) | never client-facing |
| `DESK_DEPUTY.name` | `Hira Riaz` (SAMPLE) | Trust page deputy chip |

### 12.2 `whatsapp.ts` — number + every message template

**Constants:** `WHATSAPP_NUMBER = 923275324081` · `WHATSAPP_DISPLAY = +92 327 532 4081`. Discipline (E10/C-14): messages are plain English — no bracket tags, no JSON, no tier vocabulary.

**Guild application brief (`buildGuildBrief`) — rendered in the JoinGuild success preview:**

```text
Hello — I'd like to join the Photo Studio Network Guild.

Name: {{name}}
Home city: {{homeCity}}
Cities I can work in: {{workCities, comma-joined}}
Phone / WhatsApp: {{phone}}
Craft: {{craft}}
My experience, in my own words: {{experience}}
Where you can see my work: {{links}}          ← only if provided
Women-only assignments: yes, I can take them | not for now
Availability: {{availability, comma-joined}}  ← only if any

Sent from photo-studio.online/join-guild
```

**Client match brief (`buildMatchBrief`) — rendered in the Match result preview:**

```text
Hello — I'd like to book through the Photo Studio Network.

Occasion: {{occasion headline}}
City: {{city}}
Day 1 — {{label — date | date}}
  • {{portion}}
  • {{portion}} — women-only requested    ← suffix when womenOnlyDesired
Day 2 — …
In the family's words: {{contextBrief}}          ← only if present
Around the same time: {{adjacentFamilyEvents}}   ← only if present
Photographer requested: {{name}} (the desk confirms availability first)  ← only if requested

Sent from photo-studio.online
```

- Occasion headlines (`OCCASION_HEADLINE`): `wedding arc`, `portraits/heritage`, `Atelier studio`, `cultural event`, `micro-event/Encounters`, `destination/adventure`, `corporate`, `other`.
- `toDayTable` prepends `Occasion in the family's words: {{wording}}` to the stored context brief when the code is OTHER (desk-side record; not in the WhatsApp text directly).

**Other pre-fills** (composed on pages, all via `buildWhatsAppHref`): navbar/footer `Hello — I have a question about the Photo Studio Network.`; footer booking line `Hello — I have a booking question.`; Talent CTA `Hello — I'd like to ask about photography.`; per-profile `Hello — I'd like to ask about {{first name}}.`; city pages `Hello — I'd like to ask about {{service}} photography in {{city}}.`; long-tail `Hello — I'd like to ask about {{shortLabel}} photography{{ in {{city}}}}.` (verbatim strings live in §1–§11).

### 12.3 `matcherSchema.ts` — option labels + validation messages (client-visible)

**Occasion options (`NETWORK_SAFE_OCCASIONS`, Stage 1 select):**

| code | label |
| --- | --- |
| WEDDING_ARC | `Wedding — the full arc` |
| PORTRAITS_HERITAGE | `Portraits & heritage` |
| CULTURAL_EVENT | `Cultural event` |
| DESTINATION_ADVENTURE | `Destination / adventure` |
| CORPORATE | `Corporate` |
| OTHER | `Something else` |

(Dignitas products Atelier/Encounters deliberately excluded — G6, never shown in the matcher.)

**Day-table skeletons (`OCCASION_SKELETONS`):** WEDDING_ARC → `Mehndi`, `Baraat`, `Walima`; PORTRAITS_HERITAGE → `Portrait session`; CULTURAL_EVENT → `Event day`; DESTINATION_ADVENTURE → `Day 1`; CORPORATE → `Event day`; OTHER → `Day 1`.

**Validation messages (zod):**

| Field / condition | Message |
| --- | --- |
| occasion missing | `Please choose what the occasion is` |
| portion label empty | `Name this portion (e.g. "ladies mehndi")` |
| day date empty | `Please add a date — approximate is fine` |
| day date invalid | `Use a valid date` |
| city empty | `Please choose a city` |
| days empty | `Add at least one day` |
| occasion = OTHER without wording | `Please tell us the occasion in a few words` |

### 12.4 `eiTriggers.ts` — Stage-2 panels + decision-maker tone copy

Operator-revised 2026-09-12 (C-12 → C-13 plain-voice rule): name the mechanism, never the sentiment; desk is an actor, not a persona; no unbacked refund/compensation promises.

**Trigger panels (`TRIGGER_PANELS`) — shown in Stage 2 when detected:**

| Trigger | Panel title | Panel body |
| --- | --- | --- |
| vendor_trauma_callback | `If a photographer let you down before` | `Your deposit is held by the network and released only when the work is delivered and you accept it. If a crew cannot continue, a replacement is assigned so the date holds.` 🔒 |
| women_only_reassurance | `Women-only portions` | `Portions you mark women-only go only to suppliers who field women-only teams. The desk confirms the roster with you before booking.` 🔒 |
| decision_maker_tone | `Who is this decision sitting with?` | `Tell us who's deciding and the desk will plan around their preferences — family honor, heritage, professional standards, or none of these. Optional.` |
| imminent_date_urgency | `Your date is close` | `Share what's settled so far and the desk will start on it straight away. First reply within 2 hours during business hours.` 🔒 (SLA from deskConfig) |

**Decision-maker tone profiles (`TONE_PROFILES`) — select label / stage2Line / respectLine / deskNote:**

| Select label | Stage-2 line | Respect line | deskNote (goes into WhatsApp brief) |
| --- | --- | --- | --- |
| `My mother (Ammi)` | `Tell us about the celebration — dates, city, and the days that matter most.` | `If family honor and respectful treatment are the priority, say so — the desk matches suppliers who work to that standard.` | `Ammi wants to be part of the conversation to ensure cultural protocols are honored and family honor is preserved.` |
| `My grandmother (Dadi)` | `Tell us about the celebration and any traditions the desk should know.` | `Name the traditions that matter and they go into the brief the desk works from.` | `Dadi wants to be involved to ensure traditional values and family reputation are respected.` |
| `My father (Abbu)` | `Tell us the shape of the day and the desk will plan it step by step.` | `Every payment step is published on the trust page and defined before anyone is booked.` 🔒 | `Abbu wants to discuss the logistics and professional details; the desk shares the published process in plain terms.` |
| `We are deciding together as a couple` | `Describe the celebration in your own words — contemporary, artistic, or a blend.` | `Tell us the style you both want; the process is the same for every booking.` | `The couple is deciding together; the desk keeps both partners in the conversation.` |
| `Multiple family members (family council)` | `Tell us who is hosting which portion of the day; each one is recorded separately.` | `Each family member's portion is recorded separately, so every arrangement lands in the brief.` | `Multiple family members will be involved in the final decision, so coordination may be needed.` |
| `Still discussing within family` | `Share what's settled so far; the rest can wait.` | `There's no deadline — the brief can be amended any time before booking.` | `The family is still discussing; the desk follows up gently and lets them decide in their own time.` |

### 12.5 `suppliers.ts` — registry labels + member sample content

**Badges (`BADGE_LABELS`) — exactly two public tiers; internal `tier` (lead-auteur / certified-professional / guild-apprentice) is never rendered:**

| badge | Chip label |
| --- | --- |
| network-verified | `Network-verified` |
| association-verified | `Association-verified — accreditation in progress` |

**Crafts (`CRAFT_LABELS`, 9):** `Wedding photography` · `Wedding film & cinema` · `Portrait & family` · `Event coverage` · `Commercial & brand` · `Real estate & architecture` · `Editing & retouching` · `Drone & aerial` · `Other craft`.

**Cities (`NETWORK_CITIES`, 12 — open list):** Sialkot, Lahore, Islamabad, Rawalpindi, Gujranwala, Faisalabad, Multan, Sargodha, Bahawalpur, Karachi, Peshawar, Hyderabad. `citiesWithSuppliers()` (filter chips) currently yields: Islamabad, Gujranwala, Lahore, Rawalpindi, Sialkot.

**Members (3 active — all copy below is R-27 sample-fill territory; registered in `docs/traceability/wave-4/sample-fills.md`, desk-overwritable):**

| Member | Badge | Headline (card) | Bio (profile) |
| --- | --- | --- | --- |
| Alveena Asif (`/talent/alveena`) | network-verified | `Ladies-only wedding photography and film, shot by an all-women crew.` | `Alveena Asif is the founding member of the Photo Studio Network Guild and President-designate of the Women's Wing of the All Sialkot Movie & Photographer Association. She photographs weddings the way families ask for them to be remembered: full of respect for the occasion, attentive to the women at its centre, and calm on the busiest day of the year. She works across Sialkot, Lahore, Islamabad and Rawalpindi, and leads ladies-only crews when the occasion calls for one.` |
| Rana Azaz (`/talent/rana-azaz`) | association-verified | `Wedding photography and film from a Gujranwala studio head.` | `Rana Azaz heads HS Film Productions, a wedding photography and film studio in Gujranwala. His reels follow baraats, mehndis and receptions across the Gujranwala circuit with a steady hand for colour and movement. He is association-verified, with his full network accreditation in progress at the desk.` |
| Sobia Mughal (`/talent/sobia-mughal`) | association-verified | `Gujranwala photographer — crews assembled at short notice.` | `Sobia Mughal is a Gujranwala photographer in training under Alveena Asif, the network's founding member. She covers weddings and portraits in her own right and can assemble a full crew at short notice when an occasion calls for one. Her accreditation is in progress — every booking she takes through the network carries the same deposit protection.` |

Other rendered member fields: languages (`Urdu`/`Punjabi`/`English`), associationRole (Alveena: `President-designate, Women's Wing — All Sialkot Movie & Photographer Association` → amber banner on profile), reel captions (`Wedding film reel — HS Film Productions`, `Wedding reel — Sobia Mughal`). No member sets `fromRatePKR` → every rate line currently renders `Rate advised on enquiry`.

### 12.6 `work.ts` — credited work titles

**Category pills (`WORK_CATEGORY_LABELS`):** `Weddings` · `Mehndi & celebrations` · `Portraits` · `Family`.

**18 items, all credited to Alveena — grid captions render `{{title}}` / `{{city}} · {{supplier name}}`:** Bridal portrait · Wedding couple portrait · Nikah ceremony · Reception, chandeliers · Mehndi details · Baraat entrance · Groom, sherwani & turban · Bridal jewellery · Walima portrait · Mehndi bride · Couple portrait · Outdoor couple session · A quiet moment · Sparkler entry · Mehndi dance floor · Three generations · Family moment · Family group portrait.

### 12.7 `quoteRegistry.ts` — consent-gated quotes 🔒 (G7/R-11)

Five entries exist as intake structure. **None has `consentOnFile` + `evidenceRef`, so `publishableQuotes()` returns `[]` and every quote strip on the site ("In their words" on Home, "What families said" on profiles and city pages) currently renders nothing.** Quotes may only be reworded alongside their consent records — never published or restyled into other surfaces.

| id | quote | attribution | occasion |
| --- | --- | --- | --- |
| khan-nikah-2024 | `Alveena captured our daughter's nikah with such cultural respect and artistic beauty. Every moment was preserved with dignity.` | `Khan family — nikah, 2024` | `Nikah coverage` |
| ahmed-heritage-2023 | `Three generations together — Dadi's wisdom, our love, and our children's dreams. Alveena understood what this meant to us.` | `Ahmed family — heritage portraits, 2023` | `Family portraits` |
| malik-mehndi-2024 | `Our ladies-only mehndi was honoured with complete privacy and beautiful documentation. She understands our values.` | `Malik family — mehndi, 2024` | `Ladies-only mehndi` |
| syed-wedding-2023 | `From baraat entrance to walima, every tradition was respected. The photos are our family's treasure now.` | `Syed family — wedding, 2023` | `Wedding coverage` |
| qureshi-bridal-2024 | `Our daughter's bridal portraits are museum-quality. Timeless elegance.` | `Qureshi family — bridal portraits, 2024` | `Bridal portraits` |

---

## 13. Master route & SEO index

Exact title/description strings live in the sections referenced (each page's SEO line was captured there). JSON-LD types as emitted by `src/components/SEO.tsx` consumers.

| Route(s) | On-page copy | SEO strings | JSON-LD |
| --- | --- | --- | --- |
| `/` | §1 | §1 SEO block | (per §1) |
| `/talent` | §3 | §3 SEO block + ItemList name | ItemList |
| `/talent/:slug` | §4 | §4 title/description templates | — |
| `/match` | §5 | §5 SEO block | — |
| `/work` | §6 | §6 SEO block | — |
| `/join-guild` | §7 | §7 SEO block | — |
| `/trust` | §8 | §8 SEO block | — |
| `/lahore-wedding-photographer` | §10.1 + §10.2 | §10.2 (title + description 🔒) | LocalBusiness + FAQPage + breadcrumbs |
| `/islamabad-wedding-photographer` | §10.1 + §10.3 | §10.3 | LocalBusiness + FAQPage + breadcrumbs |
| `/rawalpindi-wedding-photographer` | §10.1 + §10.4 | §10.4 | LocalBusiness + FAQPage + breadcrumbs |
| `/sialkot-wedding-photographer` | §10.1 + §10.5 | §10.5 | LocalBusiness + FAQPage + breadcrumbs |
| Long-tail programmatic (~60–120 URLs) | §11.1 template | §11.3 title/description formulas | Service + breadcrumbs |
| Pillar hubs (`/family-photography`, `/property-photography`, `/brand-commercial`, `/events-institutional`; wedding hub = `/`) | sitemap only (`buildHubLandings`) | §11.2 hub meta template | — |
| `*` (404) | §9.1 | §9.1 (noindex) | — |
| Error fallback | §9.2 | — | — |
| PageLoader | §9.3 | — | — |

**Known city-data inconsistencies to reconcile before a copy pass:** keywordGraph `CITIES` has Gujranwala but not Sialkot (§11.2); `NETWORK_CITIES` has both plus 8 more cities with no landing pages; the dedicated city pages cover Lahore/Islamabad/Rawalpindi/Sialkot.

**Dead-code copy (deletion candidates, not for rewording):** MobileContactBar (§2), `ComponentLoader`/`SectionLoader`/`ContactSkeleton`/`ImageModalSkeleton`/`EmptyState`/`ComponentSkeleton` + `PortfolioSection` (§9.3).

---

*End of inventory. Build method per operator instruction: home page first, then each page appended incrementally; every string above was transcribed from source in the same session it was read.*

<!-- END -->
