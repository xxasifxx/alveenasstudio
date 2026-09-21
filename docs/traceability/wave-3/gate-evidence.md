# Wave-3 Gate Evidence Pack (GATE-001…010)

Per [W3-verification-gates.md](W3-verification-gates.md). Evidence assembled from the machine-check inventory (131 `check(...)` assertions across [wave1-desk.ts](../../../scripts/verify/wave1-desk.ts) (33), [wave1-matcher.ts](../../../scripts/verify/wave1-matcher.ts) (32), [wave2-roots.ts](../../../scripts/verify/wave2-roots.ts) (66)) plus the full-suite regression log [gate-run.log](evidence/gate-run.log) and the CLEAN-phase chain ([postmove-verify.log](evidence/postmove-verify.log), [postcleanup-verify.log](evidence/postcleanup-verify.log), [deprecation-report.md](../../deprecation-report.md)).

**Fresh full-suite run (this gate phase, post-CLEAN):** `gate-run.log` — TSC_EXIT=0 · desk 33 passed/0 failed · matcher 32 passed/0 failed · wave2-roots 66 passed/0 failed · exercise 13 passed/0 failed · BUILD_EXIT=0 (vite, 2147 modules). Every gate below ran on this exact disk state.

Line numbers below are the `check(` sites in the verify scripts as of this run.

---

## GATE-001 — G1 Milestone Protection integrity: ladder + ledger reconcile end-to-end
**Criterion:** zero unexplained ledger deltas. **Disposition: PASS (machine closure).**

