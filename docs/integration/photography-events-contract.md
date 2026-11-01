# Photography ↔ Events integration contract

> **SUPERSEDED — reference only.** This photography-side reconciliation draft (Round E) was interrupted and is **not** the adopted candidate. The joint implementation source is [photography-events-contract-v2.3.0.md](photography-events-contract-v2.3.0.md) with [photography-events-fixtures.json](photography-events-fixtures.json) (SHA-256 `A0D1FECD2D093E85C4D6A2E6C2FAA0CE81F84D69534B0267C5DA8DB515F888EC`). Preserved for comparison; do not implement against this file.

**Version:** 2.3 (REVIEW DRAFT) · **Owner:** photo-studio.online (Dignitas Media Group)
**Status:** photography-owned draft, reconciled with the events builder's conformance review (its amendment proposals adopted where ruled; its provisional fixture cases translated into the settled wire schema). **Not jointly agreed** until both builders validate this version and the shared fixture set. No production code changes on either side yet.

**Implementation status (2026-10-30):** catalogue generation — **pending** (no exporter built). `/match` configuration UI — **pending** (no panel built). Return transport (`ph` emit → validate → merge) — **pending** (unimplemented and untested on both sides). This document specifies; each component reports done only when implemented **and** tested in both repos.

Reading rules used throughout:
- **[RULE]** — contract law both sides conform to.
- **[OBSERVED]** — behaviour verified in code (`alveenasstudio` or `dignitas-events`).
- **[GAP]** — missing business data; blocks a specific capability until supplied.

Sources of authority: owner rulings 2026-10-30 (this repo, AGENTS.md) · events builder `docs/build-plan.md` rev 4.3 and S1 code · the commercial workbook catalogue in `src/lib/commercial/`. Where older repo documents conflict with a ruling here, the ruling wins.

---

## 1. Parties and ownership boundaries

**[RULE]**
1. `photo-studio.online` owns and publishes this contract, the photography catalogue artefact, the studio registry, and the photography selection experience on `/match`.
2. `dignitas-events.com` owns the event plan, the plan token, function instance IDs, and the merged plan URL.
3. Photography never decodes, rewrites or re-emits the events plan token. Events never invents photography prices; it renders what the contract payload declares, recomputed per §8.
4. Channels stay separate: the Managed Desk and the Sovereign Directory are distinct contracting routes. **Being rendered inside the events planner does not make a selection managed.** The `channel` field records the path the customer actually took (§3.5).

## 2. Identity primitives

### 2.1 Function instances vs event types

**[RULE]** Two distinct identifiers everywhere:
- `instanceId` — events-owned, unique per function occurrence, opaque to photography, echoed verbatim, never rewritten. Two functions of the same type remain distinguishable.
- `fnTypeId` — the event type code from the registry below; drives eligibility and labels. Separate from `instanceId`.

**[RULE]** Event types and labels are preserved without loss. `corporate` remains corporate. **[RULE]** An unfamiliar type code is preserved verbatim and visibly; it is never silently coerced to `FN-OTHER`.

### 2.2 Registry (v2.2)

| fnTypeId | Default label | Notes |
|---|---|---|
| `FN-DHOLKI` | Dholki | |
| `FN-MAYUN` | Mayun | |
| `FN-MEHNDI` | Mehndi | |
| `FN-NIKAH` | Nikah | |
| `FN-BARAT` | Baraat | |
| `FN-RUKHSATI` | Rukhsati | |
| `FN-WALIMA` | Walima | |
| `FN-CORPORATE` | Corporate | added v2.2 — aligns with events `kind: "corporate"` [OBSERVED: `types.ts`] |
| `FN-OTHER` | Other | fallback only when the source itself says "other" |

**[RULE]** Explicit mapping table — events `kind` → `fnTypeId`:

| Events `kind` | `fnTypeId` |
|---|---|
| `mehndi` | `FN-MEHNDI` |
| `baraat` | `FN-BARAT` |
| `walima` | `FN-WALIMA` |
| `nikah` | `FN-NIKAH` |
| `corporate` | `FN-CORPORATE` |
| `other` | `FN-OTHER` |

