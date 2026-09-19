import { z } from 'zod';

// Supplier availability (inventory) management (Wave-4, supplier-facing).
//
// Suppliers keep their own calendar: OPEN (bookable), LIMITED (bookable with
// capacity), BLOCKED (not bookable). Every update is an append-only change
// record; the current state of a date is the fold of its changes. The desk
// and the matcher-facing surfaces consume the fold — never raw changes.

export const AVAILABILITY_STATUSES = Object.freeze([
  'OPEN',
  'LIMITED',
  'BLOCKED',
] as const);
export type AvailabilityStatus = (typeof AVAILABILITY_STATUSES)[number];

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'date must be an ISO calendar date (yyyy-mm-dd)');
const isoTimestamp = z
  .string()
  .min(1)
  .refine((v) => !Number.isNaN(Date.parse(v)), {
    message: 'at must be a parseable ISO-8601 timestamp',
  });

export const availabilityChangeSchema = z
  .strictObject({
    at: isoTimestamp,
    supplierId: z.string().min(1),
    date: isoDate,
    status: z.enum(AVAILABILITY_STATUSES),
    /** Required for LIMITED — what the limited capacity is. */
    capacity: z.number().int().positive().optional(),
    note: z.string().min(1),
  })
  .refine((c) => c.status !== 'LIMITED' || c.capacity !== undefined, {
    message: 'LIMITED requires a positive capacity',
  })
  .refine((c) => c.status !== 'BLOCKED' || c.capacity === undefined, {
    message: 'BLOCKED cannot carry a capacity',
  });

export type AvailabilityChange = z.infer<typeof availabilityChangeSchema>;
export type AvailabilityStore = readonly AvailabilityChange[];

export class AvailabilityError extends Error {
  constructor(message: string) {
    super(`Availability refusal: ${message}`);
    this.name = 'AvailabilityError';
  }
}

export function appendAvailabilityChange(
  store: AvailabilityStore,
  input: AvailabilityChange,
): AvailabilityStore {
  const parsed = availabilityChangeSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues
      .map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('; ');
    throw new AvailabilityError(`invalid change (${issue})`);
  }
  return Object.freeze([...store, parsed.data]);
}

/** Current state of one date: the latest change wins; undefined = never set. */
export function availabilityOn(
  store: AvailabilityStore,
  supplierId: string,
  date: string,
): AvailabilityChange | undefined {
  const changes = store.filter((c) => c.supplierId === supplierId && c.date === date);
  return changes[changes.length - 1];
}

/** Bookable = OPEN, or LIMITED with capacity remaining. */
export function isBookable(
  change: AvailabilityChange | undefined,
  booked: number,
): boolean {
  if (!change) return false;
  if (change.status === 'BLOCKED') return false;
  if (change.status === 'LIMITED') return booked < (change.capacity ?? 0);
  return true;
}

export interface AvailabilityCalendarDay {
  date: string;
  status: AvailabilityStatus;
  capacity: number | null;
  note: string;
}

/** Latest state per date for the given month (yyyy-mm). */
export function availabilityCalendar(
  store: AvailabilityStore,
  supplierId: string,
  month: string,
): readonly AvailabilityCalendarDay[] {
  if (!/^\d{4}-\d{2}$/.test(month)) {
    throw new AvailabilityError('month must look like yyyy-mm');
  }
  const latest = new Map<string, AvailabilityChange>();
  for (const c of store) {
    if (c.supplierId === supplierId && c.date.startsWith(`${month}-`)) {
      latest.set(c.date, c);
    }
  }
  return Object.freeze(
    [...latest.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, c]) => ({
        date,
        status: c.status,
        capacity: c.capacity ?? null,
        note: c.note,
      })),
  );
}
