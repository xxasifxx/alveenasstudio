/**
 * §3.5 Family Chain Ledger — canonical schema (LOYAL-001, Wave 2).
 *
 * §3.5 contract, clause-by-clause (GOV-002 — every element cites spec):
 *   familyId primary key      ← "Family unit as primary key"
 *   BOOKING_EDGE              ← "bookings … as edges"
 *   REFERRAL_EDGE             ← "… referral chains as edges"
 *   SEED                      ← "upcoming-events field as seeds"
 *   MILESTONE (horizons)      ← "milestone horizons drive outreach"
 *   REFERRAL_CREDIT           ← "referral credit (desk-discretionary)"
 *   VAULT_REWARD              ← "… Vault-class rewards (Dignitas-margin-
 *                               funded) hang off chain position"
 *
 * The bookings ledger (ledger.ts) remains the recording instrument (R-08):
 * issuance of credits stays a desk-recorded ledger entry. This schema is
 * the formal §3.5 shape PROJECTED from ledger truth by a pure fold
 * (`familyChainLedgerFromLedger`); `reconcileChainLedgerWithView` proves
 * drift 0 against the Wave-1 read model (loyaltyView.buildFamilyChainView).
 */
import { z } from 'zod';
import type { DeskLedger } from './ledger';
import {
  buildFamilyChainView,
  MILESTONE_HORIZONS,
  type FamilyChainView,
  type MilestoneHorizon,
} from './loyaltyView';

// ---------------------------------------------------------------------------
// Units + edges (§3.5)
// ---------------------------------------------------------------------------

export interface FamilyUnit {
  /** §3.5 primary key. */
  familyId: string;
  /** First ledger appearance — creation is observed, not asserted. */
  createdAt: string;
}

export type ChainEdge =
  | { edgeKind: 'BOOKING_EDGE'; familyId: string; bookingId: string; at: string }
  | { edgeKind: 'REFERRAL_EDGE'; fromFamilyId: string; toFamilyId: string; at: string }
  | { edgeKind: 'SEED'; familyId: string; seed: string; at: string }
  | { edgeKind: 'MILESTONE'; familyId: string; horizon: MilestoneHorizon; at: string }
  | { edgeKind: 'REFERRAL_CREDIT'; familyId: string; amountPkr: number; at: string; bookingId?: string }
  | { edgeKind: 'VAULT_REWARD'; familyId: string; amountPkr: number; at: string; bookingId?: string };

export interface FamilyChainLedger {
  readonly units: readonly FamilyUnit[];
  readonly edges: readonly ChainEdge[];
}

// ---------------------------------------------------------------------------
// Runtime gate (zod validates; interfaces above are the TS truth — §6a)
// ---------------------------------------------------------------------------

const PkrPositive = z.number().int().positive();

export const ChainEdgeSchema = z.discriminatedUnion('edgeKind', [
  z
    .object({ edgeKind: z.literal('BOOKING_EDGE'), familyId: z.string().min(1), bookingId: z.string().min(1), at: z.string().min(1) })
    .strict(),
  z
    .object({ edgeKind: z.literal('REFERRAL_EDGE'), fromFamilyId: z.string().min(1), toFamilyId: z.string().min(1), at: z.string().min(1) })
    .strict(),
  z.object({ edgeKind: z.literal('SEED'), familyId: z.string().min(1), seed: z.string().min(1), at: z.string().min(1) }).strict(),
  z
    .object({ edgeKind: z.literal('MILESTONE'), familyId: z.string().min(1), horizon: z.enum(MILESTONE_HORIZONS), at: z.string().min(1) })
    .strict(),
  z
    .object({
      edgeKind: z.literal('REFERRAL_CREDIT'),
      familyId: z.string().min(1),
      amountPkr: PkrPositive,
      at: z.string().min(1),
      bookingId: z.string().min(1).optional(),
    })
    .strict(),
  z
    .object({
      edgeKind: z.literal('VAULT_REWARD'),
      familyId: z.string().min(1),
      amountPkr: PkrPositive,
      at: z.string().min(1),
      bookingId: z.string().min(1).optional(),
    })
    .strict(),
]);

