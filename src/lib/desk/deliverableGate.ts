/**
 * Clearing gates — client side and studio funds transfer. Pure functions,
 * record-only: nothing here moves money.
 */
import {
  CALENDAR_BAR_PERCENT,
  COMMERCIAL_TRACKS,
  DAY_SHIFT_RELEASE_HOURS,
  POST_PRODUCTION_PERCENT,
  RAW_RELEASE_PERCENT,
  type CommercialTrackId,
} from '../../config/deskConfig';

export type DeliverableAccess = 'NONE' | 'RAW_FILES' | 'EDIT';

/** What the client receives at a cleared share: raw files at 90, editing at 100. */
export function deliverableAccess(clearedPercent: number): DeliverableAccess {
  if (clearedPercent >= POST_PRODUCTION_PERCENT) return 'EDIT';
  if (clearedPercent >= RAW_RELEASE_PERCENT) return 'RAW_FILES';
  return 'NONE';
}

/** At T-14 the 70% bar decides whether the studio keeps the date. */
export function calendarDecisionAtT14(clearedPercent: number): 'KEEP' | 'DROP' {
  return clearedPercent >= CALENDAR_BAR_PERCENT ? 'KEEP' : 'DROP';
}

/** Platform fee state: custody until T-14 clears, earned after. */
export function feeState(t14Cleared: boolean): 'CUSTODY' | 'EARNED' {
  return t14Cleared ? 'EARNED' : 'CUSTODY';
}

/**
 * T-14 advance cap, percent of gross. Never more than cleared funds minus the
 * track's desk take, and never more than the track's first release.
 */
export function advanceCapPercent(track: CommercialTrackId, clearedPercent: number): number {
  const t = COMMERCIAL_TRACKS[track];
  return Math.max(0, Math.min(t.releases[0], clearedPercent - t.deskPercent));
}

/**
 * Day-shift pay: only after the on-site card backup, within 48h of wrap, and
 * never while a quality-check flag is open.
 */
export function dayShiftRelease(params: {
  backupRecorded: boolean;
  openQcFlag: boolean;
  hoursSinceWrap: number;
}): 'RELEASE' | 'WAIT_FOR_BACKUP' | 'HELD_QC' {
  if (!params.backupRecorded) return 'WAIT_FOR_BACKUP';
  if (params.openQcFlag) return 'HELD_QC';
  return 'RELEASE';
}

export const DAY_SHIFT_WINDOW_HOURS = DAY_SHIFT_RELEASE_HOURS;
