/**
 * Desk configuration — blocked-input consumption points (Ruling R-15 + A-1).
 *
 * Wave-1/2 rows were 'Blocked – desk input'. Per R-15 they were NOT build
 * blockers: each got a placeholder-safe consumption point.
 *
 * R-27 (Wave-4, 2026-09-18): the desk-input SLOTS below are now SAMPLE-FILLED
 * for end-to-end validation. Constraint of law: (1) spec-pinned values were
 * NOT touched (deposit 25/70 pins, 2h SLA, §1.4 cancellation law); (2) every
 * fill is registered in docs/traceability/wave-4/sample-fills.md; (3) fills
 * touch config/data slots only, zero logic change; (4) no sample is presented
 * as desk-confirmed reality — the desk overwrites any sample with ZERO code
 * change. Surfaces keep importing from this module only (DESK-008: "no
 * hardcode anywhere").
 */

/**
 * OPS-001: segregated collection account account reference. Spec §1 ("Banking"): 100% of
 * client payment flows through the network into a dedicated segregated
 * account. SAMPLE per R-27 — desk overwrites with the real account ref, zero
 * code change.
 */
export const COLLECTION_ACCOUNT = {
  /** SAMPLE (R-27) — real segregated account reference is desk-filled post hoc. */
  ref: 'HBL-0142-PKR-ALVS-COLLECT-01',
  note: 'Segregated protected milestone payments account (Spec §1 Banking). SAMPLE per R-27 (Wave-4); not desk-confirmed.',
} as const;

/**
 * DESK-007: deputy identity for the continuity kit. Spec §3.2 ("Deputy
 * (designated)"): may send pre-approved quotes from rate sheets and log shift
 * completions; payouts and acceptance decisions stay with Alveena.
 * SAMPLE per R-27 — desk overwrites with the designated deputy's real name.
 */
export const DESK_DEPUTY = {
  /** SAMPLE (R-27) — designated deputy identity is desk-filled post hoc. */
  name: 'Hira Riaz',
  authority: 'Pre-approved quotes from rate sheets + shift completion logging only (Spec §3.2). Payouts and acceptance decisions stay with Alveena.',
  /** Required kit statement (DESK-007 verification column). */
  compensationNote: 'The named deputy is NOT a guarantee of compensation.',
} as const;

/**
 * DESK-008: booking-fee matrix percentages. Spec §1.5: "Booking fee: tiered
 * percentage scaling with insurance/guarantee coverage level. Matrix structure
 * locked." SAMPLE per R-27 — tiered 5/8/12% rising with coverage level.
 * MATCH-014 consumes this via `bookingFeeDisplay`.
 */
export interface BookingFeeTier {
  readonly level: string;
  /** SAMPLE values (R-27); desk overwrites per coverage pricing decision. */
  readonly percent: number | null;
}

export const BOOKING_FEE_MATRIX: readonly BookingFeeTier[] = Object.freeze([
  { level: 'COVERAGE_LEVEL_1', percent: 5 },
  { level: 'COVERAGE_LEVEL_2', percent: 8 },
  { level: 'COVERAGE_LEVEL_3', percent: 12 },
]);

/**
 * Placeholder-safe consumption point for the booking-fee percent.
 * Returns the desk-confirmed wording while DESK-008 is unfilled.
 */
export function bookingFeeDisplay(percent: number | null): string {
  if (percent === null || percent === undefined) {
    return 'Confirmed by the desk with your quote';
  }
  return `Booking fee: ${percent}% (coverage level)`;
}

/**
 * Spec §4.3 ("Published SLA"): 2h response within business hours on matcher
 * submissions; deputy keeps it alive when Alveena is unreachable.
 * The 2h window is SPEC-PINNED (untouched by R-27). The business-hours span
 * is desk-adjustable — defaults below are placeholder-safe, expressed as
 * minutes-of-day on the desk clock.
 */
export const SLA_RESPONSE_WINDOW_HOURS = 2;

export interface BusinessHours {
  /** Minutes-of-day the SLA clock runs (inclusive open). */
  readonly openMinute: number;
  /** Minutes-of-day the SLA clock stops (exclusive close). */
  readonly closeMinute: number;
}

export const DESK_BUSINESS_HOURS: BusinessHours = {
  openMinute: 10 * 60, // 10:00 desk clock — desk-adjustable placeholder
  closeMinute: 19 * 60, // 19:00 desk clock — desk-adjustable placeholder
};

// ---------------------------------------------------------------------------
// Wave-2 blocked-input consumption points (R-15; sample-filled per R-27)
// ---------------------------------------------------------------------------

