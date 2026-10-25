/**
 * Standard↔premium branding sweep — DIGN-002 (Spec §7.6, §5 B4, G5).
 *
 * "Asset/branding sweep finds no shared premium marks in standard surfaces."
 *
 * Current law: Dignitas Media Group is the ONLY brand and is openly named
 * on every surface (Prime Contractor, Merchant of Record). The corporate
 * name ("Dignitas", "Dignitas Media Group") and the one quiet Dignitas
 * Events bridge line are therefore lawful everywhere and are NOT marks.
 * What stays banned is retired product branding that must never return:
 * the old "Digital Heritage OS" mark.
 *
 * Scans operate on RENDERED source (comments stripped) — prose in dead
 * code paths does not reach a client, but rendered strings do.
 *
 * Known desk-side exclusions (documented, seam-consistent):
 *   - `src/lib/whatsapp.ts` OCCASION_HEADLINE: a type-mandated TOTAL label
 *     map over the full §3.1 umbrella (TS requires every OccasionCode key),
 *     serving the WhatsApp payload format the DIGNITAS INTAKE ITSELF RIDES
 *     (§4.4). A standard client can never produce a premium occasion (the
 *     matcher schema omits the codes; toDayTable hard-gates B4), so the
 *     premium label keys are unreachable in the standard flow.
 *   - `src/App.tsx` route strings: quarantine redirects bounce legacy
 *     premium URLs onto standard surfaces — standard branding served to
 *     premium-URL visitors, the opposite of leakage (DIGN-005 audits them).
 *
 * This module reports; the wave verification asserts its result. R-08: it
 * records nothing.
 */
export const PREMIUM_MARKS: readonly { mark: string; pattern: RegExp }[] = [
  { mark: 'digital-heritage-os', pattern: /digital\s+heritage\s+os/i },
];

export interface SweepSource {
  path: string;
  /** Rendered (comment-stripped) source of the surface file. */
  source: string;
}

export interface BrandingHit {
  path: string;
  mark: string;
  /** 1-based line in the rendered source. */
  line: number;
}

export interface BrandingSweepResult {
  scanned: readonly string[];
  hits: readonly BrandingHit[];
  clean: boolean;
}

export function sweepStandardSurfaces(sources: readonly SweepSource[]): BrandingSweepResult {
  const scanned: string[] = [];
  const hits: BrandingHit[] = [];
  for (const { path, source } of sources) {
    scanned.push(path);
    for (const { mark, pattern } of PREMIUM_MARKS) {
      const re = new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`);
      let m: RegExpExecArray | null;
      while ((m = re.exec(source)) !== null) {
        hits.push({ path, mark, line: source.slice(0, m.index).split('\n').length });
      }
    }
  }
  return { scanned, hits, clean: hits.length === 0 };
}
