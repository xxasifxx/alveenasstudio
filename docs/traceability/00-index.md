# Traceability Matrix — Spec v3 — Photo Studio Network

**Provenance:** Compiled 2026-09-11 from `Spec v3 - Photo Studio Network.md` (single source of execution truth, repo root), the repo-context review log, and fourteen operator rulings (R-01…R-14, see [99-assumptions.md](99-assumptions.md)). No code was written during matrix development.

**Version:** v1.0 (amended R-15, 2026-09-11) — frozen after post-development validation (coverage confirmed; dependency/gate/MI mappings confirmed; OPS-001 pulled forward to Wave 1; blocked desk inputs reclassified as non-blocking post-hoc fills). Handoff entry point for the executing agent. **A1 (2026-09-12):** operator-directed scope addition — `wave-2/W2-talent-network.md` (TN-001…012) implementing Spec §A1 (Talent Network & Franchise Architecture); no pre-existing row amended. **A2 (2026-09-12):** operator-declared clarification — `wave-2/W2-payment-window.md` (PW-001…004) implementing Spec §A2 (Payment Window & Supplier-Securing Deposits); no pre-existing row amended. **A3 (2026-09-16):** operator-declared restatement — received-side milestone protection ladder + T14_MISSED chase, Managed Warranty Posture, tripartite MSA — Spec §A3; rulings R-16…R-22 registered in [99-assumptions.md](99-assumptions.md); stale 25/70/20/10 received-side shorthand reconciled (§2 MI2, §4 DESK-002/TRUST-004, §5 coverage) and TRUST-004/TN-005/TN-006 description text aligned — no Action IDs changed, no statuses altered (GOVERNANCE C-19). **A4 (2026-09-18/19):** operator work order executed as Wave 4 — operator action journal (`src/lib/desk/operatorActions.ts`), supplier operations modules (`src/lib/supplier/{engagements,availability,comms,report}.ts`), post-event resolution modules (`src/lib/postEvent/{support,refunds,feedback,escalation}.ts`), R-27-authorized sample fills (register: [wave-4/sample-fills.md](wave-4/sample-fills.md)), wave-4 verify suites + CI workflow, live Puppeteer E2E (VERDICT PASS 31/0/0, 2026-09-19). W4-001…018 registered in [wave-4/W4-wave-matrix.md](wave-4/W4-wave-matrix.md); ruling R-27 registered in [99-assumptions.md](99-assumptions.md); no pre-existing row amended.

**Structure:** Wave folders = execution sessions. One tagged doc per sub-agent responsibility. Every row is greppable by Action ID across all docs.

---

## 1. Execution Protocol (binding)

1. One wave = one session. The session orchestrator reads `00-index.md`, `99-assumptions.md`, `GOVERNANCE.md` (repo root), and its wave folder only.
2. Each sub-agent reads ONLY its own tagged doc plus the Spec v3 sections cited in its rows. Never load unrelated docs.
3. Sequencing inside a session: executing agent decides (R-06). The §7 build order is the default drift-reference.
4. Status transitions: `Not Started → In Progress → Complete → Verified`.
   - `Complete` = the row's Outcome Verification Criteria demonstrably met.
   - `Verified` = operator (Alveena) sign-off recorded on the row. Operator sign-off is required for EVERY row (R-12). No self-certified closure.
5. Rows marked `Blocked – desk input` are NON-BLOCKING (R-15): the build never waits on them. Dependent rows build the consumption point (config slot, field, template) with a placeholder-safe default and proceed. Desk values are filled post hoc without reopening the build. Values are never guessed or invented — only deferred.
6. Harvest-before-archive ordering is mandatory for all CLEAN rows (G10).
7. Money rows: no payout gate may be skipped or reordered (MI1–MI5).
8. Sequential edits only on any single file — parallel same-file edits clobber (Wave-1 incidents; defect D-11).

## 2. Column Legend (identical in every doc)

| Column | Meaning |
|---|---|
| Action ID | Stable greppable ID: `<TAG>-NNN` |
| Action Description | Outcome-focused task; no code boilerplate |
| Associated Specification Requirement | Spec v3 section(s) the row implements |
| Responsible Stakeholder | Role label(s); implementation rows pending assignment (R-03) |
| Dependencies | Predecessor row IDs and/or external prerequisites |
| Timeline Milestone | Wave label (R-01) — a wave is one session |
| Compliance Check | Gates G1–G10, boundaries B1–B10, money invariants MI1–MI5 touched by the row |
| Completion Status | Not Started / In Progress / Blocked – desk input / Complete / Verified |
| Outcome Verification Criteria | Objective, checkable evidence of completion |

