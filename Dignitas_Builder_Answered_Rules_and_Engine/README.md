# Dignitas: supplied answers, not a research assignment

This bundle contains an explicit rule data overlay and a **working standalone deterministic TypeScript evaluator**, plus runnable regression checks. It **does not modify the user's website repository**; the website builder's remaining job is to connect these supplied rules and functions to its existing inputs/proposal UI. No new package requirements or pricing arithmetic should be inferred by the builder.

## Contents

- `dignitas-builder-rules.v1.json`: all nine specific package minima, public benchmark package rates, 108 non-L5 craft/level prices, 30 equipment price records, 10 physical product prices, resource pairing gates, finishing matrix and price logic. **No hard costs or managed wholesale.**
- `dignitas-rule-engine.ts`: deterministic evaluator functions `classify`, `checkEquipmentGates`, `checkConcurrentAssignments`, `checkCoverageDemands`, `evaluateFinishing`, and `priceCustomResources`.
- `dist/dignitas-rule-engine.js`: compiled CommonJS form for direct inspection or a reference implementation.
- `test-engine.cjs`: executable tests using the supplied rules. Run `node test-engine.cjs` (Node.js 18+).
- `SEND_TO_BUILDER.md`: complete paste-ready integration directive, with the exact source decisions and expected results.

## Nine supplied classifications

| Package | Minimum recognition signature (plus included equipment/other gates in JSON) | Finishing | 1-day catalogue MAP/MSRP (PKR) |
|---|---|---|---:|
| Budget Bronze | 1 L2+ hybrid operator in the assigned photo/video craft | Budget | 18,000 / 22,000 |
| Budget Silver | 1 L2 photo, 1 L1 video, 1 helper, 1-day commercial drone/pilot | Budget | 55,000 / 68,000 |
| Budget Gold | 2 L2 photos, 2 L1 videos, grip, 2-day commercial drone/pilot | Budget | 88,000 / 110,000 |
| Standard Bronze | L4 portrait, L4 gimbal, lighting grip with strobe/audio/equipment | Standard | 35,000 / 45,000 |
| Standard Silver | Standard Bronze + L3 general photo, pro bodies, specialist lens, 1-day drone/pilot | Standard | 79,000 / 98,000 |
| Standard Gold | Standard Silver + extra video capacity, L4 gaffer, heavy lighting, premium lens | Standard | 105,000 / 145,000 |
| Cinematic Bronze | L4 portrait, L4 DOP, L4 producer, L4 gaffer, grip, cinema gear | Cinematic | 82,000 / 110,000 |
| Cinematic Silver | 2 L4 photo principals, 2 L4 DOPs, senior support, DIT, 2-day master drone | Cinematic | 175,000 / 240,000 |
| Cinematic Gold | 2 L5 house-principal photographers, 2 L4 DOPs, director, DIT, 3-day drone, pre-event sessions | Cinematic | 235,000 / 350,000 |

**Important:** These are versioned decisions for a working estimator. The underlying workbook itself is a *proposed benchmark*. The later user decisions are applied where they supersede the October 25 handoff (e.g. Budget Silver digital-only, specific introductory-drone inclusion/duration, Cinematic Silver two-day master drone). The exact person-level credentials, provider acceptance and availability are not magically confirmed by these rules. A studio must be separately authorized for the production tier.

## Correct finishing choice table

| Production | Budget finish | Standard finish | Cinematic finish |
|---|---|---|---|
| Budget | Included | +21,650 derived MAP difference, capture gates | +51,450 derived MAP difference, capture/audio/DIT gates |
| Standard | Not allowed | Included | +29,800 derived MAP difference, capture/audio/DIT gates |
| Cinematic | Not allowed | Not allowed | Included |

The fixed managed-package deltas (`POST-UP-01`/`02`/`03`) are explicitly published only for **Budget Silver** and **Standard Silver**. For another eligible production configuration, the same arithmetic is an **indicative derived difference** between benchmark finishing baselines, not a falsely approved package rate. Technical eligibility must be checked before promising the deliverables.

## Worked quote example and fatal catalogue inconsistency

A **hypothetical** single five-active-hour-shift custom selection, using published *MAP resource benchmarks*, consists of:

- Female L2 general photographer: `LAB-01-L2` PKR 8,000.
- Male L2 video operator: `LAB-04-L2` PKR 8,000.
- Two modern hybrid bodies: `EQ-CAM-02` 2 × PKR 3,500 = 7,000.
- Standard zoom + prime: `EQ-OPT-01` PKR 1,500.
- Video zoom pair: `EQ-OPT-04` PKR 5,000.
- Budget finishing (standalone): `POST-FIN-01` PKR 16,750.

**Sum: PKR 46,250 MAP-based resource reference, before other requested work or logistics.** This is not a studio-approved customer offer. It is a real, traceable calculation from the supplied price rows and assumptions. No six-person crew was added. This custom two-person selection does **not** qualify as Standard Bronze; a valid Standard Bronze build requires its specific three core roles and equipment.

The workbook's Standard Bronze individual staff MSRP sum is `LAB-02-L4` 32,000 + `LAB-06-L4` 26,000 + `LAB-09-L2` 4,200 = **PKR 62,200** before gear, finishing or albums, yet `PKG-04` is **PKR 45,000** one-day package MSRP. This is not reconcilable as an additive retail rate sum. A negotiated bundle might still be valid; don't imply it is validated from these standalone benchmarks. Show it as a separate proposed package-price reference until an actual provider offer and BOM/booking agreement resolves it.

## Integration limitations / responsibilities

This rule evaluator deliberately operates on explicit crew identities/qualifications, assignments and gear selections. UI state must supply those actual values. Where the customer selects "female photographer" without identifying the level, the engine does not invent a level; it can show possible qualifications/prices and ask for a provider match. `priceCustomResources` produces MAP benchmark subtotals and issues; a complete confirmed quotation additionally requires studio acceptance, booking channel policy and all requested deliverables/logistics to be resolved. Never call a working benchmark a paid, guaranteed, available, or confirmed booking.

Source: supplied `Dignitas_Complete_Master_Rate_Card_Working_Benchmark.xlsx` and October 25 handoff, with later explicit founder corrections superseding older source assumptions. The original workbook remains unmodified.
