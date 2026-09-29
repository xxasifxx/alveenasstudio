# Rewrite /join-guild: Disambiguate at the Hero, Speak to Studio Archetypes

## Goal

Rebuild `/join-guild` as a studio-owner pitch with two jobs: let a visitor identify themselves at the hero, and then show only the content relevant to their self-assessed archetype. Today the page reads like a freelancer gig intake ("extra camera shifts," "select your main craft") — wrong audience, wrong vocabulary, one undifferentiated wall of text.

## Page Structure

### 1. Hero — disambiguation first

One headline that names the trade plainly, then a single question that splits the audience. The visitor picks which they are before seeing anything else:

- **Studio / firm owner** — runs payroll, owns an equipment fleet, books five to ten wedding dates a peak weekend. Default path.
- **Senior lead DP / operator** — technical discipline, verified camera systems, shoots under their own name or as lead for others.
- **Peer vendor / affiliated trade** — marquee, decor, sound, catering, transport firms that work alongside media crews. (Copy hooks only; no backend.)

Each choice is a real decision, not decoration: it selects which sections, economics, and intake form the visitor sees below. Selection is client-side state on the page — no routing needed.

### 2. Archetype content — what each path shows

**Studio / firm owner path:**
- **Protected calendar:** the desk novates the contract and guarantees settlement. A crew member falls ill or gear fails, the network backfills at the agreed rate — the studio's date and reputation hold.
- **Spillover capture:** the desk runs ad spend on the studio's brand keywords and regional searches. When the studio is already booked, unserviceable inquiries route to a vetted peer on the network instead of dying — and the originating studio is credited.
- **Originator Override:** when the studio's client clears the full event through Dignitas Events (venue, catering, decor, sound), the studio earns 2–3% of the entire event spend. This is the alternative to marking up their own rate.
- **The two default commercial tracks**, stated plainly:
  - **Full-Service 75%** — services bundled. Milestone ladder: 45% accessible before the event, 20% at ingest, 10% at completion — 30 of 75 points (40%) ride on performance.
  - **Production-Only 60%** — editing bundled. 40% advanced, 20% at ingest — 20 of 60 points (33%) ride on performance.
- **The 90/10 self-insured exception.** Studios may elect 90/10 by declining the desk's protections — no backfill, no shared gear cover, no desk-chased delivery. Exposure goes up, not just approval difficulty: the studio still accesses only 45% in advance, so 45 of 90 points (50%) ride on meeting the SLAs alone, with no desk backfill if they miss. Qualification is hard — the studio must self-insure against the SLAs the desk sets for itself as clearing house (replacement crew at no extra cost, delivery-date guarantees, deposit custody). Positioned as an exception for established firms with their own bench depth, not a headline tier.
- **Desk services bill separately.** When the desk provides services (post-production, editing bench, liaison, gear cross-hire), they are charged like any other service provider's work — a separate line, never netted into the booking fee. The booking fee stays clean: it is the desk's clearing and management revenue.

**Senior operator path:**
- Named-creative framing: how the desk presents them to clients, verified systems, portfolio reels, women-only portion-level attestation (`womenOnlyCapable`, unchanged).
- Deployment through member studios' crews, not gig-matching language.

**Peer vendor path:**
- How media crews already in the network identify the vendors they work with, and how a peer firm enters that graph. Framed as visibility inside real shoot records.

### 3. Intake forms — one gateway, shaped per archetype

- All paths still submit through the single talent gateway (`src/lib/talent/gateway.ts`) and the one WhatsApp desk brief (`buildGuildBrief`). No new submission path.
- The gateway schema stays `.strict()` with its B8 rule: no budget/guests/venue/coverage probes. Studio-shaped fields are optional additions (firm name, crew size, peak-season capacity) that the brief builder folds in.
- The page shows the field set matching the chosen archetype; the freelancer-style picker is no longer the default.

### 4. Referral ask inside the intake

Every intake path (all three archetypes) ends with one optional step:

- **"Do you recommend a vendor or another studio you work with?"** — a short ask to name firms in other verticals (DJ, decor, sound, catering, marquee, transport) or peer studios, with a contact field for each.
- On submission the page generates a shareable referral link for the applicant — client-side link construction (e.g. `photo-studio.online/join-guild?ref=<code>` plus a prefilled WhatsApp share text naming the referrer). No backend tracking in this pass; the desk reconciles attributions on the WhatsApp line.
- The referral bonus is stated honestly per the desk's loyalty rules: transferable credit, desk-discretionary amount, issued only after the referred firm signs up AND a booking through them fully resolves. No instant-cash promises, no invented numbers.
- Copy hook ties back to the cross-vertical idea: the referrer's named collaborators become the verified collaborator tags on their studio profile once ingested.
### 5. Cross-vertical discovery, framed honestly

- Studio profiles carry verified collaborator tags (DJ, decor, catering, marquee) identified from ingested shoot records.

- The profile card can prompt contextual questions ("Can you recommend a DJ you worked with?") bridging to the Dignitas intake desk.
- Scope: data shape (collaborator tags on studio records) and copy hooks only. No RAG/chatbot backend in this pass — the copy must not promise a live concierge that does not exist yet.

## What Does Not Change

- The default tracks Full-Service 75% / Production-Only 60%; the 90/10 split is an opt-out exception.
- Custody, milestone, ingest, and discipline rules from the clearing-desk model.
- Approved payment, cancellation, and legal-role language ("Managed Marketplace Administrator and Authorized Collection Agent"); no banned terminology.
- No backend, database, or Cloud work.

## Technical Notes

- Edit `src/pages/JoinGuild.tsx`: hero archetype selector, per-archetype sections, track-specific field sets.
- Extend `TALENT_APPLICATION_SCHEMA` in `src/lib/talent/gateway.ts` with optional studio fields (firmName, crewSize, seasonalCapacity); extend the brief builder in `src/lib/whatsapp.ts` to include them when present.
- Add collaborator-tag typing to the studio registry (`src/data/suppliers.ts`) as data shape only.
- Verify: typecheck, landing validation, sitemap, production build, and a Playwright pass over `/join-guild` on mobile and desktop covering all three archetype paths.
