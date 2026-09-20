/**
 * Matcher form schemas — Spec §4.1 two-stage matcher, §3.1 day-table.
 * (MATCH-001…006, MATCH-009.)
 *
 * Stage 1 collects EXACTLY three concern groups (MATCH-005):
 *   1. the occasion (network-safe umbrella set),
 *   2. the city,
 *   3. the days (an editable day-table: add / remove / rename / re-date).
 *
 * The occasion picker exposes the NETWORK-SAFE subset only. The day-table
 * TYPE union in desk/dayTable.ts carries the full umbrella (it is the desk
 * contract, not client-facing UI); the Dignitas-channel products
 * (Atelier studio / micro-event Encounters) are deliberately absent here —
 * they are WhatsApp-only and invisible in the network matcher (§5.4 / G6).
 *
 * B8 (§5.8): no intake field may ask about money, motive, or crew makeup —
 * the seven out-of-scope fields appear nowhere in this schema.
 *
 * Women-only exists ONLY as the portion-level `womenOnlyDesired` flag
 * (§3.1 / G4); `optional()` preserves absence semantics — absent means
 * "no constraint" (MATCH-003).
 */
import { z } from 'zod';
import { ISO_DATE_PATTERN, type OccasionCode } from './desk/dayTable';

/**
 * Network-safe occasion umbrella (§4.1 Stage 1) — the §3.1 codes minus the
 * two Dignitas-channel products (B4/G6: never presented in the matcher).
 */
export const NETWORK_SAFE_OCCASIONS = [
  { code: 'WEDDING_ARC', label: 'Wedding — The Complete Arc (Multi-day Shaadi)' },
  { code: 'PORTRAITS_HERITAGE', label: 'Heritage Portraits & Couple Sessions' },
  { code: 'CULTURAL_EVENT', label: 'Cultural & Family Occasion (Dholki, Qawwali, Milad)' },
  { code: 'DESTINATION_ADVENTURE', label: 'Destination Wedding & Multi-City Tour' },
  { code: 'CORPORATE', label: 'Commercial, Institutional & Brand Work' },
  { code: 'OTHER', label: 'Something Else (Bespoke Gathering)' },
] as const;

export type NetworkSafeOccasion = (typeof NETWORK_SAFE_OCCASIONS)[number]['code'];

/** Every network-safe code is a valid §3.1 desk code (subset relationship). */
export const isNetworkSafeOccasion = (code: string): code is NetworkSafeOccasion =>
  NETWORK_SAFE_OCCASIONS.some((o) => o.code === code);

const NETWORK_SAFE_CODES = NETWORK_SAFE_OCCASIONS.map((o) => o.code) as unknown as [
  NetworkSafeOccasion,
  ...NetworkSafeOccasion[],
];

export const occasionSchema = z.enum(NETWORK_SAFE_CODES, {
  errorMap: () => ({ message: 'Please choose what the occasion is' }),
});

/** Portion input — label required; women-only flag optional (absent = none, G4). */
export const portionInputSchema = z.object({
  label: z.string().min(1, 'Please name this timeline segment (e.g., Stage Arrivals or Mehndi Dances).'),
  womenOnlyDesired: z.boolean().optional(),
});

/** Day-row input — date required; label optional (§3.1). No out-of-scope fields. */
export const dayInputSchema = z.object({
  date: z
    .string()
    .min(1, 'Please enter a valid event date (approximate dates are accepted).')
    .regex(ISO_DATE_PATTERN, 'Please enter a valid event date (approximate dates are accepted).'),
  label: z.string().optional(),
  portions: z.array(portionInputSchema),
});

/**
 * Stage-1 object schema (plain object so Stage 2 can `.extend()` it —
 * a refined schema is not extensible).
 */
export const stage1Object = z.object({
  occasion: occasionSchema,
  otherOccasion: z.string().optional(),
  city: z.string().min(1, 'Please select the primary city for your event.'),
  days: z.array(dayInputSchema).min(1, 'Please add at least one celebration date to continue.'),
});

const requireOtherWording = (v: { occasion: NetworkSafeOccasion; otherOccasion?: string }) =>
  v.occasion !== 'OTHER' || (v.otherOccasion ?? '').trim().length > 0;

/** Stage-1 validation gate (MATCH-005): three concern groups, nothing more. */
export const stage1Schema = stage1Object.refine(requireOtherWording, {
  message: 'Please provide a brief description of your bespoke gathering.',
  path: ['otherOccasion'],
});

/**
 * Full matcher schema = Stage 1 + the two Stage-2 fields (§4.1): the context
 * brief (free text, evaluated by ported EI heuristics per §3.1) and the
 * adjacent-family-events ledger-seeding answer.
 */
export const matchSchema = stage1Object
  .extend({
    contextBrief: z.string().optional(),
    adjacentFamilyEvents: z.string().optional(),
  })
  .refine(requireOtherWording, {
    message: 'Please provide a brief description of your bespoke gathering.',
    path: ['otherOccasion'],
  });

export type Stage1Values = z.infer<typeof stage1Object>;
export type MatchFormValues = z.infer<typeof matchSchema>;

/**
 * Day-table skeletons seeded per occasion (§4.1: "wedding → mehndi / baraat /
 * walima"). Labels only — dates stay with the family (approximate is fine).
 */
export const OCCASION_SKELETONS: Record<NetworkSafeOccasion, readonly string[]> = {
  WEDDING_ARC: ['Mehndi', 'Baraat', 'Walima'],
  PORTRAITS_HERITAGE: ['Portrait session'],
  CULTURAL_EVENT: ['Event day'],
  DESTINATION_ADVENTURE: ['Day 1'],
  CORPORATE: ['Event day'],
  OTHER: ['Day 1'],
};

/** Display label for a network-safe occasion code. */
export function networkSafeOccasionLabel(code: NetworkSafeOccasion): string {
  return NETWORK_SAFE_OCCASIONS.find((o) => o.code === code)?.label ?? code;
}

/** Narrow a §3.1 desk code down to the network-safe subset (matcher-side guard). */
export function asNetworkSafeOccasion(code: OccasionCode): NetworkSafeOccasion | null {
  return isNetworkSafeOccasion(code) ? code : null;
}
