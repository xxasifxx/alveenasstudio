/**
 * Wave 2 ROOTS verification — runnable assertion script.
 *
 * Run via: npm.cmd run verify:wave2
 * (esbuild-bundled to CJS with RELATIVE imports, then executed by node.)
 *
 * Asserts, per W2 verification columns + Spec v3 (as amended by A1–A3):
 *  1. ONB-001 — §3.3 supplier record: all fields present and cited; lossless
 *     bridge to the Wave-1 registry (both directions, all suppliers); JSON
 *     round-trip; staging coherence and eligibility-basis gates throw; §1.5
 *     first-supplier floor seeding off productFields.
 *  2. PW-001 — §A2.1 window: opens exactly at confirmed+48h, closes exactly
 *     at T-14 (boundary fixtures incl. late confirmation); window events are
 *     PAYMENT_WINDOW_EVENT ledger entries (R-08, all ledger-referenced).
 *  3. LOYAL-001 — §3.5 family-chain ledger schema: units/edges project from
 *     ledger truth; append ops enforce the contract; reconciliation against
 *     the Wave-1 loyalty view drifts 0 (and detects tampering).
 *  4. DIGN-001 — client-blind seam (§1.8, §4.4, §5 B4, §6 G6): standard gate
 *     throws on premium machinery and is wired into toDayTable; premium gate
 *     is the inverse; matcher intake surface excludes both premium codes.
 *  5. TALENT-001 — talent surfaces consume day-table portions (§7.5, G4):
 *     lossless projection identical to the ledger row; portion-level
 *     women-only visible; crew scoping; legacy event blobs refused.
 *  6. w5 R-15 slots — LOYAL-004 referral-credit amount (null until desk
 *     fills; consumed via config, no hardcode); PW-002 §A2.2 deposit
 *     machinery (calculator clamps to [25,70]; notice artifact links
 *     booking + supplier + target + peak basis; ledger refuses out-of-band
 *     targets; default factors placeholder-safe); TN-006 rate-card slot
 *     (frozen-empty, floor lookup never guesses — row completes with the
 *     TN chain); ONB-008 association-set registry (frozen-empty placeholder
 *     consumed by routing; injectable fill needs zero code change).
 *  7. w5 copy audits (stripComments source scans, B8 pattern) — ONB-005:
 *     supplier-facing copy conflates no floor with a quote (every PKR is a
 *     "From" floor; no promised/fixed rates; the desk-quotes fallback
 *     present); TALENT-003: no tier codes (B2) and no guarantee language
 *     (B3/G9) on any talent-facing surface.
 *  9. TN chain (§A1.1–§A1.4) — candidate machine round-trip + ordered
 *     transitions (TN-001); the one gateway path, B8 grep audit, JoinGuild
 *     harvest note (TN-002); TVC rubric with R-15 thresholds + artifact-
 *     anchored retest registry (TN-003/004); MSA versioning + contract-layer
 *     gate (TN-005); rate-card floors + G5 trace (TN-006); 20%-anchor asset
 *     standard (TN-007); record-only due-process chain (TN-008, R-08);
 *     tier-free deployment roster (TN-009, B2); playbook bundle (TN-010);
 *     franchise boot with zero code change + §A1.4 annotation (TN-011).
 */
import { SUPPLIERS } from '../../src/data/suppliers';
import {
  DESK_TIERS,
  fromLegacySupplier,
  fromRatePkrOf,
  parseSupplierRecord,
  seededFloorForProduct,
  serializeSupplierRecord,
  toLegacySupplier,
} from '../../src/lib/desk/supplierRecord';
import {
  PAYMENT_WINDOW_EVENTS,
  PAYMENT_WINDOW_STATES,
  paymentWindowBounds,
  paymentWindowEventEntry,
  paymentWindowState,
  paymentWindowStateForBooking,
} from '../../src/lib/desk/paymentWindow';
import {
  appendEntry,
  createLedger,
  type DeskLedger,
  type LedgerEntryInput,
} from '../../src/lib/desk/ledger';
import {
  appendChainEdge,
  appendFamilyUnit,
  createFamilyChainLedger,
  familyChainLedgerFromLedger,
  reconcileChainLedgerWithView,
  reconcileChainWithLedger,
  type FamilyChainLedger,
} from '../../src/lib/desk/familyChainLedger';
import { milestoneCollectionEntry } from '../../src/lib/desk/milestoneLadder';
import { buildFamilyChainView, referralEntry, type MilestoneHorizon } from '../../src/lib/desk/loyaltyView';
import { NETWORK_SAFE_OCCASIONS } from '../../src/lib/matcherSchema';
import {
  assertPremiumChannel,
  assertStandardChannel,
  isPremiumOccasion,
  PREMIUM_OCCASIONS,
} from '../../src/lib/desk/dignitasSeam';
import { toDayTable } from '../../src/lib/whatsapp';
import { OCCASION_LABEL, type OccasionCode } from '../../src/lib/desk/dayTable';
import {
  appendBookingRow,
  createBookingRows,
  type BookingLedgerRow,
} from '../../src/lib/desk/ledger';
import { buildTalentAssignmentView } from '../../src/lib/talentAssignmentView';
import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import {
  ASSOCIATION_SETS,
  routeUnderfloorCity,
  type AssociationSet,
} from '../../src/data/associationSets';
import { routeBooking } from '../../src/lib/matcherRouting';
import {
  DEPOSIT_SLIDING_FACTORS,
  DEPOSIT_TARGET_CEILING_PERCENT,
  DEPOSIT_TARGET_FLOOR_PERCENT,
  REFERRAL_CREDIT_PKR,
  TALENT_RATE_CARD,
  rateCardFloorFor,
  type TalentRateCardEntry,
  referralCreditAmountPkr,
  referralCreditDisplay,
  suggestedDepositTargetPercent,
} from '../../src/config/deskConfig';
import {
  buildDepositNotice,
  clampDepositTargetPercent,
  computeDepositTargetPkr,
  depositNoticeEntry,
  depositNoticesForBooking,
} from '../../src/lib/desk/depositNotice';
import {
  SUPPLIER_ANCHORS,
  anchorMomentEntry,
  assertGateReleaseFromLedger,
  gateForAnchor,
} from '../../src/lib/desk/payoutAnchors';
import {
  REQUIRED_GATE_EVIDENCE,
  SUPPLIER_GATE_TRANCHES,
  SUPPLIER_GATES,
  assertGateRelease,
  supplierPayoutStateForBooking,
} from '../../src/lib/desk/payouts';
import {
  ADDENDUM_KINDS,
  CONSENT_DECLARATIONS,
  applyConsentToRecord,
  captureSupplierConsent,
} from '../../src/lib/desk/supplierConsent';
import {
  checkSupplierCityFloors,
  flaggedFloorCities,
  whitelistFloorReport,
} from '../../src/lib/desk/onboardingFloors';
import {
  CANDIDATE_STATUSES,
  openCandidate,
  transitionCandidate,
  parseCandidate,
  serializeCandidate,
} from '../../src/lib/desk/talentCandidate';
import {
  parseTalentApplication,
  submitTalentApplication,
} from '../../src/lib/talent/gateway';
import {
  computeTvcOutcome,
  parseTvcOutcome,
  recordTvcDomainResult,
  TVC_DOMAIN_IDS,
} from '../../src/lib/talent/tvcRubric';
import {
  EMPTY_TVC_REGISTRY,
  recordTvcResult,
  resultsForCandidate,
  vettingRefsFor,
  TVC_RETEST_MAX_ATTEMPTS,
} from '../../src/lib/talent/tvcRegistry';
import {
  activeMsaTemplate,
  assertDeploymentMsaGate,
  msaGateFor,
  MSA_PARTIES,
  signStudioMsa,
} from '../../src/lib/talent/msaTemplates';
import {
  assertCardFloorTraceable,
  assertDeploymentFloor,
  deploymentFloorFor,
  traceCardFloorToSchedule,
} from '../../src/lib/talent/deploymentRates';
import {
  ASSET_HANDLING_STANDARD,
  assertTwentyPercentAnchorReady,
  assetComplianceFor,
  twentyPercentAnchorEvidence,
  TWENTY_PERCENT_GATE,
} from '../../src/lib/talent/assetCompliance';
import {
  applyDueProcessDecision,
  decideDueProcessOutcome,
  holdReview,
  issueNotice,
  recordViolation,
} from '../../src/lib/talent/accessRevocation';
import {
  deploymentReadyRoster,
  toRosterEntry,
} from '../../src/lib/talent/roster';
import {
  PLAYBOOK_PARTS,
  computeTvcOutcome as pbComputeTvcOutcome,
  openCandidate as pbOpenCandidate,
} from '../../src/lib/talent/playbook';
import {
  bootFranchiseNetwork,
  COMPETITION_LAW_ANNOTATION,
  FRANCHISE_SEAMS,
  type FranchiseConfig,
} from '../../src/lib/talent/franchise';
import { TVC_ASSOCIATION_CONFIG } from '../../src/config/deskConfig';
import {
  CLIENT_MILESTONE_STAGES,
  cumulativeTargetPkr,
  milestoneStateForBooking,
  quoteUpdateEntry,
  stageChangeEntry,
  stipulatedFeesPkr,
  supplierFeeStipulationEntry,
  tMinus14Iso,
  updatedQuotePkr,
} from '../../src/lib/desk/milestoneLadder';
import {
  assertBookingCompleted,
  referralCreditIssuance,
  vaultRewardIssuance,
} from '../../src/lib/desk/loyaltyAccrual';
import {
  REDEMPTION_PATHS,
  redemptionEvidenceAnchor,
  creditIssuedForFamily,
  appliedCreditForFamily,
  availableCreditForFamily,
  planCreditRedemption,
} from '../../src/lib/desk/loyaltyRedemption';
import { buildLoyaltyReport } from '../../src/lib/desk/loyaltyReport';
import { guardInterimDeposit, interimDepositEntry } from '../../src/lib/desk/interimDeposits';
import { payoutVisibilityForBooking } from '../../src/lib/talent/payoutVisibility';
import {
  flaggedWomenOnlyPortions,
  womenOnlyGateFor,
  assertWomenOnlyAssignment,
  womenOnlyDrillEvidence,
} from '../../src/lib/desk/womenOnlyAssignment';
import { PREMIUM_MARKS, sweepStandardSurfaces } from '../../src/lib/dignitas/brandingSweep';
import { MATCHER_CODE_PATHS, sweepMatcherForPremiumPricing } from '../../src/lib/dignitas/pricingIsolation';
import { auditPremiumSurfaces } from '../../src/lib/dignitas/premiumCopyAudit';
import { makeDayTable, makeDayRow, makePortion } from '../../src/lib/desk/dayTable';
import {
  classifyCancellationWindow,
  computeCancellationOutcome,
  creditFromForfeited,
  seventyPercentPoolPkr,
} from '../../src/lib/desk/cancellation';

let failures = 0;
let passed = 0;

function check(name: string, fn: () => void): void {
  try {
    fn();
    passed += 1;
    console.log(`PASS ${name}`);
  } catch (e) {
    failures += 1;
    console.log(`FAIL ${name}: ${(e as Error).message}`);
  }
}

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function assertThrows(fn: () => void, tag: string): void {
  let threw = false;
  try {
    fn();
  } catch {
    threw = true;
  }
  if (!threw) throw new Error(`expected throw: ${tag}`);
}

const eq = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b);

// ---------------------------------------------------------------------------
// 1. ONB-001 — §3.3 supplier record
// ---------------------------------------------------------------------------

check('ONB-001: legacy bridge is lossless both ways for every Wave-1 supplier', () => {
  for (const s of SUPPLIERS) {
    const rec = fromLegacySupplier(s);
    assert(eq(toLegacySupplier(rec), s), `registry round-trip diverged for ${s.slug}`);
  }
});

check('ONB-001: record JSON round-trip validates all §3.3 fields', () => {
  for (const s of SUPPLIERS) {
    const rec = fromLegacySupplier(s);
    const json = serializeSupplierRecord(rec); // throws if invalid
    const back = parseSupplierRecord(JSON.parse(json));
    assert(eq(back, rec), `JSON round-trip diverged for ${s.slug}`);
    // §3.3 tree presence, field by field:
    assert(rec.slug === s.slug && rec.displayName === s.name && rec.city === s.homeCity, 'identity fields');
    assert((DESK_TIERS as readonly string[]).includes(rec.tiering.deskTier), 'desk tier');
    assert(rec.descriptor.length > 0, 'descriptor present');
    assert(['NETWORK', 'ASSOCIATION', 'INDEPENDENT'].includes(rec.verification.source), 'verification source');
    assert(Array.isArray(rec.productFields), 'productFields present');
    assert(Array.isArray(rec.gallery) && Array.isArray(rec.reels), 'gallery/reels present');
    assert(rec.attestations !== undefined, 'attestations present (staged)');
    assert(rec.trackRecord.dignitasAccessEligible === false, 'eligibility defaults false (proven performance)');
    // G4: portion-level capability is the routing flag; legacy flag never routed.
    assert(rec.portionWomenOnly.capable === s.womenOnlyCrew && rec.portionWomenOnly.addendumSigned === false, 'portion-level flag');
  }
});

check('ONB-001: schema gates — staging coherence, eligibility basis, crafts', () => {
  const base = fromLegacySupplier(SUPPLIERS[0]);
  // addendumSigned=true without a signed addendum must throw (staged signing, §3.3)
  assertThrows(
    () => parseSupplierRecord({ ...base, portionWomenOnly: { capable: true, addendumSigned: true } }),
    'staged signing coherence',
  );
  // eligibility=true without basis must throw (§3.3 proven performance, R-11)
  assertThrows(
    () =>
      parseSupplierRecord({
        ...base,
        trackRecord: { networkCompletedEvents: 3, dignitasAccessEligible: true },
      }),
    'eligibility basis',
  );
  // unknown craft must throw
  assertThrows(
    () => parseSupplierRecord({ ...base, crafts: ['not-a-craft'] }),
    'craft registry',
  );
  // duplicate product in productFields must throw
  assertThrows(
    () =>
      parseSupplierRecord({
        ...base,
        productFields: [
          { product: 'wedding-coverage', fromRatePkr: 100 },
          { product: 'wedding-coverage', fromRatePkr: 200 },
        ],
      }),
    'duplicate product',
  );
});

check('ONB-001: §1.5 first-supplier floor seeding + ONB-002 from-rate invariant', () => {
  // Floor seeding is tested on an unpriced roster: published presentation rates
  // live on the legacy profile and are asserted separately in ONB-002.
  const records = SUPPLIERS.map((s) => fromLegacySupplier({ ...s, fromRatePKR: undefined }));
  assert(seededFloorForProduct(records, 'wedding-coverage') === null, 'unseeded floor must be null (never guessed)');
  const seeded = records.map((r, i) =>
    i === 1
      ? { ...r, productFields: [{ product: 'wedding-coverage', fromRatePkr: 120000 }] }
      : r,
  );
  assert(seededFloorForProduct(seeded, 'wedding-coverage') === 120000, 'first supplier to fill seeds the floor');
  assert(fromRatePkrOf(seeded[1]) === 120000, 'from-rate = product field once seeded');
  assert(fromRatePkrOf(seeded[0]) === null, 'unseeded supplier has null from-rate');
});

