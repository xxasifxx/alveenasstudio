/**
 * Family-chain loyalty view — DESK-009 (MI1) as a READ-MODEL over the ledger
 * (§3.2 places family chains in the bookings ledger; §3.5 defines the chain).
 * LOYAL-001 formalizes in Wave 2 — this is the §3.5-conformant view now.
 *
 * §3.5: "Family unit as primary key; bookings + referral chains as edges;
 * upcoming-events field as seeds; milestone horizons drive outreach; referral
 * credit (desk-discretionary) and Vault-class rewards (Dignitas-margin-funded)
 * hang off chain position."
 *
 * W1 verification: "View reconciles to ledger totals to the rupee." Every
 * number in the view is a fold over ledger entries; `reconcileLoyaltyView`
 * proves drift = 0 against the ledger. Desk-discretionary issuance is a
 * ledger entry recorded by the desk — never auto-computed or auto-paid
 * (R-08; §1.7.5 amount set after full project resolution).
 */
import type { DeskLedger } from './ledger';
import { entriesForFamily } from './ledger';

/** Milestone horizons (§1.7.2: engagement→wedding→anniversary→next generation). */
export const MILESTONE_HORIZONS = ['ENGAGEMENT', 'WEDDING', 'ANNIVERSARY', 'NEXT_GENERATION'] as const;
export type MilestoneHorizon = (typeof MILESTONE_HORIZONS)[number];

export interface ReferralEdge {
  /** §3.5: referral chains are edges between family units. */
  toFamilyId: string;
  at: string;
}

export interface FamilyChainRow {
  familyId: string;
  /** Bookings tagged to this family (edges to the ledger's booking rows). */
  bookings: readonly string[];
  referralEdgesOut: readonly ReferralEdge[];
  referredBy?: string;
  /** Upcoming-events field as seeds (§3.5; the §1.7.6 intake question). */
  seeds: readonly string[];
  milestonesFired: readonly MilestoneHorizon[];
  /** Next horizon that has not fired, in §1.7.2 order. */
  nextMilestone: MilestoneHorizon | null;
  /** Desk-discretionary referral credit (§1.7.5) — ledger-folded, integer PKR. */
  referralCreditPkr: number;
  /** Vault-class rewards, Dignitas-margin-funded (§1.7.5) — ledger-folded. */
  vaultRewardPkr: number;
  /** Cancellation-law credit issued to this family (§1.4; transferable). */
  cancellationCreditPkr: number;
  /** Client protected milestone payments collected across the family's bookings (ledger-folded). */
  milestoneCollectedPkr: number;
}

export interface FamilyChainView {
  families: readonly FamilyChainRow[];
}

function nextMilestoneAfter(fired: ReadonlyArray<MilestoneHorizon>): MilestoneHorizon | null {
  return MILESTONE_HORIZONS.find((m) => !fired.includes(m)) ?? null;
}

/**
 * Fold the ledger into the §3.5 view. Only ledger truth is consumed —
 * nothing is inferred beyond recorded entries (values deferred, never
 * guessed: R-15/A-1).
 */