/**
 * LOYAL-004: referral credit amount. Spec §1.7.5: "referral rewards =
 * transferable credit, desk-discretionary issuance". SAMPLE per R-27:
 * PKR 5,000 default suggestion — credits still enter the system ONLY as
 * desk-dictated CREDIT_ISSUED ledger entries (LOYAL-001); no hardcode
 * anywhere else.
 */
export const REFERRAL_CREDIT_PKR: number | null = 5000;

/** Consumption point for the desk-discretionary referral-credit default. */
export function referralCreditAmountPkr(): number | null {
  return REFERRAL_CREDIT_PKR;
}

/** Placeholder-safe display while LOYAL-004 is unfilled. */
export function referralCreditDisplay(pkr: number | null): string {
  if (pkr === null || pkr === undefined) {
    return 'Referral credit: set by the desk after the referred project resolves (§1.7.5)';
  }
  return `Referral credit: PKR ${pkr.toLocaleString('en-PK')}`;
}

/**
 * PW-002: default sliding-scale factors for the §A2.2 conditional
 * supplier-securitizing deposit. Floor/ceiling are SPEC-PINNED (25%–70% —
 * NOT configurable, untouched by R-27). Only per-basis DEFAULT suggestions
 * are desk input. SAMPLE per R-27: PEAK_MONTH suggests 40% (above the 25%
 * floor for peak demand, mid-range of the pinned band). Defaults are
 * suggestions, never auto-applied (R-08).
 */
export const DEPOSIT_TARGET_FLOOR_PERCENT = 25; // §A2.2 spec-pinned
export const DEPOSIT_TARGET_CEILING_PERCENT = 70; // §A2.2 spec-pinned

export interface DepositSlidingFactor {
  /** Desk-named demand basis recorded on the notice (§A2.2), e.g. 'PEAK_MONTH'. */
  readonly basis: string;
  /** SAMPLE default (R-27); desk overwrites per demand-basis decision. */
  readonly defaultPercent: number | null;
}

export const DEPOSIT_SLIDING_FACTORS: readonly DepositSlidingFactor[] = Object.freeze([
  { basis: 'PEAK_MONTH', defaultPercent: 40 },
]);

/** Default suggested target for a basis — `null` while desk input is pending. */
export function suggestedDepositTargetPercent(basis: string): number | null {
  return DEPOSIT_SLIDING_FACTORS.find((f) => f.basis === basis)?.defaultPercent ?? null;
}

/**
 * TN-006: talent deployment rate-card structure. Per-city/tier day-rate
 * floors extending the §1.5 association-minimum structure. Floors are
 * MINIMUM UNDERWRITING RATES (§A3.2; R-18) — floors, not quotes. SAMPLE per
 * R-27: rows only for cities with an association set (R-18 consistency — a
 * card floor may never undercut its association minimum), three desk tiers.
 */
export interface TalentRateCardEntry {
  /** City the floor underwrites (§1.5 association-city semantics). */
  readonly city: string;
  /** Desk tier the floor applies to (§1.6 taxonomy — desk-side code). */
  readonly tier: string;
  /** Minimum underwriting day-rate floor in PKR. */
  readonly floorDayRatePkr: number;
}

export const TALENT_RATE_CARD: readonly TalentRateCardEntry[] = Object.freeze([
  // Sialkot — association minimum 35,000 (sample set asva-sialkot)
  { city: 'Sialkot', tier: 'CORE', floorDayRatePkr: 35000 },
  { city: 'Sialkot', tier: 'SENIOR', floorDayRatePkr: 50000 },
  { city: 'Sialkot', tier: 'PRINCIPAL', floorDayRatePkr: 75000 },
  // Lahore — desk-set floor 50,000
  { city: 'Lahore', tier: 'CORE', floorDayRatePkr: 50000 },
  { city: 'Lahore', tier: 'SENIOR', floorDayRatePkr: 65000 },
  { city: 'Lahore', tier: 'PRINCIPAL', floorDayRatePkr: 90000 },
  // Islamabad / Rawalpindi — desk-set floor 45,000
  { city: 'Islamabad', tier: 'CORE', floorDayRatePkr: 45000 },
  { city: 'Islamabad', tier: 'SENIOR', floorDayRatePkr: 60000 },
  { city: 'Islamabad', tier: 'PRINCIPAL', floorDayRatePkr: 85000 },
  { city: 'Rawalpindi', tier: 'CORE', floorDayRatePkr: 45000 },
  { city: 'Rawalpindi', tier: 'SENIOR', floorDayRatePkr: 60000 },
  { city: 'Rawalpindi', tier: 'PRINCIPAL', floorDayRatePkr: 85000 },
]);

