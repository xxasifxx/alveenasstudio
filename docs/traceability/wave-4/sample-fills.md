# Wave-4 Sample-Fills Register (R-27)

**Law:** `docs/traceability/99-assumptions.md` — R-27 (2026-09-18)
**Scope:** config/data slots only; zero logic change anywhere.
**Verification evidence:** `docs/traceability/wave-4/evidence/wave4-fills-verify-2.log` — `tsc` clean; wave1-desk **33 passed / 0 failed**; wave1-matcher **32 / 0**; wave2-roots **66 / 0**.

## The four constraints of R-27

1. Spec-pinned values were NOT touched (see "Untouched spec pins" below).
2. Every fill is registered in this file.
3. Fills touch config/data slots only.
4. No sample is presented as desk-confirmed reality — every sample carries an explicit SAMPLE marker, and the desk (owner: Alveena) overwrites any sample with ZERO code change.

---

## Register of fills

### 1. Milestone Protection account reference — OPS-001

| | |
|---|---|
| File / symbol | `src/config/deskConfig.ts` → `COLLECTION_ACCOUNT.ref` |
| Sample value | `'HBL-0142-PKR-ALVS-COLLECT-01'` |
| Justification | Spec §1 ("Banking"): 100% of client payment flows through the network into a dedicated segregated account. The sample reads as a real bank-style segregated-milestone protection ledger reference (bank code + currency + network code + sequence). |
| Desk overwrite | Replace the string with the real account reference — zero code change. The `note` field already flags "not desk-confirmed". |

### 2. Deputy identity — DESK-007

| | |
|---|---|
| File / symbol | `src/config/deskConfig.ts` → `DESK_DEPUTY.name` |
| Sample value | `'Hira Riaz'` |
| Justification | Spec §3.2 requires a NAMED designated deputy for continuity. The sample name fills only the identity slot; the authority scope is unchanged and non-sample: pre-approved quotes from rate sheets + shift-completion logging only; payouts and acceptance decisions stay with Alveena. |
| Desk overwrite | Replace the name with the designated deputy's real name — zero code change. |

### 3. Booking-fee matrix percents — DESK-008 / MATCH-014

| | |
|---|---|
| File / symbol | `src/config/deskConfig.ts` → `BOOKING_FEE_MATRIX` percents |
| Sample values | `COVERAGE_LEVEL_1: 5`, `COVERAGE_LEVEL_2: 8`, `COVERAGE_LEVEL_3: 12` |
| Justification | Spec §1.5 locks the matrix STRUCTURE (tiered percentage scaling with insurance/guarantee coverage level); the percents themselves are desk-discretionary. The ladder strictly increases with coverage (5 < 8 < 12) so the sample is logically consistent with the locked structure. Percent type stays `number \| null` — any tier may be re-nulled and `bookingFeeDisplay(null)` re-arms the placeholder-safe wording. |
| Desk overwrite | Overwrite percents per the coverage-pricing decision — zero code change. |

### 4. Referral credit default — LOYAL-004

| | |
|---|---|
| File / symbol | `src/config/deskConfig.ts` → `REFERRAL_CREDIT_PKR` |
| Sample value | `5000` |
| Justification | Spec §1.7.5: referral rewards = transferable credit, desk-discretionary issuance. PKR 5,000 is a realistic mid-band default suggestion. Credits still enter the system ONLY as desk-dictated `CREDIT_ISSUED` ledger entries (LOYAL-001); the constant is a suggestion, never an issuance. Type stays `number \| null`. |
| Desk overwrite | Change or re-null the constant — `referralCreditDisplay(null)` re-arms the placeholder wording. |

### 5. Deposit sliding factor — PW-002

| | |
|---|---|
| File / symbol | `src/config/deskConfig.ts` → `DEPOSIT_SLIDING_FACTORS` |
| Sample value | `{ basis: 'PEAK_MONTH', defaultPercent: 40 }` |
| Justification | Spec §A2.2 pins the band **[25, 70]** (untouched). 40 sits above the 25% floor — sensible for peak-month demand — and mid-band. Unknown bases still return `null` (`suggestedDepositTargetPercent('UNKNOWN_BASIS') === null`); defaults are suggestions, never auto-applied (R-08). |
| Desk overwrite | Add/edit bases or re-null defaults — every filled default is validated to stay inside the pinned band. |

