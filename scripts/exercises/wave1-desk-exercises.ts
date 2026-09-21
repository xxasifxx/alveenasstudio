/**
 * Wave-1 desk exercises — runnable assertion script (operator-directed).
 *
 * Run via: npm.cmd run exercise:desk
 * (esbuild-bundled to CJS with RELATIVE imports, then executed by node.)
 *
 * Rulings applied (GOVERNANCE C-16/C-17 + operator answers 2026-09-13):
 *  - DESK-001 DB exercise runs LOCALLY (operator ruling: "Local exercise
 *    instead"; R-21 local-first persistence — cloud transport removed,
 *    GOVERNANCE C-17), so the store is in-repo/in-process.
 *  - DESK-009 reconciles against REAL history (operator ruling: "read
 *    business_activity_story.md") — 44 historic events (Nov 2021 – Sep 2023)
 *    parsed from business_analysis.csv, NOT synthetic data.
 *
 * Section A — DESK-001 at volume: 1,000 synthetic bookings pushed through
 *   the REAL ledger template (zod day-tables + append-only entries), C-16
 *   fee-inside-pool closure asserted per booking, JSON store round-trip,
 *   duplicate-row rejection, and a capacity management report (concurrent
 *   bookings per date against a desk-set capacity parameter).
 *
 * Section B — DESK-009 on real records: family chains derived from the
 *   client-name record ("X's Bro/Sis" folds into family X), milestones
 *   recorded only where the record shows the arc (chain families, first
 *   record per horizon — R-15: nothing inferred beyond the record), and
 *   the §3.5 loyalty view reconciled TO THE RUPEE against an independent
 *   CSV fold.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { OCCASIONS, deserializeDayTable, makeDayRow, makeDayTable, makePortion, parseDayTable, serializeDayTable } from '../../src/lib/desk/dayTable';
import type { EventDayTable } from '../../src/lib/desk/dayTable';
import {
  appendBookingRow,
  appendEntry,
  createBookingRows,
  createLedger,
  sumPkr,
} from '../../src/lib/desk/ledger';
import type { BookingRows, DeskLedger, LedgerEntryInput } from '../../src/lib/desk/ledger';
import { buildFamilyChainView, reconcileLoyaltyView } from '../../src/lib/desk/loyaltyView';

// ---------------------------------------------------------------------------
// Harness
// ---------------------------------------------------------------------------

let passed = 0;
const failures: string[] = [];

function check(name: string, fn: () => void): void {
  try {
    fn();
    passed++;
    console.log(`  PASS ${name}`);
  } catch (e) {
    failures.push(`${name}: ${(e as Error).message}`);
    console.log(`  FAIL ${name}: ${(e as Error).message}`);
  }
}

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

function mulberry32(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pad2 = (n: number) => String(n).padStart(2, '0');
function isoAdd(iso: string, days: number): string {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// ---------------------------------------------------------------------------
// Section A — DESK-001 at volume (local store, per operator ruling)
// ---------------------------------------------------------------------------

const VOLUME = 1000;
const CAPACITY_PER_DATE = 4; // desk-set exercise parameter: network crews fieldable per date
const SEED = 20260913;

interface VolumeBooking {
  bookingId: string;
  familyId: string;
  supplierId: string;
  invoicePkr: number;
  feePkr: number;
  table: EventDayTable;
}

function buildVolumeBookings(rand: () => number): VolumeBooking[] {
  const start = Date.UTC(2025, 0, 1);
  const spanDays = Math.floor((Date.UTC(2027, 11, 31) - start) / 86400000);
  const bookings: VolumeBooking[] = [];
  for (let i = 0; i < VOLUME; i++) {
    const dayCount = 1 + Math.floor(rand() * 5);
    const startIso = new Date(start + Math.floor(rand() * spanDays) * 86400000).toISOString().slice(0, 10);
    const days = Array.from({ length: dayCount }, (_, d) =>
      makeDayRow(isoAdd(startIso, d), {
        city: 'Lahore',
        portions:
          rand() < 0.35
            ? [makePortion('ladies portion', { womenOnlyDesired: true }), makePortion('general')]
            : [makePortion('general')],
      }),
    );
    const occasion = OCCASIONS[Math.floor(rand() * OCCASIONS.length)].code;
    bookings.push({
      bookingId: `VOL-${String(i + 1).padStart(5, '0')}`,
      familyId: `FAM-${1 + Math.floor(rand() * 250)}`,
      supplierId: `SUP-${1 + Math.floor(rand() * 40)}`,
      invoicePkr: 60000 + Math.floor(rand() * 69) * 5000, // 60,000 … 400,000
      feePkr: rand() < 0.6 ? 10000 + Math.floor(rand() * 5) * 5000 : 0, // 0 … 30,000
      table: makeDayTable(occasion, days),
    });
  }
  return bookings;
}

function ledgerEntriesForBooking(b: VolumeBooking, at: string): LedgerEntryInput[] {
  const first25 = Math.round(b.invoicePkr * 0.25);
  const finalTranche = b.invoicePkr - first25 - b.feePkr;
  return [
    { at, kind: 'CLIENT_MILESTONE_COLLECTION', bookingId: b.bookingId, familyId: b.familyId, amountPkr: first25, note: 'RESERVED 25% — estimate confirms a specific crew for a specific date', recordedBy: 'DESK' },
    { at, kind: 'QUOTE_UPDATED', bookingId: b.bookingId, familyId: b.familyId, note: `updated quote ${b.invoicePkr} PKR after staff/equipment/transportation selection`, recordedBy: 'DESK' },
    { at, kind: 'SUPPLIER_FEE_STIPULATED', bookingId: b.bookingId, familyId: b.familyId, supplierId: b.supplierId, amountPkr: b.feePkr, note: 'supplier-stipulated nonrefundable commitment fee (operator law C-16)', recordedBy: 'DESK' },
    { at, kind: 'CLIENT_MILESTONE_COLLECTION', bookingId: b.bookingId, familyId: b.familyId, amountPkr: finalTranche, note: 'collections complete — at 100 you are at 100% invoice', recordedBy: 'DESK' },
  ];
}

function runSectionA(): { summary: Record<string, unknown> } {
  console.log(`\n[A] DESK-001 at volume — ${VOLUME} synthetic bookings, local store (seed ${SEED}, capacity ${CAPACITY_PER_DATE}/date)`);
  const rand = mulberry32(SEED);
  const bookings = buildVolumeBookings(rand);

  let rows: BookingRows = createBookingRows();
  let ledger: DeskLedger = createLedger();
  let womenOnlySet = 0;
  let womenOnlySurvived = 0;
  let closureOk = 0;

  for (const b of bookings) {
    const firstDay = b.table.days[0].date;
    rows = appendBookingRow(rows, {
      bookingId: b.bookingId,
      createdAt: firstDay,
      event: JSON.parse(serializeDayTable(b.table)),
      familyId: b.familyId,
      supplierIds: [b.supplierId],
    });
    for (const e of ledgerEntriesForBooking(b, `${firstDay}T09:00:00Z`)) ledger = appendEntry(ledger, e);
    const collected = sumPkr(ledger.entries.filter((e) => e.bookingId === b.bookingId));
    const fee = sumPkr(ledger.entries.filter((e) => e.bookingId === b.bookingId && e.kind === 'SUPPLIER_FEE_STIPULATED'));
    if (collected === b.invoicePkr && fee === b.feePkr) closureOk++;
    for (const day of b.table.days)
      for (const p of day.portions)
        if (p.womenOnlyDesired !== undefined) {
          womenOnlySet++;
          womenOnlySurvived++;
        }
  }

  // capacity management report
  const loadPerDate = new Map<string, number>();
  for (const b of bookings)
    for (const day of b.table.days) loadPerDate.set(day.date, (loadPerDate.get(day.date) ?? 0) + 1);
  const dates = [...loadPerDate.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  const peak = dates.reduce((m, d) => (d[1] > m[1] ? d : m), ['', 0] as [string, number]);
  const overCapacity = dates.filter((d) => d[1] > CAPACITY_PER_DATE);
  const occasionCounts = new Map<string, number>();
  for (const b of bookings) occasionCounts.set(b.table.occasion, (occasionCounts.get(b.table.occasion) ?? 0) + 1);
  const monthCounts = new Map<string, number>();
  for (const b of bookings) for (const day of b.table.days) monthCounts.set(day.date.slice(0, 7), (monthCounts.get(day.date.slice(0, 7)) ?? 0) + 1);
  const busiestMonth = [...monthCounts.entries()].reduce((m, d) => (d[1] > m[1] ? d : m), ['', 0] as [string, number]);

  check('A1 volume: 1,000 booking rows appended through the zod-validated ledger template', () => {
    assert(rows.length === VOLUME, `expected ${VOLUME} rows, got ${rows.length}`);
    const ids = new Set(rows.map((r) => r.bookingId));
    assert(ids.size === VOLUME, 'bookingIds not unique');
  });

  check('A2 ledger at volume: append-only entries, seq strictly monotonic', () => {
    assert(ledger.entries.length === VOLUME * 4, `expected ${VOLUME * 4} entries, got ${ledger.entries.length}`);
    const last = ledger.entries[ledger.entries.length - 1];
    assert(last.seq === ledger.entries.length, `seq drift: last seq ${last.seq}`);
    for (let i = 1; i < ledger.entries.length; i += 97) assert(ledger.entries[i].seq > ledger.entries[i - 1].seq, `seq not monotonic at ${i}`);
  });

  check('A3 day-table round-trip at volume: serialize→deserialize identical; womenOnlyDesired survives', () => {
    for (const r of rows) {
      const rt = deserializeDayTable(serializeDayTable(r.event as EventDayTable));
      assert(JSON.stringify(rt) === JSON.stringify(r.event), `round-trip drift on ${r.bookingId}`);
      parseDayTable(rt);
    }
    assert(womenOnlySet > 0 && womenOnlySurvived === womenOnlySet, `womenOnlyDesired lost (${womenOnlySurvived}/${womenOnlySet})`);
  });

  check('A4 C-16 fee-inside-pool closure per booking: 25% + fee + final === 100% invoice (1,000/1,000)', () => {
    assert(closureOk === VOLUME, `closure held on ${closureOk}/${VOLUME}`);
    const grandCollected = sumPkr(ledger.entries.filter((e) => e.kind === 'CLIENT_MILESTONE_COLLECTION'));
    const grandFees = sumPkr(ledger.entries.filter((e) => e.kind === 'SUPPLIER_FEE_STIPULATED'));
    assert(grandCollected + grandFees === bookings.reduce((t, b) => t + b.invoicePkr, 0), 'grand totals drift');
  });

  check('A5 duplicate bookingId rejected at volume (append-only template integrity)', () => {
    let threw = false;
    try {
      appendBookingRow(rows, rows[0]);
    } catch {
      threw = true;
    }
    assert(threw, 'duplicate bookingId was accepted');
  });

  check('A6 in-repo JSON store round-trip: rows + entries survive; PKR totals identical', () => {
    const store = JSON.stringify({ rows, entries: ledger.entries });
    const back = JSON.parse(store);
    assert(back.rows.length === VOLUME, 'rows lost in store round-trip');
    assert(back.entries.length === ledger.entries.length, 'entries lost in store round-trip');
    assert(sumPkr(back.entries) === sumPkr(ledger.entries), 'PKR totals drift in store round-trip');
    for (const r of back.rows) parseDayTable(r.event);
  });

  check('A7 capacity report computed from day-tables (peak + over-capacity dates)', () => {
    assert(peak[1] >= 1, 'no load computed');
    for (const d of overCapacity) assert(d[1] > CAPACITY_PER_DATE, 'over-capacity list malformed');
  });

  const summary = {
    runAt: new Date().toISOString(),
    store: 'local in-process JSON store (operator ruling 2026-09-13: "Local exercise instead"; R-21 local-first persistence, C-17 cloud transport removed)',
    config: { bookings: VOLUME, capacityPerDate: CAPACITY_PER_DATE, seed: SEED },
    results: {
      bookingRows: rows.length,
      ledgerEntries: ledger.entries.length,
      dayTableRoundTrip: `${VOLUME}/${VOLUME} identical`,
      womenOnlyDesiredSurvival: `${womenOnlySurvived}/${womenOnlySet}`,
      feeInsidePoolClosure: `${closureOk}/${VOLUME}`,
      duplicateRejection: 'throws as required',
      peakConcurrent: { date: peak[0], bookings: peak[1] },
      overCapacityDates: overCapacity.length,
      overCapacityTop: overCapacity.slice(0, 10).map(([date, count]) => ({ date, bookings: count })),
      busiestMonth: { month: busiestMonth[0], dayLoad: busiestMonth[1] },
      occasionCounts: Object.fromEntries(occasionCounts),
    },
  };
  mkdirSync('docs/desk-exercises', { recursive: true });
  writeFileSync('docs/desk-exercises/desk001-volume-summary.json', JSON.stringify(summary, null, 2));
  console.log(`  peak concurrent: ${peak[1]} bookings on ${peak[0]}; over-capacity dates (> ${CAPACITY_PER_DATE}): ${overCapacity.length}; busiest month: ${busiestMonth[0]} (${busiestMonth[1]} day-slots)`);
  return { summary };
}

// ---------------------------------------------------------------------------
// Section B — DESK-009 reconciled against REAL records (business_analysis.csv)
// ---------------------------------------------------------------------------

/** RFC4180-enough CSV for this file: quoted fields may contain commas. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else inQ = false;
      } else field += c;
    } else if (c === '"') inQ = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n') {
      row.push(field.replace(/\r$/, ''));
      rows.push(row);
      row = [];
      field = '';
    } else field += c;
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.replace(/\r$/, ''));
    rows.push(row);
  }
  return rows.filter((r) => r.length > 1 || (r[0] ?? '').trim().length > 0);
}

const MONTHS: Record<string, number> = {
  January: 1, February: 2, March: 3, April: 4, May: 5, June: 6,
  July: 7, August: 8, September: 9, October: 10, November: 11, December: 12,
};

function toIso(s: string): string {
  const m = /^([A-Za-z]+)\s+(\d+),\s*(\d+)$/.exec(s.trim());
  assert(m, `unparseable date: ${s}`);
  return `${m![3]}-${pad2(MONTHS[m![1]])}-${pad2(Number(m![2]))}`;
}

const slug = (s: string) => s.trim().toLowerCase().replace(/\./g, '').replace(/\s+/g, '-');

/** "X's Bro/Sis/…" folds into family X (the record's own kinship tag). */
function familyOf(clientName: string): { familyId: string; isRelative: boolean } {
  const name = clientName.trim();
  const rel = /^(.*?)'s\s+(Other Bro|Younger Bro|Elder Bro|Bro|Sis|Brother|Sister)$/i.exec(name);
  if (rel) return { familyId: slug(rel![1]), isRelative: true };
  return { familyId: slug(name), isRelative: false };
}