**Shorthand:** `G#` = §6 verification gate. `B#` = §5 boundary in listed order (1: no T3/apprentice lead on milestone-protected events; 2: no public tier codes; 3: no guarantee on off-platform money or unreported add-ons; 4: no Dignitas branding cross-leakage; 5: no payout without gate evidence; 6: no refund inside T-14 beyond documented commitments; 7: no publish without verified consent/grant; 8: no budget/motivation/crew-composition intake fields; 9: no admin console in the 90-day window; 10: minimums are floors, supplier rates are quotes).
`MI#` = §3.4 money invariants:
- MI1: 70% supplier pool never disbursed as desk profit; ledger must reconcile.
- MI2: Received-side ladder 25 / 25 + stipulated fee / 70 by T-14 / 90 / 100 (Spec §A3.1) — each stage gated by the prior stage; no compression.
- MI3: Platform cut only at T-14; never before; never after refund exposure closes.
- MI4: Supplier payout 35/35/20/10 anchored to actual evidence moments (shift-end, mid, wrap, handover), never calendar-only.
- MI5: Cancellation credit = 50% of face value net of sunk costs; full refund only where the law's T-14/48h windows say so.

## 3. Wave Map (R-01, R-05: wave = one session with arbitrarily many sub-agents)

| Wave | Folder | Tagged docs (sub-agent responsibilities) | §7 scope |
|---|---|---|---|
| Wave 1 | [wave-1/](wave-1/) | W1-desk-readiness (DESK-001…010 + OPS-001 pulled forward) · W1-matcher (MATCH-001…015) · W1-trust-policy (TRUST-001…008) · W1-governance (GOV-001…002) | §7.1 desk · §7.2 matcher · §7.3 trust/policy + governance carry-through |
| Wave 2 | [wave-2/](wave-2/) | W2-supplier-onboarding (ONB-001…009) · W2-talent-surfaces (TALENT-001…005) · W2-dignitas-channel (DIGN-001…006) · W2-loyalty-rails (LOYAL-001…006) · W2-talent-network (TN-001…012, Amendment A1) · W2-payment-window (PW-001…004, Amendment A2) | §7.4 supplier rails · §7.5 talent surfaces · §7.6 Dignitas · §7.7 loyalty · §A1 talent network & franchise · §A2 payment window (as reconciled by §A3) |
| Wave 3 | [wave-3/](wave-3/) | W3-cleanup-deprecation (CLEAN-001…010) · W3-verification-gates (GATE-001…010) · W3-desk-operations (OPS-002…015; OPS-001 relocated to Wave 1) | §7.8 cleanup + §6 gate run + ops handover |
| Wave 4 | [wave-4/](wave-4/) | W4-wave-matrix (W4-001…018, Amendment A4) · W4-user-journey-map · W4-operator-decision-logic · W4-e2e-scenarios · W4-validation-report · sample-fills (R-27 register) · evidence/ | Operator work order: operator journal · supplier operations · post-event resolution · sample fills · wave-4 verify suites + CI · live Puppeteer E2E |

Total: 130 action rows in 14 tagged docs (112 across the original waves + A1 + A2 + A3; W4-001…018 added by operator work order [A4], 2026-09-18; no pre-existing row amended; A3 (2026-09-16) aligned TRUST-004/TN-005/TN-006 description text — no Action IDs or statuses changed). Sequencing across waves follows §7 order (§A1–§A2 execute inside Wave 2; Wave 4 = operator work order); sequencing inside a session is the executing agent's call (R-06).

## 4. Global ID Registry

### DESK (wave-1/W1-desk-readiness.md)
| ID | Row |
|---|---|
| DESK-001 | Bookings ledger template (day-table: days[]/portions[]) |
| DESK-002 | Milestone Protection ladder state machine vantage (five-rung tracking, §A3.1) |
| DESK-003 | Supplier payout schedule tracker (35/35/20/10 evidence anchors) |
| DESK-004 | Platform-cut T-14 alarm |
| DESK-005 | Cancellation law desk checklist (48h / T-14 / credit math) |
| DESK-006 | Takeover guarantee continuity kit |
| DESK-007 | Deputy identity record — BLOCKED, desk names deputy |
| DESK-008 | Booking-fee % config — BLOCKED, desk sets number |
| DESK-009 | Family-chain loyalty desk view |
| DESK-010 | 2h SLA response tracker (§4) |

### MATCH (wave-1/W1-matcher.md)
| ID | Row |
|---|---|
| MATCH-001 | Remove budget field from intake (14 live hits baseline) |
| MATCH-002 | Remove motivation/occasion intake probing (B8) |
| MATCH-003 | Day-table portion model: replace event-level womenOnly boolean with per-portion womenOnlyDesired |
| MATCH-004 | Remove secondShooter/crew-composition intake (B8; whatsapp.ts + Match.tsx baseline) |
| MATCH-005 | Stage 1 matcher: city + dates + event type only |
| MATCH-006 | Stage 2 gate: 4 EI triggers only (per §4) |
| MATCH-007 | City floor filter hook (cityFloors.ts missing — create path contract) |
| MATCH-008 | Association-set coverage routing (G5) |
| MATCH-009 | womenOnlyDesired portion propagation to supplier view |
| MATCH-010 | No public tier codes anywhere in matcher output (B2) |
| MATCH-011 | WhatsApp deep-link payload rebuilt on day-table schema |
| MATCH-012 | Matcher copy audit: kill unbacked promises (2h / full refund) |
| MATCH-013 | T1/T2/T3 taxonomy routing integrity |
| MATCH-014 | Booking-fee display consumes DESK-008 config (no hardcode) |
| MATCH-015 | Matcher regression checklist vs §4 UX rules |