// ---------------------------------------------------------------------------
// 2. PW-001 — §A2.1 payment window
// ---------------------------------------------------------------------------

const CONFIRMED = '2026-03-01T10:00:00.000Z';
const EVENT_DATE = '2026-04-20'; // T-14 = 2026-04-06

check('PW-001: window bounds = [confirmed+48h, T-14)', () => {
  const b = paymentWindowBounds({ confirmedAtIso: CONFIRMED, firstEventDate: EVENT_DATE });
  assert(b.opensAtIso === '2026-03-03T10:00:00.000Z', `opensAt ${b.opensAtIso}`);
  assert(b.closesAtIso === '2026-04-06T00:00:00.000Z', `closesAt ${b.closesAtIso}`);
});

check('PW-001: boundary math (OPEN exactly at +48h; EXPIRED exactly at T-14)', () => {
  const at = (nowIso: string) => paymentWindowState({ confirmedAtIso: CONFIRMED, firstEventDate: EVENT_DATE, nowIso }).state;
  assert((PAYMENT_WINDOW_STATES as readonly string[]).join(',') === 'CLOSED,OPEN,EXPIRED', 'state union');
  assert(at('2026-03-02T09:59:59.999Z') === 'CLOSED', 'before +48h → CLOSED');
  assert(at('2026-03-03T10:00:00.000Z') === 'OPEN', 'exactly +48h → OPEN');
  assert(at('2026-04-05T23:59:59.999Z') === 'OPEN', 'inside window → OPEN');
  assert(at('2026-04-06T00:00:00.000Z') === 'EXPIRED', 'exactly T-14 → EXPIRED');
  assert(at('2026-04-07T00:00:00.000Z') === 'EXPIRED', 'after T-14 → EXPIRED');
});

check('PW-001: late confirmation (inside T-14) — window never opens', () => {
  const at = (nowIso: string) =>
    paymentWindowState({ confirmedAtIso: '2026-04-10T00:00:00.000Z', firstEventDate: EVENT_DATE, nowIso }).state;
  assert(at('2026-04-10T12:00:00.000Z') === 'CLOSED', 'before nominal open → CLOSED');
  assert(at('2026-04-12T00:00:00.000Z') === 'EXPIRED', 'past nominal open → EXPIRED (T-14 already governs)');
});

check('PW-001: window events are ledger entries; read model is ledger-referenced', () => {
  let ledger: DeskLedger = createLedger();
  const openEv: LedgerEntryInput = paymentWindowEventEntry({
    bookingId: 'BK-PW-1',
    event: PAYMENT_WINDOW_EVENTS[0],
    at: '2026-03-03T10:00:00.000Z',
  });
  const expEv: LedgerEntryInput = paymentWindowEventEntry({
    bookingId: 'BK-PW-1',
    event: PAYMENT_WINDOW_EVENTS[1],
    at: '2026-04-06T00:00:00.000Z',
  });
  ledger = appendEntry(appendEntry(ledger, openEv), expEv);
  const rm = paymentWindowStateForBooking(ledger, 'BK-PW-1', {
    confirmedAtIso: CONFIRMED,
    firstEventDate: EVENT_DATE,
    nowIso: '2026-03-15T00:00:00.000Z',
  });
  assert(rm.state === 'OPEN', 'read-model state from clock');
  assert(eq(rm.windowEventSeqs, [1, 2]), `all events ledger-referenced, got ${JSON.stringify(rm.windowEventSeqs)}`);
  assert(rm.openedAtIso === '2026-03-03T10:00:00.000Z' && rm.expiredAtIso === '2026-04-06T00:00:00.000Z', 'event timestamps folded');
  assertThrows(
    () => paymentWindowEventEntry({ bookingId: 'BK-PW-1', event: 'NOT_AN_EVENT' as never, at: '2026-03-03T10:00:00.000Z' }),
    'unknown window event',
  );
  assertThrows(() => paymentWindowBounds({ confirmedAtIso: 'garbage', firstEventDate: EVENT_DATE }), 'bad confirmedAt');
});

// ---------------------------------------------------------------------------
// 3. LOYAL-001 — §3.5 family-chain ledger schema
// ---------------------------------------------------------------------------

/**
 * A realistic chain (R-08 — everything desk-recorded ledger entries, never
 * auto-computed): family-khan books BK-1, seeds two upcoming events, refers
 * family-malik; family-malik books BK-2 and fires the WEDDING milestone; the
 * desk issues one referral credit and one Vault reward. A payment-window
 * entry rides along to prove the projection ignores non-chain entries.
 */
function buildLoyaltyLedger(): DeskLedger {
  const chainEntry = (p: {
    at: string;
    familyId: string;
    chainEvent: 'BOOKING_TAGGED' | 'SEED' | 'MILESTONE';
    bookingId?: string;
    note?: string;
  }): LedgerEntryInput => ({
    at: p.at,
    kind: 'FAMILY_CHAIN_EVENT',
    familyId: p.familyId,
    chainEvent: p.chainEvent,
    bookingId: p.bookingId,
    note: p.note,
    recordedBy: 'DESK',
  });
  let ledger: DeskLedger = createLedger();
  ledger = appendEntry(ledger, chainEntry({ at: '2026-02-01T09:00:00.000Z', familyId: 'family-khan', chainEvent: 'BOOKING_TAGGED', bookingId: 'BK-1' }));
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'BK-1', familyId: 'family-khan', stage: 'RESERVED', amountPkr: 250000, at: '2026-02-01T09:30:00.000Z' }));
  ledger = appendEntry(ledger, chainEntry({ at: '2026-02-02T10:00:00.000Z', familyId: 'family-khan', chainEvent: 'SEED', note: "sister's mehndi — March" }));
  ledger = appendEntry(ledger, chainEntry({ at: '2026-02-02T10:05:00.000Z', familyId: 'family-khan', chainEvent: 'SEED', note: "parents' anniversary dinner" }));
  ledger = appendEntry(ledger, referralEntry({ familyId: 'family-khan', toFamilyId: 'family-malik', at: '2026-02-03T12:00:00.000Z' }));
  ledger = appendEntry(ledger, chainEntry({ at: '2026-02-04T09:00:00.000Z', familyId: 'family-malik', chainEvent: 'BOOKING_TAGGED', bookingId: 'BK-2' }));
  ledger = appendEntry(ledger, chainEntry({ at: '2026-02-05T09:00:00.000Z', familyId: 'family-malik', chainEvent: 'MILESTONE', note: 'milestone horizon WEDDING fired' }));
  ledger = appendEntry(ledger, {
    at: '2026-02-06T10:00:00.000Z',
    kind: 'CREDIT_ISSUED',
    familyId: 'family-khan',
    chainEvent: 'REFERRAL_CREDIT',
    bookingId: 'BK-1',
    amountPkr: 5000,
    evidence: ['desk-whatsapp:credit-approval'],
    recordedBy: 'DESK',
    note: 'referral credit §1.7.5 (desk-discretionary)',
  });
  ledger = appendEntry(ledger, {
    at: '2026-02-07T10:00:00.000Z',
    kind: 'CREDIT_ISSUED',
    familyId: 'family-malik',
    chainEvent: 'VAULT_REWARD',
    amountPkr: 15000,
    evidence: ['desk-whatsapp:vault-approval'],
    recordedBy: 'DESK',
    note: 'Vault-class reward, Dignitas-margin-funded (§1.7.5)',
  });
  ledger = appendEntry(ledger, paymentWindowEventEntry({ bookingId: 'BK-2', event: 'WINDOW_EXPIRED', at: '2026-02-08T00:00:00.000Z' }));
  return ledger;
}

check('LOYAL-001: units/edges project from ledger truth (entry-seq order)', () => {
  const ledger = buildLoyaltyLedger();
  const chain = familyChainLedgerFromLedger(ledger);
  assert(eq(chain.units.map((u) => u.familyId), ['family-khan', 'family-malik']), 'units in first-appearance order');
  assert(chain.units[0].createdAt === '2026-02-01T09:00:00.000Z', 'unit createdAt = first ledger appearance');
  assert(chain.edges.length === 8, `expected 8 edges, got ${chain.edges.length}`);
  assert(
    eq(chain.edges[0], { edgeKind: 'BOOKING_EDGE', familyId: 'family-khan', bookingId: 'BK-1', at: '2026-02-01T09:00:00.000Z' }),
    'booking edge projected from BOOKING_TAGGED',
  );
  const seeds = chain.edges.filter((e) => e.edgeKind === 'SEED');
  assert(seeds.length === 2 && seeds[0].seed === "sister's mehndi — March", 'seeds from note text');
  const ref = chain.edges.find((e) => e.edgeKind === 'REFERRAL_EDGE');
  assert(!!ref && ref.fromFamilyId === 'family-khan' && ref.toFamilyId === 'family-malik', 'referral edge from from>/to> encoding');
  const ms = chain.edges.find((e) => e.edgeKind === 'MILESTONE');
  assert(!!ms && ms.horizon === 'WEDDING', 'milestone horizon parsed from note');
  const credit = chain.edges.filter((e) => e.edgeKind === 'REFERRAL_CREDIT');
  const vault = chain.edges.filter((e) => e.edgeKind === 'VAULT_REWARD');
  assert(credit.length === 1 && credit[0].amountPkr === 5000 && credit[0].bookingId === 'BK-1', 'referral credit edge');
  assert(vault.length === 1 && vault[0].amountPkr === 15000, 'vault reward edge');
  // The milestone protection entry and the payment-window entry produced neither unit nor edge.
  assert(chain.units.length === 2 && chain.edges.length === 8, 'non-chain entries ignored by the projection');
});

check('LOYAL-001: append ops enforce the contract', () => {
  let chain = createFamilyChainLedger();
  chain = appendFamilyUnit(chain, { familyId: 'family-khan', createdAt: '2026-02-01T09:00:00.000Z' });
  assertThrows(() => appendFamilyUnit(chain, { familyId: 'family-khan', createdAt: '2026-03-01T09:00:00.000Z' }), 'duplicate familyId');
  assertThrows(
    () => appendChainEdge(chain, { edgeKind: 'SEED', familyId: 'family-malik', seed: 'x', at: '2026-02-02T10:00:00.000Z' }),
    'edge for unknown family',
  );
  assertThrows(
    () =>
      appendChainEdge(chain, {
        edgeKind: 'MILESTONE',
        familyId: 'family-khan',
        horizon: 'GRADUATION' as unknown as MilestoneHorizon,
        at: '2026-02-05T09:00:00.000Z',
      }),
    'invalid milestone horizon (schema gate)',
  );
  assertThrows(
    () =>
      appendChainEdge(chain, {
        edgeKind: 'REFERRAL_EDGE',
        fromFamilyId: 'family-khan',
        toFamilyId: 'family-stranger',
        at: '2026-02-03T12:00:00.000Z',
      }),
    'referral to unknown family',
  );
  assertThrows(
    () => appendChainEdge(chain, { edgeKind: 'REFERRAL_CREDIT', familyId: 'family-khan', amountPkr: 0, at: '2026-02-06T10:00:00.000Z' }),
    'non-positive credit amount',
  );
  const before = chain.edges.length;
  const unitsBefore = chain.units.length;
  // A referral edge requires BOTH endpoints to be known units (§3.5 contract).
  chain = appendFamilyUnit(chain, { familyId: 'family-malik', createdAt: '2026-02-03T12:00:00.000Z' });
  chain = appendChainEdge(chain, {
    edgeKind: 'REFERRAL_EDGE',
    fromFamilyId: 'family-khan',
    toFamilyId: 'family-malik',
    at: '2026-02-03T12:00:00.000Z',
  });
  assert(chain.edges.length === before + 1, 'valid edge appends to a NEW chain');
  assert(chain.units.length === unitsBefore + 1, 'original chain untouched (append-only)');
});

check('LOYAL-001: reconciliation vs Wave-1 view drifts 0; tampering detected', () => {
  const ledger = buildLoyaltyLedger();
  const chain = familyChainLedgerFromLedger(ledger);
  const view = buildFamilyChainView(ledger);
  const clean = reconcileChainLedgerWithView(chain, view);
  assert(clean.reconciled && clean.driftPkr === 0 && clean.issues.length === 0, `clean chain must reconcile: ${JSON.stringify(clean.issues)}`);
  const viaLedger = reconcileChainWithLedger(ledger);
  assert(viaLedger.reconciled && viaLedger.driftPkr === 0, 'reconcileChainWithLedger convenience wrapper drifts 0');

  // Tamper: one extra rupee of referral credit must be caught to the rupee.
  const tampered: FamilyChainLedger = {
    units: chain.units,
    edges: [...chain.edges, { edgeKind: 'REFERRAL_CREDIT', familyId: 'family-khan', amountPkr: 1, at: '2026-02-06T10:00:00.000Z' }],
  };
  const drift = reconcileChainLedgerWithView(tampered, view);
  assert(!drift.reconciled && drift.driftPkr === 1, `tampering must produce drift 1, got ${drift.driftPkr}`);
  assert(drift.issues.length > 0, 'tampering issues reported');

  // Tamper: a booking edge the view never saw must be caught.
  const ghost: FamilyChainLedger = {
    units: chain.units,
    edges: [...chain.edges, { edgeKind: 'BOOKING_EDGE', familyId: 'family-khan', bookingId: 'BK-GHOST', at: '2026-02-09T09:00:00.000Z' }],
  };
  const ghostRecon = reconcileChainLedgerWithView(ghost, view);
  assert(!ghostRecon.reconciled && ghostRecon.issues.some((i) => i.includes('booking edges')), 'ghost booking edge detected');
});

// ---------------------------------------------------------------------------
// 4. DIGN-001 — client-blind seam (§1.8, §4.4, §5 B4, §6 G6)
// ---------------------------------------------------------------------------

check('DIGN-001: standard gate throws on premium machinery, passes network-safe', () => {
  for (const code of PREMIUM_OCCASIONS) {
    assertThrows(() => assertStandardChannel({ occasion: code }), `standard gate accepted ${code}`);
  }
  assertStandardChannel({ occasion: 'WEDDING_ARC' });
  assertStandardChannel({ occasion: 'CORPORATE' });
});

check('DIGN-001: premium gate is the inverse — standard products refused', () => {
  assertThrows(() => assertPremiumChannel({ occasion: 'WEDDING_ARC' }), 'premium gate accepted a standard product');
  for (const code of PREMIUM_OCCASIONS) {
    assertPremiumChannel({ occasion: code });
  }
});

check('DIGN-001: matcher intake surface excludes premium machinery (G6 payload audit)', () => {
  assert(NETWORK_SAFE_OCCASIONS.length === 6, `six network-safe occasions, got ${NETWORK_SAFE_OCCASIONS.length}`);
  for (const code of NETWORK_SAFE_OCCASIONS) {
    assert(!isPremiumOccasion(code), `network-safe occasion ${code} must not be premium`);
  }
  for (const code of PREMIUM_OCCASIONS) {
    assert(!(NETWORK_SAFE_OCCASIONS as readonly string[]).includes(code), `${code} must be excluded from matcher intake`);
  }
});