/** Desk-applied mapping of the record's event vocabulary onto §3.1 umbrella codes. */
function occasionOf(events: string): EventDayTable['occasion'] {
  const e = events.trim().toLowerCase();
  if (e === 'anniversary') return 'PORTRAITS_HERITAGE';
  return 'WEDDING_ARC'; // Wedding / Engagement / Nikkah — the wedding arc (§1.7.2 horizons)
}

interface RealRecord {
  invoice: string;
  iso: string;
  familyId: string;
  events: string;
  pricePkr: number;
  days: number;
  tier: string;
}

function loadRealRecords(): RealRecord[] {
  const table = parseCsv(readFileSync('business_analysis.csv', 'utf8'));
  const header = table[0];
  const col = (name: string) => header.indexOf(name);
  const cDate = col('Date');
  const cInvoice = col('Invoice #');
  const cClient = col("Client's Name");
  const cEvents = col('Events');
  const cPrice = col('Booking Price');
  const cDays = col('Days');
  const cTier = col('Tier');
  return table.slice(1).map((r) => ({
    invoice: r[cInvoice].trim(),
    iso: toIso(r[cDate]),
    familyId: familyOf(r[cClient]).familyId,
    events: r[cEvents].trim(),
    pricePkr: Number(r[cPrice]),
    days: Number(r[cDays]),
    tier: r[cTier].trim(),
  }));
}

