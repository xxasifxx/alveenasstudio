# Wave 1 — Matcher Regression Checklist (§4 UX rules)

Row: **MATCH-015** ("Matcher regression checklist covering all §4 UX rules") —
`docs/traceability/wave-1/W1-matcher.md`. Covers MATCH-001…014 behavior.
Executed once: **2026-09-13**. Operator sign-off: **pending (R-12)**.

Re-run anytime with:

```
npm.cmd run verify:matcher     # 32 machine checks, exit 0 = pass
npm.cmd run dev                # then walk Part B on http://localhost:<port>/match
```

---

## Part A — Machine checks (32/32 PASS)

Script: `scripts/verify/wave1-matcher.ts` (esbuild-bundled, Node). Evidence: run of
2026-09-13, `32 passed, 0 failed`.

| §4 rule | Proved by | Result |
|---|---|---|
| §4.1 Stage 1 = occasion + city + days only | [1] exactly three concern groups; thin 3-field brief validates; friendly ISO-date validation | PASS |
| §4.1 Never asked: budget / motivation / crew composition | [1] B8 banned-field source scan; G2 budget absence (MATCH-001/004) | PASS |
| §4.1 Umbrella occasion seeds the day-table | [8] wedding → mehndi / baraat / walima skeleton | PASS |
| §3.1 Portions carry women-only per portion (never event-level) | [2] womenOnlyDesired only when true; serialize → strict zod round-trip; legacy event-level flag rejected (G4) | PASS |
| §4.1 Stage 2 opens only on the 4 EI triggers | [3] neutral facts open nothing; each trigger fires alone; canonical trigger order; imminent window exactly today..+7 | PASS |
| §1.6 Tier classification internal, never client-visible | [4] TalentTier → taxonomy mapping exact; T3 never leads; women-only lead preference; B2 zero tier codes on surfaces | PASS |
| §1 association-set coverage routing | [4]/[6] un-covered city → explicit DESK_HANDOFF, never silent under-fill; registered sets route case-insensitively | PASS |
| §4.1 Single WhatsApp exit on the day-table schema | [5] day-table round-trips desk-side; zero legacy fields; client message human-readable end to end; pinned number/href/guild brief | PASS |
| §4.2 No estimates computed in the matcher | [7] rates card slot-fed; booking fee consumes DESK-008 config slot, placeholder-safe, no hardcode (MATCH-014) | PASS |
| §4.3 SLA copy spec-backed | [7] published SLA window spec-pinned and business-hours-qualified (2h within business hours; deputy, G9) | PASS |
| §6 G6 seam hygiene | [1] matcher exposes the 6-code network-safe occasion subset only — no Dignitas-channel products | PASS |

## Part B — Human walkthrough (executed 2026-09-13, desktop browser at /match)

| # | Walkthrough item | Expected | Observed | Result |
|---|---|---|---|---|
| B1 | Two-minute thin-brief path | Occasion → city → day rows with dates → exit; short brief accepted | Stage 1 renders exactly the essentials ("Three things to start"); skeleton days auto-name Mehndi/Baraat/Walima; dates accepted; "If nothing needs a closer look, your brief is ready right away — a short brief is a valid brief." | PASS |
| B2 | WhatsApp deep link carries the compiled brief | `wa.me/<pinned number>` with full human-readable text | Href `https://wa.me/923275324081?text=…` (210 chars): greeting, occasion, city, Day 1–3 with names + dates, sent-from line — no machine block. Opening the link **on a physical phone** remains a desk-side device step (not executable from this workstation). | PASS (desktop) / device step deferred |
| B3 | Trigger panels calm; tone picker renders 6 profiles | Imminent date (tomorrow) opens Stage 2 calmly; six tone options | Panel: "Your date is close — Share what's settled so far and the desk will start on it straight away. First reply within 2 hours during business hours." (calm, no compensation language). Tone picker: Ammi / Dadi / Abbu / couple together / family council / still discussing = 6. | PASS |
| B4 | Women-only checkbox at portion level only | No event-level toggle; portion rows carry the flag | Day rows instruct: "name the portions … and mark any portion women-only"; no event-level control anywhere on the page | PASS |

Handoff screen also verified: booking-fee card reads "Confirmed by the desk with your quote"
(slot placeholder, no hardcoded percent — DESK-008/MATCH-014), rates card reads "quoted by the
desk directly — never estimated here" (§4.2), city card shows the explicit desk-handoff line for
a roster-gap city (Sialkot), and the deposit line reads "held by the network — released only as
the work is delivered and you accept it" (escrow framing; suppliers never enjoy profit until
acceptance).

## Part C — Execution result

- Machine: **32 / 32 PASS** (exit 0).
- Walkthrough: **3 PASS** desktop + **1 PASS with a deferred device step** (B2 phone-open).
- No regression against prior pins: occasion subset, tier slugs, `sobia-mughal` profile slug,
  WhatsApp number `923275324081`, day-table schema.
- Operator sign-off: **pending (R-12)** — recorded in W1-matcher.md on answer.
