/**
 * Behavioral acceptance tests for the package builder over the supplied
 * Dignitas rule engine. These exist to FAIL on the two defects the customer
 * rejected: (1) a package BOM dumped as crew the customer never requested, and
 * (2) a finishing promise without a price. They pin behavior, not structure.
 */
import assert from 'node:assert/strict';
import { coverageCapacity, newComponent, defaultProposal, resolveComponent, resolveProposal, finishingAllowed, encodeProposal, decodeProposal, proposalFromSearch, proposalMessage, proposalHref, publicLevelName, type CoverageComponent, type Proposal } from '../../src/lib/modularBuilder';
import { builderOptions } from '../../src/lib/packageBuilderEngine';
import { humanizeRequirement } from '../../src/lib/dignitas/adapter';

const CODE = /\b(?:LAB|EQ|PKG|POST|PRN|REC|OPT|CAM|AUD|DIT|LGT|DRN|FIN)-\d/;
const brief = (over: Partial<CoverageComponent> = {}): CoverageComponent =>
  ({ ...newComponent('b'), photoGender: 'Female', videoGender: 'Male', ...over });

const tests: Array<[string, () => void]> = [];
const test = (name: string, run: () => void) => tests.push([name, run]);

// ── Coverage requests stay the customer's own ────────────────────────────────
test('Female photographer plus male videographer is two role requests, no gender surcharge', () => {
  const cap = coverageCapacity(brief());
  assert.equal(cap.photo, 1); assert.equal(cap.video, 1);
  const base = resolveComponent({ ...newComponent('b'), objective: 'budget', band: 'bronze', finish: 'budget' }, 'sialkot').knownSubtotal;
  for (const g of ['Female', 'Male'] as const)
    assert.equal(resolveComponent({ ...brief(), objective: 'budget', band: 'bronze', finish: 'budget', photoGender: g, videoGender: g === 'Female' ? 'Male' : 'Female' }, 'sialkot').knownSubtotal, base);
});
test('Photo and video on both segregated sides simultaneously requires two of each', () => {
  const c = brief({ segregated: true, areas: [{ name: 'Bride', photo: true, video: true, womenOnly: true }, { name: 'Groom', photo: true, video: true, womenOnly: false }] });
  const cap = coverageCapacity(c);
  assert.equal(cap.photo, 2); assert.equal(cap.video, 2);
  assert.equal(cap.assignments.find(a => a.area === 'Bride' && a.media === 'video')?.gender, 'Female');
});
test('Split media by side does not silently add both media to each side', () => {
  const c = brief({ segregated: true, areas: [{ name: 'Bride', photo: true, video: false, womenOnly: true }, { name: 'Groom', photo: false, video: true, womenOnly: false }] });
  assert.equal(coverageCapacity(c).photo, 1); assert.equal(coverageCapacity(c).video, 1);
});