| Proving checks |
|---|
| [wave1-desk.ts:168](../../../scripts/verify/wave1-desk.ts#L168) stage constants RESERVED → SECURED → FUNDED_70 → PRODUCTION_PAID → ACCEPTED |
| [wave1-desk.ts:179](../../../scripts/verify/wave1-desk.ts#L179) cumulative targets on PKR 200,000 quote + PKR 15,000 stipulated fees |
| [wave1-desk.ts:187](../../../scripts/verify/wave1-desk.ts#L187) no stage reachable out of order (skip/reorder/post-70 failure throw) |
| [wave1-desk.ts:195](../../../scripts/verify/wave1-desk.ts#L195) failure path reachable ONLY pre-T-14 + grace recovery |
| [wave1-desk.ts:204](../../../scripts/verify/wave1-desk.ts#L204) C-16 recording: updated quote + stipulated fees fold into read model |
| [wave1-desk.ts:224](../../../scripts/verify/wave1-desk.ts#L224) T-14 = first event date − 14 calendar days · [:228](../../../scripts/verify/wave1-desk.ts#L228) alarm exactly at T-14 (MI3) |
| [wave1-desk.ts:239](../../../scripts/verify/wave1-desk.ts#L239) platform cut = spread; quote must exceed supply side; cut recorded once with T-14 proof |
| [wave1-desk.ts:248](../../../scripts/verify/wave1-desk.ts#L248) gate order cannot be skipped/reordered · [:254](../../../scripts/verify/wave1-desk.ts#L254) release requires §5.5 evidence anchor (R-11) |
| [wave1-desk.ts:270](../../../scripts/verify/wave1-desk.ts#L270) supplier closure 35+35+20+10 = 100 through the machine |
| [wave1-desk.ts:296](../../../scripts/verify/wave1-desk.ts#L296) desk-discretion 35% distribution is a ledger entry, not auto-pay (R-08) |
| [wave1-desk.ts:400](../../../scripts/verify/wave1-desk.ts#L400) append returns NEW frozen ledger; seq strictly monotonic |
| [wave1-desk.ts:418](../../../scripts/verify/wave1-desk.ts#L418) ledger rejects bad entries (caller seq, negative amounts, missing `at`) |
| [wave1-desk.ts:434](../../../scripts/verify/wave1-desk.ts#L434) stage read model folds ledger truth (never memory-dependent) |
| [wave1-desk.ts:480](../../../scripts/verify/wave1-desk.ts#L480) view folds §3.5 chains from ledger; reconciliation drift = 0 |
| [wave2-roots.ts:354](../../../scripts/verify/wave2-roots.ts#L354) §1.5 first-supplier floor seeding + ONB-002 from-rate invariant |
| [wave2-roots.ts:912](../../../scripts/verify/wave2-roots.ts#L912) every active supplier is an explicit null from-rate; one append fills it |
| [wave2-roots.ts:1009](../../../scripts/verify/wave2-roots.ts#L1009) full machine closure 35+35+20+10, order enforced |
| [wave2-roots.ts:1055](../../../scripts/verify/wave2-roots.ts#L1055) payout release never derives from calendar dates (MI4) |
| [wave2-roots.ts:555](../../../scripts/verify/wave2-roots.ts#L555) LOYAL-001 reconciliation vs Wave-1 view drifts 0; tampering detected |

Every PKR movement is a ledger entry with provenance; both reconciliations (milestone protection view, loyalty view) report drift 0. No unexplained deltas.

## GATE-002 — G2 Matcher intake absence: B8 fields provably gone
**Criterion:** intake snapshots show only permitted fields. **Disposition: PASS.**

| Proving checks |
|---|
| [wave1-matcher.ts:259](../../../scripts/verify/wave1-matcher.ts#L259) B8 banned intake fields absent from matcher surfaces (comment-stripped source scan; absence regex at [:272](../../../scripts/verify/wave1-matcher.ts#L272)) |
| [wave1-matcher.ts:310](../../../scripts/verify/wave1-matcher.ts#L310) event-level women-only + legacy fields rejected by strict schema |
| [wave1-matcher.ts:183](../../../scripts/verify/wave1-matcher.ts#L183) Stage-1 schema carries exactly the three concern groups |
| [wave1-matcher.ts:201](../../../scripts/verify/wave1-matcher.ts#L201) thin three-field brief validates |
| [wave1-matcher.ts:242](../../../scripts/verify/wave1-matcher.ts#L242) 6-code network-safe occasion subset only (B4/G6) |
| [wave2-roots.ts:1229](../../../scripts/verify/wave2-roots.ts#L1229) TN-002 gateway strict schema refuses B8 probes |

Corroborated by CLEAN-007: the only real residue found repo-wide lived in the transitively dead content family, archived as entries 22–35 ([deprecation-report.md §8](../../deprecation-report.md)). Sanctioned vocabulary remaining is limited to portion-level flags, negative gates, and prose (report §8, CLEAN-007 disposition).

## GATE-003 — G3 Portion-level women-only end-to-end
**Criterion:** flagged portion refuses non-conforming assignment. **Disposition: PASS.**

| Proving checks |
|---|
| [wave1-desk.ts:157](../../../scripts/verify/wave1-desk.ts#L157) no event-level or day-level women-only toggle anywhere |
| [wave1-matcher.ts:279](../../../scripts/verify/wave1-matcher.ts#L279) MATCH-003 womenOnlyDesired set ONLY when true |
| [wave1-matcher.ts:290](../../../scripts/verify/wave1-matcher.ts#L290) MATCH-009 portions incl. flags survive serialize → strict parse unchanged |
| [wave1-matcher.ts:326](../../../scripts/verify/wave1-matcher.ts#L326) human brief marks the women-only request per portion |
| [wave1-matcher.ts:421](../../../scripts/verify/wave1-matcher.ts#L421) women-only request prefers women-only-capable lead |
| [wave1-matcher.ts:411](../../../scripts/verify/wave1-matcher.ts#L411) B1: T3 apprentice never leads, even as only women-only crew in city |
| [wave2-roots.ts:659](../../../scripts/verify/wave2-roots.ts#L659) TALENT-001 lossless per-portion projection = ledger template |
| [wave2-roots.ts:668](../../../scripts/verify/wave2-roots.ts#L668) women-only stays portion-level and visible (G4) |
| [wave2-roots.ts:685](../../../scripts/verify/wave2-roots.ts#L685) strict re-parse refuses legacy event-level blobs |
| [wave2-roots.ts:1117](../../../scripts/verify/wave2-roots.ts#L1117) ONB-006 routing consumes the §3.3 portion flag (parity on live registry) |
| [wave2-roots.ts:1126](../../../scripts/verify/wave2-roots.ts#L1126) legacy event-level flag never consumed for routing (source scan) |
| [wave2-roots.ts:1504](../../../scripts/verify/wave2-roots.ts#L1504) TALENT-004 women-only gate refuses per supplier; consent capture clears |

## GATE-004 — G4 City floor coverage via association sets
**Criterion:** routing to association-set slot proven; partner-list completeness when filled (R-15 post-hoc slot). **Disposition: PASS (machine); partner-list fill remains the operator's R-15 input.**

| Proving checks |
|---|
| [wave1-matcher.ts:513](../../../scripts/verify/wave1-matcher.ts#L513) MATCH-007 no floor invented — empty registry → null (neutral copy path) |
| [wave1-matcher.ts:522](../../../scripts/verify/wave1-matcher.ts#L522) unregistered city → explicit DESK_HANDOFF, never silent under-fill |
| [wave1-matcher.ts:534](../../../scripts/verify/wave1-matcher.ts#L534) registered set routes by association minimum, case-insensitively |
| [wave1-matcher.ts:432](../../../scripts/verify/wave1-matcher.ts#L432) un-covered city hands off to desk explicitly |
| [wave2-roots.ts:848](../../../scripts/verify/wave2-roots.ts#L848) ONB-008 registry frozen-empty; unregistered city → DESK_HANDOFF |
| [wave2-roots.ts:856](../../../scripts/verify/wave2-roots.ts#L856) injectable fill — a registered set routes with zero code change |
| [wave2-roots.ts:870](../../../scripts/verify/wave2-roots.ts#L870) ONB-008 → MATCH-008 underfloor route carried end-to-end |
| [wave2-roots.ts:1137](../../../scripts/verify/wave2-roots.ts#L1137) ONB-007 empty registry → every city NO_ASSOCIATION_SET |
| [wave2-roots.ts:1144](../../../scripts/verify/wave2-roots.ts#L1144) floors sourced from association minimums; under-floor/unseeded flagged |
| [wave2-roots.ts:1314](../../../scripts/verify/wave2-roots.ts#L1314) TN-006 PENDING refusals on empty card; injected card TRACED to association minimums |
| [wave2-roots.ts:836](../../../scripts/verify/wave2-roots.ts#L836) rate-card slot ships empty; floor lookup never guesses |

The ONB-008 partner-list slot is injectable and proven with zero code change (R-15 deferral honored); actual partner data is an operator fill, tracked in 00-index §7.

## GATE-005 — G5 Dignitas seam isolation
**Criterion:** no cross-seam reads either direction. **Disposition: PASS.**

| Proving checks |
|---|
| [wave2-roots.ts:586](../../../scripts/verify/wave2-roots.ts#L586) standard gate throws on premium machinery; passes network-safe |
| [wave2-roots.ts:594](../../../scripts/verify/wave2-roots.ts#L594) premium gate is the inverse — standard products refused |
| [wave2-roots.ts:601](../../../scripts/verify/wave2-roots.ts#L601) matcher intake surface excludes premium machinery (G6 payload audit) |
| [wave2-roots.ts:611](../../../scripts/verify/wave2-roots.ts#L611) toDayTable refuses premium machinery at the compile point |
| [wave2-roots.ts:1744](../../../scripts/verify/wave2-roots.ts#L1744) DIGN-002 nine rendered page surfaces carry zero premium marks |
| [wave2-roots.ts:1751](../../../scripts/verify/wave2-roots.ts#L1751) DIGN-003 matcher channel zero premium-pricing references |
| [wave2-roots.ts:1759](../../../scripts/verify/wave2-roots.ts#L1759) DIGN-004 premium intake desk-side; milestone protection machine channel-blind |
| [wave2-roots.ts:1782](../../../scripts/verify/wave2-roots.ts#L1782) DIGN-005 premium surfaces audit — no pages, redirect-only, quarantine unreferenced |

DIGN-005's quarantine list (the only live source reference to archived content names — [premiumCopyAudit.ts:31-35](../../../src/lib/dignitas/premiumCopyAudit.ts#L31-L35)) asserts non-reference and held true through the Wave-3 archive.

## GATE-006 — G6 Cancellation law conformance
**Criterion:** scenario outputs match the law exactly. **Disposition: PASS (all four branches + edges).**

| Proving checks |
|---|
| [wave1-desk.ts:320](../../../scripts/verify/wave1-desk.ts#L320) branch 1 — ≤48h: 100% full refund (no fee note when none stipulated) |
| [wave1-desk.ts:337](../../../scripts/verify/wave1-desk.ts#L337) branch 1 edge — exactly 48h is still ≤48h |
| [wave1-desk.ts:351](../../../scripts/verify/wave1-desk.ts#L351) branch 2 — 48h→T-14 with C-16 fees: retain 50% of initial + fees in full |
| [wave1-desk.ts:371](../../../scripts/verify/wave1-desk.ts#L371) branch 3 — inside T-14 on the UPDATED quote; fees sit inside the 70% pool |
| [wave1-desk.ts:389](../../../scripts/verify/wave1-desk.ts#L389) branch 4 — credit net of receipted sunk costs; pool-consumed → no credit |
| [wave1-desk.ts:224](../../../scripts/verify/wave1-desk.ts#L224) / [:228](../../../scripts/verify/wave1-desk.ts#L228) T-14 definition + exact-fire alarm (MI3) |
| [wave2-roots.ts:374](../../../scripts/verify/wave2-roots.ts#L374)–[:397](../../../scripts/verify/wave2-roots.ts#L397) PW-001 window bounds [confirmed+48h, T-14); late confirmation never opens; ledger-anchored |

## GATE-007 — G7 Consent-before-publish
**Criterion:** publish blocked without declaration + evidence artifact. **Disposition: PASS.**

| Proving checks |
|---|
| [wave2-roots.ts:1062](../../../scripts/verify/wave2-roots.ts#L1062) consent = fixed declaration + verifiable evidence artifact (G7) |
| [wave2-roots.ts:1086](../../../scripts/verify/wave2-roots.ts#L1086) applying consent flips staged §3.3 state; tamper/duplicate/slug refused |
| [wave2-roots.ts:1504](../../../scripts/verify/wave2-roots.ts#L1504) TALENT-004 consent capture clears on refusal |
| [wave1-desk.ts:254](../../../scripts/verify/wave1-desk.ts#L254) release requires the §5.5 gate evidence anchor (R-11) |
| [wave2-roots.ts:969](../../../scripts/verify/wave2-roots.ts#L969) release blocked without RECORDED moments |

## GATE-008 — G8 Deprecation harvest-then-archive
**Criterion:** harvest log precedes every archive action. **Disposition: PASS.**

- All 35 archive entries were logged in [deprecation-report.md §2](../../deprecation-report.md) **before** the moves (GOV-001 log-before-move); §8 holds the per-batch execution confirmations (FAILED=0 on every move).
- CLEAN-009 sentinel (re-run this gate phase): grep of all 14 archived module names across live `src/` and `scripts/` — zero hits in `scripts/`; the only `src/` hits are the DIGN-005 quarantine strings in [premiumCopyAudit.ts](../../../src/lib/dignitas/premiumCopyAudit.ts#L31-L35), which assert non-reference. No import path reaches `/archive` (TSC_EXIT=0 and BUILD_EXIT=0 on `gate-run.log` prove reachability closure).
- Post-cleanup chain: [postcleanup-verify.log](evidence/postcleanup-verify.log) — all six stages green immediately after the 13-file family move.

## GATE-009 — G9 Copy honesty sweep
**Criterion:** zero unbacked claims in sweep log. **Disposition: PASS.**

| Proving checks |
|---|
| [wave2-roots.ts:1782](../../../scripts/verify/wave2-roots.ts#L1782) DIGN-005 premium copy audit — quarantine unreferenced |
| [wave2-roots.ts:895](../../../scripts/verify/wave2-roots.ts#L895) no guarantee/insured/assured language on talent surfaces (B3/G9) |
| [wave1-matcher.ts:610](../../../scripts/verify/wave1-matcher.ts#L610) trigger panels calm, continuity-framed — never a compensation promise |
| [wave1-desk.ts:543](../../../scripts/verify/wave1-desk.ts#L543) DESK-007 deputy statement is explicitly NOT-a-guarantee |
| [wave1-desk.ts:455](../../../scripts/verify/wave1-desk.ts#L455) deputy response counts toward SLA (G9) |
| [wave2-roots.ts:888](../../../scripts/verify/wave2-roots.ts#L888) / [wave1-matcher.ts:439](../../../scripts/verify/wave1-matcher.ts#L439) no §1.6 tier codes on visible surfaces (B2) |
| [wave1-matcher.ts:565](../../../scripts/verify/wave1-matcher.ts#L565) MATCH-014 no hardcoded fee or SLA · [:576](../../../scripts/verify/wave1-matcher.ts#L576) SLA spec-pinned, business-hours-qualified |
| [wave1-matcher.ts:482](../../../scripts/verify/wave1-matcher.ts#L482) client message carries no machine block · [:491](../../../scripts/verify/wave1-matcher.ts#L491) desk rails preserved |
| [wave2-roots.ts:880](../../../scripts/verify/wave2-roots.ts#L880) every talent PKR is a From-floor with desk-quote fallback |
| [wave2-roots.ts:727](../../../scripts/verify/wave2-roots.ts#L727) referral-credit slot via config, never hardcoded |

Copy claims are slot-fed or spec-pinned; guarantee-family vocabulary is present only inside negative assertions. Sweep log = the assertion output in `gate-run.log` (matcher 32/0, wave2 66/0, exercise 13/0 — zero failures).

## GATE-010 — G10 Full regression + operator walkthrough
**Criterion:** full-suite log green; operator walkthrough recorded with sign-off (R-12).

**Machine half: DONE.** [gate-run.log](evidence/gate-run.log): TSC_EXIT=0 · desk 33/0 · matcher 32/0 · wave2 66/0 · exercise 13/0 · BUILD_EXIT=0.

**Operator half: PENDING** — walkthrough + sign-off is a human-tier act (R-26); collected in the OPS phase handover. Recorded here once attested.

---

## Gate-to-log trace

| Artifact | Location |
|---|---|
| Fresh full-suite regression (gate phase) | [evidence/gate-run.log](evidence/gate-run.log) |
| Post-archive verification chain | [evidence/postmove-verify.log](evidence/postmove-verify.log) |
| Post-cleanup verification chain | [evidence/postcleanup-verify.log](evidence/postcleanup-verify.log) |
| Lockfile regeneration log | [evidence/lock-regen.log](evidence/lock-regen.log) |
| Harvest log (GATE-008 source) | [deprecation-report.md](../../deprecation-report.md) |
