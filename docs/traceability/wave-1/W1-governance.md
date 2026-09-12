# W1-governance — GOV rows (Wave 1)

Sub-agent scope: standing governance carried through all waves. Reads: this doc + Spec v3 §2, §5, §7.3. Column legend in [00-index.md](../00-index.md). Rulings in [99-assumptions.md](../99-assumptions.md).

| Action ID | Action Description | Spec Requirement | Stakeholder | Dependencies | Milestone | Compliance | Status | Verification |
|---|---|---|---|---|---|---|---|---|
| GOV-001 | Ratify harvest-then-archive as standing deprecation order: nothing deleted before its useful content is extracted to a harvest log | §7.3; §2 deprecation manifest; §6 G10 | Orchestrator; Operator | None | Wave 1 | G10 | Not Started | Standing order present in orchestrator instructions; every later CLEAN row cites it |
| GOV-002 | Change control: any schema/behavior change must cite its spec section and update the ledger template lineage (DESK-001) | §7.3; §3 | Orchestrator | DESK-001 | Wave 1 | B10; G1 | Not Started | Change log shows spec citation + template linkage for every accepted change |
