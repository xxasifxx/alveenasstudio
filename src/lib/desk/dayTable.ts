/**
 * Event Day-Table — Spec §3.1 (atomic unit, mirrors 50%-per-day economics).
 * DESK-001: every booking is stored as a day-table; portions survive
 * round-trip (W1 verification column).
 *
 * Occasion TYPE union carries the FULL umbrella (§3.1), including
 * Dignitas-channel products — Atelier studio (§1.8) and micro-event/
 * Encounters (§1.8) — because this is the DESK contract, not client-facing
 * UI. Client-facing matcher surfaces must never present Dignitas machinery
 * (§5.4 / G6); that exclusion belongs to the matcher, not to this schema.
 *
 * G4 / §1.6: women-only coverage is NOT a boolean and NOT event-wide — it
 * exists ONLY as the portion-level `womenOnlyDesired` flag below. There is
 * deliberately no event-level or day-level field in these schemas; `.strict()`
 * rejects any payload that tries to attach one.
 *
 * All detail fields are optional (§3.1: a thin 2-minute brief and a forensic
 * brief are both valid submissions).
 */
import { z } from 'zod';

/** Full umbrella taxonomy, verbatim from Spec §3.1. */
export const OCCASIONS = [
  { code: 'WEDDING_ARC', label: 'wedding arc' },
  { code: 'PORTRAITS_HERITAGE', label: 'portraits/heritage' },
  { code: 'ATELIER_STUDIO', label: 'Atelier studio' },
  { code: 'CULTURAL_EVENT', label: 'cultural event' },
  { code: 'MICRO_EVENT_ENCOUNTERS', label: 'micro-event/Encounters' },
  { code: 'DESTINATION_ADVENTURE', label: 'destination/adventure' },
  { code: 'CORPORATE', label: 'corporate' },
  { code: 'OTHER', label: 'other' },
] as const;

export type OccasionCode = (typeof OCCASIONS)[number]['code'];

/** Public umbrella wording (§4.1 Stage 1 intake uses umbrella wording). */
export const OCCASION_LABEL: Record<OccasionCode, string> = OCCASIONS.reduce(
  (acc, o) => ({ ...acc, [o.code]: o.label }),
  {} as Record<OccasionCode, string>,
);

export const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Portion — the staffing/economics unit. `womenOnlyDesired` is portion-level
 * only (§3.1: "absent = no constraint"); `.optional()` preserves absence on
 * round-trip.
 */
export const PortionSchema = z
  .object({
    label: z.string().min(1),
    /** Optional; religious/scheduling windows land here (§3.1). */
    timeRange: z.string().optional(),
    /** Optional, per-portion venue/area (§3.1). */
    venueOrArea: z.string().optional(),
    /** Portion-level flag ONLY (G4); absent = no constraint. */
    womenOnlyDesired: z.boolean().optional(),
  })
  .strict();

export type Portion = z.infer<typeof PortionSchema>;

/** DayRow — date required; label/venue/city optional, per-day (§3.1). */
export const DayRowSchema = z
  .object({
    date: z.string().regex(ISO_DATE_PATTERN, 'date must be YYYY-MM-DD'),
    /** mehndi / baraat / walima / … (§3.1). */
    label: z.string().optional(),
    venue: z.string().optional(),
    city: z.string().optional(),
    portions: z.array(PortionSchema),
  })
  .strict();

export type DayRow = z.infer<typeof DayRowSchema>;

/**
 * Destination/adventure events carry destination/travel/duration fields
 * (§3.1 — the dead `adventure-*` intent, carried as fields only).
 */
const DestinationBlockSchema = z
  .object({
    destination: z.string().optional(),
    travel: z.string().optional(),
    durationDays: z.number().int().positive().optional(),
  })
  .strict();

export type DestinationBlock = z.infer<typeof DestinationBlockSchema>;

/** Event day-table — the atomic booking unit (§3.1). */
export const EventDayTableSchema = z
  .object({
    occasion: z.enum([
      'WEDDING_ARC',
      'PORTRAITS_HERITAGE',
      'ATELIER_STUDIO',
      'CULTURAL_EVENT',
      'MICRO_EVENT_ENCOUNTERS',
      'DESTINATION_ADVENTURE',
      'CORPORATE',
      'OTHER',
    ]),
    days: z.array(DayRowSchema).min(1, 'a day-table needs at least one day row'),
    /** Free text; evaluated by ported EI heuristics (§3.1). */
    contextBrief: z.string().optional(),
    /** Optional ledger-seeding answer (§3.1; §1.7.6). */
    adjacentFamilyEvents: z.string().optional(),
    destination: DestinationBlockSchema.optional(),
  })
  .strict();

export type EventDayTable = z.infer<typeof EventDayTableSchema>;

// ---------------------------------------------------------------------------
// Builders (desk rails — thin, typed construction)
// ---------------------------------------------------------------------------

export function makePortion(label: string, fields: Omit<Portion, 'label'> = {}): Portion {
  return { label, ...fields };
}

export function makeDayRow(date: string, fields: Omit<DayRow, 'date'> = { portions: [] }): DayRow {
  return { date, ...fields };
}

export function makeDayTable(
  occasion: OccasionCode,
  days: DayRow[],
  fields: Omit<EventDayTable, 'occasion' | 'days'> = {},
): EventDayTable {
  return { occasion, days, ...fields };
}

// ---------------------------------------------------------------------------
// Validators + round-trip (DESK-001: "portions survive round-trip")
// ---------------------------------------------------------------------------

export function parseDayTable(input: unknown): EventDayTable {
  const result = EventDayTableSchema.safeParse(input);
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`[day-table] invalid day-table: ${detail}`);
  }
  return result.data;
}

export function isValidDayTable(input: unknown): input is EventDayTable {
  return EventDayTableSchema.safeParse(input).success;
}

/** Serialize to a plain JSON-compatible payload (desk template storage). */
export function serializeDayTable(table: EventDayTable): string {
  return JSON.stringify(table);
}

/** Deserialize — portions (incl. womenOnlyDesired presence/absence) survive. */
export function deserializeDayTable(json: string): EventDayTable {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    throw new Error('[day-table] cannot deserialize: payload is not valid JSON');
  }
  return parseDayTable(raw);
}
