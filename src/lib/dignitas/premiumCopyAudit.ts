/**
 * Premium-channel copy audit — DIGN-005 (Spec §7.6, §5 B2/B3/G9, §4.4).
 *
 * "Audit checklist passes on premium surfaces."
 *
 * §1.8/§4.4: the premium channel is WhatsApp-ONLY — Alveena gathers the
 * day-table conversationally; no Dignitas-skinned matcher or premium web
 * surface is built; terms are bespoke, nothing published. The audit
 * therefore proves the STRUCTURAL facts that make the copy law hold:
 *
 *   1. No premium page exists in the rendered page set (page inventory
 *      carries zero premium marks).
 *   2. Legacy premium URLs survive ONLY as quarantine redirects — every
 *      premium-looking route string in the router is a `<Navigate …>`
 *      bounce onto a STANDARD surface (standard branding served to
 *      premium-URL visitors; §2.1 harvest-then-quarantine).
 *   3. Quarantined premium-marketing shells (the dead consultation flow's
 *      "Dignitas Qualifier", founding-member badges, Atelier visuals,
 *      bespoke-compensation copy) are imported by NO live route source —
 *      their copy is unreachable from anything a client can render.
 *
 * Tier codes (B2) and compensation promises (B3) on premium surfaces are
 * vacuous while fact (1) holds — the audit still counts the scanned page
 * set so the vacuity is evidenced, not assumed. R-08: reports only.
 */
import type { SweepSource } from './brandingSweep';
import { PREMIUM_MARKS, sweepStandardSurfaces } from './brandingSweep';

/** Quarantined shells carrying legacy premium marketing copy (§2.1). */
export const QUARANTINED_PREMIUM_SPECIFIERS = [
  'HeroContent',
  'HeroConsultation',
  'HeroConsultationContent',
  'ConsultationVisuals',
  'narrativeBuilder',
  'whatsappMessageBuilder',
  'ReferralTestimonials',
  'RecommendationConfig',
] as const;

/** Legacy premium route prefixes that must exist only as redirects. */
const PREMIUM_ROUTE_HINT = /(\/dignitas|\/atelier|\/premium-families)/i;

export interface PremiumSurfaceAudit {
  /** Page inventory scan result (must be clean). */
  pageSweep: ReturnType<typeof sweepStandardSurfaces>;
  /** Every premium-looking route string in the router is a Navigate redirect. */
  redirectOnlyRouting: boolean;
  /** Quarantined premium shells referenced by live route sources (must be empty). */
  quarantinedReferenced: readonly string[];
  scannedPages: readonly string[];
  clean: boolean;
}

export function auditPremiumSurfaces(params: {
  pageSources: readonly SweepSource[];
  routerSource: string;
  liveRouteSources: readonly SweepSource[];
}): PremiumSurfaceAudit {
  const pageSweep = sweepStandardSurfaces(params.pageSources);

  let redirectOnlyRouting = true;
  for (const line of params.routerSource.split('\n')) {
    if (PREMIUM_ROUTE_HINT.test(line) && !line.includes('Navigate')) {
      redirectOnlyRouting = false;
    }
  }

  const quarantinedReferenced = new Set<string>();
  for (const { source } of params.liveRouteSources) {
    for (const specifier of QUARANTINED_PREMIUM_SPECIFIERS) {
      // Word-boundary match: flags the specifier as an identifier OR as a
      // component of an import path ('../components/home/HeroContent').
      // Boundaries keep HeroConsultation from matching HeroConsultationContent.
      if (new RegExp(`\\b${specifier}\\b`).test(source)) {
        quarantinedReferenced.add(specifier);
      }
    }
  }

  return {
    pageSweep,
    redirectOnlyRouting,
    quarantinedReferenced: [...quarantinedReferenced],
    scannedPages: params.pageSources.map((p) => p.path),
    clean:
      pageSweep.clean &&
      redirectOnlyRouting &&
      quarantinedReferenced.size === 0 &&
      params.pageSources.length > 0,
  };
}

/** Re-export so the verification imports one module for the audit path. */
export { PREMIUM_MARKS };