### 6. Talent deployment rate card — TN-006 (R-18 / G5)

| | |
|---|---|
| File / symbol | `src/config/deskConfig.ts` → `TALENT_RATE_CARD` (12 rows, frozen) |
| Sample values | See table below |
| Justification | Per-city/tier minimum underwriting day-rates (§A3.2; floors, not quotes). Rows exist only for cities with an association set (R-18 consistency: a card floor may never undercut its association minimum). Each city's CORE row EQUALS its association minimum; SENIOR/PRINCIPAL extend it. Tiers are the desk-side taxonomy (§1.6): CORE / SENIOR / PRINCIPAL — the legacy slug `certified-professional` is deliberately NOT in the card, so `rateCardFloorFor(city, 'certified-professional')` stays `undefined` (no silent fallback). |
| Desk overwrite | Edit floors, add cities/tiers, or empty the array entirely (an empty card makes every `deploymentFloorFor` call return PENDING again) — zero code change. |

| City | Tier | Floor day-rate (PKR) | Relation to association minimum |
|---|---|---|---|
| Sialkot | CORE | 35,000 | = asva-sialkot minimum (35,000) |
| Sialkot | SENIOR | 50,000 | extends |
| Sialkot | PRINCIPAL | 75,000 | extends |
| Lahore | CORE | 50,000 | = lwpg-lahore minimum (50,000) |
| Lahore | SENIOR | 65,000 | extends |
| Lahore | PRINCIPAL | 90,000 | extends |
| Islamabad | CORE | 45,000 | = rcta-twin minimum (45,000) |
| Islamabad | SENIOR | 60,000 | extends |
| Islamabad | PRINCIPAL | 85,000 | extends |
| Rawalpindi | CORE | 45,000 | = rcta-twin minimum (45,000) |
| Rawalpindi | SENIOR | 60,000 | extends |
| Rawalpindi | PRINCIPAL | 85,000 | extends |

All 12 rows verify `trace.kind === 'TRACED' && trace.underwritesMinimum` (G5) via `traceCardFloorToSchedule`; the G5 undercut refusal (a card floor below its association minimum throws) is retained against an injected undercutting card.

### 7. TVC pass thresholds — TN-003

| | |
|---|---|
| File / symbol | `src/config/deskConfig.ts` → `TVC_ASSOCIATION_CONFIG` pass scores |
| Sample values | `FILE_METADATA: 80`, `DUAL_SLOT_REDUNDANCY: 85`, `RAW_TURNAROUND: 75`, `PROXY_SPEED: 70`; weights all `1` |
| Justification | The 4 domains are FIXED (operator-declared, §A1.1) — only pass scores were R-15-null desk slots. DUAL_SLOT_REDUNDANCY is graded strictest (85) as the irrecoverable-loss domain: losing dual-slot redundancy is the one failure that cannot be recovered from, so its bar sits above the others. Equal weights are declared rubric structure (positive-integer validated), not desk numbers; the config is injectable so a franchise association overrides both bar and weights with zero code change. Sample compute check: 80/90/80/70 results vs the 80/85/75/70 bar, equal weights → composite 80, every domain passes. |
| Desk overwrite | Change pass scores per underwriting judgment — zero code change. A franchise may boot with its own `tvcConfig`. |

### 8. Association sets — MATCH-008 / ONB-008 (§1.5)

| | |
|---|---|
| File / symbol | `src/data/associationSets.ts` → `ASSOCIATION_SETS` (3 sets, frozen) |
| Justification | Spec §1.5: public from-rates = association-set minimum prices; the registry is extensible (§1.6). Three realistic partner sets covering the launch cities. Non-member cities (Karachi, Gujranwala, Multan, …) still route `DESK_HANDOFF` — never fake coverage. |
| Desk overwrite | Edit minimums, add real partners, or empty the array (everything re-routes to DESK_HANDOFF) — zero code change. |

