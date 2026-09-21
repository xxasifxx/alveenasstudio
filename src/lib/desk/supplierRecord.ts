/**
 * §3.3 Supplier Record — canonical field contract (ONB-001, Wave 2).
 *
 * Schema diff vs Spec v3 §3.3, field-by-field (GOV-002 — every field cites
 * its spec bullet):
 *   slug, displayName, city, crafts, gallery, reels
 *       ← "slug, display name, city, crafts[], gallery, reels"
 *   tiering.selfDeclaredTier / tiering.deskTier
 *       ← "selfDeclaredTier → desk-corrected operational tier (internal
 *          only; never rendered)" — deskTier is NEVER rendered (B2/B3);
 *          descriptor is the only public operational language.
 *   descriptor
 *       ← "descriptor: public operational language (no codes)"
 *   verification
 *       ← "verification: association source (extensible registry;
 *          independents permitted)" — source NETWORK | ASSOCIATION |
 *          INDEPENDENT; associationSetId keys the extensible registry
 *          (src/data/associationSets.ts, wired by ONB-008; partner list
 *          fills post hoc, R-15).
 *   productFields
 *       ← "productFields: [{ product, fromRate }] — first supplier to fill
 *          seeds the public floor" (§1.5; cityFloors.ts first-supplier
 *          seeding consumes this).
 *   rates
 *       ← "rates: per-day, additional crew, equipment, default travel
 *          budget" — desk-filled at onboarding; never guessed (R-15/B10),
 *          hence optional until the desk fills real numbers.
 *   attestations
 *       ← "attestations: womenOnlyAddendum?, dignitasConductAddendum? —
 *          staged signing" — an addendum object is present ONLY once signed
 *          (signed: literal true) with an evidence anchor (R-11).
 *   trackRecord
 *       ← "trackRecord: Dignitas-access eligibility sits on proven
 *          performance" — eligibility=true requires a `basis` evidence
 *          string (R-11); conservative default is false.
 *
 * Documented extensions beyond the §3.3 tree (cited so the diff is
 * explicit; each serves a named Wave-2 row):
 *   portionWomenOnly  ← ONB-006 (§3.1/G4): portion-level women-only
 *                       capability; THE flag MATCH-009 routes on. The
 *                       legacy event-level `womenOnlyCrew` survives only
 *                       inside legacyProfile for display round-trip and is
 *                       never consumed for routing (G4).
 *   status            ← active-supplier scoping (registry baseline).
 *   legacyProfile     ← lossless bridge to the Wave-1 `Supplier` registry
 *                       (src/data/suppliers.ts) so ONB-002 seeding and the
 *                       public surfaces never regress.
 *
 * R-08 note: this module records and validates supplier data; nothing here
 * touches money movement.
 */
import { z } from 'zod';
import type {
  CraftId,
  NamedCreativeCredit,
  Supplier,
  SupplierMembership,
  SupplierReel,
  TalentTier,
  VerificationBadge,
} from '../../data/suppliers';
import { CRAFT_OPTIONS } from '../../data/suppliers';

// ---------------------------------------------------------------------------
// Tiering (§3.3: selfDeclaredTier → desk-corrected operational tier)
// ---------------------------------------------------------------------------

/** Internal-only desk grading — identical union to the Wave-1 registry. */
export const DESK_TIERS = ['lead-auteur', 'certified-professional', 'solo-practitioner'] as const;
export type DeskTier = (typeof DESK_TIERS)[number];

const DeskTierSchema = z.enum(DESK_TIERS);

export interface Tiering {
  /** What the supplier claimed at intake. */
  selfDeclaredTier: string;
  /** Desk-corrected operational tier. INTERNAL ONLY — never rendered. */
  deskTier: DeskTier;
}

// ---------------------------------------------------------------------------
// Verification (§3.3: association source; extensible registry; independents)
// ---------------------------------------------------------------------------

export const VERIFICATION_SOURCES = ['NETWORK', 'ASSOCIATION', 'INDEPENDENT'] as const;
export type VerificationSource = (typeof VERIFICATION_SOURCES)[number];

export interface SupplierVerification {
  source: VerificationSource;
  /**
   * Extensible registry key into src/data/associationSets.ts (ONB-008 slot;
   * partner list fills post hoc, R-15 — placeholder-tolerant here).
   */
  associationSetId?: string;
  /** Evidence anchor for the verification claim (R-11). */
  evidence: string;
}

// ---------------------------------------------------------------------------
// Product fields + rates (§3.3; §1.5 first-supplier floor seeding)
// ---------------------------------------------------------------------------

