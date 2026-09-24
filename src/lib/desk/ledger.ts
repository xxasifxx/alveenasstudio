/**
 * Bookings ledger — Spec §3.2 core manual artifact #1 ("Bookings ledger
 * template — one row per event: ladder state, supplier allocations, manual
 * payout logs, family chains") and §3.5 (family chains live in the ledger).
 * DESK-001 / DESK-009 foundation.
 *
 * R-08 (law): the SYSTEM records ledger entries; the DESK dictates the
 * distribution. There is NO auto-pay anywhere in this module: every function
 * here only creates/records entries. No function moves money, calls a
 * payment rail, or issues a transfer — desk tooling is WhatsApp +
 * spreadsheet/manual (§3.2) and payouts/acceptance decisions stay with
 * Alveena (§3.2 Deputy).
 *
 * Append-only: entries are frozen objects in a frozen array; appending
 * returns a NEW ledger. Sequence numbers are strictly monotonic. Protected Milestone Payments
 * state must never be memory-dependent (§3.2).
 */
import { z } from 'zod';
import { EventDayTableSchema, type EventDayTable } from './dayTable';

/**
 * Ledger entry kinds. `clientStage`/`supplierGate`/`chainEvent` are typed
 * loosely here (z.string()) and strictly at their construction sites — the
 * machine unions live in milestoneLadder.ts (§3.2 client side) and payouts.ts
 * (§3.2 supplier side); the ledger is the recording instrument.
 */
export const LEDGER_ENTRY_KINDS = [
  'CLIENT_MILESTONE_COLLECTION', // client money received against a ladder stage (received-side ladder, DESK-002)
  'CLIENT_STAGE_CHANGE', // non-monetary client ladder transition (§3.2 failure line / recovery)
  'QUOTE_UPDATED', // updated quote issued after staff/equipment/transportation selection (operator law, C-16)
  'SUPPLIER_FEE_STIPULATED', // supplier-stipulated nonrefundable fee for a specific commitment (operator law, C-16)
  'SUPPLIER_PAYOUT_RELEASE', // payout gate release — RECORD ONLY, never auto-pay (R-08, MI4)
  'DESK_DISTRIBUTION', // desk-discretion allocation of the 35% shift-end portion (§1.2, R-08)
  'PLATFORM_CUT', // platform cut at T-14 of the first scheduled event (§1.2, MI3)
  'CANCELLATION_REFUND', // refund per cancellation law (§1.4)
  'RETENTION', // amount retained per cancellation law (§1.4)
  'CREDIT_ISSUED', // transferable platform credit — cancellation law / referral / Vault (§1.4, §1.7.5)
  'FAMILY_CHAIN_EVENT', // §3.5 chain edges: booking tags, referrals, seeds, milestones
  'PAYMENT_WINDOW_EVENT', // §A2.1 payment window lifecycle (PW-001) — record-only (R-08)
  'DEPOSIT_NOTICE', // §A2.2 conditional deposit notice issued to a client (PW-002) — record-only (R-08)
  'SUPPLIER_ANCHOR_RECORDED', // §3.4 MI4 evidence moment for a supplier payout-gate anchor (ONB-003) — record-only (R-08)
  // Clearing desk model (2026-09-24) — all record-only
  'BOOKING_CUSTODY', // 25% held in custody, nothing earned
  'FEE_EARNED_AT_T14', // platform fee locks and is earned at T-14
  'MOBILIZATION_ADVANCE', // T-14 studio advance
  'CARD_BACKUP_RECORDED', // liaison backed up cards on site
  'QC_FLAG', // quality check flag on a shooter; blocks day-shift pay while open
  'CREW_WAGE_RINGFENCE',
  'CREW_WAGE_RELEASE',
  'CASH_AT_WRAP_COMMITMENT', // family committed to settle in cash at wrap
  'CASH_RECEIVED_BY_LIAISON',
  'SUNK_COST_ASSERTION',
  'SLA_BREACH_FORFEIT',
  'STUDIO_STRIKE',
  'TRACK_RESTRICTED',
  'BOND_RECEIVED',
  'BOND_CREDITED',
  'MEMBERSHIP_CREDIT',
] as const;

export type LedgerEntryKind = (typeof LEDGER_ENTRY_KINDS)[number];

/** §3.5 / §1.7 chain events hanging off family-chain position. */
export const FAMILY_CHAIN_EVENTS = [
  'BOOKING_TAGGED',
  'REFERRAL',
  'SEED',
  'MILESTONE',
  'REFERRAL_CREDIT',
  'VAULT_REWARD',
] as const;

export type FamilyChainEvent = (typeof FAMILY_CHAIN_EVENTS)[number];

