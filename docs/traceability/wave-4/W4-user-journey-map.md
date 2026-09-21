# Wave-4 — End-to-End User Journey Map

**Provenance:** Operator work order, 2026-09-18 — "define the requirements and criteria for a complete end-to-end user journey map that covers all core application workflows."
**Law:** R-26 (evidence tiers / no overclaims), R-27 (sample fills), R-08 (record-only money), R-15 (post-hoc desk fills), G7 (consent-before-publish).
**Scope:** the full journey surface of the built application + the wave-4 headless domain modules, as executed by the Puppeteer E2E run (`scripts/e2e/run.mjs`, evidence `wave-4/evidence/`).

---

## 1. Requirements & acceptance criteria for the journey map

The journey map is *complete* only if all of the following hold (each is machine-checked by the E2E run; see [W4-e2e-scenarios.md](W4-e2e-scenarios.md)):

| # | Requirement | Acceptance criterion |
|---|---|---|
| J1 | Every user type has an entry point | Customer `/`, Supplier `/talent` + `/join-guild`, Operator/desk via the journaled desk rails (module layer) |
| J2 | Every core workflow is traversable end-to-end | Customer: discover → two-stage match → WhatsApp handoff. Supplier: apply → application brief → (desk rails) orders/inventory/comms/report. Operator: brief → milestone protection → payout — every action journaled. Post-event: support → refund → feedback → escalation |
| J3 | Every stage transition states its gate | No stage renders past its gate (Stage 2 only on the 4 §4 triggers; VETTED only through TVC; publish only with G7 consent evidence) |
| J4 | Every failure path has an explicit resolution surface | 404 landings rejected by E2E; desk handoff for uncovered cities (DESK_HANDOFF); refund windows per §1.4; escalation ladder with PRINCIPAL ceiling |
| J5 | No money moves in software | All money moments are ledger records (R-08); CTAs hand off to WhatsApp, never to a payment form |
| J6 | Map stays honest about integration tier | Wave-4 domain modules are headless (consumed by verify suites + the in-browser E2E harness); no client UI is wired to them yet — stated, not hidden (R-26) |

---

## 2. The map — customer journey (discovery → booking handoff)

| Stage | Surface | What happens | Gate / failure path | Evidence |
|---|---|---|---|---|
| C0 Discover | `/` (home) | Hero, curated story entry points | Route must render root + hero h1 | `e2e-home.png` |
| C0a Discover (SEO) | `/lahore-wedding-photographer` + programmatic long-tail slugs | City × event × intent landing pages, one Route per registry slug | Unknown slug → 404 h1 (E2E rejects 404 h1s) | `e2e-longtail-lahore.png`, `e2e-longtail-programmatic.png` |
| C1 Trust check | `/trust` | Cancellation law verbatim, takeover = continuity, milestone protection ladder explainer, private intake (no premium marks — B4) | TRUST-007 copy honesty gate | wave-1/3 gate evidence |
| C2 Match Stage 1 | `/match` | City + dates + occasion ONLY (B8 fields absent); WEDDING_ARC seeds Mehndi/Baraat/Walima day-table; portions with per-portion women-only flag (G4) | Thin brief is valid; women-only checkbox exists at portion level ONLY | `e2e-match-stage1.png` |
| C3 Match Stage 2 | `/match` (gated) | Opens ONLY on the 4 §4 EI triggers (imminent date, women-only portion, decision-maker tone, continuity-of-crew concern). Tone picker (6 profiles), context brief, adjacent family events | Neutral facts open nothing (machine-verified) | `e2e-match-stage2.png` |
| C4 Handoff | result panel | "Your brief is ready." + WhatsApp deep link (`wa.me/923275324081`) carrying the human-readable compiled brief — city + women-only routing visible in text | No machine block in the message (C-14); no payment step anywhere (R-08) | `e2e-match-brief.png` |
| C5 Post-event | postEvent modules (headless) | Support request (dup refused) → 2h SLA clock (§4.3 business-hours) → refund request evaluated by §1.4 windows → feedback (G7 consent evidence required; public view strips client refs, attributes to booking) → escalation DESK_REVIEW → DEPUTY_REVIEW → PRINCIPAL | Zero-amount refunds emit NOTHING; consent without evidence refused at the schema; ladder refuses regression, ceiling refusal fires first | `e2e-postevent-journey.png` |

## 3. The map — supplier journey (application → operations)

