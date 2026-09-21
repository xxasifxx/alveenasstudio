# Assumptions, Rulings & Defect Log — Traceability Matrix

Provenance: operator Q&A rounds 1–5, 2026-09-11. Read alongside [00-index.md](00-index.md). No code written.

## 1. Operator rulings (R-01…R-26)

| ID | Ruling |
|---|---|
| R-01 | Timeline Milestone = wave label only. No dates in the matrix. |
| R-02 | Scope = full end-to-end (desk → matcher → trust → suppliers → talent → Dignitas → loyalty → cleanup → gates → operations). |
| R-03 | Responsible Stakeholder = role labels; individual implementation assignment is pending and not invented. |
| R-04 | Status baseline = read-only repo verification (Grep/Glob). Nothing pre-exists; every row starts `Not Started`. |
| R-05 | A wave = ONE execution session with arbitrarily many sub-agents. NOT a workstream through completion. |
| R-06 | Priority and in-session sequencing = executing agent decides. §7 order is the drift reference only. |
| R-07 | Blocked rows are explicit (`Blocked – desk input`), never skipped, guessed, or invented. |
| R-08 | Garbled spec §1.2 = reconstruct from context + open a repair row; do not silently guess. Reconstruction below. |
| R-09 | Doc organization = one succinct doc per action group so each sub-agent loads only its own responsibility context. |
| R-10 | Location = `docs/traceability/` subtree with wave folders; naming `wave-N/WN-tag.md`. |
| R-11 | Consent = declared by the person + evidence check (G7). R-11a: HardcodedStories Bronze/Silver/Gold/Platinum story tiers are OUT OF SCOPE — spec has no story-tier system. |
| R-12 | Completion evidence = operator (Alveena) sign-off on EVERY row. `Complete` ≠ closed; `Verified` requires sign-off. |
| R-13 | Doc self-containment = cite Spec v3 sections by reference; sub-agents never load other traceability docs. |
| R-14 | Wave map = §7 build-order split 3-4-3 (W1: §7.1–7.3+GOV; W2: §7.4–7.7; W3: §7.8+gates+ops). All four proposed defaults approved: 5-state status vocabulary; dependency notation = row IDs + external prerequisites; compliance shorthand G#/B#/MI#; blocked-row handling per R-07. |
| R-15 | Blocked desk inputs have ZERO impact on the build. Affected rows build only the consumption point (config slot, registry slot, template field, deputy slot, account reference) with a placeholder-safe default; dependent rows proceed immediately; the desk fills the real value post hoc without any code or plan change. Never guessed — deferred. Amends R-07 semantics (explicit labels kept for traceability). |
| R-16 | Received-side client payment ladder (operator law restated in GOVERNANCE C-16, registered here 2026-09-16): 25% reservation (holds a specific crew on a specific date) → 25% + supplier-stipulated nonrefundable fee (dynamic per commitment — the supplier's nonrefundable resource-securitization costs; stipulation recorded as a ledger entry) → 70% cumulative by T-14 (stipulated fees count inside the 70% pool; an UPDATED QUOTE is issued after staff/equipment/transportation selection and the ladder re-targets to the quote in force) → 90% → 100% (100% invoice). "Sliding exposure" framing rejected. Supersedes §1.1/§3.2 percentage text — see Spec §A3.1. |
| R-17 | Network is Guarantor and Merchant of Record via tripartite MSAs (Network ↔ Studio ↔ Client), instantiated per engagement. MoR is legal identity only — milestone protection rails stay record-only (R-08), MI1–MI5 untouched. The supplier's talent is paid directly by the network (restates §1.2 "the desk pays every crew member directly"). The §A1.4 competition-law annotation stands (recorded, not adjudicated). |
| R-18 | Managed Warranty Posture (operator, 2026-09-16): the desk decides the bill. The floor rate is the minimum underwriting rate. A supplier providing their service below the floor rate saves the client nothing — it increases network margin, and margin headroom is the network's capacity to absorb supplier-failure costs before they exceed the reserve and affect the client-facing price. There is NO sub-floor exclusion state and NO per-booking warranty-eligibility flag. Supersedes any earlier compressed "sub-floor = not warranty-eligible" phrasing (never canonically encoded). See Spec §A3.2. |
| R-19 | T14_MISSED disposition (Wave-1 operator law, restated 2026-09-16 — had survived only in chat memory): the operator chases the client for 3 days to complete payment; payment within the chase restores the ladder (SECURED → FUNDED_70); continued non-payment → the client is refunded whatever is refundable above the 25% booking fee and consented supplier non-refundable fees. Refines §1.1 "Missed T-14" / §3.2 GRACE_72H; §1.4 matrix unchanged. |
| R-20 | Reserve-fund math is desk-side, outside the app. If a reserve slot is ever surfaced, it is placeholder-safe (R-15). |
| R-21 | Local-first persistence: cloud transport (supabase) is dead (GOVERNANCE C-17); desk exercises and persistence run on local stores unless the operator explicitly reinstates a cloud integration. |
| R-22 | Compaction-resistance / derivable-question prohibition (meta-ruling; registered 2026-09-16 at harvest from wave-2/00-mandate.md, whose internal numbering was R-23): before every AskUserQuestion, re-read the substrate (00-index, 99-assumptions, the active wave docs) end-to-end; if the question is derivable from it, do not ask — fix preparation. Interrogation remains mandatory for genuine, non-derivable ambiguity, with doc/line traceability per question. Never infer operator mood, consent, or fatigue — R-11 evidence-anchoring is absolute. Root cause on record: a mid-interrogation context compaction dropped prior-answer detail and produced a derivable question; the "question fatigue" attribution was struck as fabrication. |
| R-23 | Harvest layer is temporary (operator, 2026-09-16): `docs/harvest/` is a transfer buffer across the Wave-1→Wave-2 impasse — chat decision points were harvested there only because they had no canonical home at the time ("all that should be needed is traceability… that stuff is all temporary"). The end state is traceability alone: nothing load-bearing may live only in chat or in a harvest doc; every load-bearing item must migrate into the canonical substrate (99-assumptions, wave rows, 00-index, GOVERNANCE change log) or be dropped. |
| R-24 | Organizer role ends at package-complete (operator, 2026-09-16, "hand off at package-complete"): the organizer/interrogator does not build. At handoff the package must be builder-ready — rulings registered, harvest-only load-bearing content migrated into the substrate, the Wave-1→Wave-2 impasse closed via the operator sign-off round (R-12; C-15(4) row-by-row), and the handoff recorded in GOVERNANCE — after which the builder agent owns execution. |
| R-25 | Wave-2 R-12 closure rides gate evidence (operator, 2026-09-18): a 41-row interrogation before Wave 3 carries nothing forward — the gates re-prove the built state by machine evidence. Wave-2 rows flip `Complete` → `Verified` on the passing gate that covers them, recorded in the GATE-010 walkthrough / OPS-015 matrix-closure round. Per-row sign-off law (R-12) unchanged; ONB-002 stays Blocked – desk input (R-15). |
| R-26 | Provisional statuses + mandatory post-Wave-3 re-examination + evidence tiers (operator, 2026-09-18): nothing marked `Verified` has been truly verified — every gate, suite, and browser pass was authored by the same agent that built the thing under test, and no test to date completes a real end-to-end objective. All Wave-1/2/3 statuses are provisional bookkeeping; per the operator: "everything from waves 1, 2 and 3 will need to be reexamined once wave 3 is satisfied… the best truths will come to light only after all waves are rendered complete." That re-examination is not better automated tests — it is desk operation on real bookings with the ledger reconciled against reality by the person holding the bank account; there is no payment integration and money never touches this software (R-08 record-keeper; the milestone protection account itself is blocked input OPS-001; the agent's "watched the money land" phrasing was struck as an overclaim). Evidence tiers: (i) machine gate — the only tier that may claim `Verified` (R-25 flips are tier-(i) claims); (ii) desk attestation — recorded, awaiting the operator's reality check; (iii) world reconciliation — real bookings, real statements, real families; the system can never self-certify (ii)/(iii), only stay reconcilable to them. Posture law: matters beyond the system's reach (money truth, legal position, trust voice, operator discretion) become registry flags — never settled by script, never by interrogation. |
| R-27 | Sample-fill authorization (operator work order, 2026-09-18): the operator directs the executing agent to "make justified, arbitrary but logically consistent decisions" to populate every unpopulated placeholder with realistic sample data, then validate the full configuration on it. This authorizes filling the R-15 slots (DESK-007 deputy name, DESK-008 booking-fee matrix, ONB-008 association sets, LOYAL-004 referral credit, OPS-001 milestone protection ref, deposit sliding factors, talent rate card, TVC pass scores, from-rates) with SAMPLE values under four constraints: (1) spec-pinned values are NOT fillable — deposit 25/70 bounds (R-16), 2h business-hours SLA (§4.3), cancellation law §1.4, ladder stage percentages; (2) every fill is registered in `docs/traceability/wave-4/sample-fills.md` (slot, old placeholder, new sample, justification, consumption points); (3) fills touch config/data slots only — zero logic change, preserving the R-15 property that the desk overwrites any sample post hoc with no code change; (4) no sample is presented as desk-confirmed reality: helper wording updates stay consistent with a filled value, and the fill register is the provenance record. Also resolves the 00-index §7 four-orphan arbitration flag (assigned "Alveena (desk)") under this authorization. |

## 2. §1.2 reconstruction (R-08)

Spec §1.2 is garbled ("Dssk Discretioneon Shifn…"). Adopted reconstruction from surrounding context:

> The desk does not calculate daily micro-payouts. For multi-day projects, the desk (Alveena) exercises full discretion in how the initial 35% (shift-end portion) is released across individual projects and crews. The system records the ledger entries; the desk dictates the distribution.

Repair row: DESK-003 (payout anchors) implements the recorded side; desk discretion is an operational reality, not a system computation. If the operator disputes this reconstruction, DESK-003 interpretation must be re-ratified before Wave 2 payout work.

## 3. Out-of-scope register (explicitly NOT in the matrix)

| Item | Reason |
|---|---|
| Story tiers (Bronze/Silver/Gold/Platinum) | R-11a: not in spec; HardcodedStories is a rendering artifact |
| Admin console | B9: forbidden in the 90-day window |
| Dignitas matcher / client-visible premium selection | B4: client-blind seam only |
| Desk-computed city floors | Superseded: floors come from association sets (G5) |
| Daily micro-payout automation | §1.2 reconstruction: desk discretion, ledger records only |

## 4. Open items (blocked-input registry mirror; see 00-index §7)

DESK-007 deputy identity · DESK-008 booking-fee % · ONB-008 association partners · LOYAL-004 referral amount · OPS-001 segregated collection account account.

(2026-09-18, R-27: these five slots are sample-filled for Wave-4 validation; desk ownership unchanged — the desk may overwrite any sample with zero code change.)

## 5. Defect log

| # | Defect | Disposition |
|---|---|---|
| D-1 | Spec §1.2 garbled text | R-08 reconstruction (above) |
| D-2 | Budget field live in matcher (14 hits) | MATCH-001, GATE-002 |
| D-3 | secondShooter field live | MATCH-004, CLEAN-007 |
| D-4 | Event-level womenOnly boolean (spec requires portion-level) | MATCH-003, GATE-003 |
| D-5 | supabase dependency in package.json:45 | CLEAN-005 |
| D-6 | 3 lockfiles | CLEAN-006 |
| D-7 | Dead consultation machinery present | CLEAN-001…003, GATE-008 |
| D-8 | Unbacked copy: "2 hours", "full refund" | MATCH-012, TRUST-007, GATE-009 |
| D-9 | Prior-session pending diffs never applied | CLEAN-008 (apply or supersede) |
| D-10 | fromRatePKR optional and unseeded | ONB-002 |
| D-11 | Parallel same-file edits clobber (Wave-1 incidents at Wave-1 log lines 394, 527, 1117; recurred 2026-09-16 during the 00-index rebuild; recurred again 2026-09-18 in the wave-2 status-flip pass — 4 edits lost to parallel writes, re-applied sequentially) | Sequential edits only on any single file — 00-index protocol rule 8 |

## 6. Post-development validation (workflow step 4, 2026-09-11)

| Check | Operator answer | Matrix effect |
|---|---|---|
| Coverage of the 96-row registry | Confirmed — no omitted actions | None |
| Wave balance (§7 split 3-4-3) | Pull OPS-001 earlier | OPS-001 (segregated collection account account) relocated to wave-1/W1-desk-readiness.md, Milestone Wave 1; ID sequence unchanged; wave map, registry, blocked-input registry, doc index updated |
| Dependency chains / GATE↔§6 mapping / MI citations | Confirmed accurate | None |
| Disposition | Freeze | Matrix stamped v1.0 (2026-09-11); executing agent starts at [00-index.md](00-index.md) |

Result: **matrix v1.0** — binding for the executing agent. Reopen only via operator instruction; any reopening records a new ruling here.

Amendment A-1 (2026-09-11, operator-directed, R-15): blocked desk inputs are non-blocking post-hoc fills. Protocol rule 5 rewritten; affected rows (DESK-007, DESK-008, ONB-008, LOYAL-004, OPS-001) rescoped to consumption-point + placeholder; dependent rows (MATCH-008, MATCH-014, ONB-007, GATE-004, OPS-008) annotated to proceed without waiting. Version remains v1.0 (amended).
