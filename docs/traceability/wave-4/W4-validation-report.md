# Wave-4 — Application Configuration Validation Report

**Provenance:** Operator work order, 2026-09-18 — "use this populated data to execute full validation of the entire application configuration, verifying that all system settings, integrations, permissions, and workflow triggers operate as intended across all user types (customers, suppliers, operators)."
**Sample-fill law:** R-27; the fill register with per-slot justification is [sample-fills.md](sample-fills.md).
**Evidence:** `evidence/wave4-final-green.log` (full `verify:all` chain + build), `evidence/wave4-*.log`, `evidence/e2e-results.json` + 13 screenshots.

---

## 1. Validation chain — all green, single session of record (2026-09-18/19)

| Gate | Suite | Result |
|---|---|---|
| Types | `tsc -p tsconfig.app.json --noEmit` | exit 0 |
| Desk rails | `verify:desk` | **33 passed / 0 failed** |
| Matcher | `verify:matcher` | **32 / 0** |
| Wave-2 roots (onboarding, talent network, payment window, loyalty, Dignitas) | `verify:wave2` | **66 / 0** |
| Operator journal | `verify:wave4-operator` | **16 / 0** |
| Supplier operations | `verify:wave4-supplier` | **14 / 0** |
| Post-event resolution | `verify:wave4-postevent` | **18 / 0** |
| Desk volume exercises | `exercise:desk` | **13 / 0** (1,000 synthetic bookings, 4,000 ledger entries) |
| Ops drills | `exercise:ops` | **12 / 0** |
| Production build | `npm run build` | exit 0 (2,147 modules) |
| Live Puppeteer E2E | `npm run e2e` | **PASS — 31/31 checks, 0 page errors** |

**Total machine checks: 179 verify checks + 25 exercise drills + 31 E2E checks — zero failures.**

## 2. Validation on the populated sample data (R-27)

The nine sample-filled slots (milestone protection ref `HBL-0142-PKR-ALVS-COLLECT-01`; deputy `Hira Riaz`; fee matrix 5/8/12; referral PKR 5,000; deposit basis PEAK_MONTH @ 40%; 12-row rate card; TVC bars 80/85/75/70; 3 association sets; 4 city floors) were validated **as consumed**, not as constants:

- **Settings:** every consumption point is slot-fed, zero hardcode — `bookingFeeDisplay`, `referralCreditDisplay`, `suggestedDepositTargetPercent`, `rateCardFloorFor`, `getCityFloor` all resolve from the filled config (verify:desk [10], verify:matcher [6][7], verify:wave2 R-27 rows).
- **Integrations:** WhatsApp deep links live-verified in Chrome (both `/match` and `/join-guild` produce `https://wa.me/923275324081?text=…` with the compiled brief); static-server SPA fallback serves all registered routes; local-first persistence (R-21) — no cloud transport.
- **Permissions:** actor models enforced — operator journal refuses non-ALVEENA/DEPUTY actors; deputy authority stays inside its scope (pre-approved quotes + shift logging; payouts/acceptance = Alveena); supplier isolation proven (supplier 2 sees only its own report/truth); comms refuse cross-supplier appends.
- **Workflow triggers:** Stage 2 opens ONLY on the four §4 triggers (live-verified in Chrome via the women-only trigger); TVC gates VETTED behind pass bars; MSA gates pool access; payment window opens at confirm+48h and expires at T-14; platform cut fires exactly at T-14; loyalty accrual fires on ACCEPTED only; SLA deadline = inbound + 2 business hours; escalation ladder climbs strictly with ceiling-first refusal.

## 3. Coverage by user type

| User type | Surfaces validated | Evidence |
|---|---|---|
| Customer | Home, curated + programmatic landings, `/match` two-stage (both stages + result), `/trust` copy law, WhatsApp handoff | E2E `ui:*` journeys, verify:matcher 32 |
| Supplier | `/talent` directory + profile, `/join-guild` unified gateway → WhatsApp; headless orders/inventory/comms/report modules | E2E `ui:talent`, `ui:join-guild`, `module:supplier-operations`; verify:wave4-supplier 14 |
| Operator (desk) | Operator journal laws, booking-trail completeness, milestone protection/payout/cancellation/SLA/continuity rails, config-fill slots | E2E `module:desk-journal`; verify:desk 33; verify:wave4-operator 16; exercise:desk 13 |
| Post-event client | Support requests + SLA, §1.4 refunds (record-only), G7-gated feedback, escalation ladder | E2E `module:post-event-resolution`; verify:wave4-postevent 18 |

## 4. Spec pins verified untouched (constraint 1 of R-27)

- Deposit band **[25, 70]** — §A2.2; the filled 40% default sits inside; unknown bases still `null`.
- **2h business-hours SLA** — §4.3 (`SLA_RESPONSE_WINDOW_HOURS = 2`).
- **§1.4 cancellation ladder** — byte-identical law; wave-4 refunds recompute through the SAME machinery.
- **ONB-002:** every active supplier from-rate remains an explicit `null` — floors are never invented; onboarding verdicts stay `UNSEEDED`/`NO_ASSOCIATION_SET`.

## 5. Refusal paths re-proven against INJECTED empties (nothing softened by fills)

`deploymentFloorFor([])` → PENDING · null-threshold TVC → throws · franchise boot without TVC config → throws · `routeUnderfloorCity('Karachi')` → DESK_HANDOFF · legacy tier slug → `undefined` (no silent fallback) · G5 undercut injection → throws · dup/refusal branches in engagements, availability, comms, support, feedback, escalation — all retained (see [sample-fills.md](sample-fills.md) §Refusal paths).

## 6. Honest limits of this validation (R-26)

Machine-tier only. No payment integration exists; nothing moved money (R-08). The deputy name, association partners, and rate floors are SAMPLES the desk can overwrite with zero code change. World reconciliation — real bookings reconciled by the account holder — remains outside what any suite can certify.
