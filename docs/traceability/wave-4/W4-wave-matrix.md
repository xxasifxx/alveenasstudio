# Wave-4 Matrix — Operator Logging, Supplier Operations, Post-Event Resolution, Sample Fills, E2E

**Provenance:** Operator work order, 2026-09-18 (Amendment A4 registered in [00-index.md](../00-index.md)). Law: R-26 (all statuses below are MACHINE-TIER provisional — none closes a real-world objective), R-27 (sample fills), R-08/R-15/G7 as cited per row.
**Statuses:** house vocabulary; `Complete` = outcome criteria demonstrably met by machine evidence. Operator (Alveena) sign-off per R-12 is NOT claimed by this wave; rows flip `Verified` only on that sign-off.

| Action ID | Action Description | Spec requirement | Dependencies | Compliance check | Status | Outcome verification criteria (met by) |
|---|---|---|---|---|---|---|
| W4-001 | Full completed-work review re-run as evidence baseline (tsc + all suites + exercises + build) | §6 machine gates | — | G10 | Complete | `evidence/wave4-final-green.log`: 33+32+66 verify, 13+12 exercises, build exit 0 |
| W4-002 | Puppeteer/E2E capability assessment (deps, browser env, automation, debugging, CI/CD) | §6; §7 | W4-001 | G10 | Complete | [W4-e2e-scenarios.md](W4-e2e-scenarios.md) §1 |
| W4-003 | Operator action journal: schema + append-only monotonic journal + filters + trail assertion + report | Work-order core assumption (all operator actions logged: timestamp, actor, details) | — | G1, G9-adjacent | Complete | `verify:wave4-operator` 16/0; E2E `module:desk-journal` 6/6 |
| W4-004 | Supplier order management (engagements: append, dup-refusal, checklist, order book) | §3.3/§3.4 context; work order | W4-003 (journalable as `SUPPLIER`) | MI4 anchors in report | Complete | `verify:wave4-supplier` [1]; E2E `module:supplier-operations` |
| W4-005 | Supplier inventory (availability OPEN/LIMITED/BLOCKED, capacity law, bookable truth table, latest-wins calendar) | §3.3; work order | W4-003 | — | Complete | `verify:wave4-supplier` [2]; at-capacity boundary pinned in harness |
| W4-006 | Supplier comms (mandatory opening message, awaited-party flip, dup refusal, per-supplier isolation, summary) | §3.3; work order | W4-003 | — | Complete | `verify:wave4-supplier` [3] |
| W4-007 | Supplier reporting dashboard (folds ledger + checklist + availability + comms per supplier) | §3.4; work order | W4-004…006 | MI1/MI4 | Complete | `verify:wave4-supplier` [4]; per-supplier isolation proven |
| W4-008 | Post-purchase support (requests, trail-derived states, SLA outbound moment, §4.3 2h records) | §4.3; work order | W4-003 (categories `POST_EVENT`/`SLA`) | §4.3 SLA | Complete | `verify:wave4-postevent` [1] |
| W4-009 | Return/refund processing (§1.4 windows via the SAME cancellation machinery; record-only ledger inputs; zero emits nothing) | §1.4; R-08; work order | W4-008 | MI5, R-08 | Complete | `verify:wave4-postevent` [2]; E2E refund checks |
| W4-010 | Feedback with G7 consent-before-publish + consent amendment + public view (client refs stripped) | G7; R-11; work order | W4-008 | G7, B2-adjacent | Complete | `verify:wave4-postevent` [3]; E2E feedback checks |
| W4-011 | Issue escalation (DESK_REVIEW → DEPUTY_REVIEW → PRINCIPAL; ceiling-first; regression refused) | Work order; OPS-014 ladder continuity | W4-008 | OPS-014 | Complete | `verify:wave4-postevent` [4]; E2E escalation checks |
| W4-012 | Sample fills for all unpopulated placeholders (9 slots) + register; spec pins untouched; refusal paths re-proven via injection | R-27 | W4-001 | R-27 constraints 1–4 | Complete | [sample-fills.md](sample-fills.md); `verify:wave4-*` R-27 rows; injected-empties refusals green |
| W4-013 | Wave-4 verify suites + npm scripts + CI workflow, all green | §6 machine tier | W4-003…012 | G10 | Complete | `verify:wave4` = 48/0; `.github/workflows/ci.yml` verify:all lane |
| W4-014 | Live Puppeteer E2E: 6 UI journeys + 3 module journeys, screenshot + JSON evidence, CI artifact lane | §6 machine tier; work order | W4-013 | G10 | Complete | VERDICT: PASS 31/0/0 (2026-09-19); 13 PNGs + `e2e-results.json`; `ci.yml` E2E lane |
| W4-015 | User journey map (requirements, criteria, full map across customer/supplier/operator/post-event) | Work order | W4-014 | J1–J6 | Complete | [W4-user-journey-map.md](W4-user-journey-map.md) |
| W4-016 | Operator decision logic (all plausible desk decisions; assumption machine-enforced; honest assumed-vs-enforced split) | Work order | W4-003 | G9 | Complete | [W4-operator-decision-logic.md](W4-operator-decision-logic.md) |
| W4-017 | Configuration validation report on populated data (settings/integrations/permissions/triggers × user types) | Work order | W4-012…014 | R-27 | Complete | [W4-validation-report.md](W4-validation-report.md) |
| W4-018 | Operator sign-off on wave-4 rows (R-12) | R-12 | W4-015…017 | — | **Not Started — operator** | Alveena's recorded ruling, sole channel |

**Wave-4 exit state (machine tier):** 179 verify checks + 25 exercise drills + 31 E2E checks, zero failures; tsc exit 0; production build exit 0. **Open:** W4-018 (R-12 sign-off); headless-module UI surfaces (documented as a deliberate non-goal of this wave, journey-map J6); world reconciliation (R-26 tier iii — permanently outside the machine's claim).
