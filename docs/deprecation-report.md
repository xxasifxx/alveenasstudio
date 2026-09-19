# Deprecation Report — Wave 3 Cleanup (CLEAN-001…010)

Provenance: executed 2026-09-18 under `docs/traceability/wave-3/W3-cleanup-deprecation.md`, Spec v3 §2 (Deprecation & Deletion Manifest), §6 G10, and the GOV-001 harvest-then-archive standing order. The **content harvest** of the dead consultation flow was completed in Wave 1 — `docs/harvest/consultation-harvest.md` (2026-09-12; items A1–F14 plus the audit appendix) — and is the precondition this log builds on. This report is the **archive log**: every entry below was written before its file was moved; execution confirmations are appended in §8 after each action. Nothing is deleted; everything is preserved under `/archive` (Spec §2: "harvest, then archive — never delete"). Two narrow exceptions are ordered by Spec §2.2 itself and are logged before removal: the two bun lockfiles and the `supabase/` config folder.

Evidence-tier note (R-26): every claim in this report is machine-tier evidence (greps, type gate, suites, bundle build). Desk attestation and world reconciliation stay with the operator at GATE-010/OPS-015.

---

## 1. CLEAN-001…003 — dead consultation machinery (pre-move log)

Reference graph verified 2026-09-18: zero importers of any file below from live code or scripts; the only edges found were orphan→orphan (`narrativeBuilder` → `ConsultationTypes`, `whatsappMessageBuilder` → `ConsultationTypes`). Content harvest: `consultation-harvest.md` items B4 (taxonomy), A1/A2 (tone profiles), B1/B2 (trauma map), F6/F7/F8 (dead tier/Dignitas machinery recorded as DROP).

| # | Row | File (from → to) | Harvest basis | Status |
|---|---|---|---|---|
| 1 | CLEAN-001 | `src/types/ConsultationTypes.ts` → `/archive/src/types/ConsultationTypes.ts` | consultation-harvest B4, F6 | logged 2026-09-18 |
| 2 | CLEAN-002 | `src/utils/toneAdapter.ts` → `/archive/src/utils/toneAdapter.ts` | consultation-harvest A1/A2 | logged 2026-09-18 |
| 3 | CLEAN-003 | `src/utils/narrativeBuilder.ts` → `/archive/src/utils/narrativeBuilder.ts` | consultation-harvest A3/A4/B1/B2/E5–E8/F7–F9 | logged 2026-09-18 |

## 2. CLEAN-004 — the 9 orphaned components (Spec §2.1 list) + audited extras (pre-move log)

The 9 in Spec §2.1 line 119: `PersonaDashboard, ClientAcquisition, CompetitorIntelligence, BookingSystem, StandardTiers, ClientTypeRail, HesitationDisambiguation, LastChanceComponent, PersonalizedJourneyMessage`. The §2.1 shells line adds `DynamicResolutionSection` (+ `HesitationDisambiguation`, already in the 9). Extras below are the remaining dead consultation-flow family: zero importers verified 2026-09-18 (static + dynamic `import()` scans across `src/` and `scripts/`), each covered by a consultation-harvest disposition or the DIGN-005 quarantine list (`src/lib/dignitas/premiumCopyAudit.ts` — which asserts non-reference only, so archiving cannot break it).

