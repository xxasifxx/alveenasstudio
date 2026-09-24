/**
 * Studio discipline on missed Full-Service delivery. Record-only.
 *
 * A missed delivery forfeits the final 10% release; payout stops at 65% and the
 * 10% funds the rescue bench. Strike 1 is forgiven. Strike 2 opens the studio's
 * own bookings to outside post-production (60/40). The studio may still
 * volunteer for post-production like any post firm; on-time delivery there
 * restores Full-Service eligibility.
 */
import { COMMERCIAL_TRACKS, EDITOR_PENALTY_CAP_PERCENT } from '../../config/deskConfig';

export type StudioStanding = 'FULL_SERVICE_ELIGIBLE' | 'POST_PRODUCTION_OPEN';

export interface StudioDisciplineState {
  readonly strikes: number;
  readonly standing: StudioStanding;
}

export const INITIAL_DISCIPLINE: StudioDisciplineState = Object.freeze({
  strikes: 0,
  standing: 'FULL_SERVICE_ELIGIBLE',
});

export interface BreachOutcome {
  readonly state: StudioDisciplineState;
  readonly forfeitPercent: number;
  readonly paidPercent: number;
}

export function recordSlaBreach(state: StudioDisciplineState): BreachOutcome {
  const strikes = state.strikes + 1;
  const standing: StudioStanding = strikes >= 2 ? 'POST_PRODUCTION_OPEN' : state.standing;
  return Object.freeze({
    state: Object.freeze({ strikes, standing }),
    forfeitPercent: EDITOR_PENALTY_CAP_PERCENT,
    paidPercent: COMMERCIAL_TRACKS.FULL_SERVICE.studioPercent - EDITOR_PENALTY_CAP_PERCENT,
  });
}

/** On-time delivery on volunteered post work restores Full-Service eligibility. */
export function recordOnTimeDelivery(state: StudioDisciplineState): StudioDisciplineState {
  if (state.standing !== 'POST_PRODUCTION_OPEN') return state;
  return Object.freeze({ strikes: state.strikes, standing: 'FULL_SERVICE_ELIGIBLE' });
}

/** Which track the studio's own bookings default to. */
export function defaultTrackFor(state: StudioDisciplineState) {
  return state.standing === 'POST_PRODUCTION_OPEN' ? 'PRODUCTION_ONLY' : 'FULL_SERVICE';
}