// ── The worked example: priced from requested resources, never the label ─────
test('Requested two-operator brief on Budget Bronze prices exactly the requested resources (46,250)', () => {
  const c = brief({ objective: 'budget', band: 'bronze', finish: 'budget' });
  const r = resolveComponent(c, 'sialkot');
  assert.equal(r.engine.crew.length, 2, `crew must be the two requested operators, got ${r.engine.crew.length}`);
  assert.deepEqual(r.engine.crew.map(v => v.role).sort(), ['Event & General Photography (Associate)', 'Video Capture / Camera Operation (Associate)']);
  assert.equal(r.engine.crew.find(v => v.gender === 'female')?.role, 'Event & General Photography (Associate)');
  assert.equal(r.engine.crew.find(v => v.gender === 'male')?.role, 'Video Capture / Camera Operation (Associate)');
  assert.equal(r.knownSubtotal, 46250);
  assert.equal(r.knownSubtotal, r.lines.reduce((n, l) => n + (l.amount ?? 0), 0), 'subtotal must be the sum of the itemized lines');
  assert.ok(r.engine.quote.complete, 'engine quote must be complete');
  assert.ok(!r.unresolved);
  assert.deepEqual(r.engine.classifications.filter(v => v.qualified).map(v => v.id), ['PKG-01']);
  assert.ok(r.engine.selected.qualified, 'selected classification qualifies on resources');
  assert.equal(r.engine.selected.status, 'studio_unconfirmed', 'builder state is studio confirmation pending');
  assert.equal(r.engine.selected.missing.length, 0);
  assert.deepEqual(r.engine.coverageConflicts, []);
  assert.notEqual(r.knownSubtotal, r.packagePricing?.map, 'estimate is priced from resources, not the package catalogue MAP');
});
test('Itemized lines carry the rate-card quantities and no catalogue codes reach the customer', () => {
  const r = resolveComponent(brief({ objective: 'budget', band: 'bronze', finish: 'budget' }), 'sialkot');
  assert.equal(r.lines.find(l => l.label.startsWith('Event & General Photography'))?.amount, 8000);
  assert.equal(r.lines.find(l => l.label.startsWith('2 × Modern Hybrid Body'))?.amount, 7000);
  assert.equal(r.lines.find(l => l.label === 'Budget finishing bundle')?.amount, 16750);
  for (const l of r.lines) {
    assert.ok(!CODE.test(l.label), `raw catalogue code in customer line label: ${l.label}`);
    assert.ok(!CODE.test(l.note), `raw catalogue code in customer line note: ${l.note}`);
  }
});

// ── The six-crew dump must fail here ─────────────────────────────────────────
test('The same brief on Standard Bronze stays two crew with named missing requirements, never a BOM dump', () => {
  const r = resolveComponent(brief(), 'sialkot');
  assert.equal(r.engine.crew.length, 2, `Standard Bronze must not expand the crew beyond the request (got ${r.engine.crew.length})`);
  assert.equal(r.engine.selected.status, 'missing_resources');
  assert.equal(r.engine.selected.qualified, false);
  assert.deepEqual(r.engine.classifications.filter(v => v.qualified), []);
  assert.ok(r.engine.selected.missing.length >= 5, 'the gap to the tier is named, requirement by requirement');
  for (const m of r.engine.selected.missing) {
    const h = humanizeRequirement(m);
    assert.ok(!CODE.test(h), `raw requirement code shown to customer: ${h}`);
    assert.ok(h.length > 10, `requirement must be human-readable: ${h}`);
  }
});
test('Every humanized requirement across all tiers reads as customer language', () => {
  for (const objective of ['budget', 'standard', 'cinematic'] as const)
    for (const band of ['bronze', 'silver', 'gold'] as const) {
      const r = resolveComponent({ ...newComponent('x'), objective, band, finish: objective }, 'sialkot');
      for (const m of r.engine.selected.missing) assert.ok(!CODE.test(humanizeRequirement(m)), `${objective}/${band}: ${m}`);
    }
});

