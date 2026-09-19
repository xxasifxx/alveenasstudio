# W3-desk-operations — OPS rows (Wave 3)

Sub-agent scope: operational drills + handover. Reads: this doc + Spec v3 §1 (all money rules), §3, §4 (SLA), §7 ops. Column legend in [00-index.md](../00-index.md). Rulings in [99-assumptions.md](../99-assumptions.md). Money drills may not reorder ladder stages (protocol rule 7).

| Action ID | Action Description | Spec Requirement | Stakeholder | Dependencies | Milestone | Compliance | Status | Verification |
|---|---|---|---|---|---|---|---|---|
| OPS-002 | Day-1 booking rehearsal on ledger template | §7 ops; §3.1 | Operator; Trainer agent | DESK-001, GATE-001 | Wave 3 | G1 | Complete | Rehearsal booking flows desk-first with zero template friction |
| OPS-003 | Ladder stage transition drill, all 4 stages | §7 ops; §3.2 | Operator | OPS-002 | Wave 3 | MI2 | Complete | Drill log shows ordered transitions only; out-of-order attempt refused |
| OPS-004 | Payout anchor drill with evidence capture | §7 ops; §3.4 | Operator | OPS-003, ONB-003 | Wave 3 | MI4; MI1 | Complete | Each anchor released only after evidence; drill log complete |
| OPS-005 | T-14 platform cut drill | §7 ops; §1 | Operator | OPS-003 | Wave 3 | MI3 | Complete | Cut executes at T-14 exactly; earlier attempt refused in drill |
| OPS-006 | Cancellation drill: 48h window case | §7 ops; §1 | Operator | DESK-005 | Wave 3 | MI5; B6 | Complete | Outcome matches law for pre-48h case; log kept |
| OPS-007 | Cancellation drill: T-14 credit case | §7 ops; §1 | Operator | DESK-005 | Wave 3 | MI5; B6 | Complete | Credit = 50% face net of sunk costs; arithmetic shown in log |
| OPS-008 | Takeover drill: continuity kit assumes desk function | §7 ops; §1 takeover | Operator; Deputy | DESK-006; DESK-007 slot (deputy name post hoc, R-15 — drill runs with placeholder) | Wave 3 | B3 | Complete | Kit-holder completes a booking action unaided from kit alone; placeholder deputy acceptable for drill; real-name confirmation recorded post hoc |
| OPS-009 | Women-only portion staffing drill | §7 ops; §3.1; §6 | Operator | TALENT-004, GATE-003 | Wave 3 | G4 | Complete | Drill evidence: flagged portion staffed correctly end-to-end |
| OPS-010 | Association-set floor drill | §7 ops; §1 association sets | Operator | MATCH-008, GATE-004 | Wave 3 | G5 | Complete | Drill evidence: under-floor city filled via association set |
| OPS-011 | Dignitas booking dry-run | §7 ops; §1 Dignitas | Operator | DIGN-006, GATE-005 | Wave 3 | B4; MI2 | Complete | Dry-run completes with seam intact; no cross-leak observed |
| OPS-012 | Family-chain loyalty accrual dry-run | §7 ops; §3.5 | Operator | LOYAL-006, GATE-001 | Wave 3 | MI1 | Complete | Accrual posts on completion only; reconciliation matches |
| OPS-013 | 2h SLA monitoring drill | §7 ops; §4 | Operator | DESK-010 | Wave 3 | G9 | Complete | Drill shows timestamp capture + breach surfacing |
| OPS-014 | Incident/exception log + escalation path | §7 ops | Operator | OPS-002…013 | Wave 3 | R-12 | Complete | Log template live; escalation path documented with named owner (Alveena, studio principal — ops-incident-log.md §3) |
| OPS-015 | Operations handover pack + final sign-off | §7; §6 | Operator | OPS-001…014, GATE-010 | Wave 3 | R-12 | In Progress | Pack covers all drills + gate evidence (ops-handover-pack.md complete); operator signs off matrix closure — HELD 2026-09-18, pack open (§F) |
