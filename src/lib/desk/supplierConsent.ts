/**
 * Per-supplier consent capture — ONB-004 (Spec §7.4, §6 G7).
 *
 * G7: a consent record = DECLARATION + VERIFIABLE EVIDENCE ARTIFACT. The
 * declaration text is fixed per addendum (the supplier signs known wording,
 * not free text — a tampered declaration is refused). The evidence artifact
 * is a desk-verifiable reference (signed PDF id, WhatsApp exchange…); empty
 * or blank evidence is refused.
 *
 * Applying consent flips the §3.3 staged state (supplierRecord.ts): the
 * SignedAddendum appears ONLY once signed, evidence anchors to the consent
 * artifact id (R-11), and the women-only path sets
 * portionWomenOnly.addendumSigned=true (staged-signing coherence gate).
 *
 * Append-only: an already-signed addendum cannot be re-signed or overwritten
 * through this path, and the source record is never mutated — a NEW validated
 * record is returned.
 *
 * R-15: real signatures are desk-collected post hoc; nothing in the shipped
 * registry is signed (never fabricate consent). This module is the capture
 * path the desk will drive.
 */
import {
  parseSupplierRecord,
  type Attestations,
  type SupplierRecord,
} from './supplierRecord';

export const ADDENDUM_KINDS = ['womenOnlyAddendum', 'dignitasConductAddendum'] as const;
export type AddendumKind = (typeof ADDENDUM_KINDS)[number];

/** The fixed declaration the supplier signs per addendum (G7). */
export const CONSENT_DECLARATIONS: Record<AddendumKind, string> = Object.freeze({
  womenOnlyAddendum:
    'I confirm my crews can field women-only coverage for portions flagged women-only, and I accept the network women-only conduct addendum as written.',
  dignitasConductAddendum:
    'I accept the Dignitas conduct addendum and its privacy, venue, and client-blindness rules for premium engagements.',
});

export interface SupplierConsent {
  /** Stable id — the §3.3 SignedAddendum evidence anchors to this (R-11). */
  consentId: string;
  slug: string;
  addendum: AddendumKind;
  declaration: string;
  /** Verifiable evidence artifact reference(s) — never empty (G7). */
  evidence: readonly string[];
  signedAt: string;
}

/** Capture a consent record: fixed declaration + verifiable evidence (G7). */
export function captureSupplierConsent(params: {
  slug: string;
  addendum: AddendumKind;
  evidence: readonly string[];
  signedAt: string;
  consentId?: string;
}): SupplierConsent {
  const evidence = params.evidence.map((e) => e.trim()).filter((e) => e.length > 0);
  if (evidence.length === 0) {
    throw new Error(`[supplier-consent] ${params.slug}: consent requires a verifiable evidence artifact (G7)`);
  }
  if (!params.signedAt || params.signedAt.trim().length === 0) {
    throw new Error(`[supplier-consent] ${params.slug}: signedAt is required`);
  }
  return Object.freeze({
    consentId: params.consentId ?? `consent:${params.addendum}:${params.slug}`,
    slug: params.slug,
    addendum: params.addendum,
    declaration: CONSENT_DECLARATIONS[params.addendum],
    evidence: Object.freeze([...evidence]),
    signedAt: params.signedAt,
  });
}

/**
 * Apply a captured consent to a §3.3 record — returns a NEW validated record.
 * Throws on: slug mismatch, tampered declaration, already-signed addendum.
 */
export function applyConsentToRecord(record: SupplierRecord, consent: SupplierConsent): SupplierRecord {
  if (consent.slug !== record.slug) {
    throw new Error(`[supplier-consent] consent is for ${consent.slug}, record is ${record.slug}`);
  }
  if (consent.declaration !== CONSENT_DECLARATIONS[consent.addendum]) {
    throw new Error(`[supplier-consent] ${consent.slug}: declaration text does not match the fixed ${consent.addendum} wording (G7)`);
  }
  if (record.attestations[consent.addendum] !== undefined) {
    throw new Error(`[supplier-consent] ${consent.slug}: ${consent.addendum} already signed — consent is append-only`);
  }
  const attestations: Attestations = {
    ...record.attestations,
    [consent.addendum]: { signed: true, evidence: consent.consentId, signedAt: consent.signedAt },
  };
  const portionWomenOnly =
    consent.addendum === 'womenOnlyAddendum'
      ? { ...record.portionWomenOnly, addendumSigned: true }
      : record.portionWomenOnly;
  // Never emit an invalid record (staged-signing coherence gate re-checked).
  return parseSupplierRecord({ ...record, attestations, portionWomenOnly });
}