// ── Finishing: priced upgrades, published vs indicative, no silent promises ──
test('Standard to Cinematic carries a priced indicative delta and its capture prerequisites', () => {
  const r = resolveComponent(brief({ finish: 'cinematic' }), 'sialkot');
  const fin = r.engine.finishing;
  assert.equal(fin.target, 'Cinematic'); assert.equal(fin.permitted, true);
  assert.equal(fin.priced_status, 'derived_indicative_delta');
  assert.equal(fin.indicative_delta_map_pkr, 29800);
  assert.equal(fin.output_promisable, false);
  assert.ok(fin.missing.length >= 3, 'cinematic capture prerequisites must be surfaced');
  const upgrade = r.lines.find(l => l.label.toLowerCase().includes('cinematic finishing upgrade'));
  assert.ok(upgrade, 'the upgrade must appear as a line');
  assert.equal(upgrade?.amount, 29800, 'an offered finishing change is always priced, never a bare promise');
  assert.ok(upgrade?.label.includes('(indicative)'));
  assert.ok(r.pending.some(n => n.startsWith('Finishing prerequisites missing')));
});
test('Budget Silver to Standard is the published Managed Silver delta 21,650', () => {
  const r = resolveComponent(brief({ objective: 'budget', band: 'silver', finish: 'standard' }), 'sialkot');
  assert.equal(r.engine.finishing.priced_status, 'published_managed_silver_delta');
  const upgrade = r.lines.find(l => l.label === 'Standard finishing upgrade');
  assert.equal(upgrade?.amount, 21650);
  assert.equal(upgrade?.label.includes('(indicative)'), false);
});
test('No cell ever shows an unpriced finishing upgrade line', () => {
  for (const objective of ['budget', 'standard', 'cinematic'] as const)
    for (const finish of ['budget', 'standard', 'cinematic'] as const) {
      if (!finishingAllowed({ ...newComponent('b'), objective, finish }, finish)) continue;
      const r = resolveComponent({ ...newComponent('b'), objective, finish }, 'sialkot');
      for (const l of r.lines.filter(l => l.label.includes('finishing upgrade')))
        assert.ok(typeof l.amount === 'number' && l.amount > 0, `${objective} -> ${finish}: upgrade line "${l.label}" is unpriced`);
    }
});
test('Finishing never falls below the production baseline and says so', () => {
  for (const objective of ['standard', 'cinematic'] as const)
    for (const finish of ['budget', 'standard'] as const)
      assert.equal(finishingAllowed({ ...newComponent('b'), objective }, finish), ['budget', 'standard', 'cinematic'].indexOf(finish) >= ['budget', 'standard', 'cinematic'].indexOf(objective));
  const r = resolveComponent({ ...newComponent('b'), objective: 'standard', finish: 'budget' }, 'sialkot');
  assert.ok(!r.lines.some(l => l.label.toLowerCase().includes('budget finishing upgrade')), 'no downgrade line is ever offered');
  assert.ok(r.pending.some(n => n.includes('baseline')) || r.engine.finishClamped);
});

// ── Crew tracks the request: solo hybrid, segregated, sequential ─────────────
test('Sequential both-media brief with compatible preferences consolidates to one solo hybrid operator at 34,750', () => {
  const c = { ...newComponent('b'), objective: 'budget', band: 'bronze', finish: 'budget', simultaneous: false } as CoverageComponent;
  const r = resolveComponent(c, 'sialkot');
  assert.equal(r.engine.crew.length, 1, `one sequential slot pair is one person, got ${r.engine.crew.length}`);
  assert.equal(r.engine.crew[0].role, 'Event & General Photography (Associate)');
  assert.equal(r.knownSubtotal, 34750);
  assert.ok(r.engine.classifications.some(v => v.id === 'PKG-01' && v.qualified));
});
test('Incompatible female photo plus male video preferences never collapse into one person', () => {
  const r = resolveComponent(brief({ objective: 'budget', band: 'bronze', finish: 'budget', simultaneous: false }), 'sialkot');
  assert.equal(r.engine.crew.length, 2, 'a female photographer and a male videographer are two people even sequentially');
  assert.equal(r.knownSubtotal, 46250);
});
test('Segregated simultaneous both-media brief is four operators with the women side staffed by women', () => {
  const c = brief({ segregated: true, areas: [{ name: "Women's side", photo: true, video: true, womenOnly: true }, { name: 'Mixed side', photo: true, video: true, womenOnly: false }] });
  const r = resolveComponent(c, 'sialkot');
  assert.equal(r.engine.crew.length, 4, `four simultaneous assignments need four people, got ${r.engine.crew.length}`);
  assert.ok(r.engine.crew.filter(v => v.areas.includes("Women's side")).every(v => v.gender === 'female'));
  assert.deepEqual(r.engine.coverageConflicts, []);
});
test('Sequential areas share one person without a concurrency conflict', () => {
  const c = brief({ segregated: true, simultaneous: false, areas: [{ name: 'Mehndi hall', photo: true, video: false, womenOnly: false }, { name: 'Rooftop', photo: true, video: false, womenOnly: false }] });
  const r = resolveComponent(c, 'sialkot');
  assert.equal(r.engine.crew.length, 1);
  assert.deepEqual(r.engine.coverageConflicts, [], 'sequential areas must not read as one person in two places at once');
});

