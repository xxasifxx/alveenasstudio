/**
 * Loyalty reconciliation report — LOYAL-005 (Spec §7.7, §3.4 MI1).
 *
 * "Report ties loyalty ledger to bookings ledger to the rupee."
 *
 * Three independent folds over the SAME ledger must agree exactly:
 *   A. the Wave-1 §3.5 chain view (buildFamilyChainView) credit buckets;
 *   B. the raw CREDIT_ISSUED ledger folds per bucket (referral / Vault /
 *      cancellation);
 *   C. the §3.5 projected chain (familyChainLedgerFromLedger) reconciled
 *      against the view by reconcileChainWithLedger (units, edges, drift).
 *
 * Redemption applications ride recorded CLIENT_MILESTONE_COLLECTION evidence
 * anchors (loyaltyRedemption), so the outstanding balance per family is a
 * pure ledger fold: issued minus applied. Nothing is memory-dependent
 * (§3.2); nothing is estimated (R-15). A reconciled=false report is a desk
 * incident, not a display state.
 */
import type { DeskLedger } from './ledger';
import { buildFamilyChainView } from './loyaltyView';
import { reconcileChainWithLedger } from './familyChainLedger';
import { appliedCreditForFamily, creditIssuedForFamily } from './loyaltyRedemption';

export interface LoyaltyFamilyReport {
  familyId: string;
  issuedReferralPkr: number;
  issuedVaultPkr: number;
  issuedCancellationPkr: number;
  /** Sum of the chain-view credit buckets for this family. */
  viewCreditPkr: number;
  issuedTotalPkr: number;
  /** viewCreditPkr − issuedTotalPkr — must be 0, to the rupee. */
  viewVsLedgerDriftPkr: number;
  redemptionAppliedPkr: number;
  outstandingCreditPkr: number;
}

export interface LoyaltyReport {
  families: readonly LoyaltyFamilyReport[];
  totalIssuedPkr: number;
  totalRedeemedPkr: number;
  totalOutstandingPkr: number;
  /** Projected-chain reconciliation drift (§3.5 edges vs view). */
  chainVsViewDriftPkr: number;
  chainIssues: readonly string[];
  /** Every drift is 0 to the rupee and no chain issues were raised. */
  reconciled: boolean;
}

function issuedPkrForBucket(
  ledger: DeskLedger,
  familyId: string,
  chainEvent: 'REFERRAL_CREDIT' | 'VAULT_REWARD' | undefined,
): number {
  return ledger.entries
    .filter((e) => e.kind === 'CREDIT_ISSUED' && e.familyId === familyId && e.chainEvent === chainEvent)
    .reduce((total, e) => total + (e.amountPkr ?? 0), 0);
}

export function buildLoyaltyReport(ledger: DeskLedger): LoyaltyReport {
  const view = buildFamilyChainView(ledger);
  const chain = reconcileChainWithLedger(ledger);

  // The view creates a row for every familyId sighting, credit issuances
  // included — but the union keeps the report total even if a fold ever
  // diverges (the divergence is exactly what the report exists to expose).
  const familyIds = new Set<string>(view.families.map((f) => f.familyId));
  for (const e of ledger.entries) {
    if (e.kind === 'CREDIT_ISSUED' && e.familyId) familyIds.add(e.familyId);
  }

  const rows: LoyaltyFamilyReport[] = [];
  for (const familyId of familyIds) {
    const issuedReferralPkr = issuedPkrForBucket(ledger, familyId, 'REFERRAL_CREDIT');
    const issuedVaultPkr = issuedPkrForBucket(ledger, familyId, 'VAULT_REWARD');
    const issuedCancellationPkr = issuedPkrForBucket(ledger, familyId, undefined);
    const viewRow = view.families.find((f) => f.familyId === familyId);
    const viewCreditPkr = viewRow
      ? viewRow.referralCreditPkr + viewRow.vaultRewardPkr + viewRow.cancellationCreditPkr
      : 0;
    const issuedTotalPkr = creditIssuedForFamily(ledger, familyId);
    const redemptionAppliedPkr = appliedCreditForFamily(ledger, familyId);
    rows.push({
      familyId,
      issuedReferralPkr,
      issuedVaultPkr,
      issuedCancellationPkr,
      viewCreditPkr,
      issuedTotalPkr,
      viewVsLedgerDriftPkr: viewCreditPkr - issuedTotalPkr,
      redemptionAppliedPkr,
      outstandingCreditPkr: issuedTotalPkr - redemptionAppliedPkr,
    });
  }

  const totalIssuedPkr = rows.reduce((t, r) => t + r.issuedTotalPkr, 0);
  const totalRedeemedPkr = rows.reduce((t, r) => t + r.redemptionAppliedPkr, 0);

  return {
    families: rows,
    totalIssuedPkr,
    totalRedeemedPkr,
    totalOutstandingPkr: totalIssuedPkr - totalRedeemedPkr,
    chainVsViewDriftPkr: chain.driftPkr,
    chainIssues: chain.issues,
    reconciled:
      chain.reconciled && chain.driftPkr === 0 && rows.every((r) => r.viewVsLedgerDriftPkr === 0),
  };
}
