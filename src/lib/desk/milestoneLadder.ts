/**
 * Client protected milestone payments ladder — received-side payment ladder per OPERATOR LAW
 * (C-16, 2026-09-13), which supersedes Spec §1.1/§3.2 percentages until the
 * spec is re-issued. §1.4 cancellation windows remain law (C-16 touched only
 * §1.1/§3.2 percentages). DESK-002 (G1; MI2): every booking shows its current
 * stage; no stage is reachable out of order. DESK-004 (MI3): platform-cut
 * alarm at T-14.
 *
 * Received-side ladder (operator's own words, C-16):
 *   25%          — the estimate confirms the client wants a specific crew on
 *                  a specific date (RESERVED)
 *   25% + fees   — after staff/equipment/transportation selection an UPDATED
 *                  QUOTE is issued and each committed supplier may stipulate
 *                  a NONREFUNDABLE fee for that specific commitment
 *                  (SECURED); the fees are invoice money and sit inside the
 *                  70% pool
 *   70% by T-14  — cumulative collection reaches 70% of the quote in force
 *                  (FUNDED_70); there is NO failure branch after this rung —
 *                  70% is due BY T-14, so missing it cannot be a "later"
 *                  stage of a funded booking
 *   90%          — after the last production day (PRODUCTION_PAID)
 *   100%         — on acceptance: "at 100 you are at 100% invoice" (ACCEPTED)
 *
 * "Sliding exposure" framing was explicitly REJECTED by the operator (C-16):
 * there is one fixed ladder; only the SECURED increment is dynamic
 * (supplier-stipulated fees, PKR-for-PKR).
 *
 * §3.2 failure line survives for the pre-T-14 window only:
 * T14_MISSED → GRACE_72H → CREW_RELEASED + liquidation per §1.4 cancellation
 * law; paying during the grace resumes the ladder at FUNDED_70.
 *
 * R-08: this module RECORDS stage transitions; nothing moves money.
 */
import type { DeskLedger, LedgerEntryInput } from './ledger';
import { entriesForBooking } from './ledger';

/** Success path, in machine order (received-side ladder, C-16). */
export const CLIENT_MILESTONE_STAGES = ['RESERVED', 'SECURED', 'FUNDED_70', 'PRODUCTION_PAID', 'ACCEPTED'] as const;
export type ClientMilestoneStage = (typeof CLIENT_MILESTONE_STAGES)[number];

/** Failure path, in machine order (§3.2 failure line — pre-T-14 window only). */
export const CLIENT_FAILURE_STATES = ['T14_MISSED', 'GRACE_72H', 'CREW_RELEASED'] as const;
export type ClientFailureState = (typeof CLIENT_FAILURE_STATES)[number];

export type ClientLadderState = ClientMilestoneStage | ClientFailureState | 'NONE';

/** Stages whose tranches are fixed percents of the quote in force. */
type FixedStage = Exclude<ClientMilestoneStage, 'SECURED'>;

/**
 * Tranche collected AT each fixed milestone (25 / +45 / +20 / +10). SECURED
 * has NO fixed percent: its increment is the dynamic PKR sum of stipulated
 * supplier fees (C-16).
 */
export const CLIENT_STAGE_TRANCHE_PERCENT: Record<FixedStage, number> = {
  RESERVED: 25,
  FUNDED_70: 45, // top-up: 25% (+ fees banked) → 70% of quote cumulative
  PRODUCTION_PAID: 20,
  ACCEPTED: 10,
};

/** Cumulative percent THROUGH each fixed milestone (25→70→90→100). */
export const CLIENT_STAGE_CUMULATIVE_PERCENT: Record<FixedStage, number> = {
  RESERVED: 25,
  FUNDED_70: 70,
  PRODUCTION_PAID: 90,
  ACCEPTED: 100,
};

/**
 * Allowed transitions (operator law, C-16 + §3.2 failure line):
 * - success path in order — RESERVED → SECURED → FUNDED_70 →
 *   PRODUCTION_PAID → ACCEPTED. Skipping SECURED is illegal: the updated
 *   quote + fee step is a real rung, not an optional one.
 * - failure path T14_MISSED → GRACE_72H → CREW_RELEASED, reachable ONLY from
 *   RESERVED/SECURED: 70% is due BY T-14, so a booking already at FUNDED_70
 *   has no T14_MISSED branch.
 * - GRACE_72H → FUNDED_70 = client pays within the ~72h grace (§1.1 Missed
 *   T-14: continued NON-payment releases the crew hold — payment resumes the
 *   ladder at the T-14 milestone).
 * Anything else throws — "no stage reachable out of order" (DESK-002).
 */