check('DIGN-001: seam is wired — toDayTable refuses premium machinery at compile point', () => {
  const intake = {
    occasion: 'ATELIER_STUDIO' as OccasionCode,
    city: 'Lahore',
    days: [{ date: '2026-05-01', portions: [{ label: 'solo sitting' }] }],
  };
  assertThrows(() => toDayTable(intake), 'toDayTable accepted premium machinery');
  for (const code of PREMIUM_OCCASIONS) {
    assertThrows(() => toDayTable({ ...intake, occasion: code }), `toDayTable accepted ${code}`);
  }
  const ok = toDayTable({ ...intake, occasion: 'WEDDING_ARC' });
  assert(ok.occasion === 'WEDDING_ARC' && ok.days.length === 1 && ok.days[0].city === 'Lahore', 'standard intake compiles unchanged');
});

// ---------------------------------------------------------------------------
// 5. TALENT-001 — talent surfaces consume day-table portions (§7.5, G4)
// ---------------------------------------------------------------------------

const CREW = 'studio-nur';
const OTHER_CREW = 'lens-collective';

function weddingLedgerRow(): BookingLedgerRow {
  const row: BookingLedgerRow = {
    bookingId: 'BK-TAL-1',
    createdAt: '2026-04-10T09:00:00.000Z',
    event: {
      occasion: 'WEDDING_ARC',
      days: [
        {
          date: '2026-05-01',
          label: 'Mehndi',
          city: 'Lahore',
          portions: [{ label: 'Bride prep' }, { label: 'Ladies mehndi', womenOnlyDesired: true }],
        },
        {
          date: '2026-05-02',
          city: 'Lahore',
          portions: [{ label: 'Baraat coverage' }, { label: 'Reception', womenOnlyDesired: true }],
        },
      ],
    },
    familyId: 'family-khan',
    supplierIds: [CREW, OTHER_CREW],
  };
  const rows = appendBookingRow(createBookingRows(), row); // throws unless §3.1-strict
  return rows[0];
}

check('TALENT-001: lossless per-portion projection identical to the ledger template', () => {
  const row = weddingLedgerRow();
  const view = buildTalentAssignmentView(row, CREW);
  assert(eq(view.days, row.event.days), 'days must be carried verbatim from the ledger row');
  assert(view.bookingId === 'BK-TAL-1' && view.supplierId === CREW, 'identity fields');
  assert(view.occasion === 'WEDDING_ARC' && view.occasionLabel === OCCASION_LABEL.WEDDING_ARC, 'occasion + label');
  assert(view.portionCount === 4, `portion count, got ${view.portionCount}`);
});

check('TALENT-001: women-only stays portion-level and visible (G4)', () => {
  const view = buildTalentAssignmentView(weddingLedgerRow(), CREW);
  assert(
    eq(view.womenOnlyPortions, [
      { date: '2026-05-01', dayLabel: 'Mehndi', portion: 'Ladies mehndi' },
      { date: '2026-05-02', portion: 'Reception' },
    ]),
    `womenOnly pointers diverged: ${JSON.stringify(view.womenOnlyPortions)}`,
  );
});

check('TALENT-001: talent sees only their own assignments (§7.5)', () => {
  assertThrows(() => buildTalentAssignmentView(weddingLedgerRow(), 'not-on-this-booking'), 'non-crew supplier view');
  const other = buildTalentAssignmentView(weddingLedgerRow(), OTHER_CREW);
  assert(other.supplierId === OTHER_CREW && other.portionCount === 4, 'second crew member sees the same table');
});

check('TALENT-001: strict re-parse refuses legacy event-level blobs (G4)', () => {
  const row = weddingLedgerRow();
  const legacy = {
    ...row,
    event: {
      occasion: 'WEDDING_ARC',
      days: row.event.days,
      womenOnly: true, // the outlawed event-level flag
    },
  } as unknown as BookingLedgerRow;
  assertThrows(() => appendBookingRow(createBookingRows(), legacy), 'ledger must refuse legacy blob');
  assertThrows(() => buildTalentAssignmentView(legacy, CREW), 'view must refuse legacy blob at the read boundary');
});

// ---------------------------------------------------------------------------
// 6. w5 — R-15 slots, PW-002 §A2.2 machinery, ONB-008 consumption (MATCH-008)
// ---------------------------------------------------------------------------

const TALENT_PAGES = [
  'src/pages/JoinGuild.tsx',
  'src/pages/Talent.tsx',
  'src/pages/TalentProfile.tsx',
];

/** B8-pattern source scan helpers (mirrors wave1-matcher.ts). */
function readRepoFile(rel: string): string {
  const fromCwd = join(process.cwd(), rel);
  const abs = existsSync(fromCwd) ? fromCwd : join(__dirname, '..', '..', rel);
  return readFileSync(abs, 'utf8');
}

