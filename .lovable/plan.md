# Clearing desk model: two tracks, client schedule, studio funds transfer

Two separate money flows, kept apart everywhere on the site and in the desk code.

- **Client payment schedule** (what the client clears to the desk): 25% at booking, cumulative 70% at T-14, final 30% before first call time. This is already live and stays as it is.
- **Studio funds transfer** (what the desk releases to the studio): the T-14 advance, then the ingest and sign-off releases, set by the studio's track.

## Client side

```text
Client clears        Desk holds   Platform fee                 Studio drawn
Booking   25%        25%          custody, 0 earned            0%
T-14      70% cum.   70%          locks, earned                advance per track
Call time 100%       100%
```

- Cooling-off, 0–48h: the 25% is fully refundable.
- 48h to T-14: 50% of the 25% is refundable and 50% is retained.
- From T-14: the fee is earned. On cancellation it carries a transferable credit value.

## Two commercial tracks

| Track | Studio | Desk | T-14 advance | Ingest (48h from wrap, on checksum) | Final sign-off |
|---|---|---|---|---|---|
| Full-Service | 75% | 25% | up to 45% | 20% | 10% |
| Production-Only | 60% | 40% | up to 39% | 21% (all liquid by wrap + 48h) | none |

- Advance cap = 70% cleared minus the track's desk take (45% or 30%, then limited to 39% on Production-Only).
- **Missed delivery on Full-Service** is an internal breach state, not a track. The studio forfeits the final 10% and payout stops at 65%. That 10% funds the rescue bench. It is also the editor penalty cap. There is no chargeback and no separate invoice.
- Strike 1 is forgiven and the studio keeps 65%. Strike 2 reclassifies the studio to `RESTRICTED_TO_PRODUCTION_ONLY`, so later bookings run 60/40 from day one.

## Pre-call default (by track)

The client forfeits cleared capital, capped at 70%. Anything above 70% goes back to the client.

- Full-Service: desk 25%, studio 45%.
- Production-Only: desk 40%, studio 30%.

## Other rules

- Price floors: a direct discount is capped at 25% on full-service and 40% on shoot-only.
- Post-T-14 cancellation: the studio asserts itemized hard liabilities and is paid for them in cash. The rest becomes Family Credit, valid 24 months and transferable across immediate family.
- Pre-shoot reassignment to an equivalent studio before T-14, with capital staying on the platform.
- Crew wages are ring-fenced on the desk ledger and paid directly after wrap and call-sheet sign-off.
- The walkaway valve applies if the T-14 top-up fails or the client alters scope.

## What changes

1. **Join page**: two tracks presented side by side as strategic choices. Full-Service: late delivery costs at most 10%, and the rescue bench protects the studio's reviews. Production-Only: capacity and a shield against difficult clients. Shoot, hand over the cards, collect everything within 48h of wrap, and the desk handles revisions. Also on the page: counterparty protections, crew wage clearing, the advance up to 45% at T-14 with its verification (call sheet, crew roster, equipment), the walkaway valve, the price-floor scripts, and the gear pool and prestige track. Nothing refers to signing up for a breach state.
2. **Client terms**: the desk as principal counterparty that novates contracts and settles on its own authority. Fee custody until T-14. "No crew steps on set on credit." The 70% damages cap with the excess refunded. Sunk-cost assertion followed by Family Credit. Reassignment. Delivery guaranteed by the rescue bench. The cancellation ladder and liability cap keep their meaning.
3. **Vendor terms**: the two tracks, the performance covenant once the advance is drawn, replacement at the studio's cost, the 48h ingest and checksum rule, the 10% delivery forfeit and strikes, crew wage clearing, and gear-pool participation.
4. **Trust and pricing**: the same client-side wording. Studio economics appear only on the join page and in the vendor terms.
5. **Desk logic**: record-only throughout. The desk dictates, and nothing moves money on its own.

## Wording rules kept

- Central counterparty language is adopted. "Escrow" stays banned in active files, so the contrast is written as "a holding agent that freezes funds in a dispute".
- The legal role line "Managed Marketplace Administrator and Authorized Collection Agent" stays next to the principal description.
- Existing meaning is kept: vendor payouts are gated on vault ingest and edit approval (these become the ingest and sign-off releases), and Alveena's association office stays separate from network accreditation.

## Technical notes

- `src/config/deskConfig.ts`: `COMMERCIAL_TRACKS = { FULL_SERVICE: { studio 75, desk 25, releases [45, 20, 10] }, PRODUCTION_ONLY: { studio 60, desk 40, releases [39, 21, 0] } }`, `COOLING_OFF_HOURS = 48`, `PRE_T14_FEE_REFUND_SHARE = 0.5`, `INGEST_WINDOW_HOURS = 48`, `DEFAULT_CAP_PERCENT = 70`, `FAMILY_CREDIT_MONTHS = 24`, `FLOOR_FULL_SERVICE = 25`, `FLOOR_SHOOT_ONLY = 40`. `EDITOR_PENALTY_CAP` is derived from the Full-Service final release, not set on its own.
- `src/lib/desk/ledger.ts`: add kinds `BOOKING_CUSTODY`, `FEE_EARNED_AT_T14`, `MOBILIZATION_ADVANCE`, `CREW_WAGE_RINGFENCE`, `CREW_WAGE_RELEASE`, `DEFAULT_SETTLEMENT`, `SUNK_COST_ASSERTION`, `SLA_BREACH_FORFEIT`, `STUDIO_STRIKE`, `TRACK_RESTRICTED`.
- `src/lib/desk/payouts.ts`: track-aware gates (T14_ADVANCE, INGEST within 48h on checksum, FINAL_SIGNOFF), with an advance ≤ cleared − desk take invariant.
- `src/lib/desk/cancellation.ts`: `settlePreCallDefault(track, clearedPercent)` returns desk, studio and client refund amounts. Cooling-off and pre-T-14 refunds read from custody, and the post-T-14 path runs assertion then credit.
- New `src/lib/desk/studioDiscipline.ts`: `recordSlaBreach()` forfeits 10% and adds a strike. The second strike sets `RESTRICTED_TO_PRODUCTION_ONLY`.
- Pages: `JoinGuild.tsx`, `Terms.tsx`, `VendorTerms.tsx`, `Trust.tsx`, `Pricing.tsx`. Replace any "24h" ingest wording with 48h.
- Verify: new `scripts/verify/wave5-clearing.ts` checks track sums, release sums, the advance invariant, that booking is recorded as custody until T-14, defaults for both tracks at 70%, 85% and 100% cleared (25/45 and 40/30, excess refunded), the breach forfeit, strike 1 forgiven and strike 2 restricting, and credit expiry. Also run `validate-landings`, `verify:all`, typecheck, build, and a browser pass over `/join`, `/terms`, `/vendor-terms`, `/trust` at phone and desktop sizes.
- Add these tasks to `roadmap.md` once building starts.