/** Floor lookup — `undefined` while the desk has not filled the card. */
export function rateCardFloorFor(city: string, tier: string): TalentRateCardEntry | undefined {
  const needle = city.trim().toLowerCase();
  return TALENT_RATE_CARD.find((r) => r.city.toLowerCase() === needle && r.tier === tier);
}

/**
 * TN-003: TVC thresholds and rubric weights, per association (§A1.1). The 4
 * domains are FIXED — operator-declared. SAMPLE pass scores per R-27
 * (operator's underwriting judgment, desk-overwritable): metadata 80,
 * dual-slot redundancy 85 (the irrecoverable-loss domain is graded
 * strictest), raw turnaround 75, proxy speed 70. Weights stay equal by
 * default (declared rubric structure, not a desk number); the config is
 * injectable so a franchise association overrides with zero code change.
 */
export const TVC_DOMAIN_IDS = [
  'FILE_METADATA',
  'DUAL_SLOT_REDUNDANCY',
  'RAW_TURNAROUND',
  'PROXY_SPEED',
] as const;
export type TvcDomainId = (typeof TVC_DOMAIN_IDS)[number];

export interface TvcAssociationConfig {
  readonly domain: TvcDomainId;
  /** SAMPLE pass score (R-27); desk overwrites per underwriting judgment. */
  readonly passScore: number | null;
  /** Rubric weight for the composite score (positive integer). */
  readonly weight: number;
}

export const TVC_ASSOCIATION_CONFIG: readonly TvcAssociationConfig[] = Object.freeze([
  { domain: 'FILE_METADATA', passScore: 80, weight: 1 },
  { domain: 'DUAL_SLOT_REDUNDANCY', passScore: 85, weight: 1 },
  { domain: 'RAW_TURNAROUND', passScore: 75, weight: 1 },
  { domain: 'PROXY_SPEED', passScore: 70, weight: 1 },
]);

/** Config entry for a domain — always present (the 4 domains are fixed). */
export function tvcConfigFor(domain: TvcDomainId): TvcAssociationConfig {
  const hit = TVC_ASSOCIATION_CONFIG.find((c) => c.domain === domain);
  if (!hit) throw new Error(`[desk-config] no TVC config for domain: ${domain}`);
  return hit;
}

// ---------------------------------------------------------------------------
// Clearing desk model (approved 2026-09-24)
// Client payment schedule and studio funds transfer are separate flows.
// ---------------------------------------------------------------------------

export type CommercialTrackId = 'FULL_SERVICE' | 'PRODUCTION_ONLY';

export interface CommercialTrack {
  readonly id: CommercialTrackId;
  readonly label: string;
  /** Studio share of gross contract value, percent. */
  readonly studioPercent: number;
  /** Desk share of gross contract value, percent. */
  readonly deskPercent: number;
  /** Studio releases as percent of gross: [T-14 advance, day-shift, final sign-off]. */
  readonly releases: readonly [number, number, number];
}

export const COMMERCIAL_TRACKS: Readonly<Record<CommercialTrackId, CommercialTrack>> = Object.freeze({
  FULL_SERVICE: { id: 'FULL_SERVICE', label: 'Full-Service', studioPercent: 75, deskPercent: 25, releases: [45, 20, 10] },
  PRODUCTION_ONLY: { id: 'PRODUCTION_ONLY', label: 'Production-Only', studioPercent: 60, deskPercent: 40, releases: [40, 20, 0] },
});

/** Client-side schedule. */
export const BOOKING_PERCENT = 25;
export const COOLING_OFF_HOURS = 48;
export const PRE_T14_FEE_REFUND_SHARE = 0.5;
/** Cleared at T-14: decides whether the studio keeps the date. */
export const CALENDAR_BAR_PERCENT = 70;
/** Cleared share that releases raw files to the client. */
export const RAW_RELEASE_PERCENT = 90;
/** Cleared share that starts post-production. */
export const POST_PRODUCTION_PERCENT = 100;

/** Studio-side timings. */
export const DAY_SHIFT_RELEASE_HOURS = 48;
export const SUBSTITUTE_NOTICE_HOURS = 72;
export const FAMILY_CREDIT_MONTHS = 24;

/** Membership. SAMPLE values — desk overwrites. */
export const VERIFICATION_BOND_PKR = 25000;
export const MEMBERSHIP_FEE_PKR = 36000;
/** Share of the annual fee credited back per completed booking. SAMPLE. */
export const MEMBERSHIP_CREDIT_PER_BOOKING_PKR = 6000;

/** A studio's maximum loss on a missed Full-Service delivery: the final release. */
export const EDITOR_PENALTY_CAP_PERCENT = COMMERCIAL_TRACKS.FULL_SERVICE.releases[2];