const LedgerEntrySchema = z
  .object({
    seq: z.number().int().positive(),
    /** ISO datetime on the desk clock — required, never silently defaulted (§3.2). */
    at: z.string().min(1),
    kind: z.enum(LEDGER_ENTRY_KINDS),
    bookingId: z.string().min(1).optional(),
    familyId: z.string().min(1).optional(),
    supplierId: z.string().min(1).optional(),
    clientStage: z.string().optional(),
    supplierGate: z.string().optional(),
    chainEvent: z.enum(FAMILY_CHAIN_EVENTS).optional(),
    /** Integer PKR (whole rupees) — optional for non-monetary entries. */
    amountPkr: z.number().int().nonnegative().optional(),
    /** Evidence anchors — release/gate evidence recorded WITH the entry (R-11, §5.5). */
    evidence: z.array(z.string().min(1)).optional(),
    /**
     * §A2.2 cumulative deposit target percent on a DEPOSIT_NOTICE (PW-002).
     * The ledger itself refuses out-of-band targets: §A2.2 pins the sliding
     * scale to [25, 70] — a notice outside it cannot be recorded.
     */
    depositTargetPercent: z.number().int().min(25).max(70).optional(),
    note: z.string().optional(),
    /** Who DICTATED the entry; the system is always the recorder (R-08). */
    recordedBy: z.enum(['DESK', 'DEPUTY']),
  })
  .strict();

export type LedgerEntry = z.infer<typeof LedgerEntrySchema>;
/** Input for a new entry — `seq` is assigned by the ledger, never by callers. */
export type LedgerEntryInput = Omit<LedgerEntry, 'seq'>;

export interface DeskLedger {
  readonly entries: readonly LedgerEntry[];
}

/** One row per event in the bookings ledger template (§3.2 artifact #1). */
export const BookingLedgerRowSchema = z
  .object({
    bookingId: z.string().min(1),
    createdAt: z.string().min(1),
    /** The booking IS a day-table (DESK-001; §3.1). */
    event: EventDayTableSchema,
    familyId: z.string().min(1).optional(),
    supplierIds: z.array(z.string().min(1)).readonly(),
  })
  .strict();

export type BookingLedgerRow = z.infer<typeof BookingLedgerRowSchema>;

export type BookingRows = readonly BookingLedgerRow[];

// ---------------------------------------------------------------------------
// Ledger (entries)
// ---------------------------------------------------------------------------

function freezeEntry(entry: LedgerEntry): LedgerEntry {
  if (entry.evidence) Object.freeze(entry.evidence);
  return Object.freeze(entry);
}

export function createLedger(): DeskLedger {
  return Object.freeze({ entries: Object.freeze([]) });
}

function parseEntryInput(input: LedgerEntryInput): LedgerEntryInput {
  if ('seq' in (input as Record<string, unknown>)) {
    throw new Error('[ledger] entries must not carry a caller-supplied seq; the ledger assigns it');
  }
  const result = LedgerEntrySchema.safeParse({ ...input, seq: 1 });
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`[ledger] invalid entry: ${detail}`);
  }
  return input;
}

/**
 * Append an entry. Returns a NEW ledger; the input ledger and its entries are
 * untouched and frozen (append-only). Sequence numbers are strictly
 * increasing. Throws on schema violations (negative amounts, unknown kinds,
 * missing `at`) and on caller-supplied `seq`.
 */
export function appendEntry(ledger: DeskLedger, input: LedgerEntryInput): DeskLedger {
  const clean = parseEntryInput(input);
  const nextSeq = ledger.entries.length + 1;
  const entry = freezeEntry({ ...clean, seq: nextSeq });
  const entries = Object.freeze([...ledger.entries, entry]);
  return Object.freeze({ entries });
}

export function entriesForBooking(ledger: DeskLedger, bookingId: string): readonly LedgerEntry[] {
  return ledger.entries.filter((e) => e.bookingId === bookingId);
}

export function entriesForFamily(ledger: DeskLedger, familyId: string): readonly LedgerEntry[] {
  return ledger.entries.filter((e) => e.familyId === familyId);
}

/** Integer-rupee sum over entry amounts (DESK-009 reconciles "to the rupee"). */
export function sumPkr(entries: readonly LedgerEntry[]): number {
  return entries.reduce((total, e) => total + (e.amountPkr ?? 0), 0);
}

// ---------------------------------------------------------------------------
// Booking rows (bookings ledger template)
// ---------------------------------------------------------------------------

export function createBookingRows(): BookingRows {
  return Object.freeze([]);
}

/** Append a booking row — new frozen array; duplicate bookingIds rejected. */
export function appendBookingRow(rows: BookingRows, row: BookingLedgerRow): BookingRows {
  const result = BookingLedgerRowSchema.safeParse(row);
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`[ledger] invalid booking row: ${detail}`);
  }
  if (rows.some((r) => r.bookingId === row.bookingId)) {
    throw new Error(`[ledger] duplicate bookingId: ${row.bookingId}`);
  }
  return Object.freeze([...rows, Object.freeze({ ...row, supplierIds: Object.freeze([...row.supplierIds]) })]);
}

export function rowForBooking(rows: BookingRows, bookingId: string): BookingLedgerRow | undefined {
  return rows.find((r) => r.bookingId === bookingId);
}