function stripComments(src: string): string {
  const noBlock = src.replace(/\/\*[\s\S]*?\*\//g, ' ');
  return noBlock
    .split('\n')
    .map((line) => {
      const m = line.match(/^(.*?[^:"'`\])])\/\/.*$/);
      return m ? m[1] : line;
    })
    .join('\n');
}

check('LOYAL-004: referral-credit slot sample-filled (R-27) and consumed via config, never hardcoded', () => {
  assert(REFERRAL_CREDIT_PKR === 5000, 'REFERRAL_CREDIT_PKR sample-filled per R-27 (was R-15 null)');
  assert(referralCreditAmountPkr() === 5000, 'consumption point reads the filled slot');
  assert(
    referralCreditDisplay(null).includes('set by the desk after the referred project resolves'),
    'placeholder display defers to desk discretion (§1.7.5)',
  );
  assert(referralCreditDisplay(5000) === 'Referral credit: PKR 5,000', 'filled value renders PKR (en-PK grouping)');
  // No hardcode: only deskConfig may define the slot or its display text.
  for (const rel of ['src/pages/JoinGuild.tsx', 'src/lib/desk/loyaltyView.ts']) {
    const src = stripComments(readRepoFile(rel));
    assert(!/REFERRAL_CREDIT_PKR\s*=/.test(src), `${rel} must not assign the slot (import, never hardcode)`);
    assert(!/Referral credit: PKR/.test(src), `${rel} must not hardcode the display literal`);
  }
});

check('PW-002: calculator clamps to the spec-pinned [25,70] scale; refuses non-finite', () => {
  assert(DEPOSIT_TARGET_FLOOR_PERCENT === 25 && DEPOSIT_TARGET_CEILING_PERCENT === 70, '§A2.2 bounds are spec-pinned, not desk input');
  assert(clampDepositTargetPercent(10) === 25, 'below floor clamps up to 25');
  assert(clampDepositTargetPercent(47.4) === 47, 'whole-percent rounding down');
  assert(clampDepositTargetPercent(47.6) === 48, 'whole-percent rounding up');
  assert(clampDepositTargetPercent(90) === 70, 'above ceiling clamps down to 70');
  assertThrows(() => clampDepositTargetPercent(NaN), 'NaN refused, not silently clamped');
  assertThrows(() => clampDepositTargetPercent(Infinity), 'Infinity refused, not silently clamped');
});

check('PW-002: whole-rupee target math', () => {
  assert(computeDepositTargetPkr(400000, 30) === 120000, 'clean percent math');
  assert(computeDepositTargetPkr(100001, 25) === 25000, 'fractional rupees round to whole');
  assertThrows(() => computeDepositTargetPkr(0, 25), 'non-positive total refused');
  assertThrows(() => computeDepositTargetPkr(100.5, 25), 'fractional total refused');
});

check('PW-002: notice artifact links booking + supplier + target + peak basis; basis required', () => {
  const notice = buildDepositNotice({
    bookingId: 'BK-PW2-1',
    supplierId: 'studio-nur',
    totalBookingPkr: 400000,
    targetPercent: 40,
    peakBasis: 'PEAK_MONTH',
    issuedAtIso: '2026-03-10T09:00:00.000Z',
  });
  assert(notice.bookingId === 'BK-PW2-1' && notice.supplierId === 'studio-nur', 'artifact links booking + supplier');
  assert(notice.targetPercent === 40 && notice.targetPkr === 160000, 'target percent + whole-rupee amount');
  assert(notice.peakBasis === 'PEAK_MONTH', 'peak-demand basis recorded (§A2.2)');
  assert(notice.noticeText.includes('§A2.2'), 'formal notice cites §A2.2');
  assert(notice.noticeText.includes('70% cumulative due by T-14'), 'notice states the deposit counts toward the T-14 70%');
  assert(notice.noticeText.includes('binding'), 'receipt makes the supplier commitment binding (§A2.2)');
  assertThrows(
    () =>
      buildDepositNotice({
        bookingId: 'BK-PW2-1',
        supplierId: 'studio-nur',
        totalBookingPkr: 400000,
        targetPercent: 40,
        peakBasis: '   ',
        issuedAtIso: '2026-03-10T09:00:00.000Z',
      }),
    'empty peak basis refused (§A2.2 requires the basis on the notice)',
  );
});

check('PW-002: notice entry is record-only R-08 — DEPOSIT_NOTICE kind, no amountPkr, evidence-anchored', () => {
  const notice = buildDepositNotice({
    bookingId: 'BK-PW2-2',
    supplierId: 'lens-collective',
    totalBookingPkr: 200000,
    targetPercent: 25,
    peakBasis: 'PEAK_MONTH',
    issuedAtIso: '2026-03-11T09:00:00.000Z',
  });
  const entry = depositNoticeEntry(notice);
  assert(entry.kind === 'DEPOSIT_NOTICE', 'entry kind is DEPOSIT_NOTICE');
  assert(entry.amountPkr === undefined, 'a notice is NOT money (R-08) — receipts ride the §3.2 ladder');
  assert(eq(entry.evidence, ['deposit-notice:BK-PW2-2:lens-collective']), 'ledger-referenced evidence anchor');
  assert(entry.depositTargetPercent === 25, 'target recorded on the entry');
  assert(entry.recordedBy === 'DESK', 'desk-recorded');
});

check('PW-002: ledger schema refuses out-of-band targets; boundary 25 and 70 record fine', () => {
  let ledger = createLedger();
  const noticeEntry = (percent: number): LedgerEntryInput => ({
    at: '2026-03-12T09:00:00.000Z',
    kind: 'DEPOSIT_NOTICE',
    bookingId: 'BK-PW2-3',
    supplierId: 'studio-nur',
    depositTargetPercent: percent,
    evidence: ['deposit-notice:test'],
    note: 'test notice',
    recordedBy: 'DESK',
  });
  assertThrows(() => appendEntry(ledger, noticeEntry(24)), 'ledger refuses 24 (below the §A2.2 floor)');
  assertThrows(() => appendEntry(ledger, noticeEntry(71)), 'ledger refuses 71 (above the §A2.2 ceiling)');
  ledger = appendEntry(appendEntry(ledger, noticeEntry(25)), noticeEntry(70));
  const folded = depositNoticesForBooking(ledger, 'BK-PW2-3');
  assert(eq(folded.map((n) => n.targetPercent), [25, 70]), 'fold returns both boundary notices in entry order');
  assert(folded[0].supplierId === 'studio-nur' && folded[1].seq === 2, 'fold is ledger-referenced (seq + supplier)');
  assert(depositNoticesForBooking(ledger, 'BK-UNKNOWN').length === 0, 'no notices projected for an unknown booking');
});

check('PW-002: sliding-factor defaults sample-filled (R-27); unknown basis still null', () => {
  assert(DEPOSIT_SLIDING_FACTORS.length >= 1, 'factor structure present (per-basis slots)');
  const peak = DEPOSIT_SLIDING_FACTORS.find((f) => f.basis === 'PEAK_MONTH');
  assert(
    !!peak && peak.defaultPercent === 40,
    'PEAK_MONTH sample-filled at 40 (R-27; was R-15 null) — a desk overwrite needs zero code change',
  );
  for (const f of DEPOSIT_SLIDING_FACTORS) {
    assert(
      f.defaultPercent === null ||
        (f.defaultPercent >= DEPOSIT_TARGET_FLOOR_PERCENT && f.defaultPercent <= DEPOSIT_TARGET_CEILING_PERCENT),
      `basis ${f.basis}: a filled default stays inside the §A2.2 [25,70] band (or is explicitly null)`,
    );
  }
  assert(suggestedDepositTargetPercent('PEAK_MONTH') === 40, 'the suggestion consumes the filled slot');
  assert(suggestedDepositTargetPercent('UNKNOWN_BASIS') === null, 'unknown basis → null, never invented');
});

check('TN-006: rate-card slot sample-filled (R-27); floors trace to the association schedule, never guess', () => {
  assert(TALENT_RATE_CARD.length === 12, 'registry sample-filled with the 12 launch city/tier rows (R-27; was R-15 empty)');
  assert(Object.isFrozen(TALENT_RATE_CARD), 'registry frozen');
  const sialkotSet = ASSOCIATION_SETS.find((s) => s.id === 'asva-sialkot');
  assert(!!sialkotSet, 'the Sialkot association set is registered (R-27)');
  const hit = rateCardFloorFor('Sialkot', 'CORE');
  assert(
    !!hit && hit.floorDayRatePkr >= sialkotSet.minimumFromPKR,
    'a filled row resolves by city+tier and never undercuts its association minimum (G5)',
  );
  assert(
    rateCardFloorFor('Lahore', 'certified-professional') === undefined,
    'desk tier codes only — a legacy slug is never a silent fallback',
  );
  const emptyCard: readonly TalentRateCardEntry[] = [];
  assert(
    deploymentFloorFor('Lahore', 'CORE', emptyCard).kind === 'PENDING',
    'an unfilled card still yields the explicit PENDING refusal (R-15 refusal kept via injection)',
  );
  for (const row of TALENT_RATE_CARD) {
    const trace = traceCardFloorToSchedule(row.city, row.tier, ASSOCIATION_SETS, TALENT_RATE_CARD);
    assert(
      trace.kind === 'TRACED'
        ? trace.underwritesMinimum
        : trace.kind === 'DESK_HANDOFF',
      `${row.city}/${row.tier}: an association city underwrites its minimum; a desk-set city resolves to DESK_HANDOFF (G5/R-18)`,
    );
  }
});

check('ONB-008: registry sample-filled (R-27); member city routes to its set, non-member still DESK_HANDOFF', () => {
  assert(
    ASSOCIATION_SETS.length === 1 && Object.isFrozen(ASSOCIATION_SETS),
    'registry holds exactly one real association set, frozen',
  );
  const covered = routeUnderfloorCity('Sialkot');
  assert(
    covered.kind === 'ASSOCIATION_SET' && covered.set.id === 'asva-sialkot',
    'a member city routes to its association set — the fill is consumed with zero code change',
  );
  const route = routeUnderfloorCity('Karachi');
  assert(route.kind === 'DESK_HANDOFF', 'a non-member city still hands off to the desk explicitly, never fake coverage');
  assert(route.kind !== 'ASSOCIATION_SET' || !!route.set, 'type narrowing sanity');
});

check('ONB-008: injectable fill — a registered set routes with zero code change', () => {
  const sets: AssociationSet[] = [
    {
      id: 'asvp-sialkot',
      name: 'All Sialkot Videography & Photography Association',
      cities: ['Sialkot'],
      minimumFromPKR: 25000,
    },
  ];
  const route = routeUnderfloorCity('sialkot', sets);
  assert(route.kind === 'ASSOCIATION_SET' && route.set.id === 'asvp-sialkot', 'city hit routes to its set (case-insensitive)');
  assert(routeUnderfloorCity('Gujranwala', sets).kind === 'DESK_HANDOFF', 'non-member city still hands off honestly');
});

check('ONB-008 → MATCH-008: routeBooking carries the underfloor route end-to-end', () => {
  const handoff = routeBooking({ city: 'Karachi' });
  assert(handoff.underfloor.kind === 'DESK_HANDOFF', 'a non-member city exposes the desk-handoff route through the full booking path');
  assert(handoff.underfloor.city === 'Karachi', 'the handoff names the city the desk must confirm');
  const covered = routeBooking({ city: 'Sialkot' });
  assert(
    covered.underfloor.kind === 'ASSOCIATION_SET' && covered.underfloor.set.id === 'asva-sialkot',
    'a member city carries its association route end-to-end (R-27 fill consumed)',
  );
});

// ---------------------------------------------------------------------------
// 7. w5 copy audits — ONB-005 floors-not-quotes, TALENT-003 clean talent copy
// ---------------------------------------------------------------------------

check('ONB-005: TalentProfile states every PKR as a From-floor with the desk-quote fallback', () => {
  const src = stripComments(readRepoFile('src/pages/TalentProfile.tsx'));
  assert(/From PKR /.test(src), 'any rate shown must be a From-floor');
  assert(/Rate advised on enquiry/.test(src), 'desk-quotes fallback present');
  assert(!/guaranteed/i.test(src), 'no guaranteed-rate promise');
  assert(!/\b(fixed|locked)\b/i.test(src), 'no fixed/locked rate promise');
});

check('TALENT-003: no §1.6 tier codes on talent-facing surfaces (B2)', () => {
  for (const rel of TALENT_PAGES) {
    const src = stripComments(readRepoFile(rel));
    assert(!/\bT[123]\b/.test(src), `${rel} leaks a raw tier code`);
  }
});

check('TALENT-003: no guarantee/insured/assured language on talent-facing surfaces (B3/G9)', () => {
  // Scope: supplier-facing pages only. Trust.tsx is client-facing §4.3
  // continuity law and deliberately out of this scan.
  for (const rel of TALENT_PAGES) {
    const src = stripComments(readRepoFile(rel));
    assert(!/\bguarantee/i.test(src), `${rel} uses guarantee language`);
    assert(!/\binsured\b/i.test(src), `${rel} uses insured language`);
    assert(!/\bassured\b/i.test(src), `${rel} uses assured language`);
  }
});

// ---------------------------------------------------------------------------
// 8. w6 — ONB chain: 002 seeding invariant, 003 payout-anchor moments,
//    004 consent capture, 006 portion-level women-only routing, 007
//    whitelist vs association city floors
// ---------------------------------------------------------------------------

check('ONB-002: published from-rates are typed registry facts; unpriced suppliers stay null', () => {
  const active = SUPPLIERS.filter((s) => s.active !== false);
  assert(active.length >= 2, 'registry has active suppliers');
  for (const s of active) {
    const rate = fromRatePkrOf(fromLegacySupplier(s));
    if (s.fromRatePKR === undefined) {
      assert(rate === null, `${s.slug} from-rate must stay null until it is filled (R-15)`);
    } else {
      assert(
        rate === s.fromRatePKR && Number.isInteger(rate) && rate > 0,
        `${s.slug} from-rate must equal its registry value as a positive integer`,
      );
    }
  }
  // Fill shape: a single productFields append seeds an unpriced supplier — zero code change.
  const unpriced = active.map((s) => fromLegacySupplier({ ...s, fromRatePKR: undefined }));
  const seeded = unpriced.map((r, i) =>
    i === 0 ? { ...r, productFields: [{ product: 'wedding-coverage', fromRatePkr: 90000 }] } : r,
  );
  assert(fromRatePkrOf(seeded[0]) === 90000, 'append seeds the public from-rate (§3.3/§1.5)');
  assert(fromRatePkrOf(seeded[1]) === null, 'unfilled suppliers stay null');
});

check('ONB-003: MI4 anchors are the fixed §5.5 enumeration mapped to machine gates', () => {
  assert(
    eq(SUPPLIER_ANCHORS, [
      'SHIFT_LOG',
      'GUILD_DATA_RECEIPT',
      'ALL_SHIFTS_DONE',
      'COMPLETE_BACKUP_REDUNDANT_CUSTODY',
      'HANDOVER_CONFIRMATION',
    ]),
    `anchor enumeration diverged: ${JSON.stringify(SUPPLIER_ANCHORS)}`,
  );
  assert(gateForAnchor('SHIFT_LOG') === 'SHIFT_END', 'shift log anchors SHIFT_END (35%)');
  assert(gateForAnchor('GUILD_DATA_RECEIPT') === 'DATA_WITH_GUILD', 'data receipt anchors DATA_WITH_GUILD (35%)');
  assert(gateForAnchor('ALL_SHIFTS_DONE') === 'ALL_SHIFTS_DONE_COMPLETE_BACKUP', 'all-shifts-done anchors the 20% gate');
  assert(gateForAnchor('COMPLETE_BACKUP_REDUNDANT_CUSTODY') === 'ALL_SHIFTS_DONE_COMPLETE_BACKUP', 'redundant custody anchors the 20% gate');
  assert(gateForAnchor('HANDOVER_CONFIRMATION') === 'FINAL_HANDOVER_CONFIRMED', 'handover anchors the 10% gate');
  assert(gateForAnchor('BOOKED') === null, 'BOOKED carries no anchor');
});

check('ONB-003: anchor moments record as ledger entries; non-anchors (dates) refused', () => {
  const entry = anchorMomentEntry({
    bookingId: 'BK-ONB3',
    supplierId: 'alveena',
    anchor: 'SHIFT_LOG',
    evidence: ['whatsapp:shift-log:2026-04-20'],
    at: '2026-04-20T18:00:00.000Z',
  });
  assert(entry.kind === 'SUPPLIER_ANCHOR_RECORDED', 'entry kind is the anchor-moment kind');
  assert(entry.supplierGate === 'SHIFT_END', 'entry stamps the gate the anchor belongs to');
  assert(eq(entry.evidence, ['SHIFT_LOG', 'whatsapp:shift-log:2026-04-20']), 'anchor id rides the evidence set (R-11 stable strings)');
  assert(entry.amountPkr === undefined, 'an evidence moment is NOT money (R-08)');
  assertThrows(
    () =>
      anchorMomentEntry({
        bookingId: 'BK-ONB3',
        supplierId: 'alveena',
        anchor: 'CALENDAR_DATE_2026_04_20',
        at: '2026-04-20T18:00:00.000Z',
      }),
    'a calendar date is not an anchor (MI4: evidence moments, not dates)',
  );
});

check('ONB-003: release is blocked without RECORDED moments; moments are per booking+supplier', () => {
  let ledger = createLedger();
  const release = () =>
    assertGateReleaseFromLedger({
      ledger,
      bookingId: 'BK-ONB3',
      supplierId: 'alveena',
      fromGate: 'BOOKED',
      toGate: 'SHIFT_END',
      supplierContractPkr: 100000,
      at: '2026-04-21T09:00:00.000Z',
    });
  assertThrows(() => release(), 'no recorded moment → release blocked (§5.5, R-11)');
  ledger = appendEntry(
    ledger,
    anchorMomentEntry({ bookingId: 'BK-ONB3', supplierId: 'alveena', anchor: 'SHIFT_LOG', at: '2026-04-20T18:00:00.000Z' }),
  );
  const rel = release();
  assert(rel.gate === 'SHIFT_END' && rel.amountPkr === 35000, 'recorded moment unblocks the 35% release');
  assert(rel.entry.kind === 'SUPPLIER_PAYOUT_RELEASE', 'release stays the record-only payout kind (R-08)');
  // A moment recorded for ANOTHER booking/supplier does not unblock this one.
  const other = appendEntry(
    createLedger(),
    anchorMomentEntry({ bookingId: 'BK-OTHER', supplierId: 'qamar-studio', anchor: 'SHIFT_LOG', at: '2026-04-20T18:00:00.000Z' }),
  );
  assertThrows(
    () =>
      assertGateReleaseFromLedger({
        ledger: other,
        bookingId: 'BK-ONB3',
        supplierId: 'alveena',
        fromGate: 'BOOKED',
        toGate: 'SHIFT_END',
        supplierContractPkr: 100000,
        at: '2026-04-21T09:00:00.000Z',
      }),
    'evidence is scoped per booking+supplier',
  );
});

check('ONB-003: full machine closure through the ledger — 35+35+20+10, order enforced', () => {
  const contract = 200000;
  let ledger: DeskLedger = createLedger();
  let fromGate: (typeof SUPPLIER_GATES)[number] = 'BOOKED';
  let released = 0;
  for (const gate of SUPPLIER_GATES.slice(1)) {
    for (const anchor of REQUIRED_GATE_EVIDENCE[gate]) {
      ledger = appendEntry(
        ledger,
        anchorMomentEntry({ bookingId: 'BK-ONB3B', supplierId: 'silwat-studio', anchor, at: '2026-05-01T09:00:00.000Z' }),
      );
    }
    const rel = assertGateReleaseFromLedger({
      ledger,
      bookingId: 'BK-ONB3B',
      supplierId: 'silwat-studio',
      fromGate,
      toGate: gate,
      supplierContractPkr: contract,
      at: '2026-05-02T09:00:00.000Z',
    });
    ledger = appendEntry(ledger, rel.entry);
    released += rel.amountPkr;
    fromGate = gate;
  }
  assert(fromGate === 'FINAL_HANDOVER_CONFIRMED', 'machine reached the final gate');
  assert(released === contract, `G1 closure: 35+35+20+10 = 100% through the machine, got ${released}`);
  const state = supplierPayoutStateForBooking(ledger, 'BK-ONB3B', 'silwat-studio');
  assert(state.gate === 'FINAL_HANDOVER_CONFIRMED' && state.releasedPkr === contract, 'read model folds ledger truth');
  // MI1: skipping a gate throws even with the far gate's anchors recorded.
  assertThrows(
    () =>
      assertGateRelease({
        fromGate: 'BOOKED',
        toGate: 'DATA_WITH_GUILD',
        evidence: REQUIRED_GATE_EVIDENCE.DATA_WITH_GUILD,
        bookingId: 'BK-ONB3B',
        supplierId: 'silwat-studio',
        supplierContractPkr: contract,
        at: '2026-05-02T09:00:00.000Z',
      }),
    'gate order cannot be skipped (MI1)',
  );
  assert(eq(SUPPLIER_GATE_TRANCHES, { SHIFT_END: 35, DATA_WITH_GUILD: 35, ALL_SHIFTS_DONE_COMPLETE_BACKUP: 20, FINAL_HANDOVER_CONFIRMED: 10 }), 'tranches pinned 35/35/20/10');
});

check('ONB-003: supplier payout release never derives from calendar dates (MI4)', () => {
  for (const rel of ['src/lib/desk/payouts.ts', 'src/lib/desk/payoutAnchors.ts']) {
    const src = stripComments(readRepoFile(rel));
    assert(!/new Date|Date\.parse|\.getTime\(/.test(src), `${rel} derives from a calendar date`);
  }
});

check('ONB-004: consent = fixed declaration + verifiable evidence artifact (G7)', () => {
  assert((ADDENDUM_KINDS as readonly string[]).join(',') === 'womenOnlyAddendum,dignitasConductAddendum', 'addendum kinds');
  for (const kind of ADDENDUM_KINDS) {
    assert(CONSENT_DECLARATIONS[kind].length > 40, `${kind} carries a substantive fixed declaration`);
  }
  const consent = captureSupplierConsent({
    slug: 'alveena',
    addendum: 'womenOnlyAddendum',
    evidence: ['signed-pdf:woa-alveena-2026'],
    signedAt: '2026-04-01T10:00:00.000Z',
  });
  assert(consent.consentId === 'consent:womenOnlyAddendum:alveena', 'stable consent id (ledger-referenceable)');
  assert(consent.declaration === CONSENT_DECLARATIONS.womenOnlyAddendum, 'declaration is the fixed text');
  assert(eq(consent.evidence, ['signed-pdf:woa-alveena-2026']), 'evidence artifact carried');
  assertThrows(
    () => captureSupplierConsent({ slug: 'alveena', addendum: 'womenOnlyAddendum', evidence: [], signedAt: '2026-04-01T10:00:00.000Z' }),
    'consent without verifiable evidence refused (G7)',
  );
  assertThrows(
    () => captureSupplierConsent({ slug: 'alveena', addendum: 'womenOnlyAddendum', evidence: ['   '], signedAt: '2026-04-01T10:00:00.000Z' }),
    'blank evidence refused (G7)',
  );
});

check('ONB-004: applying consent flips the staged §3.3 state; tamper/duplicate/slug refused', () => {
  assert(SUPPLIERS[0].slug === 'alveena', 'fixture supplier');
  const base = fromLegacySupplier(SUPPLIERS[0]);
  const consent = captureSupplierConsent({
    slug: 'alveena',
    addendum: 'womenOnlyAddendum',
    evidence: ['signed-pdf:woa-alveena-2026'],
    signedAt: '2026-04-01T10:00:00.000Z',
  });
  const signed = applyConsentToRecord(base, consent);
  assert(signed.attestations.womenOnlyAddendum?.signed === true, 'addendum present ONLY once signed (§3.3 staged)');
  assert(signed.attestations.womenOnlyAddendum.evidence === consent.consentId, 'evidence anchors to the consent artifact (R-11)');
  assert(signed.portionWomenOnly.addendumSigned === true, 'staged signing flips the portion flag');
  assert(base.attestations.womenOnlyAddendum === undefined && base.portionWomenOnly.addendumSigned === false, 'source record untouched (append-only)');
  assert(serializeSupplierRecord(signed).length > 0, 'signed record validates against the §3.3 schema');
  const dConsent = captureSupplierConsent({
    slug: 'alveena',
    addendum: 'dignitasConductAddendum',
    evidence: ['signed-pdf:dca-alveena-2026'],
    signedAt: '2026-04-02T10:00:00.000Z',
  });
  const dSigned = applyConsentToRecord(base, dConsent);
  assert(
    dSigned.attestations.dignitasConductAddendum?.signed === true && dSigned.portionWomenOnly.addendumSigned === false,
    'dignitas consent does not flip the women-only flag',
  );
  assertThrows(() => applyConsentToRecord(signed, consent), 'double-signing refused (append-only consent)');
  assertThrows(() => applyConsentToRecord(base, { ...consent, slug: 'qamar-studio' }), 'consent for another supplier refused');
  assertThrows(() => applyConsentToRecord(base, { ...consent, declaration: 'I agree to whatever' }), 'tampered declaration refused — signed text is fixed (G7)');
});

check('ONB-006: routing consumes the §3.3 portion flag — behavior parity on the live registry', () => {
  const plain = routeBooking({ city: 'Sialkot' });
  const women = routeBooking({ city: 'Sialkot', womenOnlyDesired: true });
  assert(plain.lead?.slug === 'alveena' && plain.womenOnlyCapableLead === true, 'T1 rank leads plain routing; capability honest');
  assert(women.lead?.slug === 'alveena' && women.womenOnlyCapableLead === true, 'capable crew leads women-only routing (MATCH-009)');
  const guj = routeBooking({ city: 'Gujranwala' });
  assert(guj.lead?.slug === 'qamar-studio' && guj.womenOnlyCapableLead === false, 'non-capable lead reported honestly (G4)');
});

check('ONB-006: the legacy event-level flag is never consumed for routing (source scan)', () => {
  const src = stripComments(readRepoFile('src/lib/matcherRouting.ts'));
  assert(/portionWomenOnly\.capable/.test(src), 'routing reads the §3.3 portion-level flag');
  assert(!/womenOnlyCrew/.test(src), 'legacy event-level flag absent from routing code (G4)');
  const bridgeAccesses = [...src.matchAll(/legacyProfile\.(\w+)/g)].map((m) => m[1]);
  assert(
    bridgeAccesses.length > 0 && bridgeAccesses.every((f) => f === 'citiesServed'),
    'the bridge profile is reached only for the coverage list — women-only, tier and rate decisions all come from the §3.3 record',
  );
});

check('ONB-007: sample registry (R-27) → covered-but-unseeded cities flag UNSEEDED; non-members NO_ASSOCIATION_SET', () => {
  const report = whitelistFloorReport(SUPPLIERS.map((s) => fromLegacySupplier({ ...s, fromRatePKR: undefined })));
  assert(report.length >= 1, 'report covers the active roster');
  for (const c of report) {
    assert(
      c.status === 'UNSEEDED' || c.status === 'NO_ASSOCIATION_SET',
      `${c.city}: with from-rates stripped only UNSEEDED or NO_ASSOCIATION_SET verdicts are possible — floors are never invented`,
    );
  }
  const firstUnseeded = report.find((c) => c.status === 'UNSEEDED');
  assert(
    !!firstUnseeded && firstUnseeded.status === 'UNSEEDED' && !!firstUnseeded.associationSetId,
    'the sample sets cover real roster cities — a covered supplier with no from-rate is flagged, never silently OK',
  );
  assert(
    eq(flaggedFloorCities(report), report.filter((c) => c.status === 'UNSEEDED')),
    'flag list = exactly the unseeded set (nothing can be under-floor while from-rates stay null)',
  );
});

check('ONB-007: floors sourced from association minimums — under-floor and unseeded flagged', () => {
  const sets: AssociationSet[] = [
    { id: 'asvp-sialkot', name: 'All Sialkot Videography & Photography Association', cities: ['Sialkot'], minimumFromPKR: 25000 },
  ];
  const seed = (r: ReturnType<typeof fromLegacySupplier>, pkr: number) => ({
    ...r,
    productFields: [{ product: 'wedding-coverage', fromRatePkr: pkr }],
  });
  const alveena = fromLegacySupplier({ ...SUPPLIERS[0], fromRatePKR: undefined });
  const unseeded = checkSupplierCityFloors(alveena, sets).find((c) => c.city === 'Sialkot');
  assert(!!unseeded && unseeded.status === 'UNSEEDED' && unseeded.associationSetId === 'asvp-sialkot', 'unseeded in a covered city is flagged, never silently OK (R-15)');
  const under = checkSupplierCityFloors(seed(alveena, 20000), sets).find((c) => c.city === 'Sialkot');
  assert(!!under && under.status === 'UNDER_FLOOR' && under.floorPkr === 25000, 'below the association minimum is flagged (G5)');
  const met = checkSupplierCityFloors(seed(alveena, 25000), sets).find((c) => c.city === 'Sialkot');
  assert(!!met && met.status === 'FLOOR_MET' && met.supplierFromPkr === 25000, 'meeting the minimum passes');
  const lahore = checkSupplierCityFloors(seed(alveena, 25000), sets).find((c) => c.city === 'Lahore');
  assert(!!lahore && lahore.status === 'NO_ASSOCIATION_SET', 'non-member city rides the desk-handoff route, not a violation');
  const report = whitelistFloorReport([seed(alveena, 20000)], sets);
  assert(
    eq(flaggedFloorCities(report), report.filter((c) => c.status === 'UNDER_FLOOR' || c.status === 'UNSEEDED')),
    'flag list = under-floor ∪ unseeded (never silent, never invented)',
  );
});

// ---------------------------------------------------------------------------
// 9. w7 — TN chain: §A1 talent network (candidate machine, unified gateway,
//    TVC rubric + registry, MSA, deployment floors, asset standard, due
//    process, roster, playbook bundle, franchise seams)
// ---------------------------------------------------------------------------

const TN_T0 = '2026-09-16T10:00:00.000Z';
const TN_T1 = '2026-09-16T11:00:00.000Z';
const TN_T2 = '2026-09-16T12:00:00.000Z';
const TN_T3 = '2026-09-16T13:00:00.000Z';
const TN_T4 = '2026-09-16T14:00:00.000Z';
const TN_T5 = '2026-09-16T15:00:00.000Z';
const TN_LATER = '2026-09-20T09:00:00.000Z';

const tnRecord = (i: number) => fromLegacySupplier(SUPPLIERS[i]);

const tnWalkToPool = (rec: ReturnType<typeof fromLegacySupplier>, gatewayRef: string) => {
  let c = openCandidate({ record: rec, gatewayRef, at: TN_T0 });
  c = transitionCandidate(c, 'TESTING', { at: TN_T1, evidence: [`desk:screening:${rec.slug}`] });
  c = transitionCandidate(c, 'VETTED', { at: TN_T2, evidence: [`tvc:${rec.slug}:1`] });
  return transitionCandidate(c, 'POOL_ACTIVE', { at: TN_T3, evidence: [`desk:pool-activation:${rec.slug}`] });
};

// Licensee-grade TVC config for the exact-math assertions (the production
// TVC_ASSOCIATION_CONFIG is R-27 sample-filled at 80/85/75/70, equal
// weights); domains indexed off the fixed tuple.
const TN_TVC_CONFIG = [
  { domain: TVC_DOMAIN_IDS[0], passScore: 70, weight: 2 },
  { domain: TVC_DOMAIN_IDS[1], passScore: 70, weight: 1 },
  { domain: TVC_DOMAIN_IDS[2], passScore: 70, weight: 1 },
  { domain: TVC_DOMAIN_IDS[3], passScore: 70, weight: 1 },
];

const tnGradeAll = (scores: Record<string, number>) =>
  TVC_DOMAIN_IDS.map((id) => recordTvcDomainResult({ domain: id, score: scores[id], artifactRef: `desk:tvc-sample:${id}` }));

const TN_PASS_RESULTS = tnGradeAll({ FILE_METADATA: 80, DUAL_SLOT_REDUNDANCY: 90, RAW_TURNAROUND: 80, PROXY_SPEED: 70 });
const TN_FAIL_RESULTS = tnGradeAll({ FILE_METADATA: 90, DUAL_SLOT_REDUNDANCY: 90, RAW_TURNAROUND: 90, PROXY_SPEED: 60 });

check('TN-001: §A1.1 candidate machine — open/round-trip, legal walk, tvc-gated VETTED, REVOKED terminal', () => {
  assert(CANDIDATE_STATUSES.length === 7, '7 statuses: APPLIED TESTING VETTED POOL_ACTIVE DEPLOYED SUSPENDED REVOKED');
  const rec = tnRecord(0);
  assertThrows(() => openCandidate({ record: rec, gatewayRef: '   ', at: TN_T0 }), 'blank gatewayRef refused — every candidate enters through the unified gateway (TN-002)');
  const opened = openCandidate({ record: rec, gatewayRef: 'gateway:alveena:0001', at: TN_T0 });
  assert(opened.candidateId === 'candidate:alveena' && opened.status === 'APPLIED', 'opens at APPLIED with candidate:<slug> identity');
  assert(opened.tvcResultIds.length === 0 && opened.statusHistory.length === 0, 'fresh candidate: no TVC refs, no history');
  const rt = parseCandidate(JSON.parse(serializeCandidate(opened)));
  assert(eq(rt, opened), 'serialize → parse round-trip is lossless');
  assertThrows(() => transitionCandidate(opened, 'DEPLOYED', { at: TN_T1, evidence: ['desk:x'] }), 'APPLIED → DEPLOYED is not an edge');
  assertThrows(() => transitionCandidate(opened, 'TESTING', { at: TN_T1, evidence: ['   '] }), 'empty evidence refused (R-11)');
  const testing = transitionCandidate(opened, 'TESTING', { at: TN_T1, evidence: ['desk:screening:alveena'] });
  assertThrows(() => transitionCandidate(testing, 'VETTED', { at: TN_T2, evidence: ['desk:vouched-for'] }), 'VETTED without a tvc: ref refused — pass is never self-attested (R-11)');
  const vetted = transitionCandidate(testing, 'VETTED', { at: TN_T2, evidence: ['tvc:alveena:1'] });
  assert(eq(vetted.tvcResultIds, ['tvc:alveena:1']), 'the tvc: ref is consumed onto the candidate');
  const pooled = transitionCandidate(vetted, 'POOL_ACTIVE', { at: TN_T3, evidence: ['desk:pool-activation:alveena'] });
  const deployed = transitionCandidate(pooled, 'DEPLOYED', { at: TN_T4, evidence: ['desk:deployment:alveena:0001'] });
  const returned = transitionCandidate(deployed, 'POOL_ACTIVE', { at: TN_T5, evidence: ['desk:deployment-complete:alveena:0001'] });
  assert(returned.status === 'POOL_ACTIVE' && returned.statusHistory.length === 5, 'full legal walk APPLIED→TESTING→VETTED→POOL_ACTIVE→DEPLOYED→POOL_ACTIVE');
  const revoked = transitionCandidate(returned, 'REVOKED', { at: TN_T5, evidence: ['dueprocess:alveena:decision:4'] });
  assertThrows(() => transitionCandidate(revoked, 'POOL_ACTIVE', { at: TN_T5, evidence: ['desk:reinstate'] }), 'REVOKED is terminal');
});

check('TN-002: unified gateway — strict schema refuses B8 probes; one submission path compiles the desk brief', () => {
  const app = {
    work_mode: 'individual_crew',
    craft_family: 'capture',
    craft: 'Lead photographer',
    name: 'Ayesha Khan',
    homeCity: 'Sialkot',
    workCities: ['Sialkot', 'Lahore'],
    phone: '+92 300 1234567',
    womenOnlyCapable: true,
    availability: ['weekends'],
    links: 'https://example.com/ayesha',
  };
  assertThrows(() => parseTalentApplication({ ...app, budget: 5000 }), 'B8 probe key refused by the strict schema (§5.8)');
  assertThrows(() => submitTalentApplication({ ...app, guests: 250 }), 'B8 probe key refused on the submission path too');
  const sub = submitTalentApplication(app);
  assert(sub.brief.includes("Hello — I'd like to apply for accreditation with Photo Studio Network."), 'the ONE desk brief builder compiles the talent brief (MATCH-011 rail)');
  assert(sub.brief.includes('Name: Ayesha Khan') && sub.brief.includes('City: Sialkot — works in Sialkot, Lahore'), 'brief carries the application verbatim');
  assert(sub.brief.includes('Women-only assignments: yes, I can take them'), '§1.6 portion-level attestation rides the brief');
  assert(sub.whatsappHref.startsWith('https://wa.me/'), 'single desk line — the wa.me href (wave-1 rail)');
  const other = submitTalentApplication({ ...app, craft: 'other', otherCraft: '  Cinematography  ' });
  assert(other.brief.includes('Craft: Cinematography'), 'craft resolution: other + otherCraft is trimmed and used');
  // B8 source audit over the talent pages (mechanical, comment-stripped)
  const B8 = [/budget/i, /guests/i, /venue/i, /coverage/i, /deliverables/i, /motivation/i, /second[\s-]?shooter/i];
  for (const rel of TALENT_PAGES) {
    const src = stripComments(readRepoFile(rel));
    for (const p of B8) {
      assert(!p.test(src), `${rel} carries a banned intake probe pattern: ${p}`);
    }
  }
  const joinSrc = stripComments(readRepoFile('src/pages/JoinGuild.tsx'));
  assert(/unified talent gateway/.test(joinSrc), 'JoinGuild harvest note: the page defers to src/lib/talent/gateway.ts (§A1.1)');
});

check('TN-003: TVC rubric — null thresholds refused (R-15), filled config computes, checkpoint semantics', () => {
  assert(TVC_DOMAIN_IDS.length === 4, '4 fixed operator-declared domains');
  const productionOutcome = computeTvcOutcome(TN_PASS_RESULTS, TVC_ASSOCIATION_CONFIG);
  assert(
    productionOutcome.passed && productionOutcome.compositeScore === 80,
    'R-27 sample thresholds compute: 80/90/80/70 vs the 80/85/75/70 bar, equal weights → composite 80, every domain passes',
  );
  const nullBar = TN_TVC_CONFIG.map((c) => ({ ...c, passScore: null }));
  assertThrows(
    () => computeTvcOutcome(TN_PASS_RESULTS, nullBar),
    'null thresholds refused via injection — pass/fail is never computed against a guessed bar (R-15 refusal kept)',
  );
  assertThrows(() => recordTvcDomainResult({ domain: TVC_DOMAIN_IDS[0], score: 101, artifactRef: 'desk:x' }), 'score > 100 refused');
  assertThrows(() => recordTvcDomainResult({ domain: TVC_DOMAIN_IDS[0], score: 50, artifactRef: '   ' }), 'blank artifact ref refused (R-11)');
  assertThrows(() => computeTvcOutcome(TN_PASS_RESULTS.slice(1), TN_TVC_CONFIG), 'missing domain refused — all 4 fixed domains, exactly once');
  assertThrows(() => computeTvcOutcome([TN_PASS_RESULTS[0], ...TN_PASS_RESULTS], TN_TVC_CONFIG), 'duplicate domain refused');
  const pass = computeTvcOutcome(TN_PASS_RESULTS, TN_TVC_CONFIG);
  assert(pass.passed && pass.compositeScore === 80, 'all domains pass; composite = rounded weighted mean (80·2 + 90 + 80 + 70) / 5 = 80');
  const fail = computeTvcOutcome(TN_FAIL_RESULTS, TN_TVC_CONFIG);
  assert(!fail.passed && fail.compositeScore === 84, 'checkpoint semantics: one failed domain fails the TVC even at composite 84');
});

check('TN-004: TVC registry — derived attempts, retest chain rules, budget 3, vetting refs are tvc: ids', () => {
  assert(TVC_RETEST_MAX_ATTEMPTS === 3, 'fixed retest policy: 3 attempts including the first');
  const cand = 'candidate:alveena';
  const failOutcome = computeTvcOutcome(TN_FAIL_RESULTS, TN_TVC_CONFIG);
  const passOutcome = computeTvcOutcome(TN_PASS_RESULTS, TN_TVC_CONFIG);
  let reg = recordTvcResult(EMPTY_TVC_REGISTRY, { candidateId: cand, at: TN_T2, outcome: failOutcome, artifacts: ['desk:tvc-run:alveena:1'] });
  assert(eq(resultsForCandidate(reg, cand).map((r) => r.resultId), ['tvc:alveena:1']), 'attempt number derived from the registry; id tvc:<slug>:<attempt>');
  assertThrows(() => recordTvcResult(reg, { candidateId: cand, at: TN_T2, outcome: failOutcome, artifacts: ['desk:tvc-run:alveena:2'] }), 'attempt 2 without retestOf refused');
  assertThrows(() => recordTvcResult(reg, { candidateId: cand, at: TN_T2, outcome: failOutcome, artifacts: ['desk:tvc-run:alveena:2'], retestOf: 'tvc:alveena:9' }), 'retestOf must cite the immediately previous result');
  assertThrows(() => recordTvcResult(reg, { candidateId: cand, at: TN_T2, outcome: passOutcome, artifacts: ['  '] }), 'blank artifact refs refused (R-11)');
  reg = recordTvcResult(reg, { candidateId: cand, at: TN_T2, outcome: failOutcome, artifacts: ['desk:tvc-run:alveena:2'], retestOf: 'tvc:alveena:1' });
  reg = recordTvcResult(reg, { candidateId: cand, at: TN_T2, outcome: passOutcome, artifacts: ['desk:tvc-run:alveena:3'], retestOf: 'tvc:alveena:2' });
  assert(eq(resultsForCandidate(reg, cand).map((r) => r.attempt), [1, 2, 3]), 'retest chain recorded in order, failures included as evidence');
  assertThrows(() => recordTvcResult(reg, { candidateId: cand, at: TN_T2, outcome: passOutcome, artifacts: ['desk:tvc-run:alveena:4'], retestOf: 'tvc:alveena:3' }), 'retest budget exhausted at 3 — further attempts are a desk decision outside the registry');
  assert(eq(vettingRefsFor(reg, cand), ['tvc:alveena:3']), 'vetting refs = PASSED outcomes only, each carrying the tvc: prefix the machine gates on');
  assert(vettingRefsFor(reg, 'candidate:qamar-studio').length === 0, 'no refs for a candidate with no registry history');
  const reg2 = recordTvcResult(EMPTY_TVC_REGISTRY, { candidateId: 'candidate:silwat-studio', at: TN_T2, outcome: passOutcome, artifacts: ['desk:tvc-run:silwat-studio:1'] });
  assertThrows(() => recordTvcResult(reg2, { candidateId: 'candidate:silwat-studio', at: TN_T2, outcome: passOutcome, artifacts: ['desk:tvc-run:silwat-studio:2'], retestOf: 'tvc:silwat-studio:1' }), 'a passed TVC is never retested');
});

check('TN-005: MSA — tripartite registry, signing refusals, gate rejections, contract-layer deployment gate', () => {
  assert(eq(MSA_PARTIES, ['NETWORK', 'STUDIO', 'CLIENT']), 'tripartite party order (§A3.3, R-17)');
  assert(activeMsaTemplate(TN_LATER).version === 'MSA-v1', 'registry template in force at the desk date');
  assertThrows(() => activeMsaTemplate('2026-01-01T00:00:00.000Z'), 'no template in force before the effective date');
  assertThrows(() => signStudioMsa({ studioSlug: 'alveena', templateVersion: 'MSA-v0', signedAt: TN_T0, evidence: ['desk:x'] }), 'unknown template version refused');
  assertThrows(() => signStudioMsa({ studioSlug: 'alveena', templateVersion: 'MSA-v1', signedAt: TN_T0, evidence: ['   '] }), 'empty signing evidence refused (R-11)');
  const msa = signStudioMsa({ studioSlug: 'alveena', templateVersion: 'MSA-v1', signedAt: TN_T0, evidence: ['desk:msa-scan:alveena'] });
  assert(msa.active && msa.expiresAt === null, 'signed MSA is active and runs until revoked (TERM-RECORD)');
  assert(msaGateFor(msa, TN_LATER).ok, 'gate ok for the signed MSA');
  assert(msaGateFor(null, TN_T0).rejection === 'MISSING', 'gate rejection: MISSING');
  assert(msaGateFor({ ...msa, active: false }, TN_T0).rejection === 'INACTIVE', 'gate rejection: INACTIVE');
  assert(msaGateFor({ ...msa, templateVersion: 'MSA-v0' }, TN_T0).rejection === 'UNKNOWN_TEMPLATE_VERSION', 'gate rejection: UNKNOWN_TEMPLATE_VERSION');
  const expiring = signStudioMsa({ studioSlug: 'alveena', templateVersion: 'MSA-v1', signedAt: TN_T0, evidence: ['desk:msa-scan:alveena'], expiresAt: '2026-09-18T00:00:00.000Z' });
  assert(msaGateFor(expiring, '2026-09-17T00:00:00.000Z').ok, 'unexpired term gates ok');
  assert(msaGateFor(expiring, '2026-09-18T00:00:00.000Z').rejection === 'EXPIRED', 'gate rejection: EXPIRED at the boundary (expiresAt ≤ at)');
  assertThrows(() => assertDeploymentMsaGate({ studioSlug: 'qamar-studio', msa: undefined, at: TN_T0 }), 'deployment request without an MSA rejected at the contract layer (§A1.2)');
  assert(eq(assertDeploymentMsaGate({ studioSlug: 'alveena', msa, at: TN_LATER }), msa), 'gated deployment passes the MSA through');
});

check('TN-006: deployment floors — PENDING refusals on the empty production card; injected card TRACED to association minimums', () => {
  assert(deploymentFloorFor('Lahore', 'certified-professional').kind === 'PENDING', 'empty production card → PENDING (R-15)');
  assertThrows(() => assertDeploymentFloor('Lahore', 'certified-professional'), 'assert refuses to price against a desk-pending card');
  assert(traceCardFloorToSchedule('Lahore', 'certified-professional').kind === 'PENDING', 'trace stays PENDING pre-fill');
  const sets = [{ id: 'asvp-sialkot', name: 'All Sialkot Videography & Photography Association', cities: ['Sialkot'], minimumFromPKR: 25000 }];
  const card = [
    { city: 'Sialkot', tier: 'certified-professional', floorDayRatePkr: 30000 },
    { city: 'Sialkot', tier: 'emerging', floorDayRatePkr: 20000 },
    { city: 'Multan', tier: 'certified-professional', floorDayRatePkr: 28000 },
  ];
  const traced = traceCardFloorToSchedule('Sialkot', 'certified-professional', sets, card);
  assert(traced.kind === 'TRACED' && traced.underwritesMinimum && traced.associationSetId === 'asvp-sialkot', 'floor ≥ association minimum: TRACED (§1.5/G5)');
  assert(assertCardFloorTraceable(traced).kind === 'TRACED', 'traceable floor asserts clean');
  assertThrows(() => assertCardFloorTraceable(traceCardFloorToSchedule('Sialkot', 'emerging', sets, card)), 'undercut floor refused: card 20000 < association minimum 25000 (R-18/G5 — floors are minimum underwriting rates)');
  const handoff = traceCardFloorToSchedule('Multan', 'certified-professional', sets, card);
  assert(handoff.kind === 'DESK_HANDOFF' && handoff.floorDayRatePkr === 28000, 'uncovered city → explicit desk-handoff underwrite, never silently unanchored');
  const floor = deploymentFloorFor('Sialkot', 'certified-professional', card);
  assert(floor.kind === 'FLOOR' && floor.entry.floorDayRatePkr === 30000, 'injected card yields the underwriting floor');
});

check('TN-007: asset-handling standard — single source of truth with the §1.2 20% release anchor', () => {
  assert(TWENTY_PERCENT_GATE === 'ALL_SHIFTS_DONE_COMPLETE_BACKUP', 'the §1.2 gate this standard feeds');
  assert(eq(twentyPercentAnchorEvidence(), REQUIRED_GATE_EVIDENCE[TWENTY_PERCENT_GATE]), 'anchors are READ from the payout gate table — the standard and the gate cannot drift');
  assert(eq(twentyPercentAnchorEvidence(), ['ALL_SHIFTS_DONE', 'COMPLETE_BACKUP_REDUNDANT_CUSTODY']), 'the 20% anchor requires BOTH shifts-done and redundant-custody evidence');
  assert(ASSET_HANDLING_STANDARD.length === 3, 'obligations: dual-slot write, redundant custody, no sole-copy handover');
  assert(ASSET_HANDLING_STANDARD.every((o) => o.obligation.length > 0 && o.specAnchor.length > 0 && o.evidenceAnchors.length > 0), 'every obligation cites its spec anchor + evidence anchors');
  assert(eq(ASSET_HANDLING_STANDARD[2].evidenceAnchors, REQUIRED_GATE_EVIDENCE.FINAL_HANDOVER_CONFIRMED), 'handover obligation feeds the §1.2 handover gate');
  assert(eq(assetComplianceFor([]).missingAnchors, ['ALL_SHIFTS_DONE', 'COMPLETE_BACKUP_REDUNDANT_CUSTODY']), 'pre-check reports what is missing, without throwing');
  assert(!assetComplianceFor(['ALL_SHIFTS_DONE']).compliant, 'half the anchor is still non-compliant (G2)');
  assertThrows(() => assertTwentyPercentAnchorReady(['ALL_SHIFTS_DONE']), 'a deployment cannot pass the 20% anchor on partial evidence');
  assert(assetComplianceFor(['ALL_SHIFTS_DONE', 'COMPLETE_BACKUP_REDUNDANT_CUSTODY', 'EXTRA']).compliant, 'full anchor evidence (plus extras) is compliant');
});

check('TN-008: due-process chain — no skipped steps, decision applied through the §A1.1 machine', () => {
  const rec = tnRecord(1);
  let c = tnWalkToPool(rec, `gateway:${rec.slug}:0001`);
  let chain = recordViolation({ studioSlug: rec.slug, ref: `dueprocess:${rec.slug}:violation:1`, at: TN_T3, evidence: ['desk:violation-log:qamar-studio:1'] });
  assert(chain.stage === 'VIOLATION_RECORDED' && chain.artifacts.length === 1, 'step 1: violation evidence recorded');
  assertThrows(() => holdReview({ chain, ref: `dueprocess:${rec.slug}:review:1`, noticeRef: `dueprocess:${rec.slug}:notice:1`, at: TN_T4, evidence: ['desk:x'] }), 'review before notice refused — due process cannot skip steps');
  assertThrows(() => issueNotice({ chain, ref: `dueprocess:${rec.slug}:notice:1`, violationRef: `dueprocess:${rec.slug}:violation:99`, at: TN_T4, evidence: ['desk:x'] }), 'notice must cite a recorded violation artifact');
  chain = issueNotice({ chain, ref: `dueprocess:${rec.slug}:notice:1`, violationRef: `dueprocess:${rec.slug}:violation:1`, at: TN_T4, evidence: ['desk:notice-sent'] });
  assertThrows(() => decideDueProcessOutcome({ chain, reviewRef: `dueprocess:${rec.slug}:review:1`, decision: 'SUSPENDED', at: TN_T5, evidence: ['desk:x'] }), 'decision before a held review refused');
  chain = holdReview({ chain, ref: `dueprocess:${rec.slug}:review:1`, noticeRef: `dueprocess:${rec.slug}:notice:1`, at: TN_T4, evidence: ['desk:review-minutes'] });
  chain = decideDueProcessOutcome({ chain, reviewRef: `dueprocess:${rec.slug}:review:1`, decision: 'SUSPENDED', at: TN_T5, evidence: ['desk:decision-memo'] });
  assert(chain.decision === 'SUSPENDED' && chain.decisionRef === `dueprocess:${rec.slug}:decision:4`, 'decision ref derived from the chain (4th artifact)');
  assertThrows(() => applyDueProcessDecision({ ...chain, decision: undefined, decisionRef: undefined }, c, TN_T5), 'nothing to apply without a decided outcome');
  c = applyDueProcessDecision(chain, c, TN_T5);
  const applied = c.statusHistory[c.statusHistory.length - 1];
  assert(applied.from === 'POOL_ACTIVE' && applied.to === 'SUSPENDED' && c.status === 'SUSPENDED', 'SUSPENDED applied THROUGH the machine — a legal edge only');
  assert(applied.evidence.includes(`dueprocess:${rec.slug}:decision:4`), 'application cites the decision artifact (R-11)');
  const revokedC = transitionCandidate(c, 'REVOKED', { at: TN_T5, evidence: ['desk:escalation:qamar-studio'] });
  assert(revokedC.status === 'REVOKED', 'SUSPENDED → REVOKED escalation stays machine-gated');
});

check('TN-009: deployment-ready roster — status ∩ record-active ∩ MSA gate; no desk codes on the public contract', () => {
  const msa = signStudioMsa({ studioSlug: 'alveena', templateVersion: 'MSA-v1', signedAt: TN_T0, evidence: ['desk:msa-scan:alveena'] });
  const msaFor = (slug: string) => (slug === 'alveena' ? msa : undefined);
  const pooledA = tnWalkToPool(tnRecord(0), 'gateway:alveena:0002');
  const pooledB = tnWalkToPool(tnRecord(1), `gateway:${tnRecord(1).slug}:0002`); // POOL_ACTIVE, no MSA on file
  const applied = openCandidate({ record: tnRecord(2), gatewayRef: `gateway:${tnRecord(2).slug}:0002`, at: TN_T0 }); // APPLIED
  const inactive = tnWalkToPool({ ...tnRecord(2), status: { active: false } }, `gateway:${tnRecord(2).slug}:0003`); // record inactive
  const view = deploymentReadyRoster([pooledA, pooledB, applied, inactive], msaFor, TN_LATER);
  assert(eq(view.entries.map((e) => e.candidateId), ['candidate:alveena']), 'roster = status ∧ record-active ∧ MSA-ok, nothing else');
  assert(
    eq(
      view.excluded.map((x) => `${x.candidateId}:${x.reason}`).sort(),
      [`candidate:${tnRecord(1).slug}:MSA_GATE`, `candidate:${tnRecord(2).slug}:NOT_POOL_ACTIVE`, `candidate:${tnRecord(2).slug}:RECORD_INACTIVE`].sort(),
    ),
    'every exclusion is explicit and typed — an under-filled roster is a desk-visible fact',
  );
  const entry = view.entries[0];
  assert(!('tiering' in entry) && !('status' in entry), 'public contract carries no desk tier codes or machine state (B2)');
  assert(entry.womenOnlyCapable === tnRecord(0).portionWomenOnly.capable, '§1.6 portion-level capability rides the roster (G4, MATCH-009)');
  assert(entry.crafts.length > 0 && entry.workCities.length > 0, 'public operational language: crafts + city coverage from the legacy bridge');
});

check('TN-010: playbook bundle — five §A1.3 parts, assembly-only re-exports stay live', () => {
  assert(PLAYBOOK_PARTS.length === 5, 'the five licensable bundle parts');
  assert(PLAYBOOK_PARTS.every((p) => p.specAnchor.length > 0 && p.module.length > 0), 'every part cites its spec anchor + implementing module');
  const pbCand = pbOpenCandidate({ record: tnRecord(0), gatewayRef: 'gateway:alveena:0003', at: TN_T0 });
  assert(pbCand.status === 'APPLIED' && pbCand.candidateId === 'candidate:alveena', 'candidate machine reachable through the bundle');
  const pbOutcome = pbComputeTvcOutcome(TN_PASS_RESULTS, TN_TVC_CONFIG);
  assert(pbOutcome.passed && pbOutcome.compositeScore === 80, 'TVC engine reachable through the bundle with identical math');
});

check('TN-011: franchise seams — a licensee boots the SAME engines under its own config, zero code change', () => {
  assert(FRANCHISE_SEAMS.length === 4, 'seams: city-floors sets, rate card, TVC thresholds, registry anchor');
  assert(COMPETITION_LAW_ANNOTATION.specAnchor === '§A1.4' && COMPETITION_LAW_ANNOTATION.status.includes('non-blocking'), '§A1.4 competition-law annotation recorded, non-blocking; no code depends on it');
  const cfg: FranchiseConfig = {
    associationId: 'assoc-lahore-photography',
    associationName: 'Lahore Photography Association',
    registryAnchor: 'registry:assoc-lahore-photography',
    associationSets: [{ id: 'lpa-sets', name: 'LPA City Floors', cities: ['Sialkot'], minimumFromPKR: 30000 }],
    rateCard: [{ city: 'Sialkot', tier: 'certified-professional', floorDayRatePkr: 35000 }],
    tvcConfig: TN_TVC_CONFIG,
  };
  const net = bootFranchiseNetwork(cfg);
  const route = net.routeCity('Sialkot');
  assert(route.kind === 'ASSOCIATION_SET' && route.set.id === 'lpa-sets', 'seam 1: §1.5 routing under the licensee sets');
  assert(net.routeCity('Multan').kind === 'DESK_HANDOFF', 'uncovered city still routes to explicit desk handoff');
  const floor = net.deploymentFloor('Sialkot', 'certified-professional');
  assert(floor.kind === 'FLOOR' && floor.entry.floorDayRatePkr === 35000, 'seam 2: underwriting floors under the licensee card (R-15 refusals kept)');
  assert(net.traceCardFloor('Sialkot', 'certified-professional').kind === 'TRACED', 'G5 trace holds inside the franchise');
  const outcome = net.tvcOutcome(TN_PASS_RESULTS);
  assert(outcome.passed && outcome.compositeScore === 80, 'seam 3: TVC under the licensee thresholds');
  assert(net.config.registryAnchor === 'registry:assoc-lahore-photography', 'seam 4: the licensee registry anchor');
  assertThrows(
    () => bootFranchiseNetwork({ ...cfg, tvcConfig: TN_TVC_CONFIG.map((c) => ({ ...c, passScore: null })) }),
    'null thresholds refused at boot — a licensee fills its own bar (R-15 refusal kept via injection)',
  );
  assertThrows(
    () =>
      bootFranchiseNetwork({
        ...cfg,
        rateCard: [{ city: 'Sialkot', tier: 'certified-professional', floorDayRatePkr: 29000 }],
      }),
    'G5 inside the franchise: an undercut card row refuses the boot (29000 < 30000)',
  );
});

// ---------------------------------------------------------------------------
// 10. w8/w9 — TALENT-002/004 payout visibility + women-only gate,
//     LOYAL-002/003/005 accrual–redemption–reconciliation, PW-003 interim
//     deposits + §1.4 invariant, DIGN-002…005 channel isolation audits
// ---------------------------------------------------------------------------

const STANDARD_PAGE_PATHS = [
  'src/pages/Index.tsx',
  'src/pages/JoinGuild.tsx',
  'src/pages/LongTailLanding.tsx',
  'src/pages/Match.tsx',
  'src/pages/NotFound.tsx',
  'src/pages/Talent.tsx',
  'src/pages/TalentProfile.tsx',
  'src/pages/Trust.tsx',
];

const standardPageSources = () =>
  STANDARD_PAGE_PATHS.map((p) => ({ path: p, source: stripComments(readRepoFile(p)) }));

function seedOf(slug: string) {
  const s = SUPPLIERS.find((x) => x.slug === slug);
  if (!s) throw new Error(`registry seed missing: ${slug}`);
  return s;
}

check('TALENT-002: payout visibility is ledger-true — anchors, releases, actuals only (MI4)', () => {
  let ledger = createLedger();
  const momentAt = '2026-05-01T18:00:00.000Z';
  const releaseAt = '2026-05-02T09:00:00.000Z';
  const pre = payoutVisibilityForBooking(ledger, 'BK-TAL-2', CREW);
  assert(pre.currentGate === 'BOOKED' && pre.releasedPkr === 0, 'pre-anchor: BOOKED gate, zero released — no projected pay');
  assert(pre.anchors.length === 5, `five §5.5 anchors, got ${pre.anchors.length}`);
  const shiftPre = pre.anchors.find((a) => a.anchor === 'SHIFT_LOG');
  assert(!!shiftPre && shiftPre.gate === 'SHIFT_END' && shiftPre.tranchePercent === 35, 'SHIFT_LOG anchors the 35% SHIFT_END gate');
  ledger = appendEntry(
    ledger,
    anchorMomentEntry({ bookingId: 'BK-TAL-2', supplierId: CREW, anchor: 'SHIFT_LOG', evidence: ['whatsapp:shift-log:2026-05-01'], at: momentAt }),
  );
  const shiftMid = payoutVisibilityForBooking(ledger, 'BK-TAL-2', CREW).anchors.find((a) => a.anchor === 'SHIFT_LOG');
  assert(!!shiftMid && shiftMid.anchorRecorded && shiftMid.anchorRecordedAt === momentAt && !shiftMid.gateReleased, 'recorded moment shows; release still blocked');
  // The moment is per booking+supplier: another supplier cannot ride it.
  assertThrows(
    () =>
      assertGateReleaseFromLedger({
        ledger,
        bookingId: 'BK-TAL-2',
        supplierId: OTHER_CREW,
        fromGate: 'BOOKED',
        toGate: 'SHIFT_END',
        supplierContractPkr: 100000,
        at: releaseAt,
      }),
    'another supplier cannot release on this moment',
  );
  const release = assertGateReleaseFromLedger({
    ledger,
    bookingId: 'BK-TAL-2',
    supplierId: CREW,
    fromGate: 'BOOKED',
    toGate: 'SHIFT_END',
    supplierContractPkr: 100000,
    at: releaseAt,
  });
  assert(release.gate === 'SHIFT_END' && release.amountPkr === 35000, 'release = the published 35% tranche of the contract');
  ledger = appendEntry(ledger, release.entry);
  const post = payoutVisibilityForBooking(ledger, 'BK-TAL-2', CREW);
  assert(post.currentGate === 'SHIFT_END' && post.releasedPkr === 35000, 'gate + released actuals fold from ledger truth');
  const shiftPost = post.anchors.find((a) => a.anchor === 'SHIFT_LOG');
  assert(!!shiftPost && shiftPost.gateReleased && shiftPost.gateReleasedAt === releaseAt, 'release clock folded');
});

check('TALENT-004: women-only gate refuses per supplier; consent capture clears; drill evidence is the anchor', () => {
  const row = weddingLedgerRow();
  // Booking-matched records synthesized from registry seeds (slug re-keyed).
  const studioNur = parseSupplierRecord({ ...fromLegacySupplier(seedOf('alveena')), slug: CREW }); // capable, unsigned
  const lensCollective = parseSupplierRecord({ ...fromLegacySupplier(seedOf('qamar-studio')), slug: OTHER_CREW }); // not capable
  assert(flaggedWomenOnlyPortions(row).length === 2, 'two portion-level flags engage the gate (G4)');
  const gate = womenOnlyGateFor(row, [studioNur, lensCollective]);
  assert(!gate.ok, 'gate engaged');
  assert(
    eq(gate.refusals, [
      { supplierId: CREW, reason: 'ADDENDUM_UNSIGNED' },
      { supplierId: OTHER_CREW, reason: 'NOT_CAPABLE' },
    ]),
    `refusals in supplierIds order with typed reasons: ${JSON.stringify(gate.refusals)}`,
  );
  assertThrows(() => assertWomenOnlyAssignment(row, [studioNur, lensCollective]), 'hard gate refuses the deploy');
  assertThrows(() => womenOnlyDrillEvidence(studioNur), 'drill evidence never fabricated from an unsigned record');
  // Consent capture flips the §3.3 staged state — capability unchanged.
  const consent = captureSupplierConsent({
    slug: CREW,
    addendum: 'womenOnlyAddendum',
    evidence: ['signed-pdf:wo-studio-nur'],
    signedAt: '2026-04-15T09:00:00.000Z',
  });
  const signedNur = applyConsentToRecord(studioNur, consent);
  assert(signedNur.portionWomenOnly.addendumSigned === true && signedNur.portionWomenOnly.capable === true, 'staged signing flips only the addendum flag');
  assert(eq(womenOnlyDrillEvidence(signedNur), [consent.consentId]), 'drill evidence = the recorded consent anchor (R-11)');
  assertThrows(
    () => applyConsentToRecord(signedNur, consent),
    'consent is append-only — an already-signed addendum cannot re-sign',
  );
  const gate2 = womenOnlyGateFor(row, [signedNur, lensCollective]);
  assert(!gate2.ok && eq(gate2.refusals, [{ supplierId: OTHER_CREW, reason: 'NOT_CAPABLE' }]), 'capability refusal survives signing');
  // Fully cleared set passes the hard gate.
  const second = applyConsentToRecord(
    parseSupplierRecord({ ...fromLegacySupplier(seedOf('silwat-studio')), slug: OTHER_CREW }),
    captureSupplierConsent({
      slug: OTHER_CREW,
      addendum: 'womenOnlyAddendum',
      evidence: ['signed-pdf:wo-lens-collective'],
      signedAt: '2026-04-15T09:05:00.000Z',
    }),
  );
  const gate3 = womenOnlyGateFor(row, [signedNur, second]);
  assert(gate3.ok && eq(gate3.clearedSupplierIds, [CREW, OTHER_CREW]), 'capable + signed suppliers all clear');
  assertWomenOnlyAssignment(row, [signedNur, second]);
  // Absent flag → gate not engaged, everything clears.
  const unflagged: BookingLedgerRow = {
    ...row,
    event: {
      ...row.event,
      days: row.event.days.map((d) => ({ ...d, portions: d.portions.map((p) => ({ label: p.label })) })),
    },
  };
  const gate4 = womenOnlyGateFor(unflagged, []);
  assert(gate4.ok && gate4.flaggedPortions.length === 0 && eq(gate4.clearedSupplierIds, [CREW, OTHER_CREW]), 'unflagged booking clears with no records');
});

check('LOYAL-002: credit accrual fires on ACCEPTED only; gated issuance records the entry', () => {
  let ledger = createLedger();
  const t = '2026-06-01T09:00:00.000Z';
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'BK-LY2', updatedQuotePkr: 400000, at: t }));
  ledger = appendEntry(ledger, supplierFeeStipulationEntry({ bookingId: 'BK-LY2', supplierId: CREW, feePkr: 15000, at: t }));
  assertThrows(() => assertBookingCompleted(ledger, 'BK-LY2'), 'ladder not at ACCEPTED → accrual refused');
  assertThrows(
    () => referralCreditIssuance({ ledger, bookingId: 'BK-LY2', familyId: 'family-khan', amountPkr: 5000, at: t, evidence: ['desk:referral-approval'] }),
    'referral credit refused pre-completion',
  );
  assertThrows(
    () => vaultRewardIssuance({ ledger, bookingId: 'BK-LY2', familyId: 'family-khan', amountPkr: 5000, at: t, evidence: ['desk:vault-approval'] }),
    'vault reward refused pre-completion',
  );
  // Walk the full ladder to ACCEPTED on the quote in force (400000; fee 15000 banked at SECURED).
  const walk: { stage: (typeof CLIENT_MILESTONE_STAGES)[number]; amountPkr: number; at: string }[] = [
    { stage: 'RESERVED', amountPkr: 100000, at: '2026-03-03T10:00:00.000Z' },
    { stage: 'SECURED', amountPkr: 15000, at: '2026-03-05T10:00:00.000Z' },
    { stage: 'FUNDED_70', amountPkr: 165000, at: '2026-04-01T10:00:00.000Z' },
    { stage: 'PRODUCTION_PAID', amountPkr: 80000, at: '2026-04-20T10:00:00.000Z' },
    { stage: 'ACCEPTED', amountPkr: 40000, at: '2026-05-10T10:00:00.000Z' },
  ];
  for (const step of walk) {
    ledger = appendEntry(
      ledger,
      milestoneCollectionEntry({ bookingId: 'BK-LY2', familyId: 'family-khan', stage: step.stage, amountPkr: step.amountPkr, at: step.at }),
    );
  }
  const state = milestoneStateForBooking(ledger, 'BK-LY2');
  assert(state.stage === 'ACCEPTED' && state.collectedPkr === 400000, `walk ends ACCEPTED/400000, got ${state.stage}/${state.collectedPkr}`);
  assert(state.stipulatedFeesPkr === 15000 && state.updatedQuotePkr === 400000, 'read model carries fees + quote');
  assert(cumulativeTargetPkr('SECURED', 400000, 15000) === 115000, 'SECURED rung = 25% of quote + stipulated fees');
  // Gates pass in order: completion → positive amount → non-empty evidence.
  assertThrows(
    () => referralCreditIssuance({ ledger, bookingId: 'BK-LY2', familyId: 'family-khan', amountPkr: 0, at: t, evidence: ['desk:referral-approval'] }),
    'non-positive amount refused',
  );
  assertThrows(
    () => referralCreditIssuance({ ledger, bookingId: 'BK-LY2', familyId: 'family-khan', amountPkr: 5000, at: t, evidence: [] }),
    'empty evidence refused (R-11)',
  );
  const referral = referralCreditIssuance({ ledger, bookingId: 'BK-LY2', familyId: 'family-khan', amountPkr: 5000, at: t, evidence: ['desk-memo:referral-family-malik'] });
  assert(referral.kind === 'CREDIT_ISSUED' && referral.chainEvent === 'REFERRAL_CREDIT' && referral.amountPkr === 5000, 'referral issuance entry built');
  ledger = appendEntry(ledger, referral);
  const vault = vaultRewardIssuance({ ledger, bookingId: 'BK-LY2', familyId: 'family-malik', amountPkr: 15000, at: t, evidence: ['dignitas-margin:atelier-bk-9'], recordedBy: 'DEPUTY' });
  assert(vault.chainEvent === 'VAULT_REWARD' && vault.recordedBy === 'DEPUTY', 'vault issuance, deputy-recorded');
  ledger = appendEntry(ledger, vault);
  assert(creditIssuedForFamily(ledger, 'family-khan') === 5000 && creditIssuedForFamily(ledger, 'family-malik') === 15000, 'issued folds agree with the ledger');
});

check('LOYAL-003: one redemption path; every refusal branch; the anchor round-trips through the ledger', () => {
  let ledger = buildLoyaltyLedger(); // family-khan holds 5000 issued; family-malik 15000
  const t = '2026-03-03T10:00:00.000Z';
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'BK-LY3', updatedQuotePkr: 400000, at: t }));
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'BK-LY3', stage: 'RESERVED', amountPkr: 100000, at: t }));
  for (const step of [
    { stage: 'SECURED' as const, amountPkr: 15000 },
    { stage: 'FUNDED_70' as const, amountPkr: 180000 },
    { stage: 'PRODUCTION_PAID' as const, amountPkr: 60000 },
    { stage: 'ACCEPTED' as const, amountPkr: 45000 },
  ]) {
    ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'BK-LY3', stage: step.stage, amountPkr: step.amountPkr, at: t }));
  }
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'BK-LY4', updatedQuotePkr: 400000, at: t }));
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'BK-LY4', stage: 'RESERVED', amountPkr: 100000, at: t }));
  ledger = appendEntry(ledger, stageChangeEntry({ bookingId: 'BK-LY4', from: 'RESERVED', to: 'T14_MISSED', at: '2026-04-07T09:00:00.000Z' }));
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'BK-LY5', stage: 'RESERVED', amountPkr: 100000, at: t }));
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'BK-LY6', updatedQuotePkr: 400000, at: t }));
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'BK-LY6', stage: 'RESERVED', amountPkr: 500000, at: t }));
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'BK-LY7', updatedQuotePkr: 400000, at: t }));
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'BK-LY8', updatedQuotePkr: 400000, at: t }));
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'BK-LY8', stage: 'RESERVED', amountPkr: 399000, at: t }));
  assert(eq([...REDEMPTION_PATHS], ['FUTURE_BOOKING_CREDIT']), 'the path enumeration is exhaustive — one path');
  assertThrows(() => planCreditRedemption({ ledger, familyId: 'family-khan', bookingId: 'BK-LY7', requestedPkr: 0 }), 'non-positive request refused');
  assertThrows(() => planCreditRedemption({ ledger, familyId: 'family-khan', bookingId: 'BK-LY7', requestedPkr: 2500.5 }), 'non-integer request refused');
  assertThrows(() => planCreditRedemption({ ledger, familyId: 'family-khan', bookingId: 'BK-LY3', requestedPkr: 1000 }), 'ACCEPTED booking refused — future bookings only');
  assertThrows(() => planCreditRedemption({ ledger, familyId: 'family-khan', bookingId: 'BK-LY4', requestedPkr: 1000 }), 'failure state refused — no rescue lane');
  assertThrows(() => planCreditRedemption({ ledger, familyId: 'family-khan', bookingId: 'BK-LY5', requestedPkr: 1000 }), 'no quote in force → QUOTE_UPDATED required');
  assertThrows(() => planCreditRedemption({ ledger, familyId: 'family-khan', bookingId: 'BK-LY6', requestedPkr: 1000 }), 'no outstanding obligation → credit cannot overpay');
  assertThrows(() => planCreditRedemption({ ledger, familyId: 'family-stranger', bookingId: 'BK-LY7', requestedPkr: 100 }), 'beyond the backed balance (G9)');
  assertThrows(() => planCreditRedemption({ ledger, familyId: 'family-khan', bookingId: 'BK-LY8', requestedPkr: 5000 }), 'beyond the outstanding obligation (G9)');
  const plan = planCreditRedemption({ ledger, familyId: 'family-khan', bookingId: 'BK-LY7', requestedPkr: 5000 });
  assert(
    eq(plan, { path: 'FUTURE_BOOKING_CREDIT', familyId: 'family-khan', bookingId: 'BK-LY7', appliedPkr: 5000, cashDuePkr: 395000 }),
    'plan applies credit; the cash remainder is all the client owes',
  );
  const anchor = redemptionEvidenceAnchor(plan);
  assert(anchor === 'CREDIT_REDEMPTION:family-khan:BK-LY7:5000', 'evidence anchor format (R-11)');
  assert(availableCreditForFamily(ledger, 'family-khan') === 5000, 'backed balance pre-application');
  ledger = appendEntry(
    ledger,
    milestoneCollectionEntry({
      bookingId: 'BK-LY7',
      familyId: 'family-khan',
      stage: 'RESERVED',
      amountPkr: 395000,
      at: '2026-03-04T10:00:00.000Z',
      evidence: [anchor],
      note: 'cash remainder after credit redemption — the shortfall carries its own provenance',
    }),
  );
  assert(appliedCreditForFamily(ledger, 'family-khan') === 5000, 'application folds from recorded anchors');
  assert(availableCreditForFamily(ledger, 'family-khan') === 0, 'balance fully consumed');
  assert(availableCreditForFamily(ledger, 'family-malik') === 15000, 'other family untouched');
});

