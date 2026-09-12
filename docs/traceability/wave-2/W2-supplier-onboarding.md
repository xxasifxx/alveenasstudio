# W2-supplier-onboarding — ONB rows (Wave 2)

Sub-agent scope: §7.4 supplier rails. Reads: this doc + Spec v3 §1 (payout, association sets), §3.3, §5, §7.4. Column legend in [00-index.md](../00-index.md). Rulings in [99-assumptions.md](../99-assumptions.md).

| Action ID | Action Description | Spec Requirement | Stakeholder | Dependencies | Milestone | Compliance | Status | Verification |
|---|---|---|---|---|---|---|---|---|
| ONB-001 | Implement supplier record per §3.3 field contract | §7.4; §3.3 | Supplier rails agent | DESK-001 | Wave 2 | G1 | Not Started | Record round-trips all §3.3 fields; schema diff cites spec |
| ONB-002 | Seed fromRatePKR for every active supplier | §7.4; §3.3 | Supplier rails agent; Operator | ONB-001 | Wave 2 | B10; G1 | Not Started | No active supplier has null fromRatePKR (baseline: unseeded) |
| ONB-003 | Encode payout anchors 35/35/20/10 as evidence moments, not calendar dates | §7.4; §3.4 MI4 | Supplier rails agent | ONB-001, DESK-003 | Wave 2 | MI4; MI1 | Not Started | Anchor release blocked without evidence record; desk-discretion path writes ledger entries |
| ONB-004 | Capture per-supplier consent with evidence check | §7.4; §6 G7 | Supplier rails agent | ONB-001 | Wave 2 | G7 | Not Started | Consent record = declaration + verifiable evidence artifact |
| ONB-005 | Supplier-facing copy: minimums are floors, rates are quotes | §7.4; §1 pricing | Supplier rails agent | None | Wave 2 | B10; G9 | Not Started | Copy audit finds no floor/quote conflation |
| ONB-006 | Portion-level women-only capability flag per supplier | §7.4; §3.1; §6 | Supplier rails agent | ONB-001 | Wave 2 | G4 | Not Started | Flag exists per portion-capable supplier; feeds MATCH-009 routing |
| ONB-007 | Supplier whitelist checked against association-set city floors | §7.4; §1 association sets; §6 G5 | Supplier rails agent | ONB-001; ONB-008 slot (partners post hoc, R-15) | Wave 2 | G5 | Not Started | Under-floor cities flagged at onboarding; floors sourced from association sets |
| ONB-008 | Wire association-set registry slot for partner list (list filled post hoc, R-15) | §7.4; §1 association sets | Operator | None | Wave 2 | G5 | Blocked – desk input | Registry slot present and consumed by MATCH-008 routing; partner list fills post hoc with zero code change |
| ONB-009 | Onboarding regression checklist vs §3.3 | §7.4; §3.3 | Supplier rails agent; Operator | ONB-001…008 | Wave 2 | G1; G5; G7 | Not Started | Checklist executed; all items pass; operator sign-off |
