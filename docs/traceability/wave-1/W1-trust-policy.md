# W1-trust-policy — TRUST rows (Wave 1)

Sub-agent scope: §7.3 trust surface + policy copy. Reads: this doc + Spec v3 §1 (cancellation, takeover, ladder, Dignitas), §4 (SLA), §5, §7.3. Column legend in [00-index.md](../00-index.md). Rulings in [99-assumptions.md](../99-assumptions.md).

| Action ID | Action Description | Spec Requirement | Stakeholder | Dependencies | Milestone | Compliance | Status | Verification |
|---|---|---|---|---|---|---|---|---|
| TRUST-001 | Publish /trust page route | §7.3; §4 trust page | Trust agent | None | Wave 1 | G9 | Verified | Route reachable in app (baseline: absent from App.tsx) |
| TRUST-002 | Publish cancellation law verbatim: 48h window, T-14 window, 50% credit math | §7.3; §1 cancellation | Trust agent | TRUST-001 | Wave 1 | MI5; B6; G6 | Verified | Page text matches §1 wording; credit formula stated net of sunk costs |
| TRUST-003 | Publish takeover guarantee as continuity-never-compensation | §7.3; §1 takeover | Trust agent | TRUST-001 | Wave 1 | B3; G9 | Verified | Page contains no compensation promise; continuity language matches §1 |
| TRUST-004 | Publish client milestone protection ladder explainer — five rungs: 25 / 25 + stipulated fee / 70 by T-14 / 90 / 100 (description aligned 2026-09-16 per C-19) | §7.3; §A3.1 | Trust agent | TRUST-001 | Wave 1 | MI2; G1 | Verified | Percentages and stage gates match the §A3.1 machine exactly |
| TRUST-005 | Publish Dignitas explainer: premium channel exists, matcher-blind | §7.3; §1 Dignitas | Trust agent | TRUST-001 | Wave 1 | B4 | Verified | Explainer reveals no premium pricing/matching mechanics (B4 seam intact) |
| TRUST-006 | Publish privacy/consent statement (declared + evidence, R-11) | §7.3; §6 G7 | Trust agent | TRUST-001 | Wave 1 | G7 | Verified | Statement covers declared-consent + evidence-check model |
| TRUST-007 | Copy audit: zero unbacked claims page-wide | §7.3; §1 | Trust agent; Operator | TRUST-002…006 | Wave 1 | G9 | Verified | Audit checklist passes; every promise traces to a §1 clause |
| TRUST-008 | Trust page sign-off gate | §7.3; §6 | Operator | TRUST-007 | Wave 1 | G9; R-12 | Verified | Operator sign-off recorded on page + audit |
