# Acceptance fixtures — Photography ↔ Events contract v2.2.1

> **SUPERSEDED — reference only.** Fixture authority moved to [photography-events-fixtures.json](photography-events-fixtures.json) (SHA-256 `A0D1FECD2D093E85C4D6A2E6C2FAA0CE81F84D69534B0267C5DA8DB515F888EC`, `contractVersion "2.3.0-review"`), the sole shared fixture set for joint adoption. This v2.2.1 document is preserved for comparison; do not implement against it.

Companion to [photography-events-contract.md](photography-events-contract.md) §11. Both repos pin conformance tests to the payloads below. **Not jointly agreed** until the events builder's conformance review completes.

Conventions:

- Payloads are shown as JSONC for readability. Tests serialize with plain `JSON.stringify` (comments stripped), then base64url-encode (`-`/`_`, no padding) for URL carriage: `ctx=<base64url(json)>`, `ph=<base64url(json)>`.
- `catalogueVersion` is pinned at `psc-2026.11.1` throughout; AF-11 deliberately uses an older version.
- Amounts are PKR integers. The Platinum fee source is owner instruction 2026-10-30 (per-day: budget 20000 / standard 50000 / cinematic 200000, resolved by studio tier on file).
- Base payloads **F-CTX-1** (inbound ctx) and **F-PH-1** (return `ph`) are complete and byte-stable; per-fixture deltas say exactly what to change.

---

## Base payloads

### F-CTX-1 — inbound context (contract §5, verbatim)

Opens `https://photo-studio.online/match?ctx=<base64url(F-CTX-1)>`.

```jsonc
{
  "v": 1,
  "planRef": "8f3k2",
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
  "selection": null,
  "ext": {}
}
```

### F-PH-1 — return payload (contract §7.1, verbatim)

Returned as `https://dignitas-events.com/plan?p=<p1.token>&ph=<base64url(F-PH-1)>` with `p` byte-identical to the token that opened the session.

```jsonc
{
  "v": 1,
  "planRef": "8f3k2",
  "provider": { "providerId": "meraas-film-house", "assignmentStatus": "requested-not-confirmed" },
  "channel": "managed",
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

Derived expectation for F-PH-1: `pricedSubtotal = 50000`; `incomplete = true`; unpriced lines = `ln-package` (reference), `ln-2nd` (quotation-required), `ln-drone` (quotation-required).

Note for AF-1: F-PH-1's `coverage` implies `f-mehndi` and `f-walima` exist in the source plan; extend F-CTX-1 with those two functions (mehndi 2026-12-18 tentative, walima 2026-12-20) when exercising the full round trip.

---

## AF-13 — benchmark-only package keeps the estimate incomplete

**Delta:** from F-PH-1, remove `ln-2nd` and `ln-drone` and their `options` keys. Every remaining selected line is `priced` or `included`; the package line is `reference`.

```jsonc
{
  "v": 1,
  "planRef": "8f3k2",
  "provider": { "providerId": "meraas-film-house", "assignmentStatus": "requested-not-confirmed" },
  "channel": "managed",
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
    { "lineId": "ln-album", "kind": "included", "refId": "printed-album",
      "label": "Printed album (per package)", "status": "included" }
  ],
  "options": { "platinum": { "fnInstanceIds": ["f-baraat"] } },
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

**Expected (both engines):**

- `complete = false` even though no line is `quotation-required` — the selected package line is `reference`, and §3.4 says a benchmark is not a price.
- `pricedSubtotal = 50000` (only `ln-platinum`).
- No engine path may fill the package gap from the benchmark: `79000` / `198000` (or any MAP/MSRP pair) never enters a total, never becomes `estimateTotal`, never renders as the package's price.
- UI renders the benchmark pair as reference-only with the partial label ("Approved indicative pricing — partial"), and the known 50000 is shown, not suppressed.

---

## AF-14 — preservation of customer context through restoration

Customer context (contract §9): custom function labels, unfamiliar types, portion-level data incl. women-only, `ext`. Catalogue display labels are NOT in this class.

### F-CTX-14 — inbound ctx

```jsonc
{
  "v": 1,
  "planRef": "k91zd",
  "return": {
    "destinationUrl": "https://dignitas-events.com/plan",
    "postMessageOrigin": "https://dignitas-events.com"
  },
  "context": { "occasion": "wedding", "city": "Lahore" },
  "functions": [
    { "instanceId": "f-baraat-x1",
      "fnTypeId": "FN-BARAT", "label": "Baraat — Dadyal function",
      "date": "2026-12-19", "dateTentative": false,
      "venue": "Shahdin Hall", "city": "Lahore", "guests": 500,
      "portions": [
        { "portionId": "f-baraat-x1-p1", "label": "Main hall", "womenOnly": false },
        { "portionId": "f-baraat-x1-p2", "label": "Family block", "womenOnly": true }
      ] },
    { "instanceId": "f-saghi-1",
      "fnTypeId": "SAGGHI", "label": "Saghi night",
      "date": "2026-12-17", "dateTentative": true,
      "venue": "Residence", "city": "Lahore", "guests": 80,
      "portions": [] }
  ],
  "selection": null,
  "ext": { "runOfShowRef": "ros-2026-12-19", "decorTheme": "marigold" }
}
```

`SAGGHI` is not in the registry — it must arrive, render and return verbatim, flagged unmapped, never coerced to `FN-OTHER`. `"Baraat — Dadyal function"` is a customer label; the panel must not substitute the registry default `"Baraat"`.

### F-PH-14 — photography's return payload

