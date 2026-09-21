# Wave-4 — Operator Decision Logic (Assumed + Machine-Enforced)

**Provenance:** Operator work order, 2026-09-18 — "develop detailed, logical scenarios for all plausible operator decisions at that stage of the user journey, then build test flows based on the core assumption that all operator actions are properly logged in the system with accurate timestamps, user identifiers, and action details."
**The gap closed:** the operator-desk stage had no journaled decision model when the operator desk workflow was introduced; this document defines it, and `src/lib/desk/operatorActions.ts` implements it.
**Law:** R-08 (record-only money), R-12 (operator sign-off), R-15/R-27 (post-hoc fills), C-16 ladder, MI1–MI5, G4/G7, §4.3 SLA.

---

## 1. The core assumption, made enforceable

The work order's core assumption — **every operator action is logged with an accurate timestamp, a user identifier, and action details** — is not left as prose. It is a strict schema plus an append-only journal, and the E2E run fails if the assumption breaks:

| Assumption clause | Machine enforcement |
|---|---|
| "accurate timestamps" | `at` must parse as ISO-8601; bad timestamps refused at the schema; `assertBookingTrail` re-checks raw trails (defense in depth) |
| "user identifiers" | `actor ∈ {ALVEENA, DEPUTY}` — unknown actors refused |
| "action details" | `details` is trimmed, min 1 — whitespace-only details refused; details are NEVER optional |
| "all actions" | 10 categories cover the desk's full decision surface (§2); strict schema refuses unknown keys (no silent payload drift) |
| "properly logged" | journal assigns `journalSeq` itself (caller-supplied seq refused); seq strictly monotonic; entries and arrays frozen; append-only (originals untouched) |
| booking-level completeness | `assertBookingTrail(bookingId, …)` requires BRIEF → MILESTONE → PAYOUT per booking, in order; a missing entry throws citing the work-order assumption; out-of-order throws naming positions |

## 2. Decision surface — all plausible operator decisions at the desk stage

Ten categories (`OPERATOR_ACTION_CATEGORIES`), six subject types (`BOOKING, SUPPLIER, CONFIG, QUOTE, SUPPORT_REQUEST, FEEDBACK`):

| # | Category | Plausible operator decisions (scenario → journaled action) | Hard law the machine holds while the human decides |
|---|---|---|---|
| 1 | `BRIEF` | Desk completes a thin client brief; advances intake to handoff | Trail must START here per booking; details mandatory |
| 2 | `MILESTONE` | Advance RESERVED→SECURED→FUNDED_70→PRODUCTION_PAID→ACCEPTED; hold a stage; record updated quote / stipulated fee | No skip, no reorder; failure path only pre-70% (C-16/MI2); ledger cross-ref via `ledgerSeq` |
| 3 | `PAYOUT` | Record anchor evidence; desk-discretion 35% split across crews; release a tranche | Fixed order 35/35/20/10; release requires a RECORDED anchor moment — never a calendar date (MI4) |
| 4 | `PLATFORM_CUT` | Take the T-14 spread cut once | Exactly at T-14 — never earlier, never after refund exposure closes (MI3); quote must exceed supply side (G1) |
| 5 | `CANCELLATION` | Apply the §1.4 branch: ≤48h full refund; 48h→T-14 retain 50% initial + stipulated fees; inside T-14 refund excess above the 70% pool; credit net of receipted sunk costs | §1.4 verbatim + C-16 fee law; sunk costs consuming the pool → NO credit (MI5) |
| 6 | `SLA` | Respond to an inbound; handle a breach | 2 business hours (§4.3); deputy response counts (G9) |
| 7 | `CONTINUITY` | Compile the takeover kit; hand over to the deputy | Continuity, never compensation (B3); deputy identity is a config slot |
| 8 | `CONFIG_FILL` | Fill/overwrite a desk slot (fee %, referral credit, deposit basis, rate card, milestone protection ref, deputy name) | Sample values (R-27) are overwritable with zero code change; spec pins never filled |
| 9 | `SUPPLIER` | Engagement checklist actions; availability day calls (OPEN/LIMITED/BLOCKED); comms threads | Laws in [W4-user-journey-map.md](W4-user-journey-map.md) §3 (dup refused; LIMITED needs capacity; opening message mandatory) |
| 10 | `POST_EVENT` | Support transitions; refund requests; feedback consent; escalations | Laws in §3 below |

