# W2-talent-surfaces — TALENT rows (Wave 2)

Sub-agent scope: §7.5 talent-facing surfaces. Reads: this doc + Spec v3 §3.1, §3.3, §5, §7.5. Column legend in [00-index.md](../00-index.md). Rulings in [99-assumptions.md](../99-assumptions.md).

| Action ID | Action Description | Spec Requirement | Stakeholder | Dependencies | Milestone | Compliance | Status | Verification |
|---|---|---|---|---|---|---|---|---|
| TALENT-001 | Talent surfaces consume day-table portions (not event blobs) | §7.5; §3.1 | Talent surface agent | MATCH-003, MATCH-009 | Wave 2 | G4 | Not Started | Talent view renders per-portion detail identical to ledger template |
| TALENT-002 | Payout status visibility per anchor (35/35/20/10) | §7.5; §3.4 MI4 | Talent surface agent | ONB-003 | Wave 2 | MI4; MI1 | Not Started | Talent sees anchor states + evidence status; no projected-pay exaggeration |
| TALENT-003 | Talent copy: no tier codes, no guarantee language | §7.5; §5 | Talent surface agent | None | Wave 2 | B2; B3; G9 | Not Started | Copy audit clean on both prohibitions |
| TALENT-004 | Women-only portion assignments honor womenOnlyDesired | §7.5; §3.1; §6 | Talent surface agent; Operator | TALENT-001, ONB-006 | Wave 2 | G4 | Not Started | Assignment engine refuses male assignment to flagged portion; drill evidence recorded |
| TALENT-005 | Talent surface regression vs §3.1/§3.3 contracts | §7.5 | Talent surface agent; Operator | TALENT-001…004 | Wave 2 | G4; G1 | Not Started | Regression executed; all items pass; operator sign-off |