export function parseChainEdge(json: unknown): ChainEdge {
  const result = ChainEdgeSchema.safeParse(json);
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`[family-chain] invalid §3.5 edge: ${detail}`);
  }
  return result.data as ChainEdge;
}

// ---------------------------------------------------------------------------
// Append-only ops (mirror ledger.ts discipline)
// ---------------------------------------------------------------------------

export function createFamilyChainLedger(): FamilyChainLedger {
  return Object.freeze({ units: Object.freeze([]), edges: Object.freeze([]) });
}

export function appendFamilyUnit(chain: FamilyChainLedger, unit: FamilyUnit): FamilyChainLedger {
  if (chain.units.some((u) => u.familyId === unit.familyId)) {
    throw new Error(`[family-chain] duplicate familyId: ${unit.familyId}`);
  }
  return Object.freeze({
    units: Object.freeze([...chain.units, Object.freeze({ ...unit })]),
    edges: chain.edges,
  });
}

export function appendChainEdge(chain: FamilyChainLedger, edge: ChainEdge): FamilyChainLedger {
  parseChainEdge(edge); // schema gate first
  const known = new Set(chain.units.map((u) => u.familyId));
  if (edge.edgeKind === 'REFERRAL_EDGE') {
    for (const id of [edge.fromFamilyId, edge.toFamilyId]) {
      if (!known.has(id)) throw new Error(`[family-chain] unknown family in edge: ${id}`);
    }
  } else if (!known.has(edge.familyId)) {
    throw new Error(`[family-chain] unknown family in edge: ${edge.familyId}`);
  }
  return Object.freeze({
    units: chain.units,
    edges: Object.freeze([...chain.edges, Object.freeze({ ...edge })]),
  });
}

// ---------------------------------------------------------------------------
// Projection: ledger truth → §3.5 shape (pure fold, entry-seq order)
// ---------------------------------------------------------------------------

function referralTarget(note: string | undefined): string | undefined {
  const m = /to>([^\s]+)/.exec(note ?? '');
  return m ? m[1] : undefined;
}

function referralSource(note: string | undefined): string | undefined {
  const m = /from>([^\s]+)/.exec(note ?? '');
  return m ? m[1] : undefined;
}

export function familyChainLedgerFromLedger(ledger: DeskLedger): FamilyChainLedger {
  const units: FamilyUnit[] = [];
  const edges: ChainEdge[] = [];
  const unitIds = new Set<string>();
  const addUnit = (familyId: string, at: string) => {
    if (familyId && !unitIds.has(familyId)) {
      unitIds.add(familyId);
      units.push({ familyId, createdAt: at });
    }
  };

  for (const e of ledger.entries) {
    if (e.familyId) addUnit(e.familyId, e.at);
    if (e.kind === 'FAMILY_CHAIN_EVENT' && e.chainEvent) {
      if (e.chainEvent === 'BOOKING_TAGGED' && e.familyId && e.bookingId) {
        edges.push({ edgeKind: 'BOOKING_EDGE', familyId: e.familyId, bookingId: e.bookingId, at: e.at });
      } else if (e.chainEvent === 'REFERRAL' && e.familyId) {
        const to = referralTarget(e.note);
        if (to) {
          const from = referralSource(e.note) ?? e.familyId;
          addUnit(from, e.at);
          addUnit(to, e.at);
          edges.push({ edgeKind: 'REFERRAL_EDGE', fromFamilyId: from, toFamilyId: to, at: e.at });
        }
      } else if (e.chainEvent === 'SEED' && e.familyId && e.note) {
        edges.push({ edgeKind: 'SEED', familyId: e.familyId, seed: e.note, at: e.at });
      } else if (e.chainEvent === 'MILESTONE' && e.familyId) {
        const horizon = MILESTONE_HORIZONS.find((m) => e.note?.includes(m));
        if (horizon) edges.push({ edgeKind: 'MILESTONE', familyId: e.familyId, horizon, at: e.at });
      }
    } else if (e.kind === 'CREDIT_ISSUED' && e.familyId && typeof e.amountPkr === 'number') {
      if (e.chainEvent === 'REFERRAL_CREDIT') {
        edges.push({ edgeKind: 'REFERRAL_CREDIT', familyId: e.familyId, amountPkr: e.amountPkr, at: e.at, bookingId: e.bookingId });
      } else if (e.chainEvent === 'VAULT_REWARD') {
        edges.push({ edgeKind: 'VAULT_REWARD', familyId: e.familyId, amountPkr: e.amountPkr, at: e.at, bookingId: e.bookingId });
      }
    }
  }

  return Object.freeze({ units: Object.freeze(units), edges: Object.freeze(edges) });
}