## 3. Post-event operator decision scenarios (resolution pathways)

### 3.1 Support (`POST_EVENT`, subject `SUPPORT_REQUEST`)
- **Open:** categories `DELIVERY_ISSUE | QUALITY_CONCERN | REFUND_REQUEST | SCHEDULE_CONFLICT | OTHER`; duplicate id refused. State derives ONLY from the transition trail (OPEN → IN_REVIEW → ESCALATED → RESOLVED; last-transition-wins; RESOLVED terminal).
- **First desk transition = the SLA outbound moment** — `supportCase` exposes who responded (DEPUTY/ALVEENA) and when; `supportSlaRecords` feeds the §4.3 2h report (pending / responded / breached).
- **Decision rules assumed:** deputy may take IN_REVIEW and draft resolutions; RESOLVED requires the operator named in authority scope (deputy: pre-approved paths; payouts and acceptance stay with Alveena — C-15/DESK-007 scope).
- **REFUND_REQUEST cases resolve through the refund pathway (3.2), not ad-hoc promises.**

### 3.2 Refunds (`POST_EVENT`, §1.4 windows — no new money math)
- Desk opens the request (dup/bad-timestamp refused); `refundOutcomeFor` computes with the §1.4 machinery EXACTLY:
  - **WITHIN_48H** → 100% refund, one `CANCELLATION_REFUND` ledger entry, no credit.
  - **AFTER_48H_BEFORE_T14** → retain 50% of initial + stipulated fees in full (clamped to receipts).
  - **INSIDE_T14** → refund only the excess above the 70% pool; receipted sunk costs consume the pool → nothing.
- **R-08 record-only:** the module PREPARES ledger entry inputs; the desk appends them. **A zero-amount outcome emits NOTHING** — the decision lives in the journal (the journal carries the zero decision; the ledger carries money only).

### 3.3 Feedback (`POST_EVENT`, subject `FEEDBACK` — G7 consent-before-publish)
- Channels `SURVEY | DIRECT_MESSAGE | WRITTEN`; publish consent requires the FIXED declaration text + verifiable evidence artifact — **consent without evidence is refused at the schema** (G7).
- **Public view** (`publicTestimonialView`): consented entries only, attributed to the booking, client references stripped. `ratingSummary` counts ALL entries (internal truth is not publish-gated).
- **Amendment:** `amendPublishConsent` flips a private entry public — evidence required, one amendment per entry, append-only consent history.

### 3.4 Issue escalation (`POST_EVENT` — strictly progressive ladder)
- Ladder `DESK_REVIEW → DEPUTY_REVIEW → PRINCIPAL`; reasons `SLA_BREACH | UNRESOLVED_72H | CLIENT_REQUEST | REFUND_DISPUTE | CONDUCT`.
- Refusals: regression, same-stage re-entry, unknown request, duplicate escalationId. **The PRINCIPAL ceiling refusal fires FIRST** — any trail already at the ceiling is refused as a ceiling refusal, before stage arithmetic.
- `buildEscalationReport` folds byStage / byReason / atCeiling for the handover pack.

## 4. Test flows built on the assumption

1. **Node tier:** `scripts/verify/wave4-operator.ts` (16 checks) + the operator sections of the E2E harness — schema refusals, monotonic frozen journal, filters, trail assertion incl. the missing-entry failure, report fold.
2. **Browser tier:** `module:desk-journal (operator logging)` journey (6 checks) executes the SAME laws inside real Chrome against the bundled harness — `e2e-desk-journey.png`.
3. **Work-order proof:** the E2E check "a missing journal entry FAILS the trail — 'every operator action must be logged'" is green, i.e. the system DETECTS an unlogged action rather than assuming it.

## 5. What is assumed vs. enforced (honest split, R-26)

- **Assumed (operator reality, not code):** that the desk actually journals every real-world action; that ALVEENA/DEPUTY map to real people (deputy identity is a sample, R-27); that timestamps reflect real wall-clock time at entry.
- **Enforced (machine):** schema legality, append-only monotonicity, trail completeness per booking, every window/ladder/capacity/consent law above.
- Nothing here moves money (R-08); nothing claims world reconciliation (R-26 tier iii).