```jsonc
{
  "v": 1,
  "planRef": "k91zd",
  "provider": { "providerId": "meraas-film-house", "assignmentStatus": "requested-not-confirmed" },
  "channel": "managed",
  "package": { "specId": "REC-STANDARD-SILVER", "packageTier": "standard", "band": "silver" },
  "coverage": [
    { "instanceId": "f-baraat-x1", "fnTypeId": "FN-BARAT", "date": "2026-12-19", "dateTentative": false, "scope": "package-coverage" },
    { "instanceId": "f-saghi-1",  "fnTypeId": "SAGGHI",   "date": "2026-12-17", "dateTentative": true,  "scope": "package-coverage" }
  ],
  "lines": [
    { "lineId": "ln-package", "kind": "package", "refId": "REC-STANDARD-SILVER",
      "fnInstanceIds": ["f-baraat-x1","f-saghi-1"],
      "billingUnit": "per-event", "status": "reference",
      "reference": { "oneDay": { "map": 79000, "msrp": 98000 },
                     "threeDay": { "map": 198000, "msrp": 245000 }, "status": "benchmark" } },
    { "lineId": "ln-platinum", "kind": "option", "refId": "platinum-leader-attendance",
      "fnInstanceIds": ["f-baraat-x1"], "billingUnit": "per-day",
      "quantityBasis": "coveredDays", "quantity": 1, "perUnit": 50000, "amount": 50000,
      "basis": "prog-fee", "status": "priced", "priceGrade": "approved-indicative",
      "source": "Owner instruction 2026-10-30",
      "note": "Attendance availability unconfirmed.",
      "constraints": { "womenOnlyCrew": true } },
    { "lineId": "ln-album", "kind": "included", "refId": "printed-album",
      "label": "Printed album (per package)", "status": "included" }
  ],
  "options": { "platinum": { "fnInstanceIds": ["f-baraat-x1"] } },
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

**Expected, step by step:**

1. **Merge.** Events validates F-PH-14, merges into the photography shared slot, regenerates the canonical `p1.` token, drops `ph`. The `womenOnlyCrew` line constraint is part of the merged state.
2. **Re-open (first restoration).** Events re-opens photography with `ctx.selection` = merged `ph`. The re-supplied ctx must again carry: label `"Baraat — Dadyal function"` (not the registry default), `fnTypeId: "SAGGHI"` verbatim for `f-saghi-1`, both portions with `womenOnly` flags intact, and `ext` untouched. If events' token has no label field, the re-opened ctx is the re-supply path — either way the customer context reaches photography intact.
3. **Edit + second return.** Customer extends platinum to `f-saghi-1` and returns. The new `ph` has `quantity: 2`, `amount: 100000`, `fnInstanceIds: ["f-baraat-x1","f-saghi-1"]`, `constraints.womenOnlyCrew` still true; labels, `SAGGHI`, portions and `ext` still intact after the second merge.
4. **Non-requirement (the other class).** Display labels such as `"Printed album (per package)"` need not survive any of the above; consumers re-resolve them from `refId` against the pinned `catalogueVersion`, falling back to the raw ID. Their absence is not a failure.

---

## AF-1 … AF-12 — deltas against the base payloads

| AF | Start from | Delta | Expected (assert exactly) |
|---|---|---|---|
| AF-1 | F-CTX-1 (+mehndi/walima rows, see note) → F-PH-1 | none | `p` byte-identical through photography's hands; every `instanceId` echoed exactly; merged token carries IDs only |
| AF-2 | F-PH-1 | `ln-platinum.amount: 50000 → 99999` (leave `perUnit` at 50000) | Recompute (1 × 50000) mismatches declared 99999 → line demoted to `quotation-required`, visible mismatch notice, excluded from `pricedSubtotal` |
| AF-3 | F-CTX-1 | add F-CTX-14's `f-saghi-1` function | `SAGGHI` preserved verbatim and visibly; never `FN-OTHER`; selectable with unmapped flag; echoed in return |
| AF-4 | F-CTX-1 | add `{ "instanceId": "f-corp-1", "fnTypeId": "FN-CORPORATE", "label": "Corporate", … }` | Registry maps it; label "Corporate" retained through return and merge |
| AF-5 | F-CTX-1 | portion `womenOnly: false → true`; platinum line gains `"constraints": { "womenOnlyCrew": true }` | Both survive return, merge, and a second editing round |
| AF-6 | F-PH-1 | none | `pricedSubtotal = 50000`; `incomplete = true`; 3 unpriced lines listed (`ln-package`, `ln-2nd`, `ln-drone`); benchmarks never summed; partial label shown |
| AF-7 | F-PH-1 | `channel: "managed" → "independent"`; third `conditions` string swapped for "Independent route is arranged directly with the studio; Dignitas is not the production contractor." | Events renders self-serve/independent; no managed-desk terms implied |
| AF-8 | F-PH-1 | add key `"customerPhone": "+92…"` at top level (same test for ctx) | Whole payload rejected; plan loads from `p` alone; visible notice; no partial merge |
| AF-9 | F-PH-1 | pinned catalogue's `withdrawn[]` contains `second-photographer` tombstone | "Reconfirm required" state; no silent swap, no silent continuation |
| AF-10 | F-CTX-1 | `selection` = F-PH-1; then platinum extended to `f-baraat`+`f-walima` | Panel restores prior state; new `ph`: `quantity: 2`, `amount: 100000`; merged plan shows the update only |
| AF-11 | F-PH-1 | `catalogueVersion: "psc-2026.10.1"` (older than consumer's pinned) | Staleness banner; reconfirm required before merge is treated as final |
| AF-12 | F-PH-1 | return URL navigated directly, no `window.opener` | URL return works; no postMessage failure surfaces to the customer |

Both repos run the same payloads and assert the same derived values. Fixtures are frozen to contract v2.2.1; any change re-pins both suites and gets an Appendix C entry.
