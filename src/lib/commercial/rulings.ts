import type { CatalogEntry, OpenEndedDeclaration, Ruling, RuleApplicability } from './schema'

// Governing rulings from "Dignitas Package Builder — Commercial Architecture and
// Replacement Implementation Plan" (user-authorized), recorded as explicit,
// traceable supersession annotations. Workbook rows are never edited or deleted;
// every ruling states its targets and the effect the catalog build applies.

export const rulings: Ruling[] = [
  {
    id: 'RUL-001',
    title: 'Retire the post-production creative-direction percentage uplifts',
    action: 'supersede',
    targets: ['POST-SUR-01', 'POST-SUR-02', 'POST-SUR-03', 'C-13'],
    ruling:
      'Creative direction is represented as an explicit labor assignment or house-delivered service with its own scope and cost. No percentage uplift is applied to post-production.',
    source: 'Replacement plan, post-production section (verbatim).',
    effect:
      "POST-SUR-01/02/03 keep status 'proposed-benchmark': the printed 15% / 25% / 40% values and their provenance remain historical proposed benchmarks. Their surcharge RULE is marked ruleApplicability 'superseded' with supersededBy 'RUL-001' (ruleApplicabilityOverrides); the costing engine (Slice 4) must not apply it. LAB-25 (Creative Direction / Directing) and POST-HR-03 (hourly Creative Director review) remain the operative representations.",
  },
  {
    id: 'RUL-002',
    title: 'Correct the Multi-Source Audio Suite dependency',
    action: 'override-gate',
    targets: ['EQ-AUD-01', 'C-11'],
    ruling: 'Multi-Source Audio Suite — Appropriately qualified Location Sound/Audio Recording assignment.',
    source: 'Replacement plan, resource dependency table, row "Multi-Source Audio Suite" (verbatim).',
    effect:
      'The operative paired-operator gate for EQ-AUD-01 is the Location Sound / Audio Recording assignment (LAB-11 role family). The workbook row\'s operatorDependency text ("Lead Cinema Gimbal Operator appears as a gate in the dossier matrix; validate the intended paired role") is a source artifact, preserved verbatim but not operative. gateOverrides below carries the corrected gate for the rule engine (Slice 2).',
  },
  {
    id: 'RUL-003',
    title: 'Incorporate the defined DIT / Media Integrity qualification progression',
    action: 'articulate',
    targets: ['LAB-14-L1', 'LAB-14-L2', 'LAB-14-L3', 'LAB-14-L4', 'LAB-14-L5'],
    ruling:
      'For example, the DIT / Media Integrity craft uses L2 for qualified media handoff and integrity work, L3 for quick edits, L4 for on-site post-production, and L5 for mobile editing and ownership of the rapid post-production pipeline. Those definitions belong in the common Role & Level Matrix, using the same schema, rate handling and validation as every other craft.',
    source: 'Replacement plan, qualification model section (verbatim).',
    effect:
      "The workbook's LAB-14 ladder (L1–L4 individually costed at per-standard-shift benchmarks; L5 house-delivered with null money and the house billing-unit marker) is confirmed as the DIT / Media Integrity progression. No rate values are changed; the ruling records that this ladder is the defined progression, seeded with the same schema as every other craft.",
  },
  {
    id: 'RUL-004',
    title: 'Represent Join Guild qualification, studio registration and roster credits as distinct linked commercial records',
    action: 'establish-records',
    targets: [
      'GUILD-QUAL-SINGLE', 'GUILD-QUAL-MULTI', 'GUILD-QUAL-LEADER',
      'GUILD-REG-BUDGET', 'GUILD-REG-STANDARD', 'GUILD-REG-CINEMATIC',
      'GUILD-CREDIT-ROSTER',
      'PROG-REG-01', 'PROG-REG-02', 'PROG-REG-03', 'C-14',
    ],
    ruling:
      'Join Guild has three labor qualification routes: Single-category labor qualification PKR 2,000; Multicategory labor qualification PKR 5,000; Leadership qualification PKR 10,000. The separate proposed studio registration fees are: Budget PKR 10,000; Standard PKR 30,000; Cinematic PKR 90,000. "Paid Join Guild qualification fees can be credited dollar-for-dollar against the applicable studio registration fee when the qualified individual formally joins that studio\'s core roster. Credits from multiple roster members can accumulate up to the registration amount due." "Qualification, individual payment, roster membership, credit and studio registration are maintained as separate but linked records. The credit reduces the registration balance; it is not a cash refund or recurring booking credit." "The previous interpretation of PKR 2,000 as association verification and PKR 10,000 as studio registration is retired."',
    source: 'Replacement plan, "Join Guild and studio registration" section (verbatim quotes).',
    effect:
      'Guild records are seeded in guild.ts as separate linked entities: three qualification routes (GUILD-QUAL-*), three registration tiers linked to PROG-REG-01..03 (GUILD-REG-*), and one roster credit mechanism (GUILD-CREDIT-ROSTER) that is explicitly not a cash refund or recurring booking credit. Legacy deskConfig membership/verification-bond/per-booking-credit values are not part of this schedule; they are handled in the Adopt/Replace/Retire/Retain migration (Slice 6), not here.',
  },
]