check('LOYAL-005: the report ties chain view to ledger folds to the rupee; tampering drifts', () => {
  const report = buildLoyaltyReport(buildLoyaltyLedger());
  const fam = (id: string) => {
    const r = report.families.find((f) => f.familyId === id);
    if (!r) throw new Error(`report row missing for ${id}`);
    return r;
  };
  assert(report.reconciled && report.chainVsViewDriftPkr === 0 && report.chainIssues.length === 0, `clean ledger reconciles: ${JSON.stringify(report.chainIssues)}`);
  const khan = fam('family-khan');
  assert(khan.issuedReferralPkr === 5000 && khan.issuedVaultPkr === 0 && khan.viewCreditPkr === 5000 && khan.outstandingCreditPkr === 5000, 'khan buckets tie to the rupee');
  const malik = fam('family-malik');
  assert(malik.issuedVaultPkr === 15000 && malik.issuedReferralPkr === 0 && malik.viewVsLedgerDriftPkr === 0, 'malik buckets tie to the rupee');
  assert(report.totalIssuedPkr === 20000 && report.totalRedeemedPkr === 0 && report.totalOutstandingPkr === 20000, 'report totals');
  // The reconciliation underneath catches a 1-rupee tamper (mirrors LOYAL-001).
  const ledger = buildLoyaltyLedger();
  const chain = familyChainLedgerFromLedger(ledger);
  const view = buildFamilyChainView(ledger);
  const tampered: FamilyChainLedger = {
    units: chain.units,
    edges: [...chain.edges, { edgeKind: 'REFERRAL_CREDIT', familyId: 'family-khan', amountPkr: 1, at: '2026-02-06T10:00:00.000Z' }],
  };
  const drift = reconcileChainLedgerWithView(tampered, view);
  assert(!drift.reconciled && drift.driftPkr === 1, `tampering must drift 1, got ${drift.driftPkr}`);
});

