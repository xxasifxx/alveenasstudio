# Docs index, organized by era

Every document in this repo, mapped to the era that produced it, with its current standing. Files stay where they are so existing references (AGENTS.md, verify scripts, CI) keep working. The full story is in [HISTORY.md](HISTORY.md).

Standing legend:

- **Law**: binding. `AGENTS.md` outranks everything; the design doctrine governs UI work.
- **Active**: maintained working documents.
- **Record**: historical specification and evidence. Do not treat as law; do not delete.
- **Background**: reading material that must be checked against the user's rulings.
- **Retired brand**: uses "Photo Studio Network" or "Collection Agent", both retired names.

## Before the repo (2021 to mid 2025)

| Document | What it is | Standing |
| --- | --- | --- |
| [BUSINESS_ACTIVITY_STORY.md](BUSINESS_ACTIVITY_STORY.md) | Operational record of Alveena's Photography, event by event, 2021 to 2023. Source material for sample galleries and rate seeds. | Source material |

## Era 0 to 1. Lovable genesis and the codegen-bot storm (Aug 2025)

| Document | What it is | Standing |
| --- | --- | --- |
| [README (2).md](README%20%282%29.md) | Downloaded duplicate of the builder pack cover page. Kept as a historical duplicate; do not edit. | Record, retired brand |

## Era 2 to 3. First Dignitas branding, consultation rise and fall (Oct 2025 to Mar 2026)

| Document | What it is | Standing |
| --- | --- | --- |
| [harvest/consultation-harvest.md](harvest/consultation-harvest.md) | Catalogue of the legacy consultation surfaces removed in Mar 2026. | Record |

## Era 4. SEO industrialization (May 2026)

No standalone documents survive. The machinery lives in code: sitemap generation, long-tail routes, and the `scripts/verify/` packs below.

## Era 5. The network pivot (Sep 2026, first half)

| Document | What it is | Standing |
| --- | --- | --- |
| [01-master-product-and-consortium-specification.md](01-master-product-and-consortium-specification.md) | Spec v3: the managed-network product, consortium economics, onboarding. Superseded by the product truth in AGENTS.md. | Record, retired brand |
| [traceability/00-index.md](traceability/00-index.md) | Entry point for the wave 1 to 4 traceability matrix. | Record |
| [traceability/99-assumptions.md](traceability/99-assumptions.md) | Assumptions, rulings and defect log behind the matrix. | Record |
| [traceability/wave-1/](traceability/wave-1/) | Matcher, trust policy, governance, desk readiness rows. | Record |
| [traceability/wave-2/](traceability/wave-2/) | Dignitas channel, talent network and surfaces, payment window, loyalty rails, supplier onboarding. | Record |
| [traceability/wave-3/](traceability/wave-3/) | Desk operations, verification gates, cleanup and deprecation, incident log, handover pack. | Record |
| [traceability/wave-4/](traceability/wave-4/) | E2E scenarios and screenshots, operator decision logic, user journey map, validation report, sample fills. | Record |
| [harvest/00-mandate-harvest.md](harvest/00-mandate-harvest.md) | Session substrate harvested from the wave 2 mandate. | Record |
| [copy-inventory.md](copy-inventory.md) | Copy inventory under the retired network brand. | Record, retired brand |
| [deprecation-report.md](deprecation-report.md) | Wave 3 cleanup report, CLEAN-001 to 010. | Record |

## Era 6. The big bang and Urdu (Sep 2026, second half)

| Document | What it is | Standing |
| --- | --- | --- |
| [../roadmap.md](../roadmap.md) | Urdu rollout roadmap: done and remaining. | Active |
| [.lovable plans, Sep 21 to 29](../.lovable/plan/) | Sixteen dated working plans: homepage rebuilds, album interaction, audits, desk model, join page, Urdu. | Record (the working method of record for this era) |

Machine-checked law from this era lives in `scripts/verify/`: `wave1-matcher.ts`, `wave1-desk.ts`, `wave2-roots.ts`, `wave4-operator.ts`, `wave4-supplier.ts`, `wave4-postevent.ts`, `wave5-clearing.ts`, `package-builder.ts`. All run under `npm run verify:all`.

Desk exercise outputs: [desk-exercises/](desk-exercises/) (desk001 volume summary, desk009 reconciliation, run log). Record.

## Era 7. Dignitas Media Group and the studio-scoped builder (Oct 2026, uncommitted)

| Document | What it is | Standing |
| --- | --- | --- |
| [../AGENTS.md](../AGENTS.md) | Product and design law: brand truth, money copy, keynote demo path, working process. | Law |
| [design-doctrine.md](design-doctrine.md) | Full design doctrine: visual floor, type and Urdu, imagery, motion, studio character, pre-flight. | Law for UI work |
| [DMG.txt](DMG.txt) | Background product thinking. Must be checked against the user's rulings before use. | Background |
| [02-join-page-intake-and-copy-brief.md](02-join-page-intake-and-copy-brief.md) | Join Guild intake and copy brief. | Record |
| [03-page-by-page-builder-briefs.md](03-page-by-page-builder-briefs.md) | Per-page builder briefs. | Record; not law |
| [04-builder-acceptance-checklist.md](04-builder-acceptance-checklist.md) | Builder acceptance checklist. | Record; not law |
| [dignitas_corridor_package_builder_technical_specification_rate_card.md](dignitas_corridor_package_builder_technical_specification_rate_card.md) | The corridor package spec and rate card. The corridor package itself is slated for retirement. | Record; not law |
| [.lovable plan, Oct 12](../.lovable/plan/studio-scoped-builder-with-dignitas-drape-overture-2026-10-12.md) | Studio-scoped builder rewrite: route move, Alveena seed, parametric travel, drape overture. | Working plan, pending the user's updated requirements |

## Reading order for a newcomer

1. [../AGENTS.md](../AGENTS.md) for the law.
2. [design-doctrine.md](design-doctrine.md) for the design rules.
3. [HISTORY.md](HISTORY.md) for how the repo got here.
4. This index for anything else you need, era by era.
