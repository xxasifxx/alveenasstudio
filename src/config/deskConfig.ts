/**
 * Desk configuration — blocked-input consumption points (Ruling R-15 + A-1).
 *
 * Three Wave-1 rows are 'Blocked – desk input'. Per R-15 they are NOT build
 * blockers: each gets a placeholder-safe consumption point. Values are
 * deferred, never guessed. Nothing here may be hardcoded at consumption
 * sites — surfaces import from this module (DESK-008 verification: "no
 * hardcode anywhere").
 */

/**
 * OPS-001 (Blocked – desk input): segregated escrow account reference.
 * Spec §1 ("Banking"): 100% of client payment flows through the network into
 * a dedicated segregated account (in formation). The ledger references this
 * account slot (W1 doc OPS-001: "Ledger references the account slot; build
 * proceeds on placeholder; real account wired and first test deposit
 * reconciles post hoc with zero build impact").
 */
export const ESCROW_ACCOUNT = {
  /** Placeholder ref — desk fills the real segregated account reference. */
  ref: 'PENDING-DESK-FILL',
  note: 'Segregated escrow account (Spec §1 Banking). Placeholder per OPS-001 / R-15.',
} as const;

/**
 * DESK-007 (Blocked – desk input): deputy identity for the continuity kit.
 * Spec §3.2 ("Deputy (designated)"): may send pre-approved quotes from rate
 * sheets and log shift completions; payouts and acceptance decisions stay
 * with Alveena. W1 verification: "Named deputy present in kit; kit states
 * deputy is NOT a guarantee of compensation."
 */
export const DESK_DEPUTY = {
  /** Placeholder name — desk fills the designated deputy's identity. */
  name: 'PENDING-DESK-FILL',
  authority: 'Pre-approved quotes from rate sheets + shift completion logging only (Spec §3.2). Payouts and acceptance decisions stay with Alveena.',
  /** Required kit statement (DESK-007 verification column). */
  compensationNote: 'The named deputy is NOT a guarantee of compensation.',
} as const;

/**
 * DESK-008 (Blocked – desk input): booking-fee matrix percentages.
 * Spec §1.5: "Booking fee: tiered percentage scaling with insurance/guarantee
 * coverage level. Matrix structure locked; numbers desk-filled later."
 * Tier labels below are neutral placeholders — the locked structure is
 * "coverage level → percent"; only the desk fills the numbers (values are
 * `null`, never guessed, per R-15/A-1). MATCH-014 consumes this via
 * `bookingFeeDisplay`.
 */
export interface BookingFeeTier {
  readonly level: string;
  /** Desk-filled later; `null` until then (never guessed). */
  readonly percent: number | null;
}

