# Clearing desk model: client schedule, studio funds transfer, tiers

Two separate money flows, kept apart everywhere on the site and in the desk code.

- **Client payment schedule** (what the client pays the desk): 25% at booking, cumulative 70% at T-14, final 30% before first call time on shoot day. This is already live and stays as it is.
- **Studio funds transfer** (what the desk releases to the studio): mobilization advance at T-14, then ingest and sign-off releases, set by the studio's tier.

The spec's figures were lost in the paste both times. The ones below come from the tier table and from the rules already live on the site. Figures marked (confirm) are my best reading, and the plan keeps each one in a single config value.

## Figures

```text
Client clears            Desk holds   Platform fee   Studio can draw
Booking     25%          25%          25% earned     0%
T-14        70% cum.     70%          25% locked     45% advance (70 - 25)
Call time   100%         100%
```

| Tier | Studio | Desk | Studio releases |
|---|---|---|---|
| 1 Sovereign | 75% | 25% | up to 45% at T-14, 20% at ingest, 10% at final sign-off |
| 2 Slipped Delivery | 65% | 35% | up to 45% at T-14, 20% at ingest, 0% at delivery (the 10% funds the rescue bench) |
| 3 Shoot & Drop | 60% | 40% | up to 39% at T-14, 21% at ingest, all liquid by wrap + 48h |

- Cooling-off: full refund within 48h. Before T-14: 50% of the 25% fee is refundable (live rule).
- Pre-call default: the client forfeits what they have cleared, capped at 70%. The desk keeps 25% and the studio gets 45% as walkaway cash. Anything paid above 70% goes back to the client.
- Ingest release: within 24h of wrap, once checksums verify (confirm).
- Price floors: a full-service direct discount is capped at 25% (the studio's net matches a platform booking). A shoot-only direct discount is capped at 40%.
- Editor penalty cap: shown as the desk-set figure until you give one (confirm).
- Family Credit: 24 months, transferable across immediate family.

## What changes

1. **Join page** (the studio pitch). New sections: counterparty insulation (client, crew, editor), the three tiers with the release table, the mobilization advance and its verification (call sheet, crew roster, equipment), crew wages paid by the desk from ring-fenced funds, the walkaway valve, price-floor maths with the negotiation scripts, and the PITA-client use of Shoot & Drop.
2. **Client terms**. The desk is presented as central counterparty and principal. New or reworded sections: the call-time cliff ("no crew on set on credit"), the 70% damages cap and refund of the excess, the post-T-14 sunk-cost assertion followed by Family Credit, pre-shoot reassignment to an equivalent studio, and the delivery guarantee through the rescue bench. The existing cancellation ladder and liability cap keep their meaning.
3. **Vendor terms**. Tier rules, the performance covenant that attaches once the advance is drawn, replacement at the studio's cost, strikes (the first is forgiven, a repeat means reclassification to Tier 3), the direct-crew wage clearing, and gear-pool participation.
4. **Trust and pricing pages**. The same two-flow wording. The client sees the guarantee tier price, and the studio side is described on the join page only.
5. **New section: network services**. Gear pool with instant loaners and the floater cover, plus the prestige track (the network directs, studios work as DPs at set day rates). It lives on the join page and is linked from the vendor terms.
6. **Desk logic**. Tier type and per-tier release schedule. The advance is computed as cleared minus fee and can never exceed desk holdings. Ring-fenced crew wage ledger entries, strike count and reclassification, a default-settlement function applying the 70% cap, and the Family Credit expiry. All of it stays record-only. The desk dictates, and nothing moves money on its own.

## Wording rules kept

- The central counterparty language is adopted. "Escrow" stays banned, so the contrast is written as "a holding agent that freezes funds in a dispute".
- The legal role line "Managed Marketplace Administrator and Authorized Collection Agent" stays in the terms, alongside the principal and counterparty description.
- The existing meaning is kept: the 25% is earned operating revenue, vendor payouts are gated on vault ingest and edit approval (these become the ingest and sign-off releases), and Alveena's association office stays separate from network accreditation.
- Plain declarative voice. No slogans, no theatrical terms.

## Technical notes

- `src/config/deskConfig.ts`: `STUDIO_TIERS` (take %, release schedule), `DEFAULT_CAP_PERCENT = 70`, `COOLING_OFF_HOURS = 48`, `INGEST_RELEASE_HOURS`, `EDITOR_PENALTY_CAP`, `FAMILY_CREDIT_MONTHS = 24`, `FLOOR_FULL_SERVICE = 25`, `FLOOR_SHOOT_ONLY = 40`. Pages import from here.
- `src/lib/desk/payouts.ts`: tier-aware release gates (T14_ADVANCE, INGEST, FINAL_SIGNOFF), with an advance ≤ cleared − fee invariant.
- `src/lib/desk/ledger.ts`: add kinds `MOBILIZATION_ADVANCE`, `CREW_WAGE_RINGFENCE`, `CREW_WAGE_RELEASE`, `DEFAULT_SETTLEMENT`, `SUNK_COST_ASSERTION`, `STUDIO_STRIKE`, `TIER_RECLASSIFIED`.
- `src/lib/desk/cancellation.ts`: `settlePreCallDefault(cleared)` returns desk, studio and client refund amounts; post-T-14 assertion then credit.
- New `src/lib/desk/studioTiers.ts`: strike count and reclassification.
- Pages: `JoinGuild.tsx`, `Terms.tsx`, `VendorTerms.tsx`, `Trust.tsx`, `Pricing.tsx`.
- Verify: new `scripts/verify/wave5-clearing.ts` checks tier sums (75/65/60), release sums per tier, the advance invariant, the default split at 70/85/100% cleared, and the credit expiry. Also run `validate-landings` (banned terms), `verify:all`, typecheck, build, and a browser pass over `/join`, `/terms`, `/vendor-terms`, `/trust` at phone and desktop sizes.