| # | File (from → to) | Basis | Status |
|---|---|---|---|
| 4 | `src/components/PersonaDashboard.tsx` → `/archive/src/components/` | Spec §2.1 orphan; audit appendix | logged 2026-09-18 |
| 5 | `src/components/ClientAcquisition.tsx` → `/archive/src/components/` | Spec §2.1 orphan; audit appendix | logged 2026-09-18 |
| 6 | `src/components/CompetitorIntelligence.tsx` → `/archive/src/components/` | Spec §2.1 orphan; audit appendix | logged 2026-09-18 |
| 7 | `src/components/BookingSystem.tsx` → `/archive/src/components/` | Spec §2.1 orphan; F12 unbacked promises | logged 2026-09-18 |
| 8 | `src/components/StandardTiers.tsx` → `/archive/src/components/` | Spec §2.1 orphan; F14 tier codes | logged 2026-09-18 |
| 9 | `src/components/ClientTypeRail.tsx` → `/archive/src/components/` | Spec §2.1 orphan; audit appendix | logged 2026-09-18 |
| 10 | `src/components/HesitationDisambiguation.tsx` → `/archive/src/components/` | Spec §2.1 orphan + shell; audit: content-free | logged 2026-09-18 |
| 11 | `src/components/LastChanceComponent.tsx` → `/archive/src/components/` | Spec §2.1 orphan; audit appendix | logged 2026-09-18 |
| 12 | `src/components/PersonalizedJourneyMessage.tsx` → `/archive/src/components/` | Spec §2.1 orphan; audit: tone reference preserved | logged 2026-09-18 |
| 13 | `src/components/DynamicResolutionSection.tsx` → `/archive/src/components/` | Spec §2.1 shell; audit: content-free | logged 2026-09-18 |
| 14 | `src/utils/whatsappMessageBuilder.ts` → `/archive/src/utils/` | harvested A5/A6/B3/D2/E9; F10/F11 drops | logged 2026-09-18 |
| 15 | `src/components/HeroConsultation.tsx` → `/archive/src/components/` | F13 premium copy; DIGN-005 quarantine list | logged 2026-09-18 |
| 16 | `src/content/HeroConsultationContent.ts` → `/archive/src/content/` | F13; D3/E13 harvested | logged 2026-09-18 |
| 17 | `src/components/HeroBubbles.tsx` → `/archive/src/components/` | zero importers (only orphan→orphan edge from ImprovedHero) | logged 2026-09-18 |
| 18 | `src/components/ImprovedHero.tsx` → `/archive/src/components/` | zero importers | logged 2026-09-18 |
| 19 | `src/content/ReferralTestimonials.ts` → `/archive/src/content/` | DIGN-005 quarantine list; zero importers | logged 2026-09-18 |
| 20 | `src/components/TrustIndicators.tsx` → `/archive/src/components/` | F12 unbacked promises; zero importers | logged 2026-09-18 |
| 21 | `src/content/ConsultationVisuals.ts` → `/archive/src/content/` | audit: captions only; DIGN-005 quarantine list | logged 2026-09-18 |
| 22 | `src/hooks/useFormValidation.ts` → `/archive/src/hooks/` | CLEAN-007 find 2026-09-18: zero importers (all export symbols self-referenced only); legacy intake-form validator whose message set is the B8-outlawed intake shape (name/email/phone/eventType/eventDate/budget/notes) — the `budget` entry is the residue that triggered the find | logged 2026-09-18 (pre-move) |
| 23 | `src/hooks/useProgressiveLoading.ts` → `/archive/src/hooks/` | CLEAN-007 follow-up: zero importers; sole consumer of the `@/content` barrel | logged 2026-09-18 (pre-move) |
| 24 | `src/content/index.ts` → `/archive/src/content/` | the progressive-loading content barrel; imported only by 23; its dynamic `import()`s are the only edges to 25–35 | logged 2026-09-18 (pre-move) |
| 25 | `src/content/LeadCaptureContent.ts` → `/archive/src/content/` | B8 residue carrier: `budget` form-field labels ('Family Investment Range', 'Budget Range (Optional)') — the old lead-capture intake, superseded by the Match day-table (§5.8); imported only by 24 | logged 2026-09-18 (pre-move) |
| 26 | `src/content/ServicesContent.ts` → `/archive/src/content/` | imported only by 24 + 28 (dead); legacy pricing-tier content | logged 2026-09-18 (pre-move) |
| 27 | `src/content/HardcodedStories.ts` → `/archive/src/content/` | imported only by 24 + 27's consumer 29 (dead); legacy story content | logged 2026-09-18 (pre-move) |
| 28 | `src/components/EnhancedServicesSection.tsx` → `/archive/src/components/` | zero importers (bundle-monitor.cjs exclusion list is config text, not an import) | logged 2026-09-18 (pre-move) |
| 29 | `src/components/ClientSuccessStories.tsx` → `/archive/src/components/` | zero importers | logged 2026-09-18 (pre-move) |
| 30 | `src/components/EmotionalBridge.tsx` → `/archive/src/components/` | zero importers | logged 2026-09-18 (pre-move) |
| 31 | `src/components/PhotographerStory.tsx` → `/archive/src/components/` | zero importers | logged 2026-09-18 (pre-move) |
| 32 | `src/content/StoryContent.ts` → `/archive/src/content/` | imported only by 30 + 31 (dead) | logged 2026-09-18 (pre-move) |
| 33 | `src/content/HeroContent.ts` → `/archive/src/content/` | imported only by 24; DIGN-005 quarantine specifier — audit asserts non-reference, archiving keeps it true | logged 2026-09-18 (pre-move) |
| 34 | `src/content/ContactContent.ts` → `/archive/src/content/` | imported only by 24 | logged 2026-09-18 (pre-move) |
| 35 | `src/content/PortfolioContent.ts` → `/archive/src/content/` | imported only by 24 | logged 2026-09-18 (pre-move) |

