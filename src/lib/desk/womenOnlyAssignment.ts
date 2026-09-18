/**
 * Women-only assignment gate — TALENT-004 (Spec §7.5, §3.1, §6 G4).
 *
 * "Assignment engine refuses male assignment to a flagged portion; drill
 * evidence recorded."
 *
 * G4/§3.1: women-only coverage exists ONLY as the portion-level
 * `womenOnlyDesired` flag on the day-table. When ANY portion of a booking
 * carries the flag, EVERY supplier deployed on that booking must be
 * women-only capable AND have signed the women-only conduct addendum
 * (§3.3 staged state: `portionWomenOnly.capable` +
 * `portionWomenOnly.addendumSigned`, whose coherence gate requires the
 * attestations.womenOnlyAddendum SignedAddendum).
 *
 * Drill evidence: the signed addendum's evidence anchor IS the recorded
 * drill/consent artifact chain (G7: declaration + verifiable evidence, R-11:
 * evidence recorded WITH the record). `womenOnlyDrillEvidence` surfaces it
 * and refuses to fabricate one.
 *
 * R-08: this module gates and reports; it records nothing and moves nothing.
 */
import type { BookingLedgerRow } from './ledger';
import type { SupplierRecord } from './supplierRecord';

export interface WomenOnlyPortionPointer {
  date: string;
  dayLabel?: string;
  portion: string;
}

export type WomenOnlyRefusalReason = 'NO_RECORD' | 'NOT_CAPABLE' | 'ADDENDUM_UNSIGNED';

export interface WomenOnlyRefusal {
  supplierId: string;
  reason: WomenOnlyRefusalReason;
}

export interface WomenOnlyGateResult {
  ok: boolean;
  /** Portions carrying `womenOnlyDesired: true` (the flag that engages the gate). */
  flaggedPortions: readonly WomenOnlyPortionPointer[];
  /** Suppliers cleared when the gate is engaged (all of them when it is not). */
  clearedSupplierIds: readonly string[];
  refusals: readonly WomenOnlyRefusal[];
}

/** Locate the flagged portions of a booking's day-table (portion-level ONLY, G4). */
export function flaggedWomenOnlyPortions(row: BookingLedgerRow): WomenOnlyPortionPointer[] {
  const flagged: WomenOnlyPortionPointer[] = [];
  for (const day of row.event.days) {
    for (const portion of day.portions) {
      if (portion.womenOnlyDesired === true) {
        flagged.push({
          date: day.date,
          dayLabel: day.label,
          portion: portion.label,
        });
      }
    }
  }
  return flagged;
}

/**
 * Evaluate the gate for one booking row against the deployed suppliers'
 * §3.3 records. Absent flag → gate not engaged, everything clears.
 * Missing record, missing capability, or unsigned addendum → typed refusal.
 */
export function womenOnlyGateFor(row: BookingLedgerRow, records: readonly SupplierRecord[]): WomenOnlyGateResult {
  const flaggedPortions = flaggedWomenOnlyPortions(row);
  const bySlug = new Map(records.map((r) => [r.slug, r]));

  const clearedSupplierIds: string[] = [];
  const refusals: WomenOnlyRefusal[] = [];

  if (flaggedPortions.length === 0) {
    return { ok: true, flaggedPortions, clearedSupplierIds: [...row.supplierIds], refusals };
  }

  for (const supplierId of row.supplierIds) {
    const record = bySlug.get(supplierId);
    if (!record) {
      refusals.push({ supplierId, reason: 'NO_RECORD' });
      continue;
    }
    if (!record.portionWomenOnly.capable) {
      refusals.push({ supplierId, reason: 'NOT_CAPABLE' });
      continue;
    }
    if (!record.portionWomenOnly.addendumSigned) {
      refusals.push({ supplierId, reason: 'ADDENDUM_UNSIGNED' });
      continue;
    }
    clearedSupplierIds.push(supplierId);
  }

  return { ok: refusals.length === 0, flaggedPortions, clearedSupplierIds, refusals };
}

/** Hard gate — throws naming the supplier and refusal reason (TALENT-004). */
export function assertWomenOnlyAssignment(row: BookingLedgerRow, records: readonly SupplierRecord[]): void {
  const result = womenOnlyGateFor(row, records);
  if (!result.ok) {
    const detail = result.refusals.map((r) => `${r.supplierId}:${r.reason}`).join(', ');
    throw new Error(
      `[women-only] assignment refused: flagged portion(s) [${result.flaggedPortions
        .map((p) => `${p.date}/${p.portion}`)
        .join(', ')}] cannot deploy: ${detail} (§3.1/G4)`,
    );
  }
}

/**
 * The recorded drill/consent evidence for a supplier's women-only capability
 * (the SignedAddendum evidence anchor; R-11). Throws when the record does
 * not actually carry a signed addendum — evidence is never fabricated.
 */
export function womenOnlyDrillEvidence(record: SupplierRecord): readonly string[] {
  const attestation = record.attestations.womenOnlyAddendum;
  if (!attestation || attestation.signed !== true || attestation.evidence.trim().length === 0) {
    throw new Error(
      `[women-only] ${record.slug}: no signed women-only addendum on file — drill evidence is recorded only through consent capture (G7/R-11)`,
    );
  }
  return [attestation.evidence];
}
