# Clearing desk model: two tracks, client schedule, studio funds transfer

Two separate money flows, kept apart everywhere on the site and in the desk code.

- **Client payment schedule** (what the client clears to the desk): 25% at booking, cumulative 70% at T-14, and the final 30% requested before the first shooting day.
- **Studio funds transfer** (what the desk releases to the studio): the T-14 advance, then the day-shift and later releases, set by the studio's track.

## Client side

```text
Client clears        Platform fee          What it decides
Booking   25%        custody, 0 earned     date reserved
T-14      70% cum.   locks, earned         studio keeps the date or drops it from its calendar
Day 1     aim 100%   -                     case by case, a family may settle in cash at wrap
90%                  -                     raw files released to the client
100%                 -                     post-production starts
```

- Cooling-off, 0–48h: the 25% is fully refundable.
- 48h to T-14: 50% of the 25% is refundable and 50% is retained.
- From T-14: the fee is earned. On cancellation it carries a transferable credit value.
- The 70% bar at T-14 decides whether the studio team keeps the event on its calendar.
- The final 30%: families are asked to clear 100% before the first shooting day. On a case-by-case basis the desk accepts a commitment to pay in cash at wrap. The liaison is alerted that the family may settle in cash. The desk does not pursue the balance. It stops the deliverables: raw files are released at 90% and editing starts only at 100%.

## Two commercial tracks


| Track           | Studio | Desk | T-14 advance | Day-shift release (within 48h of wrap) | Final sign-off |
| --------------- | ------ | ---- | ------------ | -------------------------------------- | -------------- |
| Full-Service    | 75%    | 25%  | up to 45%    | 20%                                    | 10%            |
| Production-Only | 60%    | 40%  | up to 39%    | 21% (all liquid within 48h)            | none           |


- **Card handover**: the liaison backs up the cards on site into network storage. Studios and freelancers get the files back within 48 hours.
- **Day-shift pay**: released after the first backup and within 48 hours of wrap. That window lets the desk run basic quality checks and flag unusual or fraudulent shooters before money moves.
- Advance cap = 70% cleared minus the track's desk take (45% or 30%, then limited to 40% on Production-Only).
- **Missed delivery on Full-Service** is an internal breach state, not a track. The studio forfeits the final 10% and payout stops at 65%. That 10% funds the rescue bench. It is also the editor penalty cap.
- Strike 1 is forgiven. Strike 2 moves the studio's own bookings to 60/40, with post-production open to other firms. The studio can still volunteer for post-production on any booking, like any post firm bidding for that stake. On-time delivery there restores its right to claim Full-Service on its own bookings.

## If the client falls short

- Below 70% at T-14: the studio drops the date from its calendar (walkaway), and cancellation rules apply to the money already paid.
- Between 70% and 100% on the shoot days: the crew shoots. Nobody chases the family. Deliverables follow the payment: raw files at 90%, editing at 100%.
- The track split applies to what has been cleared: Full-Service desk 25% / studio 45% of the 70%, Production-Only desk 40% / studio 30%.

## Studio membership

- **Gear protection**: network cover for bodies, lenses and lighting, drawn from the gear-pool floater policy and marked illustrative for the cohort pitch.
- **Refundable verification bond**: paid at registration, credited back to the payout ledger after the first qualifying booking is delivered.
- **Membership fee**: annual. Each booking credits part of it back, so active studios pay nothing net.
- The intake form adds: studio name, lead DP, primary camera systems, portfolio link, and WhatsApp. Review within 48 hours, with no exclusivity.
- **Second-shooter income**: B-cam and operator dispatches for other network studios, paid within 48 hours of wrap.

## Other rules

- Base-rate scripts: join-page talking points that help studios raise their direct base rate to their platform price. A direct discount beyond 25% (full-service) or 40% (shoot-only) earns less than a platform booking. These are persuasion copy, not enforced rules.
- Post-T-14 cancellation: the studio asserts itemized hard liabilities and is paid for them in cash. The rest becomes Family Credit, valid 24 months and transferable across immediate family.
- Pre-shoot reassignment to an equivalent studio before T-14, with capital staying on the platform.
- Crew wages are ring-fenced and paid directly after the first backup. Crew do not take private cash tips or side deals on set.
- On-site liaison on every booking. The liaison runs the timeline and family requests, handles overtime and schedule changes, and receives any cash the family pays at wrap.
- Substitutes: the liaison must be notified 72 hours ahead so an approved substitute can be arranged without holding the advance.
- The name stays **Photo Studio Network**. The uploaded copy's guild name, "platform.pk" URLs and Karachi claims are not used. City mentions follow the roster.

## What changes

