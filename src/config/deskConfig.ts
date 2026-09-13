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