export interface ProductField {
  product: string;
  fromRatePkr: number;
}

export interface SupplierRates {
  perDayPkr: number;
  additionalCrewPkr: number;
  equipmentPkr: number;
  defaultTravelBudgetPkr: number;
}

// ---------------------------------------------------------------------------
// Attestations (§3.3: staged signing) + portion-level women-only (ONB-006)
// ---------------------------------------------------------------------------

/** A signed addendum — present ONLY once signed, with evidence (R-11). */
export interface SignedAddendum {
  signed: true;
  evidence: string;
  signedAt: string;
}

export interface Attestations {
  womenOnlyAddendum?: SignedAddendum;
  dignitasConductAddendum?: SignedAddendum;
}

export interface PortionWomenOnly {
  /** Portion-level women-only capability — feeds MATCH-009 routing (G4). */
  capable: boolean;
  /** True only when the women-only addendum is signed (staged, §3.3). */
  addendumSigned: boolean;
}

// ---------------------------------------------------------------------------
// Track record (§3.3: Dignitas access sits on proven performance)
// ---------------------------------------------------------------------------

export interface TrackRecord {
  networkCompletedEvents: number;
  deskNotes?: string;
  dignitasAccessEligible: boolean;
  /** Required when eligibility is claimed — proven-performance basis (R-11). */
  basis?: string;
}

// ---------------------------------------------------------------------------
// Canonical record (§3.3 tree + cited extensions)
// ---------------------------------------------------------------------------

export interface SupplierRecord {
  slug: string;
  displayName: string;
  city: string;
  crafts: CraftId[];
  gallery: string[];
  reels: SupplierReel[];
  tiering: Tiering;
  /** Public operational language — no codes (B2/B3; TALENT-003 audits). */
  descriptor: string;
  verification: SupplierVerification;
  /** [{ product, fromRate }] — first supplier to fill seeds the public floor. */
  productFields: ProductField[];
  /** Desk-filled at onboarding; never guessed (R-15/B10). */
  rates?: SupplierRates;
  attestations: Attestations;
  trackRecord: TrackRecord;
  portionWomenOnly: PortionWomenOnly;
  status: { active: boolean };
  /** Lossless bridge back to the Wave-1 registry (never routed on). */
  legacyProfile: LegacyProfile;
}

/**
 * The non-§3.3 fields of the Wave-1 `Supplier` registry, verbatim — the
 * bridge guarantees record→registry→record losslessness so Wave-1 surfaces
 * never regress. `womenOnlyCrew` here is the legacy event-level flag kept
 * for display parity ONLY; routing consumes `portionWomenOnly` (G4).
 */
export interface LegacyProfile {
  name: string;
  badge: VerificationBadge;
  citiesServed: string[];
  womenOnlyCrew: boolean;
  languages: string[];
  headline: string;
  bio: string;
  fromRatePKR?: number;
  memberships?: SupplierMembership[];
  alsoShootsFor?: NamedCreativeCredit[];
  quoteIds?: string[];
  active?: boolean;
  instagramHandle?: string;
  reels?: SupplierReel[];
  featured?: boolean;
  showroom?: Supplier['showroom'];
}

// ---------------------------------------------------------------------------
// Runtime gate (zod validates; the interfaces above are the TS truth —
// 00-index §6a: never trust z.infer under this tsconfig)
// ---------------------------------------------------------------------------

const PkrNonNegative = z.number().int().nonnegative();
const PkrPositive = z.number().int().positive();
const IsoString = z.string().min(1);

const SignedAddendumSchema = z
  .object({ signed: z.literal(true), evidence: z.string().min(1), signedAt: IsoString })
  .strict();

