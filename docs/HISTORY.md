# Repo history: from Alveena's Studio to Dignitas Media Group

Reconstructed from the git log (667 commits, Aug 2025 to Oct 2026, single `main` branch) plus the surviving documents. Commit hashes are anchors, not a complete record: from May 2026 onward most commit messages are bulk "Changes", so the specs and plans carry the real story.

Era-by-era status of every document lives in the [docs index](README.md).

## Era 0. Genesis (Aug 7, 2025)

`6df7fa0 INIT` from Lovable's `vite_react_shadcn_ts_20250728_minor` template: a blank page, a Lovable sync, and the stack that still stands today (Vite, React 18, Tailwind, shadcn/ui, TypeScript).

## Era 1. The codegen-bot storm (Aug 2025, 98 commits)

Dozens of `codegen-bot` PRs built the first site around the owner's real wedding album: hardcoded galleries with story modals, Baraat and Mehndi "film reels", a personal referral page (`FamilyReturn.tsx`), LadiesOnlyEvents, TimePressures, and the first package builder, iterated five ways inside a Budget Constraints landing page (transparent pricing, strategic pricing, progressive disclosure, "respectful consultation").

The era ended in a typography war and a chain of `Reverted to commit ...` resets on Aug 13. Anchors: `ab01c3b` ("Fix husband's name from Saad to Asif") tells you exactly whose album seeded the content.

## Era 2. Information architecture, and the birth of "Dignitas" (Oct 2025, 90 commits)

Proposal routes, context-aware navigation, multi-page and pre-publication plans. The string "Dignitas" first appears Oct 5 (`5c29064`); on Oct 6 `fb26b3b` renames "Hospitality Proposal" to "Dignitas Encounter". The architecture was then rewritten and the ambitious consultation flow was built in five phases: routing engine, step registry, eligibility criteria, audits.

## Era 3. The consultation flow dies (Mar 2026, 7 commits)

`32b5df3 "Remove complex consultation flow"`, replaced by a simpler stepper builder. What survived is catalogued in [harvest/consultation-harvest.md](harvest/consultation-harvest.md). Lesson: an over-built adaptive estimator lost to a shorter path.

## Era 4. SEO industrialization (May 2026, 104 commits)

Golden Triangle SEO, the `PackageBuilder` stepper rewrite, long-tail hub generation with sitemap output (`1d3871c`), dynamic long-tail routes, schema mapping, persona switching, and the builder embedded in city landings. This is where the 300-plus URL sitemap machinery began. From `b721a54` (May 1) commit messages collapse into bulk "Changes": the agent era begins.

## Era 5. The network pivot (Sep 2026, first half)

The single-studio framing is replaced by a managed directory: talent network and production briefs (`2a33e4f`, Sep 8), Spec v3 for a "Photo Studio Network" (`11d65c1`, Sep 10) with the traceability matrix ([traceability/](traceability/00-index.md)), then wave 2 (`e0bdb5c`, Sep 18): talent and dignitas channels, trust page, supplier data, quote gates, legacy assets archived, CI added. The brand name of this era is itself now retired.

## Era 6. The September big bang and Urdu (Sep 2026, second half, 342 commits in the month)

Homepage rebuilt repeatedly (four Lovable plans dated Sep 21 alone), album interaction completed, WCAG audit, pages trimmed, JoinGuild rebuilt. Then the Urdu system: language detection and `/ur` mounting, Nastaliq typography, the Urdu homepage (`ebeb44b`, Sep 29) and join page, and `verify:urdu` landing in `package.json` on Sep 29. The desk model got its two tracks (client schedule, studio funds) and wave 5 clearing checks.

## Era 7. Dignitas Media Group and the studio-scoped builder (Oct 2026, uncommitted)

HEAD is `a21aca4` (Oct 1, "Fixed bond/fee copy accuracy"). The working tree holds the current chapter, uncommitted: the `AGENTS.md` law file, the [design doctrine](design-doctrine.md), the DMG product docs (`01` through `04`, `DMG.txt`), and a rewritten package builder as a generic engine (`src/lib/packageBuilder/`) awaiting its studio-scoped layer. The working plan is the Oct 12 Lovable plan (studio-scoped builder, drape overture); the corridor package and its [rate card](dignitas_corridor_package_builder_technical_specification_rate_card.md) are slated for retirement.

## Throughlines

1. **Identity drift.** Alveena's Studio, then Dignitas Encounter, then Photo Studio Network, then Dignitas Media Group. Every rename left residue; `AGENTS.md` now exists to retire it on touch.
2. **Two big amputations.** The five-phase consultation flow (Mar 2026) and the single-studio framing (Sep 2026). Both were replaced by simpler, more honest structures.
3. **Verification culture accumulated.** WCAG audit, SEO audits, wave verify scripts (`scripts/verify/`), `verify:urdu`, now `verify:all` as a gate chain.
4. **The builder is the hard problem.** Three attempts so far: general adaptive consultation (failed), generic engine over package data with one baked corridor package (worked, dishonest at the edges), and now studio-scoped seeds: general engine, per-studio truth.
5. **The personal archive is the seed content.** Alveena's own wedding album and the operational story of 2021 to 2023 ([BUSINESS_ACTIVITY_STORY.md](BUSINESS_ACTIVITY_STORY.md)) became sample galleries and rate seeds, presented as samples, never as client claims.

## Where the law lives

Precedence, highest first: the user's latest instruction in chat, then [AGENTS.md](../AGENTS.md), then the [design doctrine](design-doctrine.md). Everything else in `docs/` is record or background, not law.
