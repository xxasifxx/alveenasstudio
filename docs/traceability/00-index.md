# Traceability Matrix — Spec v3 — Photo Studio Network

**Provenance:** Compiled 2026-09-11 from `Spec v3 - Photo Studio Network.md` (single source of execution truth, repo root), the repo-context review log, and fourteen operator rulings (R-01…R-14, see [99-assumptions.md](99-assumptions.md)). No code was written during matrix development.

**Version:** v1.0 (amended R-15, 2026-09-11) — frozen after post-development validation (coverage confirmed; dependency/gate/MI mappings confirmed; OPS-001 pulled forward to Wave 1; blocked desk inputs reclassified as non-blocking post-hoc fills). Handoff entry point for the executing agent. **A1 (2026-09-12):** operator-directed scope addition — `wave-2/W2-talent-network.md` (TN-001…012) implementing Spec §A1 (Talent Network & Franchise Architecture); no pre-existing row amended. **A2 (2026-09-12):** operator-declared clarification — `wave-2/W2-payment-window.md` (PW-001…004) implementing Spec §A2 (Payment Window & Supplier-Securing Deposits); no pre-existing row amended. **A3 (2026-09-16):** operator-declared restatement — received-side escrow ladder + T14_MISSED chase, Managed Warranty Posture, tripartite MSA — Spec §A3; rulings R-16…R-22 registered in [99-assumptions.md](99-assumptions.md); stale 25/70/20/10 received-side shorthand reconciled (§2 MI2, §4 DESK-002/TRUST-004, §5 coverage) and TRUST-004/TN-005/TN-006 description text aligned — no Action IDs changed, no statuses altered (GOVERNANCE C-19).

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

**Shorthand:** `G#` = §6 verification gate. `B#` = §5 boundary in listed order (1: no T3/apprentice lead on escrowed events; 2: no public tier codes; 3: no guarantee on off-platform money or unreported add-ons; 4: no Dignitas branding cross-leakage; 5: no payout without gate evidence; 6: no refund inside T-14 beyond documented commitments; 7: no publish without verified consent/grant; 8: no budget/motivation/crew-composition intake fields; 9: no admin console in the 90-day window; 10: minimums are floors, supplier rates are quotes).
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

Total: 112 action rows in 13 tagged docs (11 original + W2-talent-network [A1] + W2-payment-window [A2] added by operator directive, 2026-09-12; no pre-existing row amended; A3 (2026-09-16) aligned TRUST-004/TN-005/TN-006 description text — no Action IDs or statuses changed). Sequencing across waves follows §7 order (§A1–§A2 execute inside Wave 2); sequencing inside a session is the executing agent's call (R-06).

## 4. Global ID Registry

### DESK (wave-1/W1-desk-readiness.md)
| ID | Row |
|---|---|
| DESK-001 | Bookings ledger template (day-table: days[]/portions[]) |
| DESK-002 | Escrow ladder state machine vantage (five-rung tracking, §A3.1) |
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
| TRUST-004 | Escrow ladder explainer for clients (five rungs, §A3.1) |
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
| DIGN-004 | Dignitas escrow rides same ladder (MI2) |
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
| GATE-001 | G1 Escrow integrity run |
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
| OPS-001 | Segregated escrow account setup — BLOCKED, desk action |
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

## 5. Spec Coverage Map (every §7 item and §6 gate → rows)

| Spec section | Requirement | Rows |
|---|---|---|
| §1 escrow ladder / §A3.1 | Received-side client ladder (five rungs) | DESK-002, TRUST-004, GATE-001 |
| §1 payout machine | Supplier 35/35/20/10 anchors | DESK-003, ONB-003, TALENT-002, OPS-004 |
| §1 platform cut | Cut at T-14 only | DESK-004, OPS-005 |
| §1 takeover | Continuity guarantee, never compensation | DESK-006, DESK-007, TRUST-003, OPS-008 |
| §1 cancellation law | 48h / T-14 / 50% credit | DESK-005, TRUST-002, OPS-006, OPS-007 |
| §1 pricing/taxonomy | T1/T2/T3, floors vs quotes | MATCH-013, ONB-005, MATCH-014 |
| §1 loyalty | Family-chain ledger | DESK-009, LOYAL-001…006, OPS-012 |
| §1 Dignitas | Client-blind premium seam | DIGN-001…006, TRUST-005, OPS-011 |
| §2 deprecation manifest | Harvest-then-archive | GOV-001, CLEAN-001…010, GATE-008 |
| §3.1 day-table | days[]/portions[]/womenOnlyDesired | DESK-001, MATCH-003, MATCH-009, TALENT-001, TALENT-004 |
| §3.2 escrow state machine | Stage-gated transitions | DESK-002, OPS-003, GATE-001 |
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
| Wave-1 code assets consumed by Wave 2 (verified stable 2026-09-15) | `src/lib/desk/{dayTable,ledger,escrowLadder,payouts,cancellation,continuityKit,slaTracker,loyaltyView}.ts` · `src/config/deskConfig.ts` · `src/lib/{cityFloors,associationSets,matcherSchema,eiTriggers,matcherRouting,whatsapp}.ts` · `src/data/quoteRegistry.ts` (consentOnFile + evidenceRef gate) · `src/pages/{Trust,Match,Index,JoinGuild,TalentProfile}.tsx` · `scripts/verify/{wave1-desk,wave1-matcher}.ts` · `scripts/exercises/wave1-desk-exercises.ts` |
| Real-world desk anchor | 44 real events · PKR 7,281,000 · 34 families · drift 0 (`docs/BUSINESS_ACTIVITY_STORY.md`, `business_analysis.csv`) — R-11 evidence source; consumed by LOYAL rails |
| GOVERNANCE append discipline | Appends are surgical and verified immediately after write (mid-write truncations recorded at C-11, C-15) |

## 7. Blocked-input registry (post-hoc desk fills — non-blocking per R-15; never guessed, only deferred)

| Row | Missing input | Owner |
|---|---|---|
| DESK-007 | Deputy identity | Alveena (desk) |
| DESK-008 | Booking-fee % | Alveena (desk) |
| ONB-008 | Association partner list | Alveena (desk) |
| ONB-002 | Per-supplier from-rates (productFields) | Alveena (desk) |
| LOYAL-004 | Referral amount | Alveena (desk) |
| OPS-001 | Segregated escrow account | Alveena (desk) — row now in Wave 1 |
| TN-006 | Deployment day-rates | Alveena (desk) |
| PW-002 | Sliding-scale deposit factors | Alveena (desk) |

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