const ALLOWED_TRANSITIONS: Readonly<Record<string, readonly ClientLadderState[]>> = {
  NONE: ['RESERVED'],
  RESERVED: ['SECURED', 'T14_MISSED'],
  SECURED: ['FUNDED_70', 'T14_MISSED'],
  FUNDED_70: ['PRODUCTION_PAID'],
  PRODUCTION_PAID: ['ACCEPTED'],
  ACCEPTED: [],
  T14_MISSED: ['GRACE_72H'],
  GRACE_72H: ['CREW_RELEASED', 'FUNDED_70'],
  CREW_RELEASED: [],
};

export function assertStageAdvance(from: ClientLadderState, to: ClientLadderState): void {
  const allowed = ALLOWED_TRANSITIONS[from] ?? [];
  if (!allowed.includes(to)) {
    throw new Error(
      `[protected milestone payments-ladder] illegal stage transition ${from} → ${to} (received-side ladder: no stage out of order)`,
    );
  }
}

/**
 * Integer-rupee cumulative target for a stage against the quote in force.
 * - SECURED = 25% of quote + every stipulated supplier fee (fees are invoice
 *   money, C-16).
 * - Every other rung = the fixed percent of quote ONLY: fees already banked
 *   at SECURED sit INSIDE the 70% pool and count toward these targets.
 */
export function cumulativeTargetPkr(stage: ClientMilestoneStage, quotePkr: number, stipulatedFeesPkr = 0): number {
  if (!Number.isInteger(quotePkr) || quotePkr < 0) {
    throw new Error(`[protected milestone payments-ladder] quotePkr must be a non-negative integer, got ${quotePkr}`);
  }
  if (!Number.isInteger(stipulatedFeesPkr) || stipulatedFeesPkr < 0) {
    throw new Error(`[protected milestone payments-ladder] stipulatedFeesPkr must be a non-negative integer, got ${stipulatedFeesPkr}`);
  }
  if (stage === 'SECURED') {
    return Math.round((CLIENT_STAGE_CUMULATIVE_PERCENT.RESERVED * quotePkr) / 100) + stipulatedFeesPkr;
  }
  return Math.round((CLIENT_STAGE_CUMULATIVE_PERCENT[stage] * quotePkr) / 100);
}

// ---------------------------------------------------------------------------
// T-14 + platform cut (DESK-004, MI3: fires exactly at T-14, never earlier;
// the log proves timing) — untouched by C-16.
// ---------------------------------------------------------------------------

/** T-14 = first scheduled event date minus 14 calendar days (§1.1, §1.2). */
export function tMinus14Iso(firstEventDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(firstEventDate)) {
    throw new Error(`[protected milestone payments-ladder] firstEventDate must be YYYY-MM-DD, got ${firstEventDate}`);
  }
  const ms = Date.parse(`${firstEventDate}T00:00:00Z`) - 14 * 24 * 60 * 60 * 1000;
  return new Date(ms).toISOString().slice(0, 10);
}

export type PlatformCutPhase = 'BEFORE_T14' | 'DUE_AT_T14' | 'OVERDUE';

export interface PlatformCutAlarm {
  phase: PlatformCutPhase;
  /** True exactly when the alarm fires: on/after T-14 while not yet taken. */
  alarm: boolean;
  t14Iso: string;
}

/**
 * MI3 verification: "Alarm fires exactly at T-14; never earlier; log proves
 * timing." ISO YYYY-MM-DD strings compare lexicographically, so the phase
 * decision is exact: strictly before T-14 → BEFORE_T14 (alarm false, always);
 * on T-14 → DUE_AT_T14; after → OVERDUE (still due — the cut was never taken).
 */
export function evaluatePlatformCutAlarm(params: {
  deskTodayIso: string;
  firstEventDate: string;
  platformCutTaken: boolean;
}): PlatformCutAlarm {
  const t14Iso = tMinus14Iso(params.firstEventDate);
  if (params.deskTodayIso < t14Iso) {
    return { phase: 'BEFORE_T14', alarm: false, t14Iso };
  }
  const phase: PlatformCutPhase = params.deskTodayIso === t14Iso ? 'DUE_AT_T14' : 'OVERDUE';
  return { phase, alarm: !params.platformCutTaken, t14Iso };
}