The customer/planner label travels alongside and wins for display. **[RULE]** Any other value has **no mapping**: it is carried verbatim as `fnTypeId` + label — never a synthesized prefix/capitalisation fallback, never a silent relabel to `FN-OTHER` (AF-3). **[OBSERVED]** events `FunctionKind` enum has exactly the six values in the table ([types.ts](file:///c:/Users/Asif/dignitas-events/src/lib/planner/types.ts)); the registry additionally covers dholki/mayun/rukhsati, which events carries as raw `fnTypeId` + label in ctx.

### 2.3 Women-only portions

**[RULE]** Where the plan supplies portion-level data, ctx carries `portions[{ portionId, label, womenOnly? }]`. Photography preserves and echoes them.

**[RULE]** Requirements added during photography configuration are keyed by **stable function and portion IDs**, never by line position or a whole-line flag. A requirement applying to one portion is carried as:

```jsonc
{ "scope": "portion", "instanceId": "f-baraat", "portionId": "f-baraat-p1", "key": "womenOnlyCrew", "value": true }
```

`scope` ∈ `line | portion`; `portionId` is required when `scope: "portion"` and must match a portion the ctx supplied. Keys are bounded and typed (§8.4); unknown keys reject the payload. A whole-line `womenOnlyCrew` flag alone does not demonstrate portion-level preservation (AF-5). Events need not interpret these entries; it must preserve and re-supply them through every merge, token regeneration and editing round.

## 3. Commercial model

### 3.1 Dimensions (unchanged from v2)

**[RULE]** Five separated dimensions: studio tier (`budget | standard | cinematic`), package band (`bronze | silver | gold`), personnel qualifications, Platinum (an upgrade, not a tier), and channel. Dual-card recording is **not** a qualification, package, payout or Platinum requirement — the older repo rule is superseded (finding A1).

### 3.2 Platinum — studio leadership attendance

**[RULE]** Platinum = named studio principal/leader attendance on the specified days. Not a tier, not a package band, not a finishing upgrade.

**[RULE]** Fees are **owner-established** (owner instruction 2026-10-30; mirrored [OBSERVED] in `PROG-PLAT-01/02/03`, `src/lib/commercial/data/program-detail.ts`, sourceBasis "Latest founder instruction recorded in Business and Platform Handoff"):

| Studio tier | Fee |
|---|---|
| Budget | PKR 20,000 / day |
| Standard | PKR 50,000 / day |
| Cinematic | PKR 200,000 / day |

**[RULE]** The applicable surcharge resolves from the **studio's tier on file**, never from the selected package band, finishing upgrade, or legacy internal labels. If the studio's tier is not recorded with evidence ([GAP], Appendix B), the line ships `status: "quotation-required"`, `reason: "studio-tier-not-recorded"` — the fee schedule may still be displayed as the schedule, marked unresolved for this studio.

**[RULE]** Billing basis: **per specified attendance day**, priced by studio tier. Quantity = the number of **distinct covered dates** among the line's `fnInstanceIds` — never the number of functions, never a per-event charge across functions. Two functions sharing one date are one attendance day (quantity 1); functions on three distinct dates are three days (quantity 3). Fixture cases: one Standard-tier attendance day = PKR 50,000 (F-01); a separate multi-day case across two distinct dates = PKR 100,000 (F-10/AF-10); a same-date pair counts once (AF-15).

**[RULE]** Attendance availability remains unconfirmed by condition, regardless of price status. Nothing in any payload asserts the leader is available.

### 3.3 Package specifications vs studio offerings

**[RULE]** `packageSpecs` are generic tier×band specifications with benchmark figures. They do not assert that any particular studio supplies the package, or supplies it at the benchmark. `studioOfferings` are per-studio declared terms and start **empty** until the desk records evidence-backed terms ([GAP], Appendix B).

**[RULE]** Managed channel figures use **MAP**; independent channel figures use **MSRP**. Per-studio confirmation of which figure applies where is Appendix B data ([GAP]).

### 3.4 Price statuses and arithmetic

**[RULE]** Line statuses: `priced` (approved indicative, enters subtotal) · `reference` (declared benchmark, shown, never summed, never the total) · `included` (in package, no stated credit) · `quotation-required` (no price data; unknown is never zero). `approved-public` promotion of any benchmark requires an approvals-register entry (Appendix B).

**[RULE]** Arithmetic: *"Use only calculations supported by the authoritative commercial model and the offering's declared billing terms."*
- Supported today [OBSERVED]: package price points at **one-day and three-day** configurations (`package-detail.ts` PKG-01..09: map/msrp/peak); **per-day fees × declared days** (Platinum); per-unit × declared quantity where a row's billing unit declares it (equipment rental days, service units).
- Genuinely missing (commercial-model data gaps, not contract restrictions): package figures for 2-day and 4+-day configurations; per-function-day option pricing; studio-specific pricing. These stay `quotation-required` as missing data, with the reason shown.
- Billing units are taken verbatim from the offering's declared terms; consumers never reinterpret a unit (mirrors events law E1/E2 [OBSERVED: engine.ts]).

**[RULE]** Estimate completeness: the estimate is complete only when **every selected line is `priced` or `included`**. Any `reference` or `quotation-required` line keeps it incomplete. A selected package represented only by a benchmark reference therefore keeps the estimate incomplete even when every other selected addition is priced or included — a benchmark is not a price (AF-13).

**[RULE]** Photography completeness is distinct from events' overall estimate completeness: events recomputes both independently, and either becomes false while any photography commitment is unpriced. Events never trusts a returned total or a completeness flag — it derives them (§8.3).

**[RULE]** Internal figures (`hc`, `managedWholesale`) never appear in any wire payload, catalogue export, or public surface. Isolation sweep covers the catalogue export (finding A6).

### 3.5 Channel vocabulary (canonical)

**[RULE]** The contract wire vocabulary is `managed | independent`. Consumer adapter (events side): `desk → managed`, `self-serve → independent`, and the reverse when a selection is echoed back in ctx. **[OBSERVED]** events internal enum is `desk | self-serve` ([photography.ts](file:///c:/Users/Asif/dignitas-events/src/lib/planner/photography.ts)); the adapter lives at their boundary; their stored plan keeps their own enum.

**[RULE]** A selection configured inside the events planner through the Sovereign Directory path is `independent` and renders as such — the planner hosting the line does not convert it to desk-managed, and does not make Dignitas the production contractor for it.

## 4. Catalogue artefact

**[RULE]** Photography publishes a versioned static artefact:
`https://photo-studio.online/integration/v/<version>/catalogue.json`, version `psc-<date>.<n>`, content-hash bump enforced in CI. zod schemas in this repo are authoritative; a generated JSON Schema ships alongside. No runtime API in v1.

Shape (fields the events consumer reads; full zod to accompany the exporter diff):

```jsonc
{
  "catalogueVersion": "psc-2026.11.1",
  "currency": "PKR",
  "functionRegistry": [{ "fnId": "FN-CORPORATE", "label": "Corporate" }],
  "providers": [{
    "providerId": "meraas-film-house", "displayName": "Meraas Film House",
    "homeCity": "Lahore", "citiesServed": ["Lahore"],
    "womenOnlyCrew": true, "headline": "…", "styleNote": "…",
    "portfolio": { "gallery": ["https://photo-studio.online/generated/…"] },
    "specialistDeepLink": "https://photo-studio.online/talent/meraas-film-house",
    "fromPrice": null,                       // until from-price alignment is resolved (A4)
    "studioTier": null,                      // present ONLY when evidence-backed (Appendix B)
    "contacts": { "instagram": "…", "whatsappInquiry": "https://wa.me/…" },
    "consentedTestimonials": []
  }],
  "packageSpecs": [{
    "specId": "REC-STANDARD-SILVER", "packageTier": "standard", "band": "silver",
    "coverage": { "functions": ["FN-DHOLKI","FN-MAYUN","FN-MEHNDI","FN-NIKAH","FN-BARAT","FN-RUKHSATI","FN-WALIMA","FN-CORPORATE","FN-OTHER"] },
    "scopeSummary": ["Dedicated photo and video operators", "Portrait specialist",
                     "Controlled light", "Printed album (included in package)"],
    "benchmarks": { "oneDay": { "map": 79000, "msrp": 98000 },
                    "threeDay": { "map": 198000, "msrp": 245000 },
                    "status": "benchmark" }
  }],
  "studioOfferings": [],                     // empty until desk records evidence-backed terms
  "options": [
    { "optionId": "platinum-leader-attendance", "label": "Platinum — leadership attendance",
      "billingUnit": "per-day", "priceByStudioTier": { "budget": 20000, "standard": 50000, "cinematic": 200000 },
      "basis": "prog-fee", "priceGrade": "approved-indicative",
      "source": "Owner instruction 2026-10-30",
      "scope": "Named studio principal attends the specified days.",
      "availabilityConfirmed": false },
    { "optionId": "second-photographer", "label": "Second photographer",
      "billingUnit": "per-day", "basis": null, "status": "quotation-required" },
    { "optionId": "commercial-drone", "label": "Commercial drone coverage",
      "billingUnit": "per-day", "constraints": { "requires": "licensed-operator" },
      "basis": null, "status": "quotation-required" }
  ],
  "channels": { "managed": { "label": "Managed Desk" }, "independent": { "label": "Sovereign Directory" } },
  "withdrawn": []                            // tombstones: { "refId", "withdrawnVersion", "reconfirmNote" }
}
```

**[RULE]** Billing-unit vocabulary (wire-canonical, identity-mapped to events `Scope`): `per-function | per-event | per-day | per-hour | per-guest | per-item`. No `per-function-day` unit exists.

**[RULE]** Withdrawn offerings get tombstones; an existing selection referencing one renders "reconfirm required" — never a silent swap, never silent continuation.

## 5. Inbound context (`ctx`)

**[RULE]** Events opens photography at `https://photo-studio.online/match?ctx=<base64url(JSON)>`. PII-free: keys carrying contact details or other forbidden data reject the whole payload (events precedent [OBSERVED: their strict whitelist]). Unknown-but-permitted fields travel in `ext` and are preserved verbatim — never silently dropped; the panel shows what could not be interpreted.

```jsonc
{
  "v": 1,
  "planRef": "8f3k2",                        // correlation label only; no resolution duty on photography
  "return": {
    "destinationUrl": "https://dignitas-events.com/plan",
    "postMessageOrigin": "https://dignitas-events.com"
  },
  "context": { "occasion": "wedding", "city": "Lahore" },
  "functions": [{
    "instanceId": "f-baraat",
    "fnTypeId": "FN-BARAT", "label": "Baraat",
    "date": "2026-12-19", "dateTentative": false,
    "venue": "Shahdin Hall", "city": "Lahore", "guests": 500,
    "portions": [{ "portionId": "f-baraat-p1", "label": "Main hall", "womenOnly": false }]
  }],
  "selection": null,                         // prior ph payload when re-opening for editing
  "ext": { }                                 // events-owned passthrough, echoed untouched
}
```

**[RULE]** Events' outbound ctx emission is theirs to build (their §7 promises function/date/guest tuples); the shape above is the target they code against. Where a `kind` has no registry entry, events sends its raw kind as `fnTypeId` plus the label — photography preserves both (§2.1).

## 6. Photography selection experience (v1, on `/match`)

**[RULE]** The customer inspects, changes and returns scope on one surface — the Event plan panel on `/match`:

1. **Event plan block** — functions from ctx as instance rows: label, type, date (tentativeness shown), venue, guests, portions with women-only flags; unrecognised types and `ext` fields visible, not dropped.
2. **Package picker** — `packageSpecs` from the pinned catalogue (tier × band), each showing scope summary and benchmark figures marked as benchmarks.
3. **Coverage** — per-instance toggles for what the package and each option cover; two same-type instances toggle independently.
4. **Options** — platinum (resolves by the studio's tier on file; schedule shown, `studio-tier-not-recorded` fallback), second photographer, drone — each rendering priced / included / quotation-required with reasons.
5. **Estimate** — itemised lines mirroring the return payload; derived `pricedSubtotal` labelled "Approved indicative pricing — partial" while incomplete; benchmarks shown as references, never summed.
6. **Channel** — the customer's contracting path, rendered with the §3.5 adapter; no forced dual CTAs.
7. **Return** — builds the `ph` payload and navigates to `return.destinationUrl` with `p` (untouched) and `ph` (§7). When re-opening with `ctx.selection`, the panel restores prior state for editing.
8. Honest enquiry states throughout: WhatsApp actions "open" WhatsApp; nothing claims sent/booked/confirmed [OBSERVED: `briefSent` pattern].

The token-plan (hex ramp, type roles, ASCII at 390/1280, principles) accompanies the implementation diff per AGENTS.md — not part of this document.

## 7. Return payload (`ph`)

**[RULE]** Photography returns a separate structured payload on the events plan URL, **beside the unchanged plan token**:

`https://dignitas-events.com/plan?p=<p1.token>&ph=<base64url(ph)>`

Photography does not decode or rewrite `p`. Events validates `ph`, merges the selection into its plan, and generates the updated canonical token (their token stays ID-only; §8.2).

### 7.1 Payload

```jsonc
{
  "v": 1,
  "planRef": "8f3k2",
  "provider": { "providerId": "meraas-film-house", "assignmentStatus": "requested-not-confirmed" },
  "channel": "managed",                       // canonical vocabulary (§3.5)
  "package": { "specId": "REC-STANDARD-SILVER", "packageTier": "standard", "band": "silver" },
  "coverage": [
    { "instanceId": "f-mehndi", "fnTypeId": "FN-MEHNDI", "date": "2026-12-18", "dateTentative": true,  "scope": "package-coverage" },
    { "instanceId": "f-baraat", "fnTypeId": "FN-BARAT", "date": "2026-12-19", "dateTentative": false, "scope": "package-coverage" },
    { "instanceId": "f-walima", "fnTypeId": "FN-WALIMA", "date": "2026-12-20", "dateTentative": false, "scope": "package-coverage" }
  ],
  "lines": [
    { "lineId": "ln-package", "kind": "package", "refId": "REC-STANDARD-SILVER",
      "fnInstanceIds": ["f-mehndi","f-baraat","f-walima"],
      "billingUnit": "per-event", "status": "reference",
      "reference": { "oneDay": { "map": 79000, "msrp": 98000 },
                     "threeDay": { "map": 198000, "msrp": 245000 }, "status": "benchmark" } },
    { "lineId": "ln-platinum", "kind": "option", "refId": "platinum-leader-attendance",
      "fnInstanceIds": ["f-baraat"], "billingUnit": "per-day",
      "quantityBasis": "coveredDays", "quantity": 1, "perUnit": 50000, "amount": 50000,
      "basis": "prog-fee", "status": "priced", "priceGrade": "approved-indicative",
      "source": "Owner instruction 2026-10-30",
      "note": "Attendance availability unconfirmed." },
    { "lineId": "ln-2nd", "kind": "option", "refId": "second-photographer",
      "fnInstanceIds": ["f-baraat","f-walima"], "billingUnit": "per-day",
      "status": "quotation-required", "reason": "no-priced-rule-on-file" },
    { "lineId": "ln-drone", "kind": "option", "refId": "commercial-drone",
      "fnInstanceIds": ["f-baraat"], "billingUnit": "per-day",
      "constraints": { "requires": "licensed-operator" },
      "status": "quotation-required", "reason": "no-priced-rule-on-file" },
    { "lineId": "ln-album", "kind": "included", "refId": "printed-album",
      "label": "Printed album (per package)", "status": "included" }
  ],
  "options": { "secondPhotographer": true, "drone": true,
               "platinum": { "fnInstanceIds": ["f-baraat"] } },
  "catalogueVersion": "psc-2026.11.1",
  "catalogueUrl": "https://photo-studio.online/integration/v/psc-2026.11.1/catalogue.json",
  "conditions": [
    "Indicative only. Not an availability confirmation and not an accepted booking.",
    "Studio assignment and final price are confirmed by the desk.",
    "Managed route proceeds under the Managed Desk's defined scope and terms."
  ],
  "simulatedSync": false
}
```

**[RULE]** Every selected package and option appears as exactly one line carrying: identity (`refId`), coverage (`fnInstanceIds`), declared billing terms (`billingUnit`, `quantityBasis`), price basis, and status ∈ `priced | reference | included | quotation-required`. **[RULE]** Totals are derived, never carried: `pricedSubtotal = Σ amount where status = "priced"` (only approved-indicative grades exist at that status). There is no aggregate pricing field and no competing total. The worked example yields `pricedSubtotal: 50000`, `incomplete: true`, `unpricedLines: 3` — the known amount is returned, not suppressed; it is labelled partial and never presented as the total. A confirmed booking quotation remains a desk act, not a payload field.

**[RULE]** Payment terms (ladder, gates, grace) are not reconstructed here; the authoritative Managed Desk rules own them. The three `conditions` strings above are fixed copy; the independent-channel variant swaps the third for: "Independent route is arranged directly with the studio; Dignitas is not the production contractor."

**[RULE]** `options` is the raw configured state (events requirement: nothing configured is discarded). Display labels in `ph` are ephemeral render helpers; after merge, events' canonical token keeps IDs only, and catalogue labels resolve from the pinned contract bundle (fallback: raw `refId`). Customer context is a different class and must survive serialization (§9).

## 8. Transport, trust and validation

### 8.1 Transports

- **Primary:** URL return (§7). Works across the origin boundary with no storage and no opener dependency; fresh-browser restore is inherent [OBSERVED: their §3.2 design].
- **Same-session alternative:** `postMessage` to `window.opener` — exact-origin allowlists **both directions**: photography accepts messages only from `https://dignitas-events.com` (+ December-approved subdomain list), events accepts only from `https://photo-studio.online`. Return destinations validated against an explicit trusted list before navigation. Neither list is wildcarded.

### 8.2 Merge (events side)

**[RULE]** Events validates `ph` against the contract schema, runs the pipeline below, merges the selection into the plan's photography slot, then regenerates the canonical `p1.` token and drops the `ph` parameter (replace-state). Invalid `ph` never corrupts the plan: the plan loads from `p` alone and a visible notice explains what was rejected.

### 8.3 Trust pipeline (prices are untrusted inputs)

1. Schema-validate `ph` (strict whitelist; reject on forbidden keys, mirroring their codec precedent).
2. Pin `catalogueVersion`; resolve every `refId` in that version. Unknown refId or tombstone → visible "reconfirm required" (AF-9/AF-11).
3. Recompute each line from declared terms: quantity from coverage (`coveredDays` = distinct covered dates, etc.) and the pinned catalogue's declared price. Only declared arithmetic runs.
4. Mismatch (recomputed ≠ declared, or uncomputable) → demote the line to `quotation-required` with a visible mismatch notice; never silently accept.
5. Derive `pricedSubtotal` and incompleteness from the surviving lines. Benchmarks and reference lines never enter any total.

## 9. Plan state

**[RULE]** The events plan token is the canonical state and survives navigation, reload and fresh browsers — photography adds no persistence assumption of its own and never assumes localStorage recovery. `planRef` is a display-only correlation label. Editing loop: events re-opens photography with `ctx.selection` = the merged `ph`; photography restores, the customer changes scope, and the round trip repeats. Draft-in-session convenience on the photography side may exist but is never the recovery path.

**[RULE] Preservation on restoration — customer context vs catalogue display labels.** Must survive serialization, the return, and every subsequent fresh-browser restoration:
- **Custom function labels** as the customer or planner supplied them. These are context, not rendering: photography echoes them and never re-derives them; where events' canonical token carries no label field, the re-opened ctx must re-supply them.
- **Unfamiliar `fnTypeId` values** verbatim, never coerced (§2.1, AF-3).
- **Portion-level data** including women-only requirements, and per-line constraints configured on the photography side (§2.3, AF-5).
- **`ext` passthrough** and raw `options` state.

Catalogue display labels (registry labels, package and option names) are the opposite class: recoverable from `refId`/`fnTypeId` against the pinned `catalogueVersion`, they need not survive serialization, are never carried as authority, and fall back to the raw ID for display. A restoration that drops a custom label, an unfamiliar type, a portion requirement or `ext` is a conformance failure (AF-14); a dropped display label that re-resolves from the pinned catalogue is not.

## 10. Change management

- **[RULE]** Contract changes bump this document's version with an Appendix C entry; catalogue data changes bump `catalogueVersion` (hash-enforced).
- **[RULE]** **November 20 checkpoint** (aligned to events build-plan §2.3): tested round trip + conformance in both repos. If not green, the December release contingency is **desk-mediated quotation-required** — a proposal requiring an explicit decision recorded on both sides, never an automatic scope change.
- **[RULE]** Published factual, legal or price copy changes appear as reviewable diffs; no claims, numbers, guarantees or testimonials are added or paraphrased without one.

## 11. Acceptance fixtures (both repos pin tests to these)

| ID | Scenario | Expected |
|---|---|---|
| AF-1 | Round trip: 3-function ctx (§5) → selection (§7.1) → return | `p` byte-identical through photography's hands; `ph` merges; all `instanceId`s echoed exactly; merged token ID-only |
| AF-2 | Tampered price: platinum `amount` 50000 → 99999 | Recompute pipeline demotes the line to quotation-required, visible mismatch notice, excluded from subtotal |
| AF-3 | Unknown type: ctx `fnTypeId: "SAGGHI"` | Preserved verbatim and visibly; never coerced to `FN-OTHER`; selectable with unmapped flag |
| AF-4 | Corporate: `fnTypeId: "FN-CORPORATE"` | Maps registry; label "Corporate" retained through return and merge |
| AF-5 | Women-only survival: ctx portion `womenOnly: true`; platinum line `constraints: { womenOnlyCrew: true }` | Both survive return, merge, and a second editing round |
| AF-6 | Partial pricing: §7.1 lines | `pricedSubtotal` 50000; incomplete flag; 3 unpriced lines listed; benchmarks never summed; partial label shown |
| AF-7 | Channel adapter: directory-path selection | Wire `channel: "independent"`; events renders as self-serve/independent; managed terms never implied |
| AF-8 | PII: `ph` or `ctx` containing phone/email-shaped keys | Whole payload rejected; plan loads from `p` alone; visible notice |
| AF-9 | Withdrawn offering: `refId` in `withdrawn[]` | "Reconfirm required" state; no silent swap or continuation |
| AF-10 | Editing loop: ctx with `selection` = §7.1; platinum extended to baraat+walima | Panel restores; new `ph` has `quantity: 2`, `amount: 100000`; merged plan shows the update only |
| AF-11 | Stale catalogue: `catalogueVersion` older than consumer's pinned | Staleness banner; reconfirm required before merge is treated as final |
| AF-12 | Direct navigation (no opener) | URL return works; no postMessage failure surfaces to the customer |
| AF-13 | Benchmark-only package: selection whose package line is `reference` while every other selected line is `priced` or `included` (§3.4) | Estimate stays incomplete; `pricedSubtotal` = priced lines only; benchmark figures shown as reference, never summed, never a substitute price; partial label shown |
| AF-14 | Preservation: custom function label, unfamiliar type `SAGGHI`, portion `womenOnly: true`, `ext` field | All survive return, merge, token regeneration and a second editing round; catalogue display labels need not survive — they re-resolve from the pinned `catalogueVersion` |

Concrete wire payloads for every fixture: [acceptance-fixtures.md](acceptance-fixtures.md) — both repos pin tests to those payloads.

## 12. Scope

**December 1 2026:** contract settled; catalogue artefact published (v1, `studioOfferings` empty); AF-1/2/6/8 green in both repos; `/match` panel v1; channel adapter live; studio subdomain coordination (slug reservations + `specialistDeepLink`) and the December studio homes those slugs and deep links resolve to — a December workstream, not deferred. **Nov 20** is the dependency checkpoint (§10).

**January 1 2027:** studio offerings population from desk records; approvals-register promotions; `/ur` parity for the panel; no availability-aware date-hold without a separate product decision.

---

## Appendix A — repository findings (carried from v2, unchanged)

A1 dual-card superseded (rubric domain, compliance pool, public claims) · A2 four-tier vocabulary in `packageOptions.ts`/`keywordGraph.ts`/`RecommendationConfig.ts`/`StaticContent.ts` (URLs unchanged on migration) · A3 no public `studioTier` field exists · A4 from-price misalignment (`fromRatePKR` vs package benchmarks) · A5 pricing vocabulary drift on `/pricing` · A6 isolation sweep must extend to the catalogue export · A7 `/match` accepts only `city` + `supplier` today (no date/venue/function prefill) · A8 Oct 12 builder plan unimplemented and not revived.

## Appendix B — business data still owed ([GAP] — blocks the named capability only)

1. **Per-studio tier evidence** — enables Platinum pricing per studio; without it the line is `quotation-required` (`studio-tier-not-recorded`). *The only remaining business input that gates a priced December line.*
2. Approvals register — promotes package benchmarks and option rules from `reference`/`quotation-required` to `priced`.
3. MAP/MSRP per-figure mapping confirmation.
4. Subdomain slug reservations (with events builder, December).
5. Studio offerings records (empty by design until evidence exists).

## Appendix C — change log

- **v1** internal draft (superseded).
- **v2** review draft after Round-2 corrections (dual-card removed from Platinum; benchmarks vs offerings; MAP/MSRP; itemised options; no payment shorthand; stable IDs; trust pipeline).
- **v2.1** six amendments: owner-established Platinum fees keyed by studio tier; instance/type separation; plan-link persistence; arithmetic rule rewording; partial subtotals; joint-review input stance.
- **v2.2** — consolidated against events S1 implementation: return via separate `ph` beside unchanged `p`; itemised lines replace the aggregate `pricingBasis` (events consumer type extended); canonical channel vocabulary `managed|independent` with `desk|self-serve` adapter; `FN-CORPORATE` added to registry; portion-level women-only carriage; Nov 20 checkpoint + explicit-decision fallback; acceptance fixtures AF-1..12; events-side conformance notes (§8.2, Appendix D).
- **v2.2.1** — review-round corrections, no wholesale change: §3.4 estimate-completeness rule (a benchmark-only package keeps the estimate incomplete; AF-13); §9 preservation rule separating customer context (custom labels, unfamiliar types, portions, `ext`) from catalogue display labels (AF-14); §11 gains AF-13/AF-14 plus a concrete payload file (`acceptance-fixtures.md`); header implementation-status block (catalogue generation, configuration UI, return transport — pending until implemented and tested in both repos); §12 names December studio homes inside the December scope.

## Appendix D — events-builder conformance notes (for the joint check)

The field-level consumer changes this contract asks of `dignitas-events` (none are in production yet; all are S2/S4 work per their own stage plan):

1. `photography.ts` — consumer type gains `lines[]` (§7.1), `provider.assignmentStatus`, `catalogueUrl`, `conditions`; `pricingBasis` superseded; `options` kept as raw state; `channel` keeps `desk|self-serve` internally behind the adapter.
2. `codec.ts` — photography schema updated for (1) with strict whitelist and bounds (`lines ≤ 12`, `fnInstanceIds ≤ 12`, id regex as existing); combined `p`+`ph` URL length check.
3. `engine.ts` — `pricePhotography` becomes line-wise: map `billingUnit` → `Scope` (identity), statuses `priced→catalogue`, `included→included` (new kind, amount null, "Included — no stated credit"), `reference→reference` (new kind, excluded from every total), `quotation-required` unchanged; derive `pricedSubtotal`/`unpricedLines`; E8 wording intact.
4. Return handler (`Plan.tsx` or new) — parse `?ph=`, schema-validate, run §8.3, merge into the photography shared slot, regenerate canonical token, drop `ph` (replace-state); AF-8 behaviour on rejection.
5. Registry map — `kind → fnTypeId` table + label carriage; unknown kinds preserved (AF-3/4).
6. Outbound ctx emission per §5 (their §7 promise), including `portions` and `selection` echo.
