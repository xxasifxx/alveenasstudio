# W3-verification-gates — GATE rows (Wave 3)

Sub-agent scope: §6 gate execution. Reads: this doc + Spec v3 §6 (all gates), §5 (boundaries), §3.4 (money invariants). Column legend in [00-index.md](../00-index.md). Rulings in [99-assumptions.md](../99-assumptions.md). Gate order may not skip money gates (protocol rule 7).

| Action ID | Action Description | Spec Requirement | Stakeholder | Dependencies | Milestone | Compliance | Status | Verification |
|---|---|---|---|---|---|---|---|---|
| GATE-001 | G1 Milestone Protection integrity: ladder + ledger reconcile end-to-end | §6 G1; §3.2, §3.4 | Gate runner; Operator | DESK-001…005, ONB-003 | Wave 3 | G1; MI1, MI2 | Complete | G1 evidence pack: zero unexplained ledger deltas |
| GATE-002 | G2 Matcher intake absence: B8 fields provably gone | §6 G2; §4; §5 | Gate runner | MATCH-001…015, CLEAN-007 | Wave 3 | G2; B8 | Complete | G2 evidence: intake snapshots show only permitted fields |
| GATE-003 | G3 Portion-level women-only end-to-end | §6 G3; §3.1 | Gate runner | MATCH-003, MATCH-009, TALENT-004 | Wave 3 | G3/G4-supporting | Complete | G3 evidence: flagged portion refuses non-conforming assignment |
| GATE-004 | G4 City floor coverage via association sets | §6 G4; §1 association sets | Gate runner | MATCH-007, MATCH-008, ONB-007; ONB-008 slot (partner list post hoc, R-15) | Wave 3 | G4/G5 | Complete | G4 evidence: routing to association-set slot proven; partner-list completeness verified when filled |
| GATE-005 | G5 Dignitas seam isolation | §6 G5; §1 Dignitas | Gate runner | DIGN-001…006 | Wave 3 | G5-supporting; B4 | Complete | G5 evidence: no cross-seam reads either direction |
| GATE-006 | G6 Cancellation law conformance | §6 G6; §1 cancellation | Gate runner | DESK-005, TRUST-002 | Wave 3 | G6; MI5; B6 | Complete | G6 evidence: 3 scenario outputs match the law exactly |
| GATE-007 | G7 Consent-before-publish | §6 G7 | Gate runner | ONB-004, TRUST-006 | Wave 3 | G7 | Complete | G7 evidence: publish blocked without declaration + evidence artifact |
| GATE-008 | G8 Deprecation harvest-then-archive | §6 G8/G10; §2 | Gate runner | CLEAN-001…010 | Wave 3 | G8/G10 | Complete | G8 evidence: harvest log precedes every archive action |
| GATE-009 | G9 Copy honesty sweep | §6; §1; §5 | Gate runner | MATCH-012, TRUST-007, TALENT-003, DIGN-005 | Wave 3 | G9 | Complete | G9 evidence: zero unbacked claims in sweep log |
| GATE-010 | G10 Full regression + operator walkthrough | §6; §7 | Gate runner; Operator | GATE-001…009 | Wave 3 | All gates; R-12 | In Progress | Full-suite log green (gate-run.log: all suites + exercise:ops 12/12); operator walkthrough recorded in ops-handover-pack.md §E — sign-off HELD 2026-09-18, pack open (§F) |
