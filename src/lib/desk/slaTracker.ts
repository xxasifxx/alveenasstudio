/**
 * SLA tracker — DESK-010 (G9) per Spec §4.3: "Published SLA: 2h response
 * within business hours on matcher submissions; deputy keeps it alive when
 * Alveena is unreachable."
 *
 * - The engine timestamps inbound/outbound moments and computes the deadline
 *   by running the 2h window across business hours only (§4.3).
 * - A deputy response counts as a response (G9: the promise holds under a
 *   simulated Alveena-absent day via the deputy path).
 * - Breaches surface in the report (W1 verification: "Tracker timestamps
 *   inbound/outbound; breach surfaces in report").
 *
 * Clock discipline: timestamps and business hours live in the SAME desk
 * clock frame. Internally the engine reads UTC fields of parsed ISO
 * strings; pass timestamps already expressed on the desk clock (the engine
 * is offset-agnostic). Window length is spec-pinned (2h); business hours
 * come from deskConfig (desk-adjustable placeholder).
 */
import { DESK_BUSINESS_HOURS, SLA_RESPONSE_WINDOW_HOURS, type BusinessHours } from '../../config/deskConfig';

export type SlaState = 'WITHIN_WINDOW' | 'RESPONDED' | 'BREACHED';

export interface SlaRecord {
  /** Inbound submission timestamp (ISO, desk clock). */
  inboundAt: string;
  /** Outbound response timestamp, if any (ISO, desk clock). */
  outboundAt?: string;
  /** Who responded — deputy responses keep the SLA alive (§4.3, G9). */
  respondedBy?: 'ALVEENA' | 'DEPUTY';
  bookingId?: string;
}

export interface SlaEvaluation {
  state: SlaState;
  deadlineAt: string;
  respondedWithinWindow: boolean | null;
}

function minuteOfDayMs(base: number, minuteOfDay: number): number {
  const dayStart = new Date(base);
  dayStart.setUTCHours(0, 0, 0, 0);
  return dayStart.getTime() + minuteOfDay * 60 * 1000;
}

/**
 * Add `hours` of business time to `fromIso`, stepping across business-hours
 * windows (no weekend concept — the desk runs event days; §4.3 pins only
 * "business hours"). Deterministic, pure.
 */
export function addBusinessHours(fromIso: string, hours: number, bh: BusinessHours = DESK_BUSINESS_HOURS): string {
  if (bh.closeMinute <= bh.openMinute) {
    throw new Error('[sla] business hours closeMinute must be after openMinute');
  }
  const from = Date.parse(fromIso);
  if (Number.isNaN(from)) throw new Error(`[sla] unparseable timestamp: ${fromIso}`);
  let remainingMin = Math.round(hours * 60);
  let cursor = from;
  // Bounded loop: each iteration either consumes time inside a window or
  // jumps to the next window edge (max one jump per day).
  for (let guard = 0; guard < 24 * 60; guard++) {
    const d = new Date(cursor);
    const mod = d.getUTCHours() * 60 + d.getUTCMinutes();
    if (mod < bh.openMinute) {
      cursor = minuteOfDayMs(cursor, bh.openMinute);
      continue;
    }
    if (mod >= bh.closeMinute) {
      cursor = minuteOfDayMs(cursor, 0) + 24 * 60 * 60 * 1000; // next day 00:00, loop jumps to open
      continue;
    }
    const windowCloseMs = minuteOfDayMs(cursor, bh.closeMinute);
    const availableMin = Math.floor((windowCloseMs - cursor) / 60000);
    if (remainingMin <= availableMin) {
      return new Date(cursor + remainingMin * 60000).toISOString();
    }
    remainingMin -= availableMin;
    cursor = windowCloseMs;
  }
  throw new Error('[sla] business-hour walk did not converge');
}

/**
 * Evaluate one record against the 2h/§4.3 window. With no outbound yet:
 * WITHIN_WINDOW before the deadline, BREACHED at/after it. With an outbound:
 * RESPONDED if within the window, BREACHED if late (late responses are
 * breaches and surface in the report).
 */
export function evaluateSla(params: SlaRecord & { nowIso: string; businessHours?: BusinessHours }): SlaEvaluation {
  const deadlineAt = addBusinessHours(params.inboundAt, SLA_RESPONSE_WINDOW_HOURS, params.businessHours);
  if (params.outboundAt) {
    const respondedWithinWindow = Date.parse(params.outboundAt) <= Date.parse(deadlineAt);
    return {
      state: respondedWithinWindow ? 'RESPONDED' : 'BREACHED',
      deadlineAt,
      respondedWithinWindow,
    };
  }
  const within = Date.parse(params.nowIso) <= Date.parse(deadlineAt);
  return { state: within ? 'WITHIN_WINDOW' : 'BREACHED', deadlineAt, respondedWithinWindow: null };
}

export interface SlaReport {
  pending: ReadonlyArray<{ record: SlaRecord; deadlineAt: string }>;
  responded: ReadonlyArray<{ record: SlaRecord; deadlineAt: string }>;
  /** Breaches surface here — including late responses (DESK-010 verification). */
  breached: ReadonlyArray<{ record: SlaRecord; deadlineAt: string }>;
}

export function buildSlaReport(records: readonly SlaRecord[], nowIso: string, businessHours?: BusinessHours): SlaReport {
  const pending: Array<{ record: SlaRecord; deadlineAt: string }> = [];
  const responded: Array<{ record: SlaRecord; deadlineAt: string }> = [];
  const breached: Array<{ record: SlaRecord; deadlineAt: string }> = [];
  for (const record of records) {
    const ev = evaluateSla({ ...record, nowIso, businessHours });
    const item = { record, deadlineAt: ev.deadlineAt };
    if (ev.state === 'WITHIN_WINDOW') pending.push(item);
    else if (ev.state === 'RESPONDED') responded.push(item);
    else breached.push(item);
  }
  return { pending, responded, breached };
}
