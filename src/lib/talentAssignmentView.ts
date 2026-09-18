/**
 * Talent assignment view — Spec §3.1, §7.5. (TALENT-001; deps MATCH-003,
 * MATCH-009; G4.)
 *
 * Talent-facing surfaces consume day-table PORTIONS, never event blobs.
 * The source of truth is the bookings ledger template row (§3.2 artifact
 * #1 — the booking IS a day-table); this projection is a LOSSLESS,
 * per-portion read model of one supplier's assignment:
 *   - days/portions are carried through verbatim ("renders per-portion
 *     detail identical to ledger template" — the verify suite asserts
 *     JSON equality against the ledger row);
 *   - womenOnlyDesired stays portion-level and stays visible (MATCH-009
 *     propagation; §3.1: absent = no constraint) — the talent must know
 *     which portions are women-only before accepting;
 *   - the input is re-parsed through the strict §3.1 schema, so a legacy
 *     event-level blob (e.g. an event-wide womenOnly boolean) is refused,
 *     never rendered (G4);
 *   - a supplier sees only bookings they are crew on (§7.5).
 *
 * R-21 (local-first): the view is a pure function of ledger truth — no
 * state, no fetches; surfaces render it or the desk hands it over.
 */
import {
  OCCASION_LABEL,
  parseDayTable,
  type DayRow,
  type OccasionCode,
} from './desk/dayTable';
import type { BookingLedgerRow } from './desk/ledger';

export interface TalentAssignmentView {
  bookingId: string;
  /** The crew member this view is scoped to (§7.5: own assignments only). */
  supplierId: string;
  occasion: OccasionCode;
  occasionLabel: string;
  /** Verbatim ledger-template days — portions intact, order preserved. */
  days: readonly DayRow[];
  /** Total portions across the engagement (the staffing unit, §3.1). */
  portionCount: number;
  /** Portions flagged women-only, as date+label pointers (MATCH-009). */
  womenOnlyPortions: readonly { date: string; dayLabel?: string; portion: string }[];
}

export function buildTalentAssignmentView(
  row: BookingLedgerRow,
  supplierId: string,
): TalentAssignmentView {
  if (!row.supplierIds.includes(supplierId)) {
    throw new Error(
      `[talent-view] ${supplierId} is not crew on ${row.bookingId} — talent sees only their own assignments (§7.5)`,
    );
  }
  // Strict re-parse: a legacy event-level blob is refused here, never
  // rendered (G4; the §3.1 schema is .strict() and has no event-level
  // women-only field by construction).
  const table = parseDayTable(row.event);
  const womenOnlyPortions = table.days.flatMap((d) =>
    d.portions
      .filter((p) => p.womenOnlyDesired === true)
      .map((p) => ({
        date: d.date,
        ...(d.label ? { dayLabel: d.label } : {}),
        portion: p.label,
      })),
  );
  return {
    bookingId: row.bookingId,
    supplierId,
    occasion: table.occasion,
    occasionLabel: OCCASION_LABEL[table.occasion],
    days: table.days,
    portionCount: table.days.reduce((n, d) => n + d.portions.length, 0),
    womenOnlyPortions,
  };
}
