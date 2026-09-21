# Harvest — wave-2/00-mandate.md (Session Substrate)

**Harvested:** 2026-09-16 per GOV-001 (harvest-before-archive) and GOV-002 (change control: GOVERNANCE C-19). Source: `docs/traceability/wave-2/00-mandate.md`, compiled 2026-09-15 as Wave-2 session substrate. Removed after harvest: it duplicated canonical rulings under conflicting mandate-internal IDs (R-16…R-23 vs canonical R-01…R-22) and carried superseded law. Canonical ruling numbering lives in [99-assumptions.md](../traceability/99-assumptions.md) only.

## 1. Section-by-section audit (mandate content → canonical home)

| Mandate section | Canonical home | Disposition |
|---|---|---|
| Header / epistemic model (zero-trust prose; R-08, R-12 restated) | 00-index §1 entry point; 99-assumptions R-08, R-12 | Redundant restatement; nothing new |
| §1 Compaction-Resistance Law (mandate R-23) | **99-assumptions R-22** (registered 2026-09-16) | Renumbered: mandate R-23 → canonical R-22 |
| §2 mandate R-16 (verify Spec contains §A3) | Spec §A3 (registered); 99-assumptions R-16 | Satisfied — §A3 exists on disk |
| §2 mandate R-17 (sub-floor = not warranty-eligible, binary eligibility flag) | **SUPERSEDED** — contradicted by canonical R-18 (Managed Warranty Posture): NO sub-floor exclusion state, NO eligibility flag; floor = minimum underwriting rate; margin absorbs supplier failure before the reserve | Never canonically encoded; dead |
| §2 mandate R-18 (MoR via tripartite MSAs) | 99-assumptions R-17; Spec §A3.3 | Renumbered: mandate R-18 → canonical R-17 |
| §2 mandate R-19 (reserve math desk-side) | 99-assumptions R-20 | Renumbered: mandate R-19 → canonical R-20 |
| §2 mandate R-20 (local-first persistence) | 99-assumptions R-21; GOVERNANCE C-17 | Renumbered: mandate R-20 → canonical R-21 |
| §2 mandate R-21 (desk values deferred through Wave 2) | 99-assumptions R-15 (extension); 00-index §7 blocked-input registry (TN-006 day-rates, PW-002 sliding factors rows added 2026-09-16) | Absorbed |
| §2 mandate R-22 (warranty eligibility = floor compliance) | Folded into 99-assumptions R-18 (binary posture, no flag) | Absorbed |
| §2 row-attachment note (substance binds over spoken IDs) | Executed 2026-09-16: TN-005 → §A3.3/R-17 tripartite annotation; TN-006 → §A3.2/R-18 floor annotation (W2-talent-network.md); PW-003 → §A3.1 cross-reference (W2-payment-window.md); recorded in GOVERNANCE C-19 | Executed; no Action IDs or statuses changed |
| §3 C-16 payment law (received-side ladder 25 / 25 + stipulated fee / 70 / 90 / 100) | 99-assumptions R-16; Spec §A3.1; GOVERNANCE C-16 | Drift reconciled 2026-09-16: 00-index (MI2, §4 DESK-002/TRUST-004, §5), W2-payment-window (PW-003). DIGN-004 checked at harvest: row carries no percentage shorthand ("ride the same milestone protection ladder" tracks §A3.1 automatically) — no edit needed. Supplier payout anchors (35/35/20/10, MI4) unaffected |
| §4 Wave-1 end state | Wave-1 doc status cells are disk truth (per C-19: 22 Verified / 11 Complete / 3 Blocked); mandate tally 23/10/3 was stale — quarantined, never cite | Reconciled; baseline preserved in §3 below |
| §5 Wave-2 scope table | 00-index §3 wave map | Redundant |
| §6 trap 1 (parallel same-file edits clobber) | Defect D-11 + 00-index protocol rule 8 (both 2026-09-16) | Registered |
| §6 trap 2 (zod all-optional under strict:false) | No canonical home; preserved in §3 below | Carried in harvest only |
| §6 trap 3 (GOVERNANCE mid-write truncations) | GOVERNANCE C-11, C-15 (own record) | Redundant |
| §6 trap 4 (stale status cells/tallies) | Status-cell precedence; GOVERNANCE C-01 | Redundant |
| §6 trap 5 (fabricated attribution) | 99-assumptions R-22 (never infer mood/consent/fatigue) | Registered |
| §6 trap 6 (stale ladder shorthand) | R-16/§A3.1; reconciliation closed per §3 row above | Closed |
| §6 trap 7 (spec-lacks-§A3 check) | Closed — §A3 registered; pre-flight check obsolete | Closed |
| §6 trap 8 (copy/design laws B8/B4/C-13) | 00-index compliance shorthand; GOVERNANCE C-13 | Redundant |
| §6 trap 9 (competition-law flag, TN-011) | **Carried forward — see §2 below** | Live flag |
| §7 boundaries & permitted states | 99-assumptions R-16…R-21; Spec §A3.1–A3.3 | Fully encoded |
| §8 verification criteria | 00-index protocol; R-11, R-12 | Redundant restatement |

## 2. Carried-forward flag (live, non-blocking)

**TN-011 competition-law posture (Competition Act 2010):** the franchise-parameterization row is annotated (§A1.4; R-17: "recorded, not adjudicated") but the competition-law question is **unadjudicated**. Per the mandate's trap 9: raise at the Wave-2 sign-off gate (TN-012 acceptance checklist / operator R-12 sign-off); do not block the build on it. This flag survives the mandate removal here; surface it at Wave-2 sign-off.

## 3. Technical reference preserved from the mandate (no canonical home elsewhere)

1. **zod all-optional inference:** `tsconfig.app.json` has `strict:false`, so `z.infer` marks every property optional. Re-map explicitly at submit boundaries (Wave-1 precedent: `Match.tsx` `submitBrief` days re-mapping).
2. **GOVERNANCE.md appends are surgical and verified immediately after write** (mid-write truncations at C-11, C-15; the C-15 repair initially mangled C-14 before the surgical 4-edit fix).
3. **Wave-1 verification baseline Wave 2 extends, never regresses:** `tsc` exit 0 · `verify:desk` 33/33 · `verify:matcher` 32/32 · `exercise:desk` 13/13.
4. **Wave-1 code assets consumed by Wave 2 (verified stable 2026-09-15):** `src/lib/desk/{dayTable,ledger,milestoneLadder,payouts,cancellation,continuityKit,slaTracker,loyaltyView}.ts`; `src/config/deskConfig.ts`; `src/lib/{cityFloors,associationSets,matcherSchema,eiTriggers,matcherRouting,whatsapp}.ts`; `src/data/quoteRegistry.ts` (consentOnFile + evidenceRef gate); `src/pages/{Trust,Match,Index,JoinGuild,TalentProfile}.tsx`; `scripts/verify/{wave1-desk,wave1-matcher}.ts`; `scripts/exercises/wave1-desk-exercises.ts`.
5. **Real-world desk anchor:** 44 real events, PKR 7,281,000, 34 families, drift 0 (`docs/BUSINESS_ACTIVITY_STORY.md`, `business_analysis.csv`) — evidence source for R-11 claims and LOYAL rails.