1. **Join page**: the uploaded copy's structure. Hero ("paid two weeks before your first shoot day, gear protected, open dates filled"), a three-item trust bar, then six advantages: gear protection, the T-14 advance, the two tracks side by side, membership that pays for itself, qualified local inquiries, and second-shooter income. After those come crew wage clearing, the price-floor scripts, the walkaway, the gear pool and prestige track, and the extended intake form. Nothing refers to a breach state as a choice.
2. **Client terms and booking copy**: the desk as principal counterparty. Fee custody until T-14. The 70% calendar bar. Clearing 100% before day 1 is the request, and cash at wrap to the liaison is accepted case by case. Deliverables are gated at 90% for raw files and 100% for editing. The on-site liaison, the on-site card backup, sunk-cost assertion followed by Family Credit, reassignment, and delivery guaranteed by the rescue bench. The cancellation ladder and liability cap keep their meaning.
3. **Vendor terms**: written as a mutual covenant. The liaison's role on set, the verified roster with the 72h substitute notice, on-site card backup with files back within 48h, day-shift pay after the first backup with quality checks, the two tracks, the performance covenant, the 10% delivery forfeit and strikes, crew wage clearing with no side deals, the bond and membership fee, and gear protection.
4. **Trust and pricing**: the same client-side wording. Studio economics appear only on the join page and in the vendor terms.
5. **Desk logic**: record-only throughout. The desk dictates, and nothing moves money on its own.

## Wording rules kept

- The desk is described as a clearinghouse. It steps in between client and studio, becoming the counterparty to each: it collects from the client, owes the studio, and guarantees performance and settlement on both sides. The copy says what the desk does and does not compare it to other models.
- The legal role line "Managed Marketplace Administrator and Authorized Collection Agent" stays next to the principal description.
- Existing meaning is kept: vendor payouts are gated on vault ingest and edit approval (these become the ingest and sign-off releases), and Alveena's association office stays separate from network accreditation.

## Technical notes

- `src/config/deskConfig.ts`: `COMMERCIAL_TRACKS = { FULL_SERVICE: { studio 75, desk 25, releases [45, 20, 10] }, PRODUCTION_ONLY: { studio 60, desk 40, releases [40, 20, 0] } }`, `COOLING_OFF_HOURS = 48`, `PRE_T14_FEE_REFUND_SHARE = 0.5`, `CALENDAR_BAR_PERCENT = 70`, `RAW_RELEASE_PERCENT = 90`, `POST_PRODUCTION_PERCENT = 100`, `DAY_SHIFT_RELEASE_HOURS = 48`, `SUBSTITUTE_NOTICE_HOURS = 72`, `FAMILY_CREDIT_MONTHS = 24`, and `VERIFICATION_BOND_PKR` and `MEMBERSHIP_FEE_PKR` (sample values). `EDITOR_PENALTY_CAP` is derived from the Full-Service final release.
- `src/lib/desk/ledger.ts`: add kinds `BOOKING_CUSTODY`, `FEE_EARNED_AT_T14`, `MOBILIZATION_ADVANCE`, `CARD_BACKUP_RECORDED`, `QC_FLAG`, `CREW_WAGE_RINGFENCE`, `CREW_WAGE_RELEASE`, `CASH_AT_WRAP_COMMITMENT`, `CASH_RECEIVED_BY_LIAISON`, `SUNK_COST_ASSERTION`, `SLA_BREACH_FORFEIT`, `STUDIO_STRIKE`, `TRACK_RESTRICTED`, `BOND_RECEIVED`, `BOND_CREDITED`, `MEMBERSHIP_CREDIT`.
- `src/lib/desk/payouts.ts`: track-aware gates (T14_ADVANCE, DAY_SHIFT after `CARD_BACKUP_RECORDED` within 48h and blocked by an open `QC_FLAG`, FINAL_SIGNOFF), with an advance ≤ cleared − desk take invariant.
- New `src/lib/desk/deliverableGate.ts`: `deliverableAccess(clearedPercent)` returns none, raw files (≥90) or edit (100).
- `src/lib/desk/cancellation.ts`: `calendarDecisionAtT14(clearedPercent)` returns keep or drop. Cooling-off and pre-T-14 refunds read from custody, and the post-T-14 path runs assertion then credit.
- New `src/lib/desk/studioDiscipline.ts`: `recordSlaBreach()` forfeits 10% and adds a strike. The second strike sets `POST_PRODUCTION_OPEN`: the studio's own bookings default to 60/40 and it may volunteer for post-production like any post firm. `recordOnTimeDelivery()` on volunteered post work restores `FULL_SERVICE_ELIGIBLE`. The base-rate scripts are page copy only, with no config constants.
- Pages: `JoinGuild.tsx` (new sections plus extended intake fields in `src/lib/talent/gateway.ts` and `buildGuildBrief`), `Terms.tsx`, `VendorTerms.tsx`, `Trust.tsx`, `Pricing.tsx`, `Match.tsx`.
- Verify: new `scripts/verify/wave5-clearing.ts` checks track sums, release sums, the advance invariant, custody until T-14, the calendar decision at 69 and 70, deliverable access at 89, 90 and 100, that day-shift pay is blocked before backup and by a QC flag, the breach forfeit, the strikes, the bond credit and credit expiry. Also run `validate-landings`, `verify:all`, typecheck, build, and a browser pass over `/join`, `/terms`, `/vendor-terms`, `/trust` at phone and desktop sizes.
- Add these tasks to `roadmap.md` once building starts.