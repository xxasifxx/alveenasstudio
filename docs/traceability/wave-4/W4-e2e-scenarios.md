# Wave-4 — Puppeteer E2E Test Scenarios (documented)

**Provenance:** Operator work order, 2026-09-18 — "document all Puppeteer E2E test scenarios … to deliver a fully tested and validated end-to-end application workflow."
**Runner:** `scripts/e2e/run.mjs` (`npm run e2e`) · **Harness:** `scripts/e2e/harness.ts` · **Latest verdict:** **PASS — 31 passed, 0 failed, 0 page errors** (2026-09-19, `wave-4/evidence/e2e-results.json`).

---

## 1. Capability assessment (supported environments, automation, debugging, CI/CD)

| Area | State |
|---|---|
| Dependency | `puppeteer ^25.11.0` (devDependencies); Chrome installed in CI via `npx puppeteer browsers install chrome` |
| Browser environment | Headless Chrome, launch args `--no-sandbox --disable-dev-shm-usage`, viewport 1280×900; app served by a custom `node:http` static server with SPA fallback on `127.0.0.1:4673` (path-traversal guard, `no-store`) |
| Architecture | Two layers: (1) UI journeys driven against the REAL `vite build` output; (2) module journeys — `harness.ts` bundled with esbuild (`--bundle --platform=browser --format=iife`), injected via `page.addScriptTag`, evaluated as `window.__e2e.{slugs,deskJourney,supplierJourney,postEventJourney}` |
| Automation features | `page.select` (native selects), `setReactValue` (native value setter + input/change events for React-controlled inputs), `clickButtonByText` (exact-trimmed), `openRadixSelect`/`clickRadixOption` (shadcn/Radix `[role="option"]`), `networkidle2` navigation, full-page screenshots per journey state |
| Debugging | `pageerror` collection (verdict fails on ANY page error); crash-resilient `flushEvidence()` after every journey; `uncaughtException`/`unhandledRejection` handlers flush evidence then exit 1; per-journey PASS/FAIL lines + durations in `e2e-run.log`; PASS/FAIL report page rendered and screenshotted per module journey |
| Evidence | `docs/traceability/wave-4/evidence/` — 13 screenshots + `e2e-run.log` + `e2e-results.json` (per-check detail) |
| CI/CD | `.github/workflows/ci.yml`: Chrome install → `npm run e2e` → `upload-artifact@v4` name `e2e-evidence` from the evidence dir, `if: always()` — evidence survives red runs |

## 2. Scenario catalog (9 journeys / 31 checks)

### UI journeys (real built app)

| Journey | Checks | Scenario under test |
|---|---|---|
| `ui:home` | 2 | Root route renders; hero h1 present (`e2e-home.png`) |
| `ui:longtail-curated` | 2 | `/lahore-wedding-photographer` renders "Wedding Photography in Lahore" h1 (`e2e-longtail-lahore.png`) |
| `ui:talent` | 2 | `/talent` lists Alveena; `/talent/alveena` h1 "Alveena Asif" (`e2e-talent-directory.png`, `e2e-talent-profile.png`) |
| `ui:longtail-programmatic` | 4 | Harness `slugs()` yields 3 registry slugs; each (leading slash normalized) renders its landing h1 — check REJECTS 404 h1s (`e2e-longtail-programmatic.png`) |
| `ui:match-two-stage` | 4 | WEDDING_ARC + Lahore + 3 day dates + portion "Ladies mehndi" + women-only portion flag → Stage 2 opens on the trigger; tone `mother`; context brief; adjacent family events → "Compile my brief" → result panel "Your brief is ready.", wa.me CTA present, brief text carries city + "women-only requested" routing (`e2e-match-stage1/2/brief.png`) |
| `ui:join-guild` | 2 | Unified gateway filled (name, Home city Lahore, work-city chips, phone, craft, experience, availability chip, women-only capable) → "Your application is ready to send" + Send-on-WhatsApp CTA (`e2e-join-guild-form.png`, `e2e-join-guild-submitted.png`) |

### Module journeys (same laws, executed inside real Chrome)

| Journey | Checks | Scenario under test |
|---|---|---|
| `module:desk-journal (operator logging)` | 6 | Every action journaled (timestamp/actor/details; seq monotonic, frozen); whitespace details refused; booking-trail + actor filters; `assertBookingTrail` BRIEF→MILESTONE→PAYOUT; missing entry FAILS the trail; `buildJournalReport` folds (`e2e-desk-journey.png`) |
| `module:supplier-operations` | 4 | Engagements append/dup-refused/checklist/order book; availability OPEN/LIMITED/BLOCKED + capacity law + truth table + calendar latest-wins; comms opening-message/awaited-party/dup-refused; reporting dashboard folds ledger + stores per supplier (`e2e-supplier-journey.png`) |
| `module:post-event-resolution` | 5 | Support open + dup refused + desk transition = SLA moment; 2h SLA pending/responded; refunds 48h-full / T-14 pool law / R-08 nothing-on-zero; feedback G7 consent gate + public view stripping; escalation ladder + PRINCIPAL ceiling-first (`e2e-postevent-journey.png`) |

## 3. Defects the run caught and fixed (proving the harness is load-bearing)

1. **Programmatic long-tail 404 masking (runner bug + weak check):** registry slugs carry a leading slash; the runner double-slaw the URL (`//slug`) so the router 404'd, and the original `h1.length > 0` check accepted the 404 page's h1. Fix: normalize the slug AND reject `/^404\b/` h1s — the landings now prove their real h1s ("Full Wedding (multi-day) in Lahore", …).
2. **Harness contract drift (2 red checks):** `buildJournalReport` returns `total` (not `totalEntries`); `isBookable` law is `booked < capacity` so a LIMITED date at capacity is NOT bookable. Harness aligned; the at-capacity boundary was pinned as its own assertion.

## 4. Execution protocol (this environment)

Long-running commands are hard-killed at ~60s by the terminal, so the runner is detached: `Start-Process -FilePath node -ArgumentList scripts/e2e/run.mjs -RedirectStandardOutput/-RedirectStandardError → temp logs -PassThru`, then poll and read logs. Chrome orphans from killed runs are stopped before relaunch. `node --check` gates every runner edit; same-file edits are sequential (D-11).

## 5. Exit criterion

Exit 0 ⇔ every check passes AND zero page errors. Latest run: 31/31, 0 page errors, **VERDICT: PASS**, evidence written before and after the verdict (crash-safe).