// ── Toggles bring their dependencies at rate-card prices ─────────────────────
test('The drone toggle adds its licensed pilot and kit; nothing arrives unpaired', () => {
  const c = brief({ objective: 'budget', band: 'silver', finish: 'budget' });
  const opts = builderOptions(c.objective, c.band, 1);
  const drone = opts.find(o => o.catalogId === 'EQ-DRN-01');
  assert.ok(drone, 'Budget Silver offers the drone toggle');
  const off = resolveComponent(c, 'sialkot');
  assert.ok(!off.engine.crew.some(v => v.role.includes('Drone')), 'no drone operator without the toggle');
  const on = resolveComponent({ ...c, options: { [drone!.key]: true } }, 'sialkot');
  assert.ok(on.engine.crew.some(v => v.role.includes('Drone / Aerial Operations')), 'the drone kit brings its operator');
  assert.ok(on.engine.equipment.some(e => e.rate_id === 'EQ-DRN-01'));
  assert.equal(on.knownSubtotal, 59250);
  const added = on.knownSubtotal - off.knownSubtotal;
  assert.ok(added > 0, 'toggling a resource changes the estimate');
  assert.equal(added, on.lines.filter(l => /drone/i.test(l.label)).reduce((n, l) => n + (l.amount ?? 0), 0), 'the change is exactly the priced drone kit and its pilot');
});

// ── Desk-priced and approval-gated items stay honest ─────────────────────────
test('Tailored photo-only scope keeps the desk in the loop', () => {
  const r = resolveComponent(brief({ video: false }), 'sialkot');
  assert.ok(r.pending.some(n => n.includes('tailored scope')));
  assert.equal(resolveProposal({ ...defaultProposal(), components: [{ ...brief({ video: false }) }] }).total, null);
});
test('Named professional is a pending confirmation, not a line', () => {
  const r = resolveComponent(brief({ professional: 'Alveena Asif, photographer' }), 'sialkot');
  assert.ok(r.pending.some(n => n.includes('Alveena Asis') || n.includes('Alveena Asif')));
});
test('Reels have unknown edit price, not zero', () => {
  const r = resolveComponent(brief({ reels: 2 }), 'sialkot');
  assert.equal(r.lines.find(l => l.label === '2 social reels')?.amount, null);
});
test('Included album is not charged twice', () => {
  const r = resolveComponent({ ...newComponent('b'), album: true }, 'sialkot');
  const album = r.lines.find(l => l.label === 'Album');
  assert.ok(album?.included);
  assert.equal(album?.amount, 0);
});
test('Platinum attendance is 50000 once per attended day and needs approval', () => {
  const single = resolveComponent(brief({ platinum: true }), 'sialkot');
  assert.equal(single.lines.find(l => l.label.startsWith('Platinum'))?.amount, 50000);
  assert.ok(single.unresolved);
  const a = brief({ platinum: true, date: '2026-12-01' }); const b = { ...newComponent('n', 'Nikah'), platinum: true, date: '2026-12-01' };
  const r = resolveProposal({ ...defaultProposal(), components: [a, b] });
  assert.deepEqual(r.components.flatMap(c => c.lines.filter(l => l.label.startsWith('Platinum')).map(l => l.amount)), [50000, 0]);
});

// ── Totals: separate days add, shared days consolidate ───────────────────────
test('Functions on separate dates add up; a shared date is consolidated, not doubled', () => {
  const a = brief({ date: '2026-12-01' }); const b = { ...newComponent('x', 'Walima'), date: '2026-12-03' };
  const sep = resolveProposal({ ...defaultProposal(), components: [a, b] });
  assert.equal(sep.knownSubtotal, sep.components[0].knownSubtotal + sep.components[1].knownSubtotal);
  assert.equal(resolveProposal({ ...defaultProposal(), components: [a, { ...b, date: '2026-12-01' }] }).knownSubtotal, null);
});

