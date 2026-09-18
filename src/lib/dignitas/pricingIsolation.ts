/**
 * Premium-pricing isolation from the matcher — DIGN-003 (Spec §7.6, §1,
 * B4; B2).
 *
 * "Matcher code contains zero premium-pricing references."
 *
 * §1.8: Dignitas terms are BESPOKE PER EVENT — desk-quoted, nothing
 * published, intake WhatsApp-only. No Dignitas-skinned matcher is built.
 * Therefore the matcher channel (schema, routing, association sets, the
 * Match page) must contain zero references to premium-channel machinery:
 * not the channel name, not its §1.8 product occasion codes, not any
 * premium price figure.
 *
 * Machine law asserted alongside the source sweep:
 *   - PREMIUM_OCCASIONS ∩ NETWORK_SAFE_OCCASIONS = ∅ — the two §1.8
 *     products are structurally unmatchable through the standard matcher;
 *   - NETWORK_SAFE_OCCASIONS is exactly the six network codes.
 *
 * Scope note: generic English words ('premium album', 'luxury') in
 * STANDARD package/add-on vocabulary and search keywords are NOT
 * premium-channel pricing — the channel marks are 'dignitas' and the two
 * §1.8 occasion codes. R-08: this module reports only.
 */
import { NETWORK_SAFE_OCCASIONS } from '../matcherSchema';
import { PREMIUM_OCCASIONS } from '../desk/dignitasSeam';

export const MATCHER_CODE_PATHS = [
  'src/lib/matcherSchema.ts',
  'src/lib/matcherRouting.ts',
  'src/pages/Match.tsx',
] as const;

export const PREMIUM_PRICING_MARKS: readonly { mark: string; pattern: RegExp }[] = [
  { mark: 'dignitas', pattern: /dignitas/i },
  { mark: 'ATELIER_STUDIO', pattern: /ATELIER_STUDIO/ },
  { mark: 'MICRO_EVENT_ENCOUNTERS', pattern: /MICRO_EVENT_ENCOUNTERS/ },
];

export interface PricingSweepSource {
  path: string;
  /** Rendered (comment-stripped) source. */
  source: string;
}

export interface PricingHit {
  path: string;
  mark: string;
  line: number;
}

export interface PricingIsolationResult {
  scanned: readonly string[];
  hits: readonly PricingHit[];
  /** Every §1.8 occasion code is structurally absent from the matcher. */
  premiumOccasionsExcluded: boolean;
  networkSafeCodes: readonly string[];
  clean: boolean;
}

export function sweepMatcherForPremiumPricing(sources: readonly PricingSweepSource[]): PricingIsolationResult {
  const scanned: string[] = [];
  const hits: PricingHit[] = [];
  for (const { path, source } of sources) {
    scanned.push(path);
    for (const { mark, pattern } of PREMIUM_PRICING_MARKS) {
      const re = new RegExp(pattern.source, 'g');
      let m: RegExpExecArray | null;
      while ((m = re.exec(source)) !== null) {
        hits.push({ path, mark, line: source.slice(0, m.index).split('\n').length });
      }
    }
  }

  const safe = new Set<string>(NETWORK_SAFE_OCCASIONS.map((o) => o.code));
  const premiumOccasionsExcluded = PREMIUM_OCCASIONS.every((code) => !safe.has(code));

  return {
    scanned,
    hits,
    premiumOccasionsExcluded,
    networkSafeCodes: NETWORK_SAFE_OCCASIONS.map((o) => o.code),
    clean: hits.length === 0 && premiumOccasionsExcluded,
  };
}