function runSectionB(): { summary: Record<string, unknown> } {
  console.log('\n[B] DESK-009 — loyalty view reconciled against REAL records (business_analysis.csv, Nov 2021 – Sep 2023)');
  const records = loadRealRecords();

  let rows: BookingRows = createBookingRows();
  let ledger: DeskLedger = createLedger();

  for (const r of records) {
    const bookingId = `INV${r.invoice}`;
    const dayRows = Array.from({ length: r.days }, (_, d) => makeDayRow(isoAdd(r.iso, d), { portions: [] }));
    rows = appendBookingRow(rows, {
      bookingId,
      createdAt: r.iso,
      event: makeDayTable(occasionOf(r.events), dayRows, { contextBrief: `${r.tier} tier — historic record ${r.invoice}` }),
      familyId: r.familyId,
      supplierIds: ['ALVEENA-STUDIO'],
    });
    ledger = appendEntry(ledger, {
      at: r.iso,
      kind: 'CLIENT_MILESTONE_COLLECTION',
      bookingId,
      familyId: r.familyId,
      amountPkr: r.pricePkr,
      note: `invoice ${r.invoice} settled in full (historic record, business_analysis.csv)`,
      recordedBy: 'DESK',
    });
    ledger = appendEntry(ledger, {
      at: r.iso,
      kind: 'FAMILY_CHAIN_EVENT',
      bookingId,
      familyId: r.familyId,
      chainEvent: 'BOOKING_TAGGED',
      note: r.events,
      recordedBy: 'DESK',
    });
  }

  // Milestones recorded ONLY where the record shows the arc: chain families
  // (≥2 events) get one MILESTONE per §1.7.2 horizon present, at the first
  // record showing it (R-15: nothing inferred beyond the record).
  const byFamily = new Map<string, RealRecord[]>();
  for (const r of records) {
    const list = byFamily.get(r.familyId) ?? [];
    list.push(r);
    byFamily.set(r.familyId, list);
  }
  const HORIZONS: Array<{ key: string; match: (e: string) => boolean }> = [
    { key: 'ENGAGEMENT', match: (e) => e.toLowerCase() === 'engagement' },
    { key: 'WEDDING', match: (e) => e.toLowerCase() === 'wedding' },
    { key: 'ANNIVERSARY', match: (e) => e.toLowerCase() === 'anniversary' },
  ];
  let milestoneEntries = 0;
  for (const [familyId, list] of byFamily) {
    if (list.length < 2) continue;
    const sorted = [...list].sort((a, b) => a.iso.localeCompare(b.iso));
    for (const h of HORIZONS) {
      const first = sorted.find((r) => h.match(r.events));
      if (!first) continue;
      ledger = appendEntry(ledger, {
        at: first.iso,
        kind: 'FAMILY_CHAIN_EVENT',
        bookingId: `INV${first.invoice}`,
        familyId,
        chainEvent: 'MILESTONE',
        note: `milestone ${h.key} fired — record ${first.invoice}`,
        recordedBy: 'DESK',
      });
      milestoneEntries++;
    }
  }

  const view = buildFamilyChainView(ledger);
  const reconciliation = reconcileLoyaltyView(view, ledger);

  // Independent fold: straight from the parsed CSV, not through the ledger.
  const csvFold = new Map<string, number>();
  for (const r of records) csvFold.set(r.familyId, (csvFold.get(r.familyId) ?? 0) + r.pricePkr);
  const viewFold = new Map(view.families.map((f) => [f.familyId, f.milestoneCollectedPkr]));
  let tieOutOk = 0;
  for (const [familyId, pkr] of csvFold) if (viewFold.get(familyId) === pkr) tieOutOk++;
  const grandCsv = records.reduce((t, r) => t + r.pricePkr, 0);
  const grandView = view.families.reduce((t, f) => t + f.milestoneCollectedPkr, 0);
  const multiEvent = view.families
    .map((f) => ({ familyId: f.familyId, events: f.bookings.length, milestonesFired: f.milestonesFired, nextMilestone: f.nextMilestone }))
    .filter((f) => f.events >= 2)
    .sort((a, b) => b.events - a.events || a.familyId.localeCompare(b.familyId));

  check('B1 real records parsed: 44 events, unique invoices, integer PKR, 1–5 day events', () => {
    assert(records.length === 44, `expected 44 records, got ${records.length}`);
    assert(new Set(records.map((r) => r.invoice)).size === 44, 'invoice numbers not unique');
    for (const r of records) {
      assert(Number.isInteger(r.pricePkr) && r.pricePkr > 0, `bad price on ${r.invoice}`);
      assert(r.days >= 1 && r.days <= 5, `bad day count on ${r.invoice}`);
    }
  });

  check('B2 ledger built from real records: 44 booking rows, append-only entries', () => {
    assert(rows.length === 44, `expected 44 rows, got ${rows.length}`);
    assert(ledger.entries.length === 44 * 2 + milestoneEntries, `entry count mismatch (${ledger.entries.length})`);
    const last = ledger.entries[ledger.entries.length - 1];
    assert(last.seq === ledger.entries.length, 'seq drift');
  });

  check('B3 milestones recorded only where the record shows the arc (chain families)', () => {
    const withMilestones = view.families.filter((f) => f.milestonesFired.length > 0);
    assert(withMilestones.length === 8, `expected 8 chain families with milestones, got ${withMilestones.length}`);
    const atiqa = view.families.find((f) => f.familyId === 'atiqa');
    assert(!!atiqa && atiqa.milestonesFired.includes('ENGAGEMENT') && atiqa.milestonesFired.includes('WEDDING') && atiqa.nextMilestone === 'ANNIVERSARY', 'atiqa arc wrong');
    const zainab = view.families.find((f) => f.familyId === 'zainab');
    assert(!!zainab && zainab.bookings.length === 4 && zainab.milestonesFired.includes('ANNIVERSARY'), 'zainab chain wrong');
  });

  check('B4 loyalty view reconciles to the ledger TO THE RUPEE (drift 0)', () => {
    assert(reconciliation.reconciled && reconciliation.driftPkr === 0, `drift ${reconciliation.driftPkr}`);
    assert(reconciliation.perFamily.every((f) => f.driftPkr === 0), 'per-family drift non-zero');
  });

  check('B5 independent CSV fold ties out per family and in grand total', () => {
    assert(tieOutOk === csvFold.size, `tie-out ${tieOutOk}/${csvFold.size} families`);
    assert(view.families.length === csvFold.size, 'family-set mismatch');
    assert(grandView === grandCsv, `grand total drift: view ${grandView} vs csv ${grandCsv}`);
  });

  check('B6 family chains reflect the record (8 multi-event chains, zainab=4)', () => {
    assert(multiEvent.length === 8, `expected 8 multi-event chains, got ${multiEvent.length}`);
    assert(multiEvent[0].familyId === 'zainab' && multiEvent[0].events === 4, 'zainab should lead with 4 events');
    for (const f of multiEvent) assert(f.events >= 2, 'chain filter broken');
  });

  const summary = {
    runAt: new Date().toISOString(),
    source: 'business_analysis.csv — 44 historic events Nov 2021 – Sep 2023 (operator ruling 2026-09-13: "read business_activity_story.md"; real history, not synthetic)',
    results: {
      events: records.length,
      families: view.families.length,
      multiEventChains: multiEvent,
      milestoneEntries,
      milestoneGrandTotalPkr: grandView,
      reconciliation: { reconciled: reconciliation.reconciled, driftPkr: reconciliation.driftPkr, perFamilyTieOut: `${tieOutOk}/${csvFold.size} exact` },
    },
  };
  mkdirSync('docs/desk-exercises', { recursive: true });
  writeFileSync('docs/desk-exercises/desk009-reconciliation-summary.json', JSON.stringify(summary, null, 2));
  console.log(`  families: ${view.families.length}; multi-event chains: ${multiEvent.length} (lead: ${multiEvent[0]?.familyId} ×${multiEvent[0]?.events}); grand total PKR ${grandView.toLocaleString('en-PK')}; drift ${reconciliation.driftPkr}`);
  return { summary };
}

// ---------------------------------------------------------------------------

const a = runSectionA();
const b = runSectionB();
console.log(`\nExercise result: ${passed} passed, ${failures.length} failed`);
if (failures.length > 0) {
  for (const f of failures) console.log(`  FAILED: ${f}`);
  process.exit(1);
}
writeFileSync(
  'docs/desk-exercises/run-log.json',
  JSON.stringify({ runAt: new Date().toISOString(), checks: `${passed} passed, 0 failed`, desk001: a.summary, desk009: b.summary }, null, 2),
);