// ── All nine production cells resolve with an engine verdict ─────────────────
test('All nine production cells resolve through the engine with their own crew', () => {
  const labels = new Set<string>();
  for (const objective of ['budget', 'standard', 'cinematic'] as const)
    for (const band of ['bronze', 'silver', 'gold'] as const) {
      const r = resolveComponent({ ...newComponent('x'), objective, band, finish: objective }, 'sialkot');
      assert.ok(r.engine.crew.length > 0, `${objective}/${band} resolved no crew`);
      assert.ok(['qualified', 'missing_resources', 'studio_not_authorized', 'studio_unconfirmed'].includes(r.engine.selected.status));
      assert.ok(r.packageLabel);
      labels.add(r.packageLabel);
    }
  assert.equal(labels.size, 9, 'each cell keeps its own label');
});

// ── The outgoing proposal message ────────────────────────────────────────────
test('The proposal message for the worked example is coherent customer copy', () => {
  const msg = proposalMessage({ ...defaultProposal(), components: [brief({ objective: 'budget', band: 'bronze', finish: 'budget' })] });
  assert.ok(msg.includes('PKR 46,250'));
  assert.ok(msg.includes('qualified on resources; studio confirmation pending'));
  assert.ok(msg.includes('PKG-01'), 'the qualified classification is displayed');
  assert.ok(!/\b(?:LAB|EQ|REC)-\d/.test(msg), 'no labour/equipment codes in the message');
  assert.ok(msg.includes('Working public benchmarks, not a confirmed studio offer'));
});
test('Full real-lead state round-trips with Urdu text and the WhatsApp brief', () => {
  const p: Proposal = defaultProposal();
  p.components[0] = brief({ reels: 2 }); p.notes = 'پرائیویسی';
  p.components.push({ ...newComponent('out', 'Outdoor portraits', 'session'), creative: 'Cinematic outdoor portraits', objective: 'budget', finish: 'budget' });
  assert.deepEqual(decodeProposal(encodeProposal(p)), p);
  assert.equal(decodeProposal('invalid'), null);
  assert.equal(new URL(proposalHref(p)).searchParams.get('text'), proposalMessage(p));
  assert.ok(proposalMessage(p).includes('Separate session: Outdoor portraits'));
});
test('Legacy function identifiers and options import without changing names', () => {
  const p = proposalFromSearch('?brief=' + encodeURIComponent(JSON.stringify({ region: 'lahore', functions: ['Baraat', 'Nikah'], objective: 'budget', band: 'silver', arcDays: 3, options: { 'EQ-DRN-01#0': true } }))).proposal;
  assert.deepEqual(p.components.map(c => c.name), ['Baraat', 'Nikah']);
  assert.equal(p.components[0].objective, 'budget');
  assert.equal(p.components[0].options['EQ-DRN-01#0'], true);
});
test('Cinematic outdoor portrait wording never upgrades the production tier', () => {
  const s = { ...newComponent('out', 'Outdoor portraits', 'session'), creative: 'Cinematic outdoor portraits', objective: 'budget', finish: 'budget' } as CoverageComponent;
  const p = { ...defaultProposal(), components: [s] };
  const r = resolveProposal(p);
  assert.equal(r.components[0].component.objective, 'budget');
  assert.ok(r.notes.some(n => n.includes('desired look')) || r.components[0].notes.some(n => n.includes('desired look')));
});

let failed = 0;
for (const [name, run] of tests) { try { run(); console.log('PASS', name); } catch (e) { failed++; console.error('FAIL', name, e); } }
if (failed) process.exit(1);
console.log(`${tests.length} modular builder checks passed`);
{
  if (publicLevelName('L3') !== 'Senior' || publicLevelName('L4') !== 'Lead') throw new Error('public ladder: L3 must read Senior and L4 Lead');
  console.log('PASS  public ladder reads Junior, Associate, Senior, Lead, Master');
}