/**
 * Platform cut = the spread: client quote − supply-side contract total
 * (§1.2: "The customer quote exceeds 100% of the supply-side booking — desk
 * margin lives in the spread"; §3.4: platform cut occurs once, at T-14).
 * G1: a quote that does NOT exceed the supply side is a math error → throw.
 */
export function computePlatformCutPkr(clientQuotePkr: number, supplySideContractPkr: number): number {
  if (!Number.isInteger(clientQuotePkr) || !Number.isInteger(supplySideContractPkr)) {
    throw new Error('[protected milestone payments-ladder] amounts must be integer PKR');
  }
  if (clientQuotePkr <= supplySideContractPkr) {
    throw new Error('[protected milestone payments-ladder] G1 violation: client quote must exceed the supply-side booking (spread > 0)');
  }
  return clientQuotePkr - supplySideContractPkr;
}

/**
 * PLATFORM_CUT ledger entry — RECORD ONLY (R-08; §3.4 "platform cut occurs
 * once"). The note embeds the T-14 date so the log proves the timing (MI3).
 */
export function platformCutEntry(params: {
  bookingId: string;
  t14Iso: string;
  amountPkr: number;
  at: string;
  note?: string;
}): LedgerEntryInput {
  if (params.amountPkr <= 0) {
    throw new Error('[protected milestone payments-ladder] platform cut amount must be positive (spread)');
  }
  return {
    at: params.at,
    kind: 'PLATFORM_CUT',
    bookingId: params.bookingId,
    amountPkr: params.amountPkr,
    note:
      params.note ??
      `Platform cut taken at T-14 (${params.t14Iso}) of the first scheduled event; once only (Spec §1.2, §3.4)`,
    recordedBy: 'DESK',
  };
}

// ---------------------------------------------------------------------------
// Quote + fee recording (operator law, C-16)
// ---------------------------------------------------------------------------

/**
 * QUOTE_UPDATED — the updated quote issued after staff, equipment and
 * transportation selection (C-16). The 70/90/100 rungs are computed against
 * the quote in force = latest QUOTE_UPDATED amount, else the initial
 * estimate. `amountPkr` carries the updated quote figure.
 */
export function quoteUpdateEntry(params: {
  bookingId: string;
  updatedQuotePkr: number;
  at: string;
  note?: string;
}): LedgerEntryInput {
  if (!Number.isInteger(params.updatedQuotePkr) || params.updatedQuotePkr < 0) {
    throw new Error(`[protected milestone payments-ladder] updatedQuotePkr must be a non-negative integer, got ${params.updatedQuotePkr}`);
  }
  return {
    at: params.at,
    kind: 'QUOTE_UPDATED',
    bookingId: params.bookingId,
    amountPkr: params.updatedQuotePkr,
    note: params.note ?? 'Updated quote issued after staff/equipment/transportation selection (operator law, C-16)',
    recordedBy: 'DESK',
  };
}

/**
 * SUPPLIER_FEE_STIPULATED — a committed supplier's nonrefundable fee for one
 * specific commitment (C-16). Record-only. The fee is invoice money: it adds
 * to the SECURED rung target and sits inside the 70% pool.
 */
export function supplierFeeStipulationEntry(params: {
  bookingId: string;
  supplierId: string;
  feePkr: number;
  at: string;
  note?: string;
}): LedgerEntryInput {
  if (!Number.isInteger(params.feePkr) || params.feePkr <= 0) {
    throw new Error(`[protected milestone payments-ladder] feePkr must be a positive integer, got ${params.feePkr}`);
  }
  return {
    at: params.at,
    kind: 'SUPPLIER_FEE_STIPULATED',
    bookingId: params.bookingId,
    supplierId: params.supplierId,
    amountPkr: params.feePkr,
    note: params.note ?? `Supplier ${params.supplierId} stipulated a nonrefundable commitment fee (operator law, C-16)`,
    recordedBy: 'DESK',
  };
}

// ---------------------------------------------------------------------------
// Stage recording + read model (DESK-002: every booking shows its stage)
// ---------------------------------------------------------------------------

const ALL_CLIENT_STATES: readonly ClientLadderState[] = [...CLIENT_MILESTONE_STAGES, ...CLIENT_FAILURE_STATES];

function isClientLadderState(v: string): v is ClientLadderState {
  return (ALL_CLIENT_STATES as readonly string[]).includes(v);
}

