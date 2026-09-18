/**
 * §A1.2 / §4.1 Deployment-ready roster view (TN-009) — the contract the §4.1
 * matcher consumes as its supply source.
 *
 * Desk vantage: a candidate is roster-eligible iff
 *   status === POOL_ACTIVE   (§A1.1 machine — VETTED-but-idle is not enough;
 *                             unvetted is never rostered)   AND
 *   the studio MSA is active (TN-005 gate — expired/superseded/inactive
 *                             MSAs fall off the roster)          AND
 *   the §3.3 record is active.
 *
 * B2: the roster entry carries PUBLIC operational language only — display
 * name, city coverage, crafts, descriptor, portion-level women-only
 * capability. Desk tier codes are internal (supplierRecord.tiering) and are
 * NOT projected onto the roster contract; nothing in this module reads
 * tiering. The matcher therefore consumes a tier-code-free supply surface.
 *
 * Exclusions are explicit, never silent: the view reports who fell off and
 * why (§A1.1 status or MSA gate), so an under-filled roster is an honest
 * desk-visible fact.
 */
import { hasActiveMsa, type StudioMsa } from './msaTemplates';
import type { TalentCandidate } from '../desk/talentCandidate';

export interface RosterEntry {
  candidateId: string;
  displayName: string;
  city: string;
  /** City coverage from the record's legacy profile bridge. */
  workCities: readonly string[];
  crafts: readonly string[];
  /** §1.6 portion-level capability — what MATCH-009 routes on (G4). */
  womenOnlyCapable: boolean;
  /** Public operational language, no codes (B2/B3). */
  descriptor: string;
}

export type RosterExclusion =
  | { candidateId: string; reason: 'NOT_POOL_ACTIVE'; status: string }
  | { candidateId: string; reason: 'RECORD_INACTIVE' }
  | { candidateId: string; reason: 'MSA_GATE' };

export interface RosterView {
  entries: readonly RosterEntry[];
  excluded: readonly RosterExclusion[];
}

/** Project a candidate onto the public roster contract (no desk codes). */
export function toRosterEntry(candidate: TalentCandidate): RosterEntry {
  return {
    candidateId: candidate.candidateId,
    displayName: candidate.record.displayName,
    city: candidate.record.city,
    workCities: Object.freeze([...candidate.record.legacyProfile.citiesServed]),
    crafts: Object.freeze([...candidate.record.crafts]),
    womenOnlyCapable: candidate.record.portionWomenOnly.capable,
    descriptor: candidate.record.descriptor,
  };
}

/**
 * Build the deployment-ready roster. `msaFor` resolves the studio's MSA
 * record (or null/undefined when none is on file); injectable so callers
 * (and the franchise boot, TN-011) bind their own MSA store — the gate
 * itself is always the TN-005 contract.
 */
export function deploymentReadyRoster(
  candidates: readonly TalentCandidate[],
  msaFor: (studioSlug: string) => StudioMsa | null | undefined,
  at: string,
): RosterView {
  const entries: RosterEntry[] = [];
  const excluded: RosterExclusion[] = [];
  for (const candidate of candidates) {
    if (candidate.status !== 'POOL_ACTIVE') {
      excluded.push({
        candidateId: candidate.candidateId,
        reason: 'NOT_POOL_ACTIVE',
        status: candidate.status,
      });
      continue;
    }
    if (!candidate.record.status.active) {
      excluded.push({ candidateId: candidate.candidateId, reason: 'RECORD_INACTIVE' });
      continue;
    }
    if (!hasActiveMsa(msaFor(candidate.record.slug), at)) {
      excluded.push({ candidateId: candidate.candidateId, reason: 'MSA_GATE' });
      continue;
    }
    entries.push(toRosterEntry(candidate));
  }
  return Object.freeze({ entries: Object.freeze(entries), excluded: Object.freeze(excluded) });
}
