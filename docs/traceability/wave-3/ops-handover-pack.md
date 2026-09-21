# OPS-015 — Operations handover pack + final sign-off (R-12)

Row: [W3-desk-operations.md](W3-desk-operations.md) OPS-015 · Spec §7; §6 ·
Dependencies: OPS-001…014, GATE-010. This pack is the single handover artifact:
everything a day-1 operator needs, with evidence links. Sign-off blocks in §E–F are
filled at handover (human tier, R-26); this file records them once attested.

## A. Desk-operation drills — OPS-002…013

Run: `npm run exercise:ops` ([scripts/exercises/wave3-ops-drills.ts](../../../scripts/exercises/wave3-ops-drills.ts))
over the real engines. Full log: [evidence/ops-drill.log](evidence/ops-drill.log) —
**12 passed, 0 failed, OPS_EXIT=0**.

| Drill | Rehearsed operation | Law exercised | Result |
|---|---|---|---|
| OPS-002 | Thin brief → desk-completed WEDDING_ARC table → booking row + quote/fee/RESERVED entries (50k = 25% of 200k) | §7 ops; §3.1; G1 | PASS |
| OPS-003 | Four ordered stage advances with cumulative targets (50/65/140/180/200k); skip, double-skip, reorder all refused | §3.2; MI2 | PASS |
| OPS-004 | Gate walk BOOKED→FINAL_HANDOVER_CONFIRMED on evidence anchors (150k = 35+35+20+10); per-supplier anchor isolation | §3.4; MI4; MI1 | PASS |
| OPS-005 | T-14 = 2026-04-17; no alarm before; DUE_AT_T14 cut 50k spread; G1 refuses equal sides; no re-alarm | §1; MI3 | PASS |
| OPS-006 | ≤48h cancellation: full 50k refund; exactly-48h edge inclusive | §1; MI5; B6 | PASS |
| OPS-007 | Inside-T-14 on updated 220k quote: pool 154k, refund 26k, credit 67k = 50% of (154k−20k); sunk-consumed-pool → no credit | §1; MI5; B6 | PASS |
| OPS-008 | Kit-holder cold-reads the continuity kit and books the SECURED top-up unaided; deputy placeholder + NOT-a-guarantee statement | §1 takeover; B3 | PASS |
| OPS-009 | Two flagged portions; refusals ADDENDUM_UNSIGNED / NOT_CAPABLE; consent capture flips the gate; drill evidence = consent anchor | §3.1; §6; G4; G7 | PASS |
| OPS-010 | Empty registry → DESK_HANDOFF; operator fills partner list → asvp-sialkot routes case-insensitively, zero code change | §1 association sets; G5 | PASS |
| OPS-011 | Standard booking compiles; premium machinery refused at compile point + both channel gates; 6 network-safe occasions exclude premium | §1 Dignitas; B4; MI2 | PASS |
| OPS-012 | Accrual refused pre-completion; ladder to ACCEPTED 400k; referral 5k + vault 15k posted; view + report reconcile drift 0 | §3.5; MI1 | PASS |
| OPS-013 | SLA: inbound 10:00 → deadline 12:00; deputy reply keeps alive; breach surfaces in report buckets | §4; G9 | PASS |

## B. Gate evidence (GATE-001…010)

- Machine half, all green in one fresh run: [evidence/gate-run.log](evidence/gate-run.log)
  — TSC_EXIT=0 · desk 33/33 · matcher 32/32 · wave2 66/66 · exercise 13/13 · BUILD_EXIT=0.
- Per-gate evidence packs mapping every gate to its proving checks:
  [gate-evidence.md](gate-evidence.md) (131 `check(...)` assertions inventoried).
- GATE-010's operator half (walkthrough sign-off) is collected in §E below — per the
  operator's ruling it was deferred from gate time to this handover.

## C. R-15 placeholder inventory (operator fills live, machine never invents)

| Placeholder | Current value | Where it becomes real |
|---|---|---|
| Deputy name | `PENDING-DESK-FILL` | continuity kit `deputy.name`; confirmed post hoc per OPS-008 |
| Association partner registry | frozen-empty `ASSOCIATION_SETS = []` | operator fills partner list; routing picks it up with zero code change (OPS-010) |
| Segregated milestone protection account ref | pending bank input (Wave-1 OPS-001 blocked input) | first RESERVED collection records it (G1) |
| Incident-log Operations Owner | **Alveena (studio principal)** — named 2026-09-18 | [ops-incident-log.md](ops-incident-log.md) §3 |

## D. Standing desk instruments handed over

- Incident/exception log + escalation path: [ops-incident-log.md](ops-incident-log.md)
  (OPS-014) — template live; escalation two hops; owner named at sign-off (§F).
- Continuity kit generator (B3, continuity-never-compensation) — exercised in OPS-008.
- SLA tracker + report (§4) — exercised in OPS-013.

## E. GATE-010 operator walkthrough — sign-off (deferred from gate time)

Walkthrough of the nine gate surfaces, in plain order:

1. **G1 Milestone Protection integrity** — ladder + ledger reconcile to the rupee end-to-end (19 checks; OPS-003/005/012 drills).
2. **G2 Matcher intake absence** — B8 fields provably gone; archive sentinel clean (6 checks + CLEAN-007).
3. **G3 Portion-level women-only** — flagged portions deploy only on capability + signed addendum (12 checks; OPS-009 drill).
4. **G4 City floor coverage** — under-floor cities route via association sets or hand off honestly (11 checks; OPS-010 drill).
5. **G5 Dignitas seam isolation** — no cross-leak in either direction; premium machinery never enters the matcher (8 checks; OPS-011 drill).
6. **G6 Cancellation law** — ≤48h full refund; inside-T-14 pool + credit net of sunk (branch checks; OPS-006/007 drills).
7. **G7 Consent-before-publish** — no publish without recorded consent evidence (5 checks; OPS-009 drill).
8. **G8 Deprecation harvest-then-archive** — every harvested module archived, unreachable, sentinel-verified (deprecation-report §2/§8).
9. **G9 Copy honesty** — operator-facing copy makes no guarantee the machines don't enforce (10 checks).

> **Operator attestation (GATE-010 + matrix closure): HELD** — the operator reviewed
> the pack on 2026-09-18 and holds sign-off until a later session (no objections
> recorded). The pack remains open; this block is updated once attested.

## F. Handover sign-off record

| Item | Value |
|---|---|
| Pack presented | 2026-09-18 (OPS-015 handover session) |
| Operator attesting | `PENDING-OPERATOR-FILL` — sign-off HELD by operator |
| GATE-010 walkthrough attested (§E, points 1–9) | HELD — pack stays open |
| Matrix closure attested (W3-planning, W3-desk-capabilities, W3-desk-operations) | HELD — pack stays open |
| Operations Owner named (incident log §3) | **Alveena (studio principal)** — 2026-09-18 |
| Deputy name recorded post hoc (OPS-008, R-15) | `PENDING-DESK-FILL` — operator chose to keep the placeholder; fill on first real takeover |
| Reservations / notes | None recorded; hold is procedural, not substantive |