export const SupplierRecordSchema = z
  .object({
    slug: z.string().min(1),
    displayName: z.string().min(1),
    city: z.string().min(1),
    crafts: z
      .array(z.string().min(1))
      .min(1)
      .refine((ids) => ids.every((id) => (CRAFT_OPTIONS as readonly string[]).includes(id)), {
        message: 'crafts must be CRAFT_OPTIONS ids (src/data/suppliers.ts)',
      }),
    gallery: z.array(z.string().min(1)),
    reels: z.array(
      z.object({ permalink: z.string().min(1), caption: z.string().optional() }).strict(),
    ),
    tiering: z
      .object({ selfDeclaredTier: z.string().min(1), deskTier: DeskTierSchema })
      .strict(),
    descriptor: z.string().min(1),
    verification: z
      .object({
        source: z.enum(VERIFICATION_SOURCES),
        associationSetId: z.string().min(1).optional(),
        evidence: z.string().min(1),
      })
      .strict(),
    productFields: z
      .array(z.object({ product: z.string().min(1), fromRatePkr: PkrNonNegative }).strict())
      .refine((fields) => new Set(fields.map((f) => f.product)).size === fields.length, {
        message: 'duplicate product in productFields',
      }),
    rates: z
      .object({
        perDayPkr: PkrNonNegative,
        additionalCrewPkr: PkrNonNegative,
        equipmentPkr: PkrNonNegative,
        defaultTravelBudgetPkr: PkrNonNegative,
      })
      .strict()
      .optional(),
    attestations: z
      .object({
        womenOnlyAddendum: SignedAddendumSchema.optional(),
        dignitasConductAddendum: SignedAddendumSchema.optional(),
      })
      .strict(),
    trackRecord: z
      .object({
        networkCompletedEvents: PkrNonNegative,
        deskNotes: z.string().min(1).optional(),
        dignitasAccessEligible: z.boolean(),
        basis: z.string().min(1).optional(),
      })
      .strict()
      .refine((t) => !t.dignitasAccessEligible || t.basis !== undefined, {
        message: 'dignitasAccessEligible=true requires a proven-performance basis (§3.3, R-11)',
      }),
    portionWomenOnly: z.object({ capable: z.boolean(), addendumSigned: z.boolean() }).strict(),
    status: z.object({ active: z.boolean() }).strict(),
    legacyProfile: z
      .object({
        name: z.string().min(1),
        badge: z.enum(['network-verified', 'association-verified']),
        citiesServed: z.array(z.string().min(1)).min(1),
        womenOnlyCrew: z.boolean(),
        languages: z.array(z.string().min(1)).min(1),
        headline: z.string().min(1),
        bio: z.string().min(1),
        fromRatePKR: PkrNonNegative.optional(),
        memberships: z
          .array(
            z.object({
              organization: z.string().min(1),
              role: z.string().min(1).optional(),
            }),
          )
          .optional(),
        alsoShootsFor: z
          .array(
            z.object({
              studio: z.string().min(1),
              slug: z.string().min(1).optional(),
              credit: z.string().min(1).optional(),
            }),
          )
          .optional(),
        quoteIds: z.array(z.string().min(1)).optional(),
        featured: z.boolean().optional(),
        showroom: z.unknown().optional(),
        active: z.boolean().optional(),
        instagramHandle: z.string().min(1).optional(),
        reels: z
          .array(z.object({ permalink: z.string().min(1), caption: z.string().optional() }).strict())
          .optional(),
      })
      .strict(),
  })
  .strict()
  // Staging coherence (§3.3): a signed capability claim requires the addendum.
  .refine((r) => !r.portionWomenOnly.addendumSigned || r.attestations.womenOnlyAddendum !== undefined, {
    message: 'portionWomenOnly.addendumSigned requires a signed womenOnlyAddendum (staged signing)',
  });

/** Validate unknown JSON against the §3.3 contract; throws with issue detail. */
export function parseSupplierRecord(json: unknown): SupplierRecord {
  const result = SupplierRecordSchema.safeParse(json);
  if (!result.success) {
    const detail = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`[supplier-record] invalid §3.3 record: ${detail}`);
  }
  return result.data as SupplierRecord;
}

export function serializeSupplierRecord(record: SupplierRecord): string {
  parseSupplierRecord(record); // never emit an invalid record
  return JSON.stringify(record, null, 2);
}

// ---------------------------------------------------------------------------
// Legacy bridge — Wave-1 registry ⇄ §3.3 record, lossless both ways
// ---------------------------------------------------------------------------

/**
 * §3.3 record from a Wave-1 registry supplier. Baseline provenance:
 * - selfDeclaredTier set equal to the registry's desk tier (the registry is
 *   already desk-graded); future intakes capture the supplier's own claim
 *   at the TN gateway (TN-002) and the desk corrects it.
 * - productFields/rates unseeded (ONB-002; numbers are desk input, R-15).
 * - attestations empty; portionWomenOnly.addendumSigned=false — staged
 *   signing migrates unattested; ONB-004 captures consent + evidence.
 * - trackRecord is an explicit unseeded baseline (per-supplier counts are
 *   desk-filled at onboarding review, R-15); eligibility defaults false —
 *   never guessed.
 */