// ---------------------------------------------------------------------------
// Reconciliation against the Wave-1 read model (drift 0, to the rupee)
// ---------------------------------------------------------------------------

export interface ChainReconciliation {
  reconciled: boolean;
  driftPkr: number;
  issues: readonly string[];
}

function sameMembers<T>(a: readonly T[], b: readonly T[]): boolean {
  const setB = new Set(b);
  return a.length === b.length && a.every((x) => setB.has(x));
}

export function reconcileChainLedgerWithView(chain: FamilyChainLedger, view: FamilyChainView): ChainReconciliation {
  const issues: string[] = [];
  let driftPkr = 0;

  for (const row of view.families) {
    const fam = row.familyId;
    if (!chain.units.some((u) => u.familyId === fam)) issues.push(`${fam}: missing §3.5 unit`);

    const refCredit = chain.edges
      .filter(
        (e): e is Extract<ChainEdge, { edgeKind: 'REFERRAL_CREDIT' }> =>
          e.edgeKind === 'REFERRAL_CREDIT' && e.familyId === fam,
      )
      .reduce((t, e) => t + e.amountPkr, 0);
    const vault = chain.edges
      .filter(
        (e): e is Extract<ChainEdge, { edgeKind: 'VAULT_REWARD' }> =>
          e.edgeKind === 'VAULT_REWARD' && e.familyId === fam,
      )
      .reduce((t, e) => t + e.amountPkr, 0);
    if (refCredit !== row.referralCreditPkr) {
      issues.push(`${fam}: REFERRAL_CREDIT ${refCredit} ≠ view ${row.referralCreditPkr}`);
      driftPkr += refCredit - row.referralCreditPkr;
    }
    if (vault !== row.vaultRewardPkr) {
      issues.push(`${fam}: VAULT_REWARD ${vault} ≠ view ${row.vaultRewardPkr}`);
      driftPkr += vault - row.vaultRewardPkr;
    }

    const bookingEdges = new Set(
      chain.edges
        .filter(
          (e): e is Extract<ChainEdge, { edgeKind: 'BOOKING_EDGE' }> =>
            e.edgeKind === 'BOOKING_EDGE' && e.familyId === fam,
        )
        .map((e) => e.bookingId),
    );
    if (!sameMembers([...bookingEdges], [...row.bookings])) issues.push(`${fam}: booking edges diverge from view`);

    const seeds = chain.edges.filter((e) => e.edgeKind === 'SEED' && e.familyId === fam);
    if (seeds.length !== row.seeds.length) issues.push(`${fam}: seed count ${seeds.length} ≠ view ${row.seeds.length}`);

    const referralOut = chain.edges.filter((e) => e.edgeKind === 'REFERRAL_EDGE' && e.fromFamilyId === fam);
    if (referralOut.length !== row.referralEdgesOut.length) issues.push(`${fam}: referral edges diverge from view`);

    const milestones = chain.edges
      .filter(
        (e): e is Extract<ChainEdge, { edgeKind: 'MILESTONE' }> => e.edgeKind === 'MILESTONE' && e.familyId === fam,
      )
      .map((e) => e.horizon);
    if (!sameMembers(milestones, [...row.milestonesFired])) issues.push(`${fam}: milestones diverge from view`);
  }

  return { reconciled: issues.length === 0 && driftPkr === 0, driftPkr, issues };
}

/** Convenience: project + reconcile in one call against the ledger's own view. */
export function reconcileChainWithLedger(ledger: DeskLedger): ChainReconciliation {
  const chain = familyChainLedgerFromLedger(ledger);
  return reconcileChainLedgerWithView(chain, buildFamilyChainView(ledger));
}