### TRUST (wave-1/W1-trust-policy.md)
| ID | Row |
|---|---|
| TRUST-001 | /trust page route exists (absent at baseline) |
| TRUST-002 | Cancellation law published verbatim (48h / T-14 windows) |
| TRUST-003 | Takeover guarantee published (continuity, never compensation) |
| TRUST-004 | Milestone Protection ladder explainer for clients (five rungs, §A3.1) |
| TRUST-005 | Dignitas premium channel explainer (no matcher exposure) |
| TRUST-006 | Privacy/consent statement (G7 groundwork) |
| TRUST-007 | No unbacked claims: copy audit vs §1 commercial reality |
| TRUST-008 | Trust page sign-off gate (operator + G-check) |

### GOV (wave-1/W1-governance.md)
| ID | Row |
|---|---|
| GOV-001 | Deprecation manifest adoption: harvest-then-archive rule ratified as standing order |
| GOV-002 | Change-control: any schema change must cite spec section + update ledger template (DESK-001) |

### ONB (wave-2/W2-supplier-onboarding.md)
| ID | Row |
|---|---|
| ONB-001 | Supplier record contract (§3.3 fields) implemented |
| ONB-002 | fromRatePKR seeded for active suppliers (unseeded at baseline) |
| ONB-003 | Payout anchors 35/35/20/10 encoded as evidence moments (MI4) |
| ONB-004 | Consent capture per supplier (G7) |
| ONB-005 | Minimums-as-floors, rates-as-quotes in supplier copy (B10) |
| ONB-006 | Portion-level women-only capability flag per supplier (G4) |
| ONB-007 | Supplier whitelist vs association-set floors (G5) |
| ONB-008 | Association partner list — BLOCKED, desk supplies partners |
| ONB-009 | Supplier onboarding regression checklist vs §3.3 |

### TALENT (wave-2/W2-talent-surfaces.md)
| ID | Row |
|---|---|
| TALENT-001 | Talent-facing surfaces consume day-table portions |
| TALENT-002 | Payout status visibility per anchor (35/35/20/10) |
| TALENT-003 | Talent copy: no tier codes, no guarantee language (B2/B3) |
| TALENT-004 | Women-only portion assignments honor womenOnlyDesired (G4) |
| TALENT-005 | Talent surface regression vs §3.1/§3.3 contracts |

### DIGN (wave-2/W2-dignitas-channel.md)
| ID | Row |
|---|---|
| DIGN-001 | Client-blind seam implemented (§1 Dignitas) |
| DIGN-002 | No branding cross-leakage standard↔premium (B4) |
| DIGN-003 | Premium pricing mechanics isolated from matcher |
| DIGN-004 | Dignitas milestone protection rides same ladder (MI2) |
| DIGN-005 | Dignitas copy review (no tier-code leakage) |
| DIGN-006 | Dignitas channel acceptance checklist |

### LOYAL (wave-2/W2-loyalty-rails.md)
| ID | Row |
|---|---|
| LOYAL-001 | Family-chain ledger schema (§3.5) |
| LOYAL-002 | Loyalty accrual rules wired to completed events |
| LOYAL-003 | Loyalty redemption constraints (no cash-out illusion) |
| LOYAL-004 | Referral amount config — BLOCKED, desk sets value |
| LOYAL-005 | Ledger reconciliation report (MI1 consistency) |
| LOYAL-006 | Loyalty rails acceptance checklist |

### TN (wave-2/W2-talent-network.md — Amendment A1)
| ID | Row |
|---|---|
| TN-001 | Centralized Talent Pool candidate schema + status state machine |
| TN-002 | Unified intake gateway surface (single application path, all entrants) |
| TN-003 | Technical Verification Checkpoint (TVC) rubric engine (4 operator-declared domains) |
| TN-004 | TVC evidence capture + results registry (R-11) |
| TN-005 | MSA template system (tripartite per engagement, R-17; active-MSA gate on pool access) |
| TN-006 | Deployment rate schedule (per-city/tier day-rate card; floors = minimum underwriting rate R-18; numbers desk-filled R-15) |
| TN-007 | Asset-handling compliance standard (feeds 20% gate + G2) |
| TN-008 | Access revocation flow (due-process chain; R-08 record-only) |
| TN-009 | Deployment-ready roster view (POOL_ACTIVE ∩ MSA-valid) |
| TN-010 | Workforce Deployment Playbook bundle export |
| TN-011 | Franchise parameterization + licensee onboarding kit |
| TN-012 | Talent-network acceptance checklist vs §A1 |