export const BOOKING_FEE_MATRIX: readonly BookingFeeTier[] = Object.freeze([
  { level: 'COVERAGE_LEVEL_1', percent: null },
  { level: 'COVERAGE_LEVEL_2', percent: null },
  { level: 'COVERAGE_LEVEL_3', percent: null },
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
 * The 2h window is spec-pinned. The business-hours span is desk-adjustable
 * (Spec §7 "desk-filled later: structure locked, numbers pending") — defaults
 * below are placeholder-safe, expressed as minutes-of-day on the desk clock.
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
// Wave-2 blocked-input consumption points (R-15)
// ---------------------------------------------------------------------------

/**
 * LOYAL-004 (Blocked – desk input): referral credit amount.
 * Spec §1.7.5: "referral rewards = transferable credit, desk-discretionary
 * issuance (amount set after full project resolution)". Structure locked;
 * the amount is desk-filled post hoc — `null` until then (never guessed,
 * R-15). Desk tooling reads the amount through `referralCreditAmountPkr`;
 * surfaces use `referralCreditDisplay`. Credits enter the system ONLY as
 * desk-dictated CREDIT_ISSUED ledger entries (LOYAL-001) — no hardcode
 * anywhere else.
 */
export const REFERRAL_CREDIT_PKR: number | null = null;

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
 * PW-002 (Blocked – desk input): default sliding-scale factors for the §A2.2
 * conditional supplier-securitizing deposit. The floor and ceiling are
 * SPEC-PINNED (cumulative target between 25% and 70% of total booking cost —
 * not configurable); only the per-basis DEFAULT suggestions are desk input,
 * filled post hoc (R-15). The desk always sets the target per booking;
 * defaults are suggestions, never auto-applied (R-08).
 */
export const DEPOSIT_TARGET_FLOOR_PERCENT = 25; // §A2.2 spec-pinned
export const DEPOSIT_TARGET_CEILING_PERCENT = 70; // §A2.2 spec-pinned

export interface DepositSlidingFactor {
  /** Desk-named demand basis recorded on the notice (§A2.2), e.g. 'PEAK_MONTH'. */
  readonly basis: string;
  /** Default suggested target for this basis — `null` until desk-filled (R-15). */
  readonly defaultPercent: number | null;
}

export const DEPOSIT_SLIDING_FACTORS: readonly DepositSlidingFactor[] = Object.freeze([
  { basis: 'PEAK_MONTH', defaultPercent: null },
]);

/** Default suggested target for a basis — `null` while desk input is pending. */
export function suggestedDepositTargetPercent(basis: string): number | null {
  return DEPOSIT_SLIDING_FACTORS.find((f) => f.basis === basis)?.defaultPercent ?? null;
}

/**
 * TN-006 (Blocked – desk input): talent deployment rate-card structure.
 * Per-city/tier day-rate floors extending the §1.5 association-minimum
 * structure (associationSets.minimumFromPKR is the city-level case). Floors
 * are MINIMUM UNDERWRITING RATES (§A3.2; R-18) — floors, not quotes: rates
 * are quoted by the desk per booking. Numbers pending operator fill (R-15):
 * the registry ships EMPTY; whole rows fill post hoc with zero code change.
 * Row completion waits on the TN chain (dep TN-005).
 */
export interface TalentRateCardEntry {
  /** City the floor underwrites (§1.5 association-city semantics). */
  readonly city: string;
  /** Desk tier the floor applies to (§1.6 taxonomy — desk-side code). */
  readonly tier: string;
  /** Minimum underwriting day-rate floor in PKR. */
  readonly floorDayRatePkr: number;
}

export const TALENT_RATE_CARD: readonly TalentRateCardEntry[] = Object.freeze([]);

/** Floor lookup — `undefined` while the desk has not filled the card. */
export function rateCardFloorFor(city: string, tier: string): TalentRateCardEntry | undefined {
  const needle = city.trim().toLowerCase();
  return TALENT_RATE_CARD.find((r) => r.city.toLowerCase() === needle && r.tier === tier);
}

/**
 * TN-003 (R-15 slot): Technical Verification Checkpoint (TVC) thresholds and
 * rubric weights, per association (§A1.1). The 4 domains are FIXED —
 * operator-declared (Spec §A1.1) and enumerated in TVC_DOMAIN_IDS below.
 * The pass SCORE is the operator's underwriting judgment: `null` until the
 * desk fills it (R-15) — the rubric engine refuses to compute pass/fail
 * against an unfilled threshold, never guesses. Weights ship equal by
 * default (declared rubric structure, not a desk number) and the whole
 * config is injectable so a franchise association overrides it with zero
 * code change (TN-011).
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
  /** Minimum score (0–100) to pass — `null` until operator fill (R-15). */
  readonly passScore: number | null;
  /** Rubric weight for the composite score (positive integer). */
  readonly weight: number;
}

export const TVC_ASSOCIATION_CONFIG: readonly TvcAssociationConfig[] = Object.freeze([
  { domain: 'FILE_METADATA', passScore: null, weight: 1 },
  { domain: 'DUAL_SLOT_REDUNDANCY', passScore: null, weight: 1 },
  { domain: 'RAW_TURNAROUND', passScore: null, weight: 1 },
  { domain: 'PROXY_SPEED', passScore: null, weight: 1 },
]);

/** Config entry for a domain — always present (the 4 domains are fixed). */
export function tvcConfigFor(domain: TvcDomainId): TvcAssociationConfig {
  const hit = TVC_ASSOCIATION_CONFIG.find((c) => c.domain === domain);
  if (!hit) throw new Error(`[desk-config] no TVC config for domain: ${domain}`);
  return hit;
}
