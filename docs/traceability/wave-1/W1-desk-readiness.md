# W1-desk-readiness — DESK rows (Wave 1)

Sub-agent scope: §7.1 desk readiness. Reads: this doc + Spec v3 §1, §3.1–3.5, §4, §5, §7.1. Column legend in [00-index.md](../00-index.md). Rulings in [99-assumptions.md](../99-assumptions.md).

| Action ID | Action Description | Spec Requirement | Stakeholder | Dependencies | Milestone | Compliance | Status | Verification |
|---|---|---|---|---|---|---|---|---|
| DESK-001 | Produce bookings ledger template on day-table schema (days[], portions[], womenOnlyDesired) | §7.1; §3.1 | Desk rails agent; Operator | None | Wave 1 | G1; MI1 | Verified | Template stores every booking as day-table; portions survive round-trip |
| DESK-002 | Milestone Protection ladder vantage: track client received-side stage per booking (five-rung ladder, §A3.1; description aligned 2026-09-16 per C-19) | §7.1; §3.2; §A3.1 | Desk rails agent; Operator | DESK-001 | Wave 1 | G1; MI2 | Verified | Every booking shows current stage; no stage reachable out of order |
| DESK-003 | Supplier payout tracker with 35/35/20/10 evidence anchors | §7.1; §3.4 (R-08 reconstruction) | Desk rails agent; Operator | DESK-001 | Wave 1 | MI4 | Verified | Each anchor requires recorded evidence moment before release; desk-discretion release is a ledger entry, not auto-pay |
| DESK-004 | Platform-cut alarm at T-14 per booking | §7.1; §1 platform cut | Desk rails agent; Operator | DESK-002 | Wave 1 | MI3 | Verified | Alarm fires exactly at T-14; never earlier; log proves timing |
| DESK-005 | Cancellation checklist: 48h / T-14 windows; 50% credit net of sunk costs | §7.1; §1 cancellation law | Desk rails agent; Operator | DESK-001 | Wave 1 | MI5; B6 | Verified | Checklist output matches law for 3 test cases (pre-48h, post-48h pre-T-14, inside T-14) |
| DESK-006 | Takeover continuity kit: deputy can assume desk with zero system knowledge loss | §7.1; §1 takeover | Desk rails agent; Operator | DESK-001, DESK-002 | Wave 1 | B3 | Verified | Cold-read test: deputy reconstructs any booking state in one pass |
| DESK-007 | Record deputy identity in continuity kit | §7.1; §1 takeover | Operator | DESK-006 | Wave 1 | B3 | Blocked – desk input | Named deputy present in kit; kit states deputy is NOT a guarantee of compensation |
| DESK-008 | Set booking-fee % as desk config consumed by surfaces | §7.1; §1 pricing | Operator; Desk rails agent | None | Wave 1 | B10 | Blocked – desk input | Config value exists; MATCH-014 consumes it; no hardcode anywhere |
| DESK-009 | Family-chain loyalty desk view per §3.5 ledger | §7.1; §3.5 | Desk rails agent; Operator | LOYAL-001 | Wave 1 | MI1 | Verified | View reconciles to ledger totals to the rupee |
| DESK-010 | 2h SLA response tracker | §7.1; §4 SLA | Desk rails agent; Operator | None | Wave 1 | G9 | Verified | Tracker timestamps inbound/outbound; breach surfaces in report |
| OPS-001 | Set up segregated collection account account reference (pulled forward from Wave 3 by operator validation; real account + test deposit post hoc, R-15) | §7 ops; §3.4 MI1 | Operator (desk, bank) | None | Wave 1 | MI1 | Blocked – desk input | Ledger references the account slot; build proceeds on placeholder; real account wired and first test deposit reconciles post hoc with zero build impact |
