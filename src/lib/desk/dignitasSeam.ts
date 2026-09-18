/**
 * Dignitas client-blind seam — Spec §1.8 (channel), §4.4 (surface), §5 B4,
 * §6 G6. (DIGN-001.)
 *
 * The seam law (§1.8): Dignitas is a higher tier of the SAME catalog, not
 * separate fulfillment machinery. It is client blind in both directions —
 * Dignitas clients never see network/supplier branding, and the network
 * matcher never carries Dignitas machinery. Intake is WhatsApp-only
 * (§4.4: the desk gathers the day-table conversationally); no Dignitas-
 * skinned matcher is built.
 *
 * This module is the desk-side seam instrument:
 *   - PREMIUM_OCCASIONS are the two §1.8 products inside the §3.1 umbrella
 *     (Atelier studio, micro-event/Encounters). The full umbrella lives in
 *     desk/dayTable.ts (desk contract); the matcher carries only the
 *     network-safe subset (matcherSchema.ts) — that exclusion is asserted
 *     by the verify suite, not re-declared here.
 *   - assertStandardChannel is the standard-flow gate: every point where a
 *     matcher intake becomes a day-table (whatsapp.toDayTable, MATCH-011)
 *     must pass through it, so premium machinery can never compile into a
 *     client payload (G6).
 *   - assertPremiumChannel is the premium-side gate: only the two §1.8
 *     products ride the Dignitas WhatsApp intake (§4.4); a standard
 *     booking must not ride the premium channel.
 *
 * B4 scope note: branding non-leakage on rendered surfaces is DIGN-002;
 * premium conduct addenda + access gating live on the §3.3 supplier
 * record (attestations / trackRecord). This module only polices the seam.
 */
import type { EventDayTable, OccasionCode } from './dayTable';

/** The two §1.8 Dignitas-channel products (subset of the §3.1 umbrella). */
export const PREMIUM_OCCASIONS = ['ATELIER_STUDIO', 'MICRO_EVENT_ENCOUNTERS'] as const;

export type PremiumOccasion = (typeof PREMIUM_OCCASIONS)[number];

export function isPremiumOccasion(code: OccasionCode): code is PremiumOccasion {
  return (PREMIUM_OCCASIONS as readonly string[]).includes(code);
}

/**
 * Standard-flow gate (B4/G6): a premium occasion may never enter the
 * network matcher path. Call wherever matcher input becomes a day-table.
 */
export function assertStandardChannel(table: Pick<EventDayTable, 'occasion'>): void {
  if (isPremiumOccasion(table.occasion)) {
    throw new Error(
      `[dignitas-seam] B4 breach: ${table.occasion} is Dignitas-channel machinery — it may never enter the network matcher (§1.8, G6)`,
    );
  }
}

/**
 * Premium-side gate (§4.4): the Dignitas WhatsApp intake carries ONLY the
 * two premium products — a standard booking is standard-channel business.
 */
export function assertPremiumChannel(table: Pick<EventDayTable, 'occasion'>): void {
  if (!isPremiumOccasion(table.occasion)) {
    throw new Error(
      `[dignitas-seam] §4.4 breach: ${table.occasion} is not a Dignitas-channel product — the premium intake carries only ${PREMIUM_OCCASIONS.join(' / ')}`,
    );
  }
}