/**
 * CLIENT_MILESTONE_COLLECTION entry for a milestone. `amountPkr` is what the
 * client actually paid (the desk records reality); use
 * `cumulativeTargetPkr` for the expected cumulative figure.
 */
export function milestoneCollectionEntry(params: {
  bookingId: string;
  familyId?: string;
  stage: ClientMilestoneStage;
  amountPkr: number;
  at: string;
  evidence?: string[];
  note?: string;
}): LedgerEntryInput {
  if (!(CLIENT_MILESTONE_STAGES as readonly string[]).includes(params.stage)) {
    throw new Error(`[protected milestone payments-ladder] unknown success stage: ${params.stage}`);
  }
  if (!Number.isInteger(params.amountPkr) || params.amountPkr < 0) {
    throw new Error(`[protected milestone payments-ladder] amountPkr must be a non-negative integer, got ${params.amountPkr}`);
  }
  return {
    at: params.at,
    kind: 'CLIENT_MILESTONE_COLLECTION',
    bookingId: params.bookingId,
    familyId: params.familyId,
    clientStage: params.stage,
    amountPkr: params.amountPkr,
    evidence: params.evidence,
    note: params.note ?? `Client protected milestone payments collection at ${params.stage} (received-side ladder, C-16)`,
    recordedBy: 'DESK',
  };
}

/** Non-monetary ladder transition (failure path / grace recovery, §3.2). */
export function stageChangeEntry(params: {
  bookingId: string;
  from: ClientLadderState;
  to: ClientLadderState;
  at: string;
  note?: string;
}): LedgerEntryInput {
  assertStageAdvance(params.from, params.to);
  return {
    at: params.at,
    kind: 'CLIENT_STAGE_CHANGE',
    bookingId: params.bookingId,
    clientStage: params.to,
    note: params.note ?? `Client ladder ${params.from} → ${params.to} (§3.2 machine)`,
    recordedBy: 'DESK',
  };
}

export interface MilestoneStateReadModel {
  stage: ClientLadderState;
  collectedPkr: number;
  /** Sum of stipulated nonrefundable supplier fees to date (C-16). */
  stipulatedFeesPkr: number;
  /** Latest updated quote, if one has been issued — the 70/90/100 basis. */
  updatedQuotePkr?: number;
}

/** Sum of stipulated fees for a booking — the dynamic part of the SECURED rung. */
export function stipulatedFeesPkr(ledger: DeskLedger, bookingId: string): number {
  return entriesForBooking(ledger, bookingId)
    .filter((e) => e.kind === 'SUPPLIER_FEE_STIPULATED')
    .reduce((total, e) => total + (e.amountPkr ?? 0), 0);
}

/** Quote in force: latest QUOTE_UPDATED amount, else undefined (estimate basis). */
export function updatedQuotePkr(ledger: DeskLedger, bookingId: string): number | undefined {
  let latest: number | undefined;
  for (const e of entriesForBooking(ledger, bookingId)) {
    if (e.kind === 'QUOTE_UPDATED' && typeof e.amountPkr === 'number') latest = e.amountPkr;
  }
  return latest;
}

/**
 * Fold the ledger into the current ladder state for a booking: latest
 * stage-bearing entry wins (seq order), collected = sum of collection
 * amounts. Memory-independent — §3.2: "Protected Milestone Payments state must never be
 * memory-dependent."
 */
export function milestoneStateForBooking(ledger: DeskLedger, bookingId: string): MilestoneStateReadModel {
  const entries = entriesForBooking(ledger, bookingId);
  let stage: ClientLadderState = 'NONE';
  for (const e of entries) {
    if ((e.kind === 'CLIENT_MILESTONE_COLLECTION' || e.kind === 'CLIENT_STAGE_CHANGE') && e.clientStage && isClientLadderState(e.clientStage)) {
      stage = e.clientStage;
    }
  }
  const collectedPkr = entries
    .filter((e) => e.kind === 'CLIENT_MILESTONE_COLLECTION')
    .reduce((total, e) => total + (e.amountPkr ?? 0), 0);
  const readModel: MilestoneStateReadModel = {
    stage,
    collectedPkr,
    stipulatedFeesPkr: stipulatedFeesPkr(ledger, bookingId),
  };
  const quote = updatedQuotePkr(ledger, bookingId);
  if (quote !== undefined) readModel.updatedQuotePkr = quote;
  return readModel;
}