check('PW-003: interim top-ups cap at the 70% pool; the §1.4 invariant holds on every replay', () => {
  let ledger = createLedger();
  const t = '2026-03-03T10:00:00.000Z';
  assertThrows(() => guardInterimDeposit(ledger, 'BK-PW3', 0), 'non-positive top-up refused');
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'BK-PW3', stage: 'RESERVED', amountPkr: 100000, at: t }));
  assertThrows(() => guardInterimDeposit(ledger, 'BK-PW3', 50000), 'no quote in force → refused');
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'BK-PW3', updatedQuotePkr: 400000, at: t }));
  assertThrows(() => guardInterimDeposit(ledger, 'BK-PW3', 200000), 'top-up past the 70% pool cap refused');
  const guard = guardInterimDeposit(ledger, 'BK-PW3', 80000);
  assert(
    guard.stageBefore === 'RESERVED' &&
      guard.collectedBeforePkr === 100000 &&
      guard.newCumulativePkr === 180000 &&
      guard.capPkr === 280000 &&
      guard.headroomPkr === 100000,
    'guard returns the exact machine math (cap = the FUNDED_70 target, fees inside the pool)',
  );
  assert(cumulativeTargetPkr('FUNDED_70', 400000) === 280000, 'cap is the machine target — fees NOT re-added');
  ledger = appendEntry(ledger, interimDepositEntry(guard, { familyId: 'family-khan', evidence: ['bank:ibft:topup-1'], at: '2026-03-10T10:00:00.000Z' }));
  const state = milestoneStateForBooking(ledger, 'BK-PW3');
  assert(state.stage === 'RESERVED' && state.collectedPkr === 180000, 'top-up rides the current stage; the stage itself is unchanged');
  ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'BK-PW3', stage: 'PRODUCTION_PAID', amountPkr: 0, at: '2026-03-12T10:00:00.000Z' }));
  assertThrows(() => guardInterimDeposit(ledger, 'BK-PW3', 10000), 'post-70% ladder refuses interim top-ups');
  // §1.4 replay over the SAME collected state, all three windows.
  const t14 = tMinus14Iso(EVENT_DATE);
  assert(t14 === '2026-04-06', 'T-14 from the machine clock');
  const base = {
    collectedPkr: 180000,
    initialDepositPkr: 100000,
    quoteInForcePkr: 400000,
    receiptedSunkCostsPkr: 0,
    supplierFeesPkr: 15000,
    bookingPaymentAt: t,
  };
  assert(seventyPercentPoolPkr(400000) === 280000, 'pool = 70% of the quote in force');
  const within = computeCancellationOutcome({ ...base, t14Iso: t14, cancelledAt: '2026-03-04T10:00:00.000Z' });
  assert(within.window === 'WITHIN_48H' && within.refundPkr === 180000 && within.retainedPkr === 0, '48h: 100% refund');
  assert(within.refundPkr + within.retainedPkr === base.collectedPkr, 'closure invariant (48h)');
  const after = computeCancellationOutcome({ ...base, t14Iso: t14, cancelledAt: '2026-03-20T10:00:00.000Z' });
  assert(after.window === 'AFTER_48H_BEFORE_T14' && after.refundPkr === 115000 && after.retainedPkr === 65000, '50% initial + stipulated fees retained; the rest refunded');
  assert(after.refundPkr + after.retainedPkr === base.collectedPkr, 'closure invariant (after 48h)');
  assert(after.forfeitedFacePkr === 65000 && after.creditIssued && after.creditPkr === 32500 && after.creditTransferable, 'credit = 50% of the forfeited face, transferable');
  const inside = computeCancellationOutcome({ ...base, t14Iso: t14, cancelledAt: '2026-04-07T10:00:00.000Z' });
  assert(inside.window === 'INSIDE_T14' && inside.refundPkr === 0 && inside.retainedPkr === 180000, 'inside T-14: everything short of the pool retained');
  assert(inside.refundPkr + inside.retainedPkr === base.collectedPkr, 'closure invariant (inside T-14)');
  for (const o of [within, after, inside]) {
    assert(o.checklist.length === 3, `desk checklist = window + supplier-fee note + credit law, got ${o.checklist.length}`);
  }
  assert(!ledger.entries.some((e) => e.kind === 'SUPPLIER_PAYOUT_RELEASE'), 'client money only — zero auto-payouts (R-08/MI4)');
});