// ─── Open-ended declarations (RM-19, C-10, C-17) ────────────────────────────
// RM-19: "A value ending in '+' is not a hard ceiling. The numeric peak column
// holds the number before '+', while the Peak Qualifier / Notes field preserves
// the open-ended expression." The seed keeps the printed numbers; these
// declarations make the open-endedness machine-readable without inventing or
// removing a value.

export interface OpenEndedAnnotation {
  id: string
  openEnded: OpenEndedDeclaration[]
}

export const openEndedAnnotations: OpenEndedAnnotation[] = [
  {
    id: 'LAB-05-L4',
    openEnded: [
      {
        field: 'peak',
        basis:
          'Senior Cinematographer / DOP peak is printed as 75,000 with a "+" in the source expression; row sourceBasis records "(source expression includes +)". RM-19, C-10.',
      },
    ],
  },
  {
    id: 'LAB-25-L4',
    openEnded: [
      {
        field: 'peak',
        basis:
          'Creative Director (on-site shift) peak is printed as 200,000; row peakQualifier reads "Open-ended (+) as written in dossier". RM-19.',
      },
    ],
  },
  {
    id: 'PKG-09',
    openEnded: [
      {
        field: 'oneDayPeak',
        basis:
          'Cinematic Gold Peak is described as no hard cap despite an indicative listed number (row dependencies; C-17). The printed 1,380,000 is indicative, not a ceiling.',
      },
      {
        field: 'threeDayPeak',
        basis:
          'C-17: "Do not use 890,000 as a strict upper bound for a three-day Gold scope." The printed 890,000 is indicative, not a ceiling.',
      },
    ],
  },
]

// ─── Rule applicability (semantic correction B) ─────────────────────────────
// The status of a source VALUE (benchmark provenance) is separate from the
// current applicability of the commercial RULE that consumes it. RUL-001
// retires the percentage-uplift rule; the POST-SUR rows' printed values stay
// proposed benchmarks with their provenance intact. A value's own status may
// change only when a ruling replaces the value itself — none does today, so
// no value-status overrides exist.

export interface RuleApplicabilityOverride {
  id: string
  applicability: RuleApplicability
  /** The ruling that superseded the rule. */
  supersededBy: string
  rulingRef: string
}

export const ruleApplicabilityOverrides: RuleApplicabilityOverride[] = [
  { id: 'POST-SUR-01', applicability: 'superseded', supersededBy: 'RUL-001', rulingRef: 'RUL-001' },
  { id: 'POST-SUR-02', applicability: 'superseded', supersededBy: 'RUL-001', rulingRef: 'RUL-001' },
  { id: 'POST-SUR-03', applicability: 'superseded', supersededBy: 'RUL-001', rulingRef: 'RUL-001' },
]

// ─── Corrected gates (RUL-002) ──────────────────────────────────────────────

export interface GateOverride {
  id: string
  gate: string
  /** Labor role families the operative gate resolves to, machine-readable for
   *  the Slice 2 eligibility engine (e.g. ['LAB-11']). The prose in `gate`
   *  remains the human-readable ruling record; the workbook row's
   *  operatorDependency text stays provenance, never a competing rule. */
  gateFamilies: string[]
  rulingRef: string
}

export const gateOverrides: GateOverride[] = [
  {
    id: 'EQ-AUD-01',
    gate: 'Requires an appropriately qualified Location Sound / Audio Recording assignment (LAB-11 role family). The dossier matrix\'s "Lead Cinema Gimbal Operator" gate is a source artifact and is not operative.',
    gateFamilies: ['LAB-11'],
    rulingRef: 'RUL-002',
  },
]

// ─── Ruling references carried by rows without value changes ────────────────
// Rows that a ruling governs where neither status nor gate changes:
// the ruling is recorded on the row for traceability.

export const rulingRefAnnotations: Array<{ id: string; rulingRef: string }> = [
  { id: 'LAB-14-L1', rulingRef: 'RUL-003' },
  { id: 'LAB-14-L2', rulingRef: 'RUL-003' },
  { id: 'LAB-14-L3', rulingRef: 'RUL-003' },
  { id: 'LAB-14-L4', rulingRef: 'RUL-003' },
  { id: 'LAB-14-L5', rulingRef: 'RUL-003' },
  { id: 'PROG-REG-01', rulingRef: 'RUL-004' },
  { id: 'PROG-REG-02', rulingRef: 'RUL-004' },
  { id: 'PROG-REG-03', rulingRef: 'RUL-004' },
]

/** Apply ruling annotations to one parsed catalog entry (pure; returns a new row). */
export function applyRulings(entry: CatalogEntry): CatalogEntry {
  let next = entry
  for (const o of ruleApplicabilityOverrides) {
    if (o.id === entry.id) {
      next = {
        ...next,
        ruleApplicability: o.applicability,
        supersededBy: o.supersededBy,
        rulingRefs: [...next.rulingRefs, o.rulingRef],
      }
    }
  }
  for (const g of gateOverrides) {
    if (g.id === entry.id) {
      next = { ...next, rulingRefs: [...next.rulingRefs, g.rulingRef] }
    }
  }
  for (const a of rulingRefAnnotations) {
    if (a.id === entry.id) {
      next = { ...next, rulingRefs: [...next.rulingRefs, a.rulingRef] }
    }
  }
  for (const a of openEndedAnnotations) {
    if (a.id === entry.id) {
      next = { ...next, openEnded: [...next.openEnded, ...a.openEnded] }
    }
  }
  return next
}