### PW (wave-2/W2-payment-window.md — Amendment A2)
| ID | Row |
|---|---|
| PW-001 | Payment window state machine [confirm+48h, T-14) on booking record |
| PW-002 | Desk notice + sliding-scale deposit calculator (25%–70% cumulative; R-15 factors) |
| PW-003 | Interim deposit application (early partial FUNDED_70 fill; §1.4-exclusive refunds) |
| PW-004 | Payment-window acceptance checklist vs §A2 |

### CLEAN (wave-3/W3-cleanup-deprecation.md)
| ID | Row |
|---|---|
| CLEAN-001 | Harvest ConsultationTypes.ts then archive |
| CLEAN-002 | Harvest toneAdapter.ts then archive |
| CLEAN-003 | Harvest narrativeBuilder.ts then archive |
| CLEAN-004 | Archive 9 orphaned components (list in doc) |
| CLEAN-005 | Remove supabase from package.json (line 45 baseline) |
| CLEAN-006 | Consolidate 3 lockfiles → 1 |
| CLEAN-007 | Purge budget/secondShooter/event-womenOnly residue repo-wide |
| CLEAN-008 | Apply long-pending diffs (whatsapp.ts, Match.tsx, Trust.tsx, cityFloors.ts, deskSignals.ts) or supersede |
| CLEAN-009 | Verify /archive exists and dead code unreachable (G10) |
| CLEAN-010 | Deprecation report: harvested assets logged before deletion |

### GATE (wave-3/W3-verification-gates.md)
| ID | Row |
|---|---|
| GATE-001 | G1 Milestone Protection integrity run |
| GATE-002 | G2 Matcher intake absence run (B8 fields gone) |
| GATE-003 | G3 Portion-level women-only run (G4-supporting) |
| GATE-004 | G4 City floor coverage run (association-set G5) |
| GATE-005 | G5 Dignitas seam isolation run (B4) |
| GATE-006 | G6 Cancellation law conformance run (48h/T-14/credit) |
| GATE-007 | G7 Consent-before-publish run |
| GATE-008 | G8 Deprecation harvest-then-archive run |
| GATE-009 | G9 Copy honesty run (no unbacked claims) |
| GATE-010 | G10 Full-suite regression + operator walkthrough |

### OPS (OPS-001 → wave-1/W1-desk-readiness.md · OPS-002…015 → wave-3/W3-desk-operations.md; relocation by operator validation, IDs unchanged)
| ID | Row |
|---|---|
| OPS-001 | Segregated milestone protection account setup — BLOCKED, desk action |
| OPS-002 | Day-1 booking rehearsal on ledger template (DESK-001) |
| OPS-003 | Ladder stage transition drill (MI2, all 4 stages) |
| OPS-004 | Payout anchor drill with evidence capture (MI4) |
| OPS-005 | T-14 platform cut drill (MI3) |
| OPS-006 | Cancellation drill: 48h window case |
| OPS-007 | Cancellation drill: T-14 credit case (MI5 math) |
| OPS-008 | Takeover drill: deputy assumes continuity kit (DESK-006/007) |
| OPS-009 | Women-only portion staffing drill (G4 evidence) |
| OPS-010 | Association-set floor drill (G5 evidence) |
| OPS-011 | Dignitas booking dry-run (seam intact, B4) |
| OPS-012 | Family-chain loyalty accrual dry-run |
| OPS-013 | 2h SLA monitoring drill (§4, DESK-010) |
| OPS-014 | Incident/exception log + escalation path |
| OPS-015 | Operations handover pack + final operator sign-off |

### W4 (wave-4/W4-wave-matrix.md — Amendment A4)
| ID | Row |
|---|---|
| W4-001 | Completed-work review baseline (full verify/exercise/build re-run) |
| W4-002 | Puppeteer/E2E capability assessment (browser env, automation, debugging, CI/CD) |
| W4-003 | Operator action journal (timestamps, actors, details; append-only monotonic; booking-trail assertion) |
| W4-004 | Supplier order management (engagements: append, dup-refusal, checklist, order book) |
| W4-005 | Supplier inventory updates (availability: OPEN/LIMITED/BLOCKED, capacity law, latest-wins calendar) |
| W4-006 | Supplier communication tools (comms: mandatory opening message, per-supplier isolation, summary) |
| W4-007 | Supplier reporting dashboard (report: folds ledger + checklist + availability + comms per supplier) |
| W4-008 | Post-event support requests (support: trail-derived states, SLA outbound moments) |
| W4-009 | Return/refund processing (refunds: §1.4 windows, R-08 record-only, zero-emits-nothing) |
| W4-010 | Consent-gated feedback (feedback: G7 declaration, consent amendment, client-ref-stripped public view) |
| W4-011 | Issue escalation workflow (escalation: DESK_REVIEW→DEPUTY_REVIEW→PRINCIPAL, ceiling-first) |
| W4-012 | R-27 sample fills (9 slots) + register; spec pins untouched; refusal paths re-proven via injection |
| W4-013 | Wave-4 verify suites + npm scripts + CI workflow (verify:wave4 = 48/0) |
| W4-014 | Live Puppeteer E2E: 6 UI + 3 module journeys, screenshot + JSON evidence, CI artifact lane (31/0/0) |
| W4-015 | User journey map (W4-user-journey-map.md, J1–J6 criteria) |
| W4-016 | Operator decision logic (W4-operator-decision-logic.md, assumed-vs-enforced split) |
| W4-017 | Configuration validation report on populated data (W4-validation-report.md) |
| W4-018 | Operator sign-off on wave-4 rows (R-12) — Not Started, operator |