export function fromLegacySupplier(s: Supplier): SupplierRecord {
  return {
    slug: s.slug,
    displayName: s.name,
    city: s.homeCity,
    crafts: [...s.crafts],
    gallery: [...s.gallery],
    reels: s.reels ? s.reels.map((r) => ({ ...r })) : [],
    tiering: {
      selfDeclaredTier: s.tier,
      deskTier: s.tier,
    },
    descriptor: s.bio,
    verification: {
      source: s.badge === 'network-verified' ? 'NETWORK' : 'ASSOCIATION',
      // ONB-008 registry key — placeholder-tolerant until the desk fills the partner list (R-15).
      associationSetId: undefined,
      evidence: `legacy-registry-badge:${s.badge}`,
    },
    // ONB-002 seeds fromRate (baseline: unseeded).
    productFields: [],
    // Desk fills at onboarding; never guessed (R-15/B10).
    rates: undefined,
    // Staged signing (§3.3) — nothing signed at baseline; ONB-004 captures consent + evidence.
    attestations: {},
    trackRecord: {
      networkCompletedEvents: 0,
      deskNotes: 'Baseline migration — per-supplier counts desk-filled at onboarding review (R-15).',
      dignitasAccessEligible: false,
    },
    portionWomenOnly: {
      capable: s.womenOnlyCrew,
      addendumSigned: false,
    },
    status: { active: s.active !== false },
    legacyProfile: {
      name: s.name,
      badge: s.badge,
      citiesServed: [...s.citiesServed],
      womenOnlyCrew: s.womenOnlyCrew,
      languages: [...s.languages],
      headline: s.headline,
      bio: s.bio,
      fromRatePKR: s.fromRatePKR,
      memberships: s.memberships ? s.memberships.map((m) => ({ ...m })) : undefined,
      alsoShootsFor: s.alsoShootsFor ? s.alsoShootsFor.map((c) => ({ ...c })) : undefined,
      quoteIds: s.quoteIds ? [...s.quoteIds] : undefined,
      active: s.active,
      instagramHandle: s.instagramHandle,
      featured: s.featured,
      showroom: s.showroom ? (JSON.parse(JSON.stringify(s.showroom)) as Supplier['showroom']) : undefined,
      reels: s.reels ? s.reels.map((r) => ({ ...r })) : undefined,
    },
  };
}

/** Reconstruct the Wave-1 registry supplier — lossless inverse of fromLegacySupplier. */
export function toLegacySupplier(record: SupplierRecord): Supplier {
  const lp = record.legacyProfile;
  const out: Supplier = {
    slug: record.slug,
    name: lp.name,
    badge: lp.badge,
    tier: record.tiering.deskTier,
    homeCity: record.city,
    citiesServed: [...lp.citiesServed],
    crafts: [...record.crafts],
    womenOnlyCrew: lp.womenOnlyCrew,
    languages: [...lp.languages],
    headline: lp.headline,
    bio: lp.bio,
    gallery: [...record.gallery],
  };
  if (lp.fromRatePKR !== undefined) out.fromRatePKR = lp.fromRatePKR;
  if (lp.memberships !== undefined) out.memberships = lp.memberships.map((m) => ({ ...m }));
  if (lp.alsoShootsFor !== undefined) out.alsoShootsFor = lp.alsoShootsFor.map((c) => ({ ...c }));
  if (lp.quoteIds !== undefined) out.quoteIds = [...lp.quoteIds];
  if (lp.active !== undefined) out.active = lp.active;
  if (lp.instagramHandle !== undefined) out.instagramHandle = lp.instagramHandle;
  if (lp.featured !== undefined) out.featured = lp.featured;
  if (lp.showroom !== undefined) out.showroom = JSON.parse(JSON.stringify(lp.showroom)) as Supplier['showroom'];
  if (lp.reels !== undefined) out.reels = lp.reels.map((r) => ({ ...r }));
  return out;
}

/**
 * §1.5 first-supplier floor seeding, wired off the §3.3 record: the first
 * supplier to fill a given product's fromRate seeds the public floor.
 * Returns null while unfilled — callers render neutral copy, never a guess
 * (cityFloors.ts contract; ONB-007 consumes the same rule).
 */
export function seededFloorForProduct(records: readonly SupplierRecord[], product: string): number | null {
  for (const r of records) {
    if (r.status.active === false) continue;
    const field = r.productFields.find((f) => f.product === product);
    if (field) return field.fromRatePkr;
  }
  return null;
}

/**
 * ONB-002 invariant: once seeded, the registry's public fromRatePKR equals
 * the supplier's cheapest product field (the displayed "from" rate).
 */
export function fromRatePkrOf(record: SupplierRecord): number | null {
  if (record.legacyProfile.fromRatePKR !== undefined) return record.legacyProfile.fromRatePKR;
  if (record.productFields.length === 0) return null;
  return Math.min(...record.productFields.map((f) => f.fromRatePkr));
}