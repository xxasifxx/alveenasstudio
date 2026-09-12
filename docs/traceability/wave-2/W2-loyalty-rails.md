# W2-loyalty-rails — LOYAL rows (Wave 2)

Sub-agent scope: §7.7 family-chain loyalty rails. Reads: this doc + Spec v3 §1 (loyalty), §3.5, §5, §7.7. Column legend in [00-index.md](../00-index.md). Rulings in [99-assumptions.md](../99-assumptions.md).

| Action ID | Action Description | Spec Requirement | Stakeholder | Dependencies | Milestone | Compliance | Status | Verification |
|---|---|---|---|---|---|---|---|---|
| LOYAL-001 | Implement family-chain ledger schema per §3.5 | §7.7; §3.5 | Loyalty rails agent | DESK-001 | Wave 2 | MI1 | Not Started | Schema matches §3.5 contract; diff cites spec section (GOV-002) |
| LOYAL-002 | Accrual rules wired to completed events only | §7.7; §1 loyalty | Loyalty rails agent | LOYAL-001 | Wave 2 | MI1; G1 | Not Started | No accrual fires on incomplete/cancelled bookings; test proves it |
| LOYAL-003 | Redemption constraints: value stays in network (no cash-out illusion) | §7.7; §1 loyalty | Loyalty rails agent | LOYAL-002 | Wave 2 | MI1; G9 | Not Started | Redemption paths enumerated; none convert to unbacked cash promises |
| LOYAL-004 | Referral amount config slot (value post hoc, R-15) | §7.7; §1 loyalty | Operator; Loyalty rails agent | LOYAL-001 | Wave 2 | B10 | Blocked – desk input | Config slot wired with placeholder-safe default; consumed by config; real amount fills post hoc; no hardcode |
| LOYAL-005 | Ledger reconciliation report | §7.7; §3.4 MI1 | Loyalty rails agent | LOYAL-001, DESK-009 | Wave 2 | MI1 | Not Started | Report ties loyalty ledger to bookings ledger to the rupee |
| LOYAL-006 | Loyalty rails acceptance checklist | §7.7 | Loyalty rails agent; Operator | LOYAL-001…005 | Wave 2 | R-12 | Not Started | Checklist executed; operator sign-off |