| id | name | cities | minimumFromPKR |
|---|---|---|---|
| `asva-sialkot` | All Sialkot Videography & Photography Association | Sialkot | 35,000 |
| `rcta-twin` | Twin-City Wedding Photographers Association (Islamabad–Rawalpindi) | Islamabad, Rawalpindi | 45,000 |
| `lwpg-lahore` | Lahore Wedding Photographers Guild | Lahore | 50,000 |

### 9. City floors — MATCH-007 / ONB-007 (§1.5, G5)

| | |
|---|---|
| File / symbol | `src/lib/cityFloors.ts` → `CITY_FLOORS` (4 entries, frozen) |
| Justification | §1.5: from-rates ARE the association minimums — every sample floor EQUALS its set's minimum exactly and carries `association-minimum` provenance (G5: a floor is never a raw supplier rate). Unregistered cities return `null` and surfaces render neutral no-estimates copy. |
| Desk overwrite | Add/edit/remove registrations — zero code change. Emptying the registry re-arms `getCityFloor → null`. |

| City | fromRatePKR | Provenance |
|---|---|---|
| Sialkot | 35,000 | association-minimum `asva-sialkot` |
| Islamabad | 45,000 | association-minimum `rcta-twin` |
| Rawalpindi | 45,000 | association-minimum `rcta-twin` |
| Lahore | 50,000 | association-minimum `lwpg-lahore` |

---

## Untouched spec pins (verified in the same run)

- **Deposit band [25, 70]** — §A2.2 (`DEPOSIT_TARGET_FLOOR_PERCENT` / `DEPOSIT_TARGET_CEILING_PERCENT`). Filled slide factors must stay inside it.
- **2h SLA response window** — §4.3 (`SLA_RESPONSE_WINDOW_HOURS = 2`).
- **§1.4 cancellation ladder** — untouched.
- **ONB-002: every active supplier from-rate stays `null`.** The registry fills above do NOT seed supplier from-rates. Consequence (verified): onboarding-floor verdicts can only be `UNSEEDED` (covered cities, flagged) or `NO_ASSOCIATION_SET` (non-members); nothing can be `FLOOR_MET` or `UNDER_FLOOR` while from-rates are null — floors are never invented.

## Pre-existing desk-adjustable placeholders (NOT R-27 fills)

- `DESK_BUSINESS_HOURS` 10:00–19:00 desk clock (`src/config/deskConfig.ts`) — a desk-adjustable placeholder from Wave 1, left as-is; R-27 did not touch it.

## Refusal paths preserved (injection pattern)

Production registries/configs are sample-filled; every refusal behavior is tested against INJECTED empties/nulls — no refusal was deleted:

- `deploymentFloorFor(city, tier, /* empty card */ [])` → PENDING (TN-006).
- `computeTvcOutcome(results, /* null-passScore bar */ …)` → throws "not desk-filled yet" (TN-003).
- `bootFranchiseNetwork({ …cfg, tvcConfig: /* null thresholds */ })` → throws at boot (TN-011).
- `routeUnderfloorCity('Karachi')` → DESK_HANDOFF; Sialkot routes ASSOCIATION_SET end-to-end (MATCH-008 / ONB-008).
- `rateCardFloorFor('Lahore', 'certified-professional')` → `undefined` — legacy slug never a fallback (TN-006).
- G5 undercut: an injected card floor (29,000) below its association minimum (30,000) → `assertCardFloorTraceable` throws (R-18 / G5).

## Desk-overwrite guarantee

Every sample lives in a frozen config/data constant imported by surfaces (DESK-008: "no hardcode anywhere"). The desk replaces any value — or empties a registry to return to R-15 deferral — with zero code change. Re-nulling re-arms the placeholder-safe consumption points: `bookingFeeDisplay(null)`, `referralCreditDisplay(null)`, `suggestedDepositTargetPercent(basis) → null`, `rateCardFloorFor → undefined`, `getCityFloor → null`, `routeUnderfloorCity → DESK_HANDOFF`.
