/* Clearing desk model checks (2026-09-24). */
import { COMMERCIAL_TRACKS, EDITOR_PENALTY_CAP_PERCENT, FAMILY_CREDIT_MONTHS } from '../../src/config/deskConfig';
import {
  advanceCapPercent,
  calendarDecisionAtT14,
  dayShiftRelease,
  deliverableAccess,
  feeState,
} from '../../src/lib/desk/deliverableGate';
import { INITIAL_DISCIPLINE, defaultTrackFor, recordOnTimeDelivery, recordSlaBreach } from '../../src/lib/desk/studioDiscipline';
import { LEDGER_ENTRY_KINDS } from '../../src/lib/desk/ledger';

let failed = 0;
function check(name: string, ok: boolean) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failed++;
}

for (const t of Object.values(COMMERCIAL_TRACKS)) {
  check(`${t.id} studio + desk = 100`, t.studioPercent + t.deskPercent === 100);
  check(`${t.id} releases sum to studio take`, t.releases.reduce((a, b) => a + b, 0) === t.studioPercent);
  check(`${t.id} advance cap never exceeds cleared − desk`, advanceCapPercent(t.id, 70) <= 70 - t.deskPercent);
}
check('Full-Service advance at 70% = 45', advanceCapPercent('FULL_SERVICE', 70) === 45);
check('Production-Only advance at 70% = 30', advanceCapPercent('PRODUCTION_ONLY', 70) === 30);
check('fee in custody until T-14', feeState(false) === 'CUSTODY' && feeState(true) === 'EARNED');
check('calendar drop at 69', calendarDecisionAtT14(69) === 'DROP');
check('calendar keep at 70', calendarDecisionAtT14(70) === 'KEEP');
check('no deliverables at 89', deliverableAccess(89) === 'NONE');
check('raw files at 90', deliverableAccess(90) === 'RAW_FILES');
check('edit at 100', deliverableAccess(100) === 'EDIT');
check('day-shift waits for backup', dayShiftRelease({ backupRecorded: false, openQcFlag: false, hoursSinceWrap: 10 }) === 'WAIT_FOR_BACKUP');
check('day-shift held by QC flag', dayShiftRelease({ backupRecorded: true, openQcFlag: true, hoursSinceWrap: 10 }) === 'HELD_QC');
check('day-shift releases after backup', dayShiftRelease({ backupRecorded: true, openQcFlag: false, hoursSinceWrap: 10 }) === 'RELEASE');

const s1 = recordSlaBreach(INITIAL_DISCIPLINE);
check('breach forfeits 10%', s1.forfeitPercent === 10 && EDITOR_PENALTY_CAP_PERCENT === 10);
check('breach pays 65%', s1.paidPercent === 65);
check('strike 1 forgiven', s1.state.standing === 'FULL_SERVICE_ELIGIBLE');
const s2 = recordSlaBreach(s1.state);
check('strike 2 opens post-production', s2.state.standing === 'POST_PRODUCTION_OPEN' && defaultTrackFor(s2.state) === 'PRODUCTION_ONLY');
check('on-time volunteered post restores Full-Service', recordOnTimeDelivery(s2.state).standing === 'FULL_SERVICE_ELIGIBLE');

check('family credit 24 months', FAMILY_CREDIT_MONTHS === 24);
for (const k of ['BOOKING_CUSTODY', 'FEE_EARNED_AT_T14', 'CARD_BACKUP_RECORDED', 'QC_FLAG', 'BOND_CREDITED']) {
  check(`ledger kind ${k}`, (LEDGER_ENTRY_KINDS as readonly string[]).includes(k));
}

if (failed) {
  console.error(`wave5-clearing: ${failed} failed`);
  process.exit(1);
}
console.log('wave5-clearing: all checks passed');
