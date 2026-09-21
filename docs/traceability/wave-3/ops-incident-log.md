# OPS-014 — Incident/exception log + escalation path (R-12)

Row: [W3-desk-operations.md](W3-desk-operations.md) OPS-014 · Spec §7 ops · Compliance R-12.
This template is the desk's standing instrument: every drill refusal, reconciliation
drift, SLA breach, or consent/anchor gap that reaches the desk gets a row here the
moment it is observed. Nothing is estimated; every row cites ledger or drill-log
evidence (R-11 discipline applies to incidents too).

## 1. When an incident row is mandatory

| Trigger | Example surface |
|---|---|
| Milestone Protection reconciliation non-zero | `milestoneStateForBooking` disagrees with the rupee folds (§3.2) |
| Ladder/gate refusal observed in production flow | `[milestone protection-ladder] illegal stage transition…`, `[payouts] gate … missing required evidence anchor(s)` |
| Women-only gate engaged | `[women-only] assignment refused: …` — flagged portion cannot deploy (§3.1/G4) |
| Seam breach attempt | `[dignitas-seam] B4 breach / §4.4 breach` (G6) |
| Loyalty accrual refusal or drift | `[loyalty] accrual refused…`, report `reconciled: false` (LOYAL-005) |
| SLA breach | 2h business-hour deadline passed without response (§4, G9 SLA report `BREACHED`) |
| Cancellation arithmetic dispute | refund/retain/credit outcome questioned against §1 law (MI5) |
| Consent gap | publish attempted without recorded consent evidence (G7) |
| Continuity takeover event | kit used for a live booking action (B3 — recorded, never compensated) |

## 2. Log template (one row per incident)

| Field | Content |
|---|---|
| `ID` | `INC-YYYYMMDD-NN` (sequential per day) |
| `Opened at` | ISO timestamp of observation (UTC) |
| `Raised by` | DESK / DEPUTY / KIT-HOLDER |
| `Booking / family / supplier` | IDs as carried by the ledger |
| `Category` | one of the §1 triggers above |
| `Severity` | S1 money-at-rest wrong · S2 gate refused a lawful action · S3 gate refused an unlawful action (expected guard, log for pattern) · S4 informational |
| `Description` | what was observed, verbatim engine message where applicable |
| `Evidence` | ledger entry refs, drill-log lines, screenshot/whatsapp anchors (R-11) |
| `Immediate action` | what the desk did before escalation (nothing if observation only) |
| `Escalation` | owner contacted at/by timestamp — path in §3 |
| `Resolution` | correction entry + its ledger anchor; "no-action" is a valid resolution |
| `Closed at` | ISO timestamp; S1/S2 closure requires owner counter-initials |

## 3. Escalation path (fixed, two hops)

```
Observation (desk/deputy/kit-holder)
  → HOP 1: Operations Owner   — same business day, before 19:00 close (§4 hours)
  → HOP 2: Principal          — only if owner unreachable for 2 business hours
                                (the SLA clock itself is the measure; §4)
```

- **Operations Owner (named): Alveena (studio principal)** — named at the OPS-015
  handover, 2026-09-18; doubles as owner until a dedicated owner is hired.
- **Principal: Alveena** (studio principal, §7 ops accountability).
- S1 incidents skip no hops but compress both: owner contacted immediately, principal
  paged in parallel if the correction entry is not recorded within the same day.
- The deputy may open rows and execute corrections recorded by the owner; the deputy
  never classifies S1 on their own authority.

## 4. Liveness proof

Template live as of this row's completion: the drill phase exercised every refusal
surface this log receives ([evidence/ops-drill.log](evidence/ops-drill.log), 12/12 PASS),
so the desk's first day has a populated vocabulary — categories map 1:1 to refusal
messages the engines actually emit.
