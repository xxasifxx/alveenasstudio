/**
 * §A2.1 Payment window state machine (PW-001, Wave 2).
 *
 * For every booking, a payment window opens 48 hours after booking
 * confirmation and closes immediately before the T-14 mark (§A2.1). States:
 *   CLOSED  — before opensAt (the 48h full-refund privilege still governs)
 *   OPEN    — [confirmed_at + 48h, T-14) — the §A2.2 deposit notice lives here
 *   EXPIRED — at/after T-14 (the 70% due-date law takes over)
 *
 * Late confirmation (booking confirmed inside T-14): the window never
 * opens; once past opensAt the state is EXPIRED — the T-14 due date already
 * governs. No special branch; the boundary math below handles it.
 *
 * R-08: this module RECORDS window events as ledger entries
 * (PAYMENT_WINDOW_EVENT — every event is ledger-referenced by
 * construction); nothing moves money. PW-002/PW-003 extend this module
 * (deposit notice; interim fill of FUNDED_70 per §A2.3/§A3.1).
 */
import type { DeskLedger, LedgerEntryInput } from './ledger';
import { entriesForBooking } from './ledger';
import { tMinus14Iso } from './milestoneLadder';

export const PAYMENT_WINDOW_STATES = ['CLOSED', 'OPEN', 'EXPIRED'] as const;
export type PaymentWindowState = (typeof PAYMENT_WINDOW_STATES)[number];

/** Window lifecycle events — each becomes a PAYMENT_WINDOW_EVENT ledger entry. */
export const PAYMENT_WINDOW_EVENTS = ['WINDOW_OPENED', 'WINDOW_EXPIRED'] as const;
export type PaymentWindowEvent = (typeof PAYMENT_WINDOW_EVENTS)[number];

const HOUR_MS = 60 * 60 * 1000;
const WINDOW_OPEN_DELAY_HOURS = 48;

export interface PaymentWindowBounds {
  /** confirmed_at + 48h (§A2.1). */
  opensAtIso: string;
  /** T-14 at 00:00Z — the window closes immediately before the T-14 mark. */
  closesAtIso: string;
}

export function paymentWindowBounds(params: {
  confirmedAtIso: string;
  firstEventDate: string;
}): PaymentWindowBounds {
  const confirmedMs = Date.parse(params.confirmedAtIso);
  if (Number.isNaN(confirmedMs)) {
    throw new Error(`[payment-window] confirmedAtIso must parse as a date, got ${params.confirmedAtIso}`);
  }
  // Also validates the YYYY-MM-DD contract (§1.1/§1.2 T-14 rule).
  const t14 = tMinus14Iso(params.firstEventDate);
  return {
    opensAtIso: new Date(confirmedMs + WINDOW_OPEN_DELAY_HOURS * HOUR_MS).toISOString(),
    closesAtIso: `${t14}T00:00:00.000Z`,
  };
}

export interface PaymentWindowStatus {
  state: PaymentWindowState;
  bounds: PaymentWindowBounds;
}

/**
 * Boundary-exact state (PW-001 verification: "Window opens exactly at +48h,
 * closes at T-14; boundary math verified against fixture bookings").
 * now == opensAt → OPEN (window opens exactly at +48h);
 * now == closesAt → EXPIRED (closed immediately before the T-14 mark).
 */
export function paymentWindowState(params: {
  confirmedAtIso: string;
  firstEventDate: string;
  nowIso: string;
}): PaymentWindowStatus {
  const bounds = paymentWindowBounds(params);
  const nowMs = Date.parse(params.nowIso);
  if (Number.isNaN(nowMs)) {
    throw new Error(`[payment-window] nowIso must parse as a date, got ${params.nowIso}`);
  }
  const state: PaymentWindowState =
    nowMs < Date.parse(bounds.opensAtIso)
      ? 'CLOSED'
      : nowMs < Date.parse(bounds.closesAtIso)
        ? 'OPEN'
        : 'EXPIRED';
  return { state, bounds };
}

/**
 * PAYMENT_WINDOW_EVENT ledger entry — RECORD ONLY (R-08). Non-monetary:
 * amountPkr is deliberately absent (deposits themselves are recorded via
 * the §3.2 ladder in milestoneLadder.ts, per §A2.3).
 */
export function paymentWindowEventEntry(params: {
  bookingId: string;
  event: PaymentWindowEvent;
  at: string;
  evidence?: string[];
  note?: string;
}): LedgerEntryInput {
  if (!(PAYMENT_WINDOW_EVENTS as readonly string[]).includes(params.event)) {
    throw new Error(`[payment-window] unknown window event: ${params.event}`);
  }
  return {
    at: params.at,
    kind: 'PAYMENT_WINDOW_EVENT',
    bookingId: params.bookingId,
    evidence: params.evidence,
    note: params.note ?? `${params.event} (payment window, §A2.1)`,
    recordedBy: 'DESK',
  };
}

export interface PaymentWindowReadModel extends PaymentWindowStatus {
  /** Seqs of this booking's PAYMENT_WINDOW_EVENT entries — all events are ledger-referenced. */
  windowEventSeqs: readonly number[];
  openedAtIso?: string;
  expiredAtIso?: string;
}

/**
 * Fold the ledger into the window read model for a booking (state is
 * clock-derived from the anchors; events come from ledger truth — §3.2:
 * never memory-dependent).
 */
export function paymentWindowStateForBooking(
  ledger: DeskLedger,
  bookingId: string,
  anchors: { confirmedAtIso: string; firstEventDate: string; nowIso: string },
): PaymentWindowReadModel {
  const { state, bounds } = paymentWindowState(anchors);
  const events = entriesForBooking(ledger, bookingId).filter((e) => e.kind === 'PAYMENT_WINDOW_EVENT');
  const readModel: PaymentWindowReadModel = {
    state,
    bounds,
    windowEventSeqs: events.map((e) => e.seq),
  };
  const opened = events.find((e) => e.note?.startsWith('WINDOW_OPENED'));
  const expired = events.find((e) => e.note?.startsWith('WINDOW_EXPIRED'));
  if (opened) readModel.openedAtIso = opened.at;
  if (expired) readModel.expiredAtIso = expired.at;
  return readModel;
}