## 5. Spec Coverage Map (every §7 item and §6 gate → rows)

| Spec section | Requirement | Rows |
|---|---|---|
| §1 milestone protection ladder / §A3.1 | Received-side client ladder (five rungs) | DESK-002, TRUST-004, GATE-001 |
| §1 payout machine | Supplier 35/35/20/10 anchors | DESK-003, ONB-003, TALENT-002, OPS-004 |
| §1 platform cut | Cut at T-14 only | DESK-004, OPS-005 |
| §1 takeover | Continuity guarantee, never compensation | DESK-006, DESK-007, TRUST-003, OPS-008 |
| §1 cancellation law | 48h / T-14 / 50% credit | DESK-005, TRUST-002, OPS-006, OPS-007 |
| §1 pricing/taxonomy | T1/T2/T3, floors vs quotes | MATCH-013, ONB-005, MATCH-014 |
| §1 loyalty | Family-chain ledger | DESK-009, LOYAL-001…006, OPS-012 |
| §1 Dignitas | Client-blind premium seam | DIGN-001…006, TRUST-005, OPS-011 |
| §2 deprecation manifest | Harvest-then-archive | GOV-001, CLEAN-001…010, GATE-008 |
| §3.1 day-table | days[]/portions[]/womenOnlyDesired | DESK-001, MATCH-003, MATCH-009, TALENT-001, TALENT-004 |
| §3.2 milestone protection state machine | Stage-gated transitions | DESK-002, OPS-003, GATE-001 |
| §3.3 supplier record | Fields incl. fromRatePKR | ONB-001, ONB-002, ONB-009 |
| §3.4 money invariants | MI1–MI5 | Gates + OPS drills (per MI# shorthand) |
| §3.5 family ledger | Loyalty ledger contract | LOYAL-001, LOYAL-005 |
| §4 UX rules | Two-stage matcher, B8 fields, 4 EI triggers, 2h SLA, trust page | MATCH-001…015, DESK-010, TRUST-001…008, OPS-013 |
| §5 boundaries B1–B10 | Standing prohibitions | Cited per-row in Compliance Check column |
| §6 gates G1–G10 | Verification gates | GATE-001…010 (one row per gate) |
| §7.1 | Desk readiness | DESK-001…010 |
| §7.2 | Matcher | MATCH-001…015 |
| §7.3 | Trust + policy | TRUST-001…008, GOV-001…002 |
| §7.4 | Supplier rails | ONB-001…009 |
| §7.5 | Talent surfaces | TALENT-001…005 |
| §7.6 | Dignitas | DIGN-001…006 |
| §7.7 | Loyalty | LOYAL-001…006 |
| §7.8 | Cleanup | CLEAN-001…010 |
| §A1 talent network (Amendment A1) | Centralized pool, unified gateway + TVC, MSA layer, revocation, franchise playbook | TN-001…012 |
| §A2 payment window (Amendment A2) | Window state machine, sliding-scale desk notice, interim deposit → early ladder fill | PW-001…004 |

## 6. Repo Baseline (verified read-only 2026-09-11 — all rows start `Not Started`)

| Finding | Evidence | Affects rows |
|---|---|---|
| budget field live | 14 hits in Match.tsx | MATCH-001, GATE-002 |
| secondShooter live | Match.tsx, whatsapp.ts | MATCH-004, CLEAN-007 |
| Event-level womenOnly boolean | Match.tsx:119 `z.boolean()` form-level | MATCH-003 |
| womenOnly spread | 6 files | MATCH-003, GATE-003 |
| supabase dependency | package.json:45 | CLEAN-005 |
| 3 lockfiles | bun.lock, bun.lockb, package-lock.json | CLEAN-006 |
| Dead consultation flow present | ConsultationTypes.ts, toneAdapter.ts, narrativeBuilder.ts | CLEAN-001…003 |
| No /archive | directory absent | CLEAN-009 |
| 9 orphaned components | present, unreferenced | CLEAN-004 |
| No /trust route | App.tsx lacks route | TRUST-001 |
| cityFloors.ts, deskSignals.ts, Trust.tsx missing | files absent | MATCH-007, CLEAN-008, TRUST-001 |
| fromRatePKR optional, unseeded | suppliers.ts | ONB-002 |
| Pending diffs never applied | whatsapp.ts, Match.tsx, Trust.tsx | CLEAN-008 |

### 6a. Wave-1 exit-state (migrated 2026-09-16 from 00-mandate-harvest §3 per R-23 — Wave 2 extends, never regresses)

| Item | Content |
|---|---|
| Verification baseline at Wave-1 close | `tsc` exit 0 · `verify:desk` 33/33 · `verify:matcher` 32/32 · `exercise:desk` 13/13 |
| Known code trap | `tsconfig.app.json` sets `strict:false` → zod `z.infer` marks every property optional; re-map explicitly at submit boundaries (Wave-1 precedent: `Match.tsx` `submitBrief` days re-mapping) |
| Wave-1 code assets consumed by Wave 2 (verified stable 2026-09-15) | `src/lib/desk/{dayTable,ledger,milestoneLadder,payouts,cancellation,continuityKit,slaTracker,loyaltyView}.ts` · `src/config/deskConfig.ts` · `src/lib/{cityFloors,associationSets,matcherSchema,eiTriggers,matcherRouting,whatsapp}.ts` · `src/data/quoteRegistry.ts` (consentOnFile + evidenceRef gate) · `src/pages/{Trust,Match,Index,JoinGuild,TalentProfile}.tsx` · `scripts/verify/{wave1-desk,wave1-matcher}.ts` · `scripts/exercises/wave1-desk-exercises.ts` |
| Real-world desk anchor | 44 real events · PKR 7,281,000 · 34 families · drift 0 (`docs/BUSINESS_ACTIVITY_STORY.md`, `business_analysis.csv`) — R-11 evidence source; consumed by LOYAL rails |
| GOVERNANCE append discipline | Appends are surgical and verified immediately after write (mid-write truncations recorded at C-11, C-15) |

### 6b. Wave-2 exit-state (recorded 2026-09-18 at wave-3 preparation — Wave 3 extends, never regresses)

| Item | Content |
|---|---|
| Verification baseline at Wave-2 close | `verify:wave2` 66/66 · `verify:desk` 33/33 · `verify:matcher` 32/32 · `exercise:desk` 13/13 · `tsc -p tsconfig.app.json --noEmit` exit 0 |
| Known tsc trap | Root `tsconfig.json` has `"files": []` and checks nothing; the app-config `tsc -p tsconfig.app.json --noEmit` is the real type gate; the esbuild bundle step inside every `verify:*`/`exercise:desk` script is the first real module resolver |
| Wave-2 code assets consumed by Wave 3 (verified on disk 2026-09-18) | `src/lib/desk/`: talentCandidate, supplierRecord, supplierConsent, payoutAnchors, onboardingFloors, depositNotice, paymentWindow, interimDeposits, loyaltyAccrual, loyaltyRedemption, loyaltyReport, familyChainLedger, womenOnlyAssignment, dignitasSeam · `src/lib/talent/`: gateway, tvcRubric, tvcRegistry, msaTemplates, deploymentRates, assetCompliance, accessRevocation, roster, playbook, franchise, payoutVisibility · `src/lib/dignitas/`: pricingIsolation, premiumCopyAudit, brandingSweep · `src/lib/talentAssignmentView.ts` · `scripts/verify/wave2-roots.ts` |
| Wave-2 traps carried forward | Phantom scan paths — a wrong relative path scans nothing and still "passes" (DIGN-003 class); copy gates must scan compiled/rendered output, not source comments (bundles strip comments); D-11 — sequential edits only on any single file; read status cells fresh from disk, never from chat memory |
| CLEAN-008 staleness finding | 4 of CLEAN-008's 5 target files (whatsapp.ts, Trust.tsx, Match.tsx, cityFloors.ts) were rewritten in Wave 1 and exist in final form; `src/lib/deskSignals.ts` was never created — CLEAN-008 dispositions must be re-derived against current disk state, not the 2026-09-11 baseline |
| Dead-code inventory for the CLEAN pass | `components/`: ImprovedHero, HeroBubbles, HeroConsultation, StandardTiers · `utils/`: narrativeBuilder, whatsappMessageBuilder, toneAdapter · `types/`: ConsultationTypes · `content/`: ReferralTestimonials — unreferenced orphans per Spec §2.1; harvest-then-archive per GOV-001 before any removal |
| R-12 closure path (R-25) | Wave-2 rows (41 Complete + ONB-002 Blocked) flip `Complete` → `Verified` at GATE-010 / OPS-015 on passing-gate evidence — no pre-Wave-3 interrogation round; ONB-002 stays Blocked – desk input (R-15) |
| Status provisionality (R-26) | Every `Complete`/`Verified` across waves 1–3 is machine-tier evidence only — provisional bookkeeping, not truth (every gate and test was authored by the building agent; none completes a real end-to-end objective). After Wave 3 is satisfied, all three waves are re-examined against complete real-world objectives: desk operation on real bookings, ledger reconciled to reality by the account holder — there is no payment integration; money never touches this software. Evidence tiers: machine gate (may claim `Verified`), desk attestation, world reconciliation (never self-certified — the system stays reconcilable to them) |

### 6c. Wave-3 exit-state (recorded 2026-09-18 at wave-3 close — machine-tier completion of all three waves; re-examination per R-26)

| Item | Content |
|---|---|
| Verification baseline at Wave-3 close | `tsc -p tsconfig.app.json --noEmit` exit 0 · `verify:desk` 33/33 · `verify:matcher` 32/32 · `verify:wave2` 66/66 · `exercise:desk` 13/13 · `exercise:ops` 12/12 · `npm run build` exit 0 (2147 modules) |
| Evidence set | `wave-3/evidence/postmove-verify.log`, `postcleanup-verify.log`, `lock-regen.log` (cleanup chain) · `wave-3/evidence/gate-run.log` + `wave-3/gate-evidence.md` (GATE-001…009) · `wave-3/evidence/ops-drill.log` (`exercise:ops` 12/12, OPS-002…013) · `docs/deprecation-report.md` (pre-move archive log, 35 entries) · `wave-3/ops-incident-log.md` · `wave-3/ops-handover-pack.md` |
| Operator attestation HELD | GATE-010 walkthrough (§E 1–9) + matrix-closure sign-off HELD by the operator 2026-09-18 — no objections recorded; the pack stays open and is updated once attested (`ops-handover-pack.md` §E/§F). Consequences: CLEAN-010 / GATE-010 / OPS-015 remain In Progress on their operator-sign-off clause (machine work complete); **R-25 wave-2 flips (Complete → Verified) stay pending until the attestation lands** |
| Operations instruments live | Incident/exception log — 9 mandatory triggers mapped to engine refusal surfaces, 12-field template, two-hop escalation, owner **Alveena (studio principal)**; handover pack — drill matrix ×12, gate-evidence links, R-15 placeholder inventory, G1–G9 walkthrough. Deputy stays `PENDING-DESK-FILL` (operator choice; fill on first real takeover, R-15) |
| Wave-3 findings carried forward | 4 zero-importer files outside every CLEAN mandate — §7 flag row below, operator arbitration (R-26) · CLEAN-008 disposition: all 5 pending-diff targets SUPERSEDED by Wave-1 implementations; `deskSignals.ts` marked do-not-create (deprecation-report §7) · negative B8 gates in `scripts/verify/**` are load-bearing — archived module names must never be re-referenced in live code except as absence assertions (wave1-matcher:272, premiumCopyAudit quarantines) |
| Status provisionality (R-26, standing) | All wave-1/2/3 `Complete`/`Verified` cells remain machine-tier provisional bookkeeping. The mandatory post-Wave-3 re-examination against real-world objectives — desk operation on real bookings, ledger reconciled to reality by the account holder; no payment integration; money never touches this software — is now DUE at the machine tier, subject only to the operator's held attestation |

### 6d. Wave-4 exit-state (recorded 2026-09-19 at wave-4 close — machine tier; R-26 provisionality applies in full)

| Item | Content |
|---|---|
| Verification baseline at Wave-4 close | `tsc -p tsconfig.app.json --noEmit` exit 0 · `verify:desk` 33/33 · `verify:matcher` 32/32 · `verify:wave2` 66/66 · `verify:wave4-operator` 16/16 · `verify:wave4-supplier` 14/14 · `verify:wave4-postevent` 18/18 · `exercise:desk` 13/13 · `exercise:ops` 12/12 · `npm run build` exit 0 · **live Puppeteer E2E: VERDICT PASS — 31 passed / 0 failed / 0 page errors (2026-09-19)** |
| Evidence set | `wave-4/evidence/wave4-final-green.log` (full verify chain) · `wave-4/evidence/wave4-*.log` (per-suite) · `wave-4/evidence/e2e-results.json` (31 checks) · 13 journey PNGs (`e2e-home`, `e2e-longtail-*`, `e2e-talent-*`, `e2e-match-*`, `e2e-join-guild-*`, `e2e-desk-journey`, `e2e-supplier-journey`, `e2e-postevent-journey`) |
| New code modules (headless by design — journey-map J6) | `src/lib/desk/operatorActions.ts` · `src/lib/supplier/{engagements,availability,comms,report}.ts` · `src/lib/postEvent/{support,refunds,feedback,escalation}.ts` — imported only by `scripts/verify/wave4-*.ts` and `scripts/e2e/harness.ts`; no client UI wired this wave (deliberate non-goal, disclosed per R-26) |
| R-27 sample fills | 9 slots filled (milestone protection ref `HBL-0142-PKR-ALVS-COLLECT-01`, deputy `Hira Riaz`, fee matrix 5/8/12, referral 5000, deposit PEAK_MONTH@40, 12-row rate card, TVC bars 80/85/75/70, 3 association sets, 4 city floors); register [wave-4/sample-fills.md](wave-4/sample-fills.md); spec pins untouched ([25,70] band, 2h SLA, §1.4 ladder, ONB-002 nulls); refusal paths re-proven via injected empties |
| Defects caught and fixed by the wave | E2E harness contract drift (journal report field `total` not `totalEntries`; LIMITED at-capacity boundary now pinned as its own assertion) · runner double-slash long-tail 404 masking (registry slugs carry a leading slash; slug normalized + `/^404\b/` h1 rejection) — [W4-e2e-scenarios.md](wave-4/W4-e2e-scenarios.md) §3 |
| Operator sign-off | **W4-018 Not Started** (R-12, sole channel); GATE-010 attestation remains HELD (§6c); R-25 wave-2 flips stay pending until that attestation lands |
| Status provisionality (R-26, standing) | All wave-4 `Complete` cells are machine-tier provisional bookkeeping; world reconciliation remains permanently outside the machine's claim |

## 7. Blocked-input registry (post-hoc desk fills — non-blocking per R-15; never guessed, only deferred)

| Row | Missing input | Owner |
|---|---|---|
| DESK-007 | Deputy identity | Alveena (desk) |
| DESK-008 | Booking-fee % | Alveena (desk) |
| ONB-008 | Association partner list | Alveena (desk) |
| ONB-002 | Per-supplier from-rates (productFields) | Alveena (desk) |
| LOYAL-004 | Referral amount | Alveena (desk) |
| OPS-001 | Segregated milestone protection account | Alveena (desk) — row now in Wave 1 |
| TN-006 | Deployment day-rates | Alveena (desk) |
| PW-002 | Sliding-scale deposit factors | Alveena (desk) |
| (flag) 4 orphan files outside every CLEAN mandate — CLEAN-007 discovery, deprecation-report §8; archive-or-keep arbitration (R-26: registry flag, not an interrogation) | `src/content/PropertyMarketingContent.ts` · `src/components/PlaceholderWrapper.tsx` · `src/core/ContentReplacer.tsx` · `src/placeholders/StaticContent.ts` — zero importers, no B8 residue; NOT archived (no row authorizes it) | Alveena (desk) |

## 8. Doc index

| Doc | Contents |
|---|---|
| 00-index.md | This file: protocol, legend, wave map, registry, coverage, baseline, blocked |
| 99-assumptions.md | Rulings R-01…R-24, §1.2 reconstruction, out-of-scope register, defect log |
| wave-1/W1-desk-readiness.md | DESK-001…010 + OPS-001 (pulled forward) full matrix |
| wave-1/W1-matcher.md | MATCH-001…015 full matrix |
| wave-1/W1-trust-policy.md | TRUST-001…008 full matrix |
| wave-1/W1-governance.md | GOV-001…002 full matrix |
| wave-2/W2-supplier-onboarding.md | ONB-001…009 full matrix |
| wave-2/W2-talent-surfaces.md | TALENT-001…005 full matrix |
| wave-2/W2-dignitas-channel.md | DIGN-001…006 full matrix |
| wave-2/W2-loyalty-rails.md | LOYAL-001…006 full matrix |
| wave-2/W2-talent-network.md | TN-001…012 full matrix (Amendment A1) |
| wave-2/W2-payment-window.md | PW-001…004 full matrix (Amendment A2) |
| wave-3/W3-cleanup-deprecation.md | CLEAN-001…010 full matrix |
| wave-3/W3-verification-gates.md | GATE-001…010 full matrix |
| wave-3/W3-desk-operations.md | OPS-002…015 full matrix (OPS-001 in wave-1) |
| wave-3/ops-incident-log.md | OPS-014 artifact: incident/exception log template + escalation path (named owner) |
| wave-3/ops-handover-pack.md | OPS-015 artifact: drill matrix ×12, gate-evidence links, R-15 placeholder inventory, GATE-010 walkthrough; operator attestation HELD, pack open (§E/§F) |
| wave-4/W4-wave-matrix.md | W4-001…018 full matrix (Amendment A4): operator journal, supplier operations, post-event resolution, sample fills, verify suites + E2E, work-order docs, sign-off state |
| wave-4/W4-user-journey-map.md | Complete user journey map: requirements J1–J6; customer C0–C5, supplier S0–S6, operator O1–O10; post-event resolution paths |
| wave-4/W4-operator-decision-logic.md | All plausible operator decisions mapped to the 10 journal categories; assumption→enforcement table; post-event scenario law; test flows |
| wave-4/W4-e2e-scenarios.md | Puppeteer capability assessment + full scenario catalog (9 journeys / 31 checks) + defects the run caught + detached execution protocol |
| wave-4/W4-validation-report.md | Full-chain validation results on populated data: settings/integrations/permissions/triggers × user types; spec pins verified; honest limits |
| wave-4/sample-fills.md | R-27 sample-fill register: 9 slots with values, justification, injected-refusal proofs, untouched spec pins |
| wave-4/evidence/ | Machine evidence: wave4-final-green.log + per-suite logs, e2e-results.json, 13 journey PNGs |