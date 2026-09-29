# Rewrite /join-guild to Speak to Studio Heads

## Goal

Reposition `/join-guild` from an individual-freelancer intake into a studio-owner pitch. The page should read as a commercial proposition about the studio's balance sheet: protected calendar, captured spillover, and earnings on the full event budget — not gig work, equipment hire, or "extra camera shifts."

## What Changes

### 1. Reframe the pitch around three economics

- **Protected calendar:** the desk guarantees coverage and settlement. If a crew member falls ill or gear fails, the network backfills at the agreed rate — the studio's date and reputation are not at risk.
- **Spillover capture:** the desk runs ad spend on member studio brand keywords and regional searches. When the studio is already booked, unserviceable inquiries route to a vetted peer on the network instead of being lost — and the originating studio is credited.
- **Full-budget earnings (Originator Override):** when a studio's client clears the full event through Dignitas Events (venue, catering, decor, sound), the originating studio earns 2–3% of the entire event spend, not just the media line. This replaces any need to mark up their own shoot rate.

### 2. Remove freelancer vocabulary

- Drop "extra camera shifts," "select your main craft," gig-style availability pickers as the lead framing.
- Replace with firm-level language: crews, dates per season, payroll, equipment fleet, settlement terms.
- Keep the individual operator path, but as a secondary track ("Senior Lead DP / Operator") below the studio track — not the default framing.

### 3. Two-track intake on the page

- **Track A — Studio / Firm:** business name, cities covered, crew size, peak-season date capacity, camera systems, portfolio reels, women-only crew capability (portion-level attestation, unchanged).
- **Track B — Senior Operator:** individual craft, experience, systems, links.
- Both tracks still submit through the single talent gateway (`src/lib/talent/gateway.ts`) and the one WhatsApp desk brief (`buildGuildBrief`). No new submission path — the gateway schema stays the contract; the page gains a studio-shaped field set that maps onto it (firm name → name, crew/capacity lines folded into the experience field or schema-extended fields).

### 4. Cross-vertical discovery, framed honestly

- Studio profiles carry verified collaborator tags (DJ, decor, catering, marquee) identified from ingested shoot records.
- The profile card can prompt contextual questions ("Can you recommend a DJ you worked with?") that bridge to the Dignitas intake desk.
- Plan scope: define the data shape (collaborator tags on studio records) and the copy hooks only. The RAG/chatbot backend is explicitly out of scope for this pass — the page copy must not promise a live concierge that does not exist yet.

### 5. Promotional tier copy

- State plainly how the promotional membership works: desk ad spend on the studio's own keywords, spillover routing, and the Originator Override credit when the client books other verticals through Dignitas Events.
- No referral-fee jargon; describe the outcome, not the mechanism.

### 6. The 90/10 self-insured split

- Studios may elect a 90/10 split (90% to the studio, 10% desk fee) by declining the desk's protections — no backfill guarantee, no shared gear cover, no desk-chased delivery.
- The trade-off is exposure, not just approval. The desk's milestone ladder puts a large share of every track at performance risk:
  - **Full-Service 75%:** 45% accessible before the event, 20% at ingest, 10% at completion — 30 of 75 points (40%) depend on performance.
  - **Production-Only 60%:** 40% advanced, 20% at ingest — 20 of 60 points (33%) depend on performance.
  - **90/10 self-insured:** the studio still only accesses 45% in advance, so 45 of 90 points (50%) ride on meeting the SLAs alone, with no desk backfill if they miss.
- Frame it as hard to qualify for: approval requires the studio to self-insure against the SLAs the desk sets for itself as clearing house (replacement crew at no extra cost, delivery-date guarantees, deposit custody). The studio must demonstrate it can absorb those liabilities itself.
- Position it on the page as an exception for established firms with their own bench depth, not a headline tier — the default tracks remain Full-Service 75% and Production-Only 60%.

### 7. Desk services are billed separately

- When the desk provides services (post-production, editing bench, liaison, gear cross-hire), they are charged like any other service provider's work — a separate line, never bundled into or netted against the booking fee.
- The booking fee stays clean: it is the desk's clearing and management revenue, not a wallet studios draw services from.

## What Does Not Change

- The gateway schema's B8 rule: no budget/guests/venue/coverage probes in intake.
- The single WhatsApp desk brief and desk line.
- The two default commercial tracks (Full-Service 75% / Production-Only 60%), custody and milestone rules, and all approved payment/cancellation language. The 90/10 split is an opt-out exception, not a change to those tracks.
- No backend, database, or Cloud work.

## Technical Notes

- Edit `src/pages/JoinGuild.tsx` (copy, section structure, track selector) and, if needed, extend `TALENT_APPLICATION_SCHEMA` in `src/lib/talent/gateway.ts` with optional studio fields (firmName, crewSize, seasonalCapacity) — keeping `.strict()` and the existing brief builder.
- Add collaborator-tag typing to the studio registry (`src/data/suppliers.ts`) as data shape only.
- Verify: typecheck, landing validation, sitemap, production build, and a Playwright pass over `/join-guild` on mobile and desktop.