| Stage | Surface | What happens | Gate / failure path | Evidence |
|---|---|---|---|---|
| S0 Discover | `/talent` | Directory of active suppliers | — | `e2e-talent-directory.png` |
| S1 Profile | `/talent/alveena` | Profile h1 "Alveena Asif"; from-rates render ONLY as "From-floor" (association minimum, B10); no tier codes (B2), no guarantee language (B3) | Unseeded from-rate → desk-quote fallback copy | `e2e-talent-profile.png` |
| S2 Apply | `/join-guild` | Unified intake gateway (TN-002): name, home city, work cities, phone, craft (+Other), experience ≥ 20 chars, availability, women-only capability → "Your application is ready to send" + WhatsApp handoff of the compiled desk brief | Strict schema refuses B8 probes; single submission path | `e2e-join-guild-form.png`, `e2e-join-guild-submitted.png` |
| S3 Orders (headless) | `supplier/engagements.ts` | Engagement actions append per (supplier, booking, kind); one of each kind per booking (dup refused); checklist in journey order; `supplierOrderBook` lists distinct bookings | Empty note refused; unknown kind refused | verify:wave4-supplier [1], E2E `e2e-supplier-journey.png` |
| S4 Inventory (headless) | `supplier/availability.ts` | Day statuses OPEN / LIMITED(+)capacity / BLOCKED(−capacity); LIMITED requires positive capacity; `isBookable`: OPEN yes, BLOCKED no, LIMITED iff booked < capacity, unset no; month calendar folds latest-wins | LIMITED without capacity refused at the schema | verify:wave4-supplier [2] |
| S5 Comms (headless) | `supplier/comms.ts` | Threads: opening message mandatory; subject prefixed into body; desk-opened thread awaits the SUPPLIER, reply flips the awaited party; duplicate thread refused; per-supplier isolation; `commsSummary` counts + latest message | Unknown thread / wrong-supplier appends refused | verify:wave4-supplier [3] |
| S6 Reporting (headless) | `supplier/report.ts` | `buildSupplierReport` folds ledger truth + engagement checklist + availability + comms per supplier — anchors, releases, fees, checklist, availability, comms in one view (MI4-true: actuals only) | Per-supplier isolation (S2 sees only its own truth) | verify:wave4-supplier [4] |

## 4. The map — operator/desk journey (the journaled stage)

Every desk decision lands in the append-only operator journal first (work-order core assumption; see [W4-operator-decision-logic.md](W4-operator-decision-logic.md)):

| Stage | Decision family | Journaled category | Hard law enforced by the machine |
|---|---|---|---|
| O1 Brief completion | Desk completes/advances a client brief | `BRIEF` | details never blank; trail must start here |
| O2 Milestone Protection advance | Ladder stage moves | `MILESTONE` | no skip/reorder; post-70% no failure path (MI2/C-16) |
| O3 Payout | Anchor evidence + release | `PAYOUT` | gate order fixed 35/35/20/10; release requires RECORDED anchor, never calendar dates (MI4) |
| O4 Platform cut | T-14 spread cut | `PLATFORM_CUT` | fires exactly at T-14, never earlier/never after refund exposure closes (MI3) |
| O5 Cancellation | Window decision | `CANCELLATION` | §1.4 verbatim + C-16 fee law; ≤48h full; 48h→T-14 50% initial + fees; inside T-14 excess above the 70% pool; credit net of receipted sunk costs (MI5) |
| O6 SLA response | Inbound handling | `SLA` | 2 business hours (§4.3); deputy response counts |
| O7 Continuity | Kit compile / takeover | `CONTINUITY` | continuity, never compensation (B3) |
| O8 Config fill | R-15 slot fill | `CONFIG_FILL` | sample values overwritable by the desk, zero code change (R-27) |
| O9 Supplier actions | engagements/availability/comms | `SUPPLIER` | laws of §3 above |
| O10 Post-event | support/refunds/feedback/issues | `POST_EVENT` | laws of C5 above |

**Booking-trail invariant:** per booking the trail must contain BRIEF → MILESTONE → PAYOUT **in order** — `assertBookingTrail` throws on a missing or out-of-order entry, naming positions (the machine-check of "every operator action is properly logged"). **Full journey traversal:** `e2e-desk-journey.png` (6/6 checks green).

## 5. Journey completion statement

All six E2E UI journeys and three in-browser module journeys passed (31/31 checks, 0 page errors) against the real built app on 2026-09-19 — the map above is traversed, not drawn. What the map deliberately does NOT claim: client UI for the wave-4 headless modules (orders/inventory/comms/report/support/refund/feedback/escalation surfaces are verified at the module tier, in a real browser via the harness, but not yet rendered as pages); money reality (R-08/R-26 — record-only, world reconciliation stays with the desk).