## 3. Legacy docs → `/archive/docs-legacy/` (Spec §2.1 "Docs … move to /archive — preserve, never delete") (pre-move log)

Kept live in `docs/`: `traceability/` (canonical substrate, R-23 end state), `harvest/` (temporary transfer buffer, R-23, still ruling-referenced), `desk-exercises/` (Wave-1 exercise evidence outputs), `BUSINESS_ACTIVITY_STORY.md` (R-11 real-world evidence source, cited by 00-index §6a). Everything else in `docs/` is pre-matrix legacy (audits, WBS variants, old plans) and moves untouched. Substrate cross-reference check 2026-09-18: zero references from `docs/traceability/**` or root `GOVERNANCE.md` to any file below. Also per the §2.1 "legacy specs" line: root `Spec v2 - Photo Studio Network.md` → `/archive/docs-legacy/`.

`BUSINESS_CASE_ANALYSIS_2025.md, CASE_STUDY_CANDIDATES.md, CLIENT_CONTEXT_AUDIT.md, COLLAGE_ANALYSIS_01.md, COLLAGE_ANALYSIS_02.md, COLLAGE_ANALYSIS_03.md, COLLAGE_ANALYSIS_04.md, COLLAGE_ANALYSIS_05.md, COLLAGE_ANALYSIS_06.md, COLLAGE_ANALYSIS_07.md, COLLAGE_ANALYSIS_08.md, COLLAGE_ANALYSIS_09.md, COMPONENT_AND_CONTENT_AUDIT.md, CONSULTATION_FIX_CHECKLIST.md, CONSULTATION_FLOW_AUDIT_REPORT.md, CONSULTATION_GAP_ANALYSIS.md, CONSULTATION_ROUTING_MAP.md, CONTENT_CATALOG.md, CONTENT_SUPPRESSION_STRATEGY.md, CUSTOMER_LOYALTY_CASESTUDY.md, DEEP_USER_JOURNEY_ANALYSIS.md, DIGNITAS_ARCHITECTURE_2025.md, MVP_DIRECTION_CHANGE.md, MVP_IMPLEMENTATION_PLAN.md, PHASE_4_TESTING_VALIDATION_REPORT.md, PHOTO_EVIDENCE_LOG.md, PROFESSIONAL_SUCCESS_CASESTUDY.md, PROJECT_CHARTER_ALVEENA_PHILOSOPHY.md, README.md, REALITY_CHECK_AUDIT_2025.md, SENIOR_COORDINATION_MASTER_DIRECTIVE.md, SENTIMENT_LENS_CASESTUDY.md, SEO_AUDIT_REPORT.md, STEP_BY_STEP_PROGRESSION_PLANS.md, THEME_GUIDE.md, USER_JOURNEY_ANALYSIS.md, WAVE1_MATCHER_REGRESSION_CHECKLIST.md, WBS_COMPONENT_DICTIONARY.md, WBS_LEVERAGE_STRATEGY.md` (39 files) + root `Spec v2 - Photo Studio Network.md`.

## 4. CLEAN-005 — supabase removal (Spec §2.2) (pre-action log)

Baseline: `@supabase/supabase-js ^2.50.0` in `package.json` dependencies; `supabase/config.toml` present; zero imports of supabase in `src/**` or `scripts/**` (grep 2026-09-18); two historical comments in `scripts/exercises/wave1-desk-exercises.ts` mention the disconnected Supabase integration — rewritten to cite R-21 local-first persistence instead, so the repo carries zero `supabase` tokens after this row. R-21 (cloud transport dead) and GOVERNANCE C-17 are the standing law behind this row.