check('DIGN-002: the eight rendered page surfaces carry zero premium marks', () => {
  assert(PREMIUM_MARKS.length === 1, 'one premium mark: the retired product branding; the corporate name is lawful everywhere');
  const sweep = sweepStandardSurfaces(standardPageSources());
  assert(sweep.scanned.length === 8, `all eight pages scanned, got ${sweep.scanned.length}`);
  assert(sweep.clean && sweep.hits.length === 0, `standard surfaces must be mark-free: ${JSON.stringify(sweep.hits)}`);
});

check('DIGN-003: the matcher channel contains zero premium-pricing references', () => {
  const sweep = sweepMatcherForPremiumPricing(MATCHER_CODE_PATHS.map((p) => ({ path: p, source: stripComments(readRepoFile(p)) })));
  assert(sweep.scanned.length === 3, 'three matcher code paths scanned');
  assert(sweep.premiumOccasionsExcluded, '§1.8 occasion codes are structurally unmatchable');
  assert(sweep.networkSafeCodes.length === 6, 'exactly the six network-safe codes');
  assert(sweep.clean && sweep.hits.length === 0, `zero premium-pricing references: ${JSON.stringify(sweep.hits)}`);
});

check('DIGN-004: premium intake is desk-side; the milestone protection machine is channel-blind', () => {
  const table = makeDayTable('ATELIER_STUDIO' as OccasionCode, [makeDayRow('2026-05-01', { portions: [makePortion('solo sitting')] })]);
  assert(isPremiumOccasion(table.occasion), 'the §1.8 occasion code lives in the desk enum only');
  assertPremiumChannel({ occasion: table.occasion });
  assertThrows(() => assertStandardChannel({ occasion: table.occasion }), 'the standard gate refuses premium machinery (B4)');
  // Same machine, same math: a premium booking walks the IDENTICAL ladder —
  // no premium pricing machinery, no premium ladder, no family tagging.
  let ledger = createLedger();
  const t = '2026-03-03T10:00:00.000Z';
  ledger = appendEntry(ledger, quoteUpdateEntry({ bookingId: 'BK-DGN4', updatedQuotePkr: 400000, at: t }));
  for (const step of [
    { stage: 'RESERVED' as const, amountPkr: 100000 },
    { stage: 'SECURED' as const, amountPkr: 15000 },
    { stage: 'FUNDED_70' as const, amountPkr: 165000 },
    { stage: 'PRODUCTION_PAID' as const, amountPkr: 80000 },
    { stage: 'ACCEPTED' as const, amountPkr: 40000 },
  ]) {
    ledger = appendEntry(ledger, milestoneCollectionEntry({ bookingId: 'BK-DGN4', stage: step.stage, amountPkr: step.amountPkr, at: t }));
  }
  const state = milestoneStateForBooking(ledger, 'BK-DGN4');
  assert(state.stage === 'ACCEPTED' && state.collectedPkr === 400000, 'booking-scoped math identical across the seam');
});

check('DIGN-005: premium surfaces audit — no page, redirect-only routes, quarantine unreferenced', () => {
  const audit = auditPremiumSurfaces({
    pageSources: standardPageSources(),
    routerSource: stripComments(readRepoFile('src/App.tsx')),
    liveRouteSources: standardPageSources(),
  });
  assert(audit.scannedPages.length === 8, 'page inventory scanned');
  assert(audit.pageSweep.clean, 'no premium page exists in the rendered set');
  assert(audit.redirectOnlyRouting, 'premium URLs survive only as Navigate redirects');
  assert(audit.quarantinedReferenced.length === 0, `quarantined shells referenced by no live source: ${JSON.stringify(audit.quarantinedReferenced)}`);
  assert(audit.clean, 'audit checklist passes');
});

// ---------------------------------------------------------------------------

console.log(`\nwave2-roots: ${passed} passed, ${failures} failed`);
if (failures > 0) process.exit(1);
