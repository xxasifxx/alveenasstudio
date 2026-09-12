# W2-dignitas-channel — DIGN rows (Wave 2)

Sub-agent scope: §7.6 Dignitas premium channel. Reads: this doc + Spec v3 §1 (Dignitas), §3.2, §5, §7.6. Column legend in [00-index.md](../00-index.md). Rulings in [99-assumptions.md](../99-assumptions.md).

| Action ID | Action Description | Spec Requirement | Stakeholder | Dependencies | Milestone | Compliance | Status | Verification |
|---|---|---|---|---|---|---|---|---|
| DIGN-001 | Implement client-blind seam: premium handling invisible to standard flow and vice versa | §7.6; §1 Dignitas | Dignitas agent | MATCH-005 | Wave 2 | B4 | Not Started | No standard-flow code path reads premium flags; isolation test passes |
| DIGN-002 | Enforce zero branding cross-leakage standard↔premium | §7.6; §5 | Dignitas agent | DIGN-001 | Wave 2 | B4; G5(gate in GATE-005) | Not Started | Asset/branding sweep finds no shared premium marks in standard surfaces |
| DIGN-003 | Premium pricing mechanics isolated from matcher | §7.6; §1 | Dignitas agent | DIGN-001 | Wave 2 | B4; B2 | Not Started | Matcher code contains zero premium-pricing references |
| DIGN-004 | Dignitas bookings ride the same escrow ladder | §7.6; §3.2 | Dignitas agent | DIGN-001, DESK-002 | Wave 2 | MI2; G1 | Not Started | Premium booking ladder states identical to standard machine |
| DIGN-005 | Dignitas copy review: no tier-code leakage, no compensation promises | §7.6; §5 | Dignitas agent; Operator | DIGN-002 | Wave 2 | B2; B3; G9 | Not Started | Audit checklist passes on premium surfaces |
| DIGN-006 | Dignitas channel acceptance checklist | §7.6 | Dignitas agent; Operator | DIGN-001…005 | Wave 2 | B4; R-12 | Not Started | Checklist executed; seam isolation re-proven; operator sign-off |