Actions: remove the dependency from `package.json`; remove the `supabase/` folder (config.toml); rewrite the two comment lines; regenerate `package-lock.json` via `npm install` (doubles as CLEAN-005's "lockfile regenerated consistent").

## 5. CLEAN-006 — lockfile consolidation (Spec §2.2 "3 lockfiles → one canonical lockfile") (pre-action log)

Baseline 2026-09-18: `package-lock.json` (npm — the package manager every script actually uses), `bun.lock`, `bun.lockb`. Canonical: `package-lock.json`. Action: remove `bun.lock` and `bun.lockb` (Spec-ordered removal; logged here before removal). Verification: exactly one lockfile remains; `npm install` reproducible (runs clean in §8).

## 6. CLEAN-007 — B8 residue purge (budget / secondShooter / event-level womenOnly) (plan)

Verification target (W3 doc): repo-wide grep returns zero for the three field names in code (`src/`, `scripts/`, entry HTML/config). Wave 1 removed the intake fields at the source (MATCH-001/003/004; strict schema rejects legacy blobs). After §1–§2 archives remove the files that still carried the legacy vocabulary, the grep runs over `src/**`, `scripts/**`, `index.html`, `vite.config.ts`, `tsconfig*.json`. Docs and CSV evidence files (`business_analysis.csv`, `BUSINESS_ACTIVITY_STORY.md`) are out of scope for the field-name purge (they are records, not intake code); any hit found in live code is fixed and re-grepped. Evidence recorded in §8.

## 7. CLEAN-008 — pending-diff dispositions (§7 "apply intent or supersede") (pre-log)

The 2026-09-11 baseline listed never-applied pending diffs against `whatsapp.ts, Match.tsx, Trust.tsx, cityFloors.ts, deskSignals.ts`. Dispositions against current disk state (per the §6b CLEAN-008 staleness finding — re-derived, not trusted from baseline):

| Target | Current state on disk | Disposition |
|---|---|---|
| `src/lib/whatsapp.ts` | Rewritten in Wave 1 (MATCH-011 day-table payload, plain-English desk brief, zero legacy fields) | **SUPERSEDED** — the pending diff's intent (legacy-field cleanup in the WhatsApp payload) is subsumed; wave1-matcher suite proves the current file |
| `src/pages/Match.tsx` | Rewritten in Wave 1 (Stage 1/Stage 2, B8 fields removed, day-table submission) | **SUPERSEDED** — same subsumption; B8 absence machine-checked |
| `src/pages/Trust.tsx` | Created in Wave 1 (TRUST-001…008; /trust route live) | **SUPERSEDED** — the diff predates the file it would have patched |
| `src/lib/cityFloors.ts` | Created in Wave 1 (MATCH-007; registry-frozen-empty, R-15) | **SUPERSEDED** — no invented floors; association-set routing proven |
| `src/lib/deskSignals.ts` | Never created | **SUPERSEDED — do not create** — its concept (desk signal surfacing) landed as `src/config/deskConfig.ts` + `src/lib/desk/slaTracker.ts` + ledger read models; creating the file now would be new dead code |

Rationale recorded: the original pending diffs no longer exist anywhere on disk (pre-repo session artifacts); their intents are covered by Wave-1 implementations carrying machine gate evidence. Nothing to apply; nothing resurrected (Spec §2.3).

## 8. Execution log (append-only — confirmations added after each action)

**2026-09-18 — entries 1–21 (CLEAN-001…004) executed.** All files moved to `/archive` (byte-identical moves, nothing deleted). Post-move reference re-scan: only gate-assertion references remain in live code — `scripts/verify/wave1-matcher.ts:272` asserts `!/TrustIndicators|BookingSystem/` against routing source, and `src/lib/dignitas/premiumCopyAudit.ts` QUARANTINED_PREMIUM_SPECIFIERS asserts non-reference of quarantined specifiers. Both assertions remain TRUE under archiving (non-reference preserved). No import path reaches any archived module.

**2026-09-18 — CLEAN-005 executed.** `@supabase/supabase-js` removed from `package.json`; the two historical supabase comments in `scripts/exercises/wave1-desk-exercises.ts` rewritten to cite R-21 local-first persistence + GOVERNANCE C-17; `supabase/config.toml` removed (Spec §2.2-ordered exception, pre-logged §4); `npm install` regenerated `package-lock.json` (exit 0, "removed 16 packages" — the supabase dependency tree). Post-regen grep: zero `supabase` tokens in `package-lock.json`. Scope note: substrate laws (99-assumptions R-21, GOVERNANCE C-17, 00-index rows) and the historical run-record `docs/desk-exercises/run-log.json` retain the word "supabase" as evidence/law — the zero-token claim covers code, manifests and config only.

**2026-09-18 — CLEAN-006 executed.** `bun.lock` and `bun.lockb` removed (Spec §2.2-ordered exception, pre-logged §5). Exactly one lockfile remains: `package-lock.json`. Install reproducibility: the CLEAN-005 `npm install` ran clean post-consolidation (evidence/lock-regen.log).

**2026-09-18 — entries 22–35 (CLEAN-007 finds) executed.** Entry 22 found by the B8 field-name grep; entries 23–35 are its transitive dead closure (all import paths terminate in zero-importer roots or the dead content barrel). All moved to `/archive` byte-identically.

**2026-09-18 — CLEAN-007 verification (scoped).** `secondShooter`: zero hits in `src/**`, `index.html`, `vite.config.ts`, `tsconfig*.json`. `budget` and `womenOnly`: zero hits as intake/schema field names. Remaining string hits are enumerated sanctioned non-field contexts: (a) portion-level `womenOnlyDesired` — the G4/MATCH-009-sanctioned flag; (b) capability vocabulary `womenOnlyCapable` / `womenOnlyCrew` (supplierRecord documents `womenOnlyCrew` as the legacy event-level flag kept solely to seed `portionWomenOnly.capable`); (c) consent machinery `womenOnlyAddendum` (§3.3); (d) SEO/URL/rate-band prose ("budget band", `/budget-conscious` alias, keywordGraph 'affordable' group, `budgetConscious` image key) — audience vocabulary, no intake field; (e) TVC "retest budget" (attempt-limit policy, unrelated concept); (f) negative gates in `scripts/verify/**` (BANNED_FIELD_SCAN, assertThrows probes, absence regexes) which PROVE the strict schemas refuse the banned fields; (g) rule-documentation comments (gateway.ts B8 note, supplierRecord R-15/B10 note). The negative gates remain true post-archive.

**2026-09-18 — CLEAN-008 confirmation.** §7 dispositions stand as tabled: all five targets SUPERSEDED by Wave-1 implementations (whatsapp.ts, Match.tsx, Trust.tsx, cityFloors.ts rewritten; deskSignals.ts never created, marked "do not create"). Nothing applied; nothing resurrected (Spec §2.3).

**2026-09-18 — CLEAN-009 confirmation.** `/archive` present with all 35 entries. Sentinel grep over `src/**`, `scripts/**`, `index.html` for every archived module name returns only the two gate-assertion sites named above. Machine-verified by the full post-cleanup chain (§9).

**Out-of-scope finding registered (R-26).** Four additional zero-importer files exist under `src/` outside every CLEAN row's mandate and Spec §2.1's named list: `src/content/PropertyMarketingContent.ts`, `src/components/PlaceholderWrapper.tsx`, `src/core/ContentReplacer.tsx`, `src/placeholders/StaticContent.ts` (dead family: PlaceholderWrapper → StaticContent). They carry no B8 residue. Disposition: NOT archived (no row authorizes it); registered as a flag in 00-index §7 for operator decision (archive in a future wave or keep).

## 9. Final verification evidence

All machine-tier (R-26). Full logs preserved: `docs/traceability/wave-3/evidence/` (`postmove-verify.log` — post entries-1–21 chain; `postcleanup-verify.log` — post entries-22–35 + CLEAN-005/006 chain; `lock-regen.log` — CLEAN-005/006 install).

Post-cleanup chain (postcleanup-verify.log, 2026-09-18):

| Gate | Result |
|---|---|
| `tsc -p tsconfig.app.json --noEmit` | exit 0 |
| `verify:desk` (wave1-desk) | 33 passed, 0 failed, exit 0 |
| `verify:matcher` (wave1-matcher) | 32 passed, 0 failed, exit 0 |
| `verify:wave2` (wave2-roots) | 66 passed, 0 failed, exit 0 |
| `exercise:desk` | 13 passed, 0 failed, exit 0 |
| `npm run build` (vite production) | exit 0 — 2147 modules transformed |

CLEAN-001…010: complete. Operator sign-off on this report (R-12) is collected at GATE-010 / OPS-015, not here.