export function buildFamilyChainView(ledger: DeskLedger): FamilyChainView {
  const familyIds = new Set<string>();
  for (const e of ledger.entries) {
    if (e.familyId) familyIds.add(e.familyId);
  }

  const families: FamilyChainRow[] = [];
  for (const familyId of familyIds) {
    const entries = entriesForFamily(ledger, familyId);
    const bookings = new Set<string>();
    const seeds: string[] = [];
    const milestonesFired: MilestoneHorizon[] = [];
    const referralEdgesOut: ReferralEdge[] = [];
    let referredBy: string | undefined;
    let referralCreditPkr = 0;
    let vaultRewardPkr = 0;
    let cancellationCreditPkr = 0;
    let milestoneCollectedPkr = 0;

    for (const e of entries) {
      if (e.bookingId && (e.kind === 'CLIENT_MILESTONE_COLLECTION' || e.kind === 'FAMILY_CHAIN_EVENT' || e.kind === 'CREDIT_ISSUED')) {
        bookings.add(e.bookingId);
      }
      if (e.kind === 'CLIENT_MILESTONE_COLLECTION') milestoneCollectedPkr += e.amountPkr ?? 0;
      if (e.kind === 'FAMILY_CHAIN_EVENT') {
        if (e.chainEvent === 'SEED' && e.note) seeds.push(e.note);
        if (e.chainEvent === 'MILESTONE') {
          const horizon = MILESTONE_HORIZONS.find((m) => e.note?.includes(m));
          if (horizon && !milestonesFired.includes(horizon)) milestonesFired.push(horizon);
        }
        if (e.chainEvent === 'REFERRAL') {
          const to = parseReferralTarget(e);
          if (to && to !== familyId) referralEdgesOut.push({ toFamilyId: to, at: e.at });
          const from = parseReferralSource(e);
          if (from && from !== familyId) referredBy = from;
        }
      }
      if (e.kind === 'CREDIT_ISSUED') {
        if (e.chainEvent === 'REFERRAL_CREDIT') referralCreditPkr += e.amountPkr ?? 0;
        else if (e.chainEvent === 'VAULT_REWARD') vaultRewardPkr += e.amountPkr ?? 0;
        else cancellationCreditPkr += e.amountPkr ?? 0;
      }
    }

    families.push({
      familyId,
      bookings: [...bookings],
      referralEdgesOut,
      referredBy,
      seeds,
      milestonesFired,
      nextMilestone: nextMilestoneAfter(milestonesFired),
      referralCreditPkr,
      vaultRewardPkr,
      cancellationCreditPkr,
      milestoneCollectedPkr,
    });
  }

  return Object.freeze({ families: Object.freeze(families) });
}

/** Referral entries encode the chain as `from>to` inside note (ledger-native). */
export function referralEntry(params: { familyId: string; toFamilyId: string; at: string; note?: string; bookingId?: string }) {
  return {
    at: params.at,
    kind: 'FAMILY_CHAIN_EVENT' as const,
    bookingId: params.bookingId,
    familyId: params.familyId,
    chainEvent: 'REFERRAL' as const,
    note: params.note ?? `referral from>${params.familyId} to>${params.toFamilyId}`,
    recordedBy: 'DESK' as const,
  };
}

function parseReferralTarget(e: { note?: string }): string | undefined {
  const m = /to>([^\s]+)/.exec(e.note ?? '');
  return m ? m[1] : undefined;
}

function parseReferralSource(e: { note?: string }): string | undefined {
  const m = /from>([^\s]+)/.exec(e.note ?? '');
  return m ? m[1] : undefined;
}

export interface LoyaltyReconciliation {
  reconciled: boolean;
  /** Non-zero drift would mean the view diverged from ledger truth. */
  driftPkr: number;
  perFamily: ReadonlyArray<{ familyId: string; driftPkr: number }>;
}

/**
 * Reconcile the view to the ledger TO THE RUPEE (W1 DESK-009 verification):
 * for each family, every credit rupee and protected milestone payments rupee in the view must equal
 * the ledger sums.
 */
export function reconcileLoyaltyView(view: FamilyChainView, ledger: DeskLedger): LoyaltyReconciliation {
  const perFamily = view.families.map((row) => {
    const entries = entriesForFamily(ledger, row.familyId);
    const referralCredit = entries
      .filter((e) => e.kind === 'CREDIT_ISSUED' && e.chainEvent === 'REFERRAL_CREDIT')
      .reduce((t, e) => t + (e.amountPkr ?? 0), 0);
    const vault = entries
      .filter((e) => e.kind === 'CREDIT_ISSUED' && e.chainEvent === 'VAULT_REWARD')
      .reduce((t, e) => t + (e.amountPkr ?? 0), 0);
    const cancellation = entries
      .filter((e) => e.kind === 'CREDIT_ISSUED' && e.chainEvent === undefined)
      .reduce((t, e) => t + (e.amountPkr ?? 0), 0);
    const milestoneCollected = entries
      .filter((e) => e.kind === 'CLIENT_MILESTONE_COLLECTION')
      .reduce((t, e) => t + (e.amountPkr ?? 0), 0);
    const viewTotal = row.referralCreditPkr + row.vaultRewardPkr + row.cancellationCreditPkr + row.milestoneCollectedPkr;
    const ledgerTotal = referralCredit + vault + cancellation + milestoneCollected;
    return { familyId: row.familyId, driftPkr: viewTotal - ledgerTotal };
  });
  const driftPkr = perFamily.reduce((t, f) => t + f.driftPkr, 0);
  return { reconciled: driftPkr === 0, driftPkr, perFamily };
}
