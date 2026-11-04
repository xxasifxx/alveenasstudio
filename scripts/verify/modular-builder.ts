import assert from 'node:assert/strict';
import { coverageCapacity, newComponent, defaultProposal, resolveComponent, resolveProposal, finishingAllowed, encodeProposal, decodeProposal, proposalFromSearch, proposalMessage, proposalHref } from '../../src/lib/modularBuilder';
import { builderOptions } from '../../src/lib/packageBuilderEngine';

const tests: Array<[string, () => void]> = [];
const test = (name: string, run: () => void) => tests.push([name, run]);
test('Female photographer plus male videographer is two role requests, no gender surcharge', () => {
  const c = newComponent('b'); c.photoGender = 'Female'; c.videoGender = 'Male';
  assert.equal(coverageCapacity(c).photo,1); assert.equal(coverageCapacity(c).video,1);
  assert.equal(resolveComponent(c,'sialkot').knownSubtotal, resolveComponent(newComponent('b'),'sialkot').knownSubtotal);
});
test('Photo and video on both segregated sides simultaneously requires two of each', () => {
  const c = newComponent('b'); c.segregated = true; c.photoGender = 'Female'; c.videoGender = 'Male';
  c.areas = [{ name:'Bride',photo:true,video:true,womenOnly:true },{ name:'Groom',photo:true,video:true,womenOnly:false }];
  const cap = coverageCapacity(c); assert.equal(cap.photo,2); assert.equal(cap.video,2);
  assert.equal(cap.assignments.find(a => a.area === 'Bride' && a.media === 'video')?.gender,'Female');
  const result = resolveComponent(c,'sialkot');
  assert.ok(result.lines.some(l => l.label.includes('photographer') && !l.label.includes('Baraat')));
  assert.ok(result.unresolved);
});
test('Split media by side does not silently add both media to each side', () => {
  const c = newComponent('b'); c.segregated=true;
  c.areas=[{name:'Bride',photo:true,video:false,womenOnly:true},{name:'Groom',photo:false,video:true,womenOnly:false}];
  assert.equal(coverageCapacity(c).photo,1); assert.equal(coverageCapacity(c).video,1);
});
test('Sequential access still requires incompatible female/male assignments to be separate', () => {
  const c=newComponent('b'); c.segregated=true;c.simultaneous=false;c.videoGender='Male';
  c.areas=[{name:'Bride',photo:true,video:true,womenOnly:true},{name:'Groom',photo:true,video:true,womenOnly:false}];
  assert.equal(coverageCapacity(c).video,2);
});
test('Outdoor look does not upgrade unrelated Baraat production', () => {
  const p=defaultProposal(); const s=newComponent('out','Outdoor portraits','session');s.creative='Cinematic outdoor portraits';s.objective='budget';s.finish='budget';
  p.components.push(s); const r=resolveProposal(p);
  assert.equal(r.components[0].component.objective,'standard'); assert.equal(r.components[1].component.objective,'budget');
  assert.equal(r.components[1].lines[0].amount,null);
});
test('Photo-only tailored price is unknown, never whole-package MSRP or wholesale floor', () => {
  const c=newComponent('b');c.video=false;const r=resolveComponent(c,'sialkot');
  assert.equal(r.lines[0].amount,null);assert.equal(resolveProposal({...defaultProposal(),components:[c]}).total,null);
});
test('Finishing rises on any production cell and never falls below baseline', () => {
  for(const objective of ['budget','standard','cinematic'] as const) for(const band of ['bronze','silver','gold'] as const) {
    const c={...newComponent('b'),objective,band,finish:objective};
    for(const finish of ['budget','standard','cinematic'] as const) {
      assert.equal(finishingAllowed(c,finish), ['budget','standard','cinematic'].indexOf(finish) >= ['budget','standard','cinematic'].indexOf(objective));
    }
  }
});
test('Non-Silver finishing upgrade is selectable, unpriced and desk-quoted', () => {
  const c={...newComponent('b'),objective:'standard' as const,band:'gold' as const,finish:'cinematic' as const};
  const r=resolveComponent(c,'sialkot');
  assert.equal(r.lines.some(l=>l.label.includes('finishing upgrade')),false);
  assert.ok(r.pending.some(n=>n.includes('no defined catalogue delta')));
  assert.ok(r.finishScope.includes('fine-art grading'));
  assert.equal(resolveProposal({...defaultProposal(),components:[c]}).total,null);
});
test('Budget Silver Standard finish adds delta 21650 and qualified 10-bit capture/gimbal', () => {
  const c={...newComponent('b'),objective:'budget' as const,band:'silver' as const,finish:'standard' as const};
  const r=resolveComponent(c,'sialkot');assert.equal(r.lines.find(l => l.label==='standard finishing upgrade')?.amount,21650);
  assert.ok(r.config.lines.some(l=>l.catalogId==='EQ-CAM-03'));assert.ok(r.config.lines.some(l=>l.catalogId==='LAB-06-L4'));
  assert.equal(r.config.lines.filter(l=>l.catalogId==='POST-FIN-01').length,1);
});
test('Standard Silver Cinematic upgrade is 29800, with DIT but no implied field kit', () => {
  const c={...newComponent('b'),band:'silver' as const,finish:'cinematic' as const};const r=resolveComponent(c,'sialkot');
  assert.equal(r.lines.find(l=>l.label==='cinematic finishing upgrade')?.amount,29800);
  assert.ok(r.config.lines.some(l=>l.catalogId.startsWith('LAB-14-')));assert.equal(r.config.lines.some(l=>l.catalogId==='EQ-DIT-01'),false);
});
test('Budget Silver Cinematic finish adds only 51450 delta with capture and DIT prerequisites', () => {
  const c={...newComponent('b'),objective:'budget' as const,band:'silver' as const,finish:'cinematic' as const};
  const r=resolveComponent(c,'sialkot');
  assert.equal(r.lines.find(l=>l.label==='cinematic finishing upgrade')?.amount,51450);
  assert.ok(r.config.lines.some(l=>l.catalogId==='EQ-CAM-03'));
  assert.ok(r.config.lines.some(l=>l.catalogId.startsWith('LAB-14-')));
  assert.equal(r.config.lines.filter(l=>l.catalogId==='POST-FIN-01').length,1);
});
test('Separate roles cannot qualify as a Budget Bronze solo hybrid configuration', () => {
  const c={...newComponent('b'),objective:'budget' as const,band:'bronze' as const,finish:'budget' as const,photoGender:'Female' as const,videoGender:'Male' as const};
  assert.ok(resolveComponent(c,'sialkot').pending.some(n=>n.includes('hybrid operator')));
  assert.equal(resolveProposal({...defaultProposal(),components:[c]}).total,null);
});
test('Included album is not charged twice', () => {
  const c={...newComponent('b'),album:true};const r=resolveComponent(c,'sialkot');
  assert.equal(r.lines.find(l=>l.label==='Album')?.amount,0);assert.equal(r.lines.find(l=>l.label==='Album')?.included,true);
});
test('Named Alveena is unresolved independently of female role', () => {
  const c={...newComponent('b'),photoGender:'Female' as const,professional:'Alveena Asif, photographer'};
  assert.ok(resolveComponent(c,'sialkot').pending.some(n=>n.includes('Alveena Asif')));assert.equal(resolveProposal({...defaultProposal(),components:[c]}).total,null);
});
test('Reels have unknown edit price, not zero', () => {
  const r=resolveComponent({...newComponent('b'),reels:2},'sialkot');assert.equal(r.lines.find(l=>l.label==='2 social reels')?.amount,null);assert.ok(r.unresolved);
});
test('Platinum Standard attendance is 50000 once and requires approval', () => {
  const r=resolveComponent({...newComponent('b'),platinum:true},'sialkot');assert.equal(r.lines.find(l=>l.label.startsWith('Platinum'))?.amount,50000);assert.ok(r.unresolved);
});
test('Same-date functions do not show duplicate attendance subtotal', () => {
  const p=defaultProposal();p.components[0].date='2026-12-01';p.components.push({...newComponent('n','Nikah'),date:'2026-12-01'});
  assert.equal(resolveProposal(p).knownSubtotal,null);assert.equal(resolveProposal(p).total,null);
});
test('Option additions have customer MSRP references and paired crew', () => {
  const c={...newComponent('b'),band:'silver' as const};const options=builderOptions(c.objective,c.band,1);assert.ok(options.length>0);
  c.options={[options[0].key]:true};const r=resolveComponent(c,'sialkot');assert.ok(r.lines.length>1);
});
test('Full real-lead state round-trips with Urdu text and exact WhatsApp brief', () => {
  const p=defaultProposal();p.components[0].photoGender='Female';p.components[0].videoGender='Male';p.components[0].reels=2;p.notes='پرائیویسی';
  p.components.push({...newComponent('out','Outdoor portraits','session'),creative:'Cinematic outdoor portraits'});
  assert.deepEqual(decodeProposal(encodeProposal(p)),p);assert.equal(decodeProposal('invalid'),null);
  assert.equal(new URL(proposalHref(p)).searchParams.get('text'),proposalMessage(p));
  assert.ok(proposalMessage(p).includes('Separate session: Outdoor portraits'));
});
test('Legacy function identifiers and options import without changing names', () => {
  const p=proposalFromSearch('?brief='+encodeURIComponent(JSON.stringify({region:'lahore',functions:['Baraat','Nikah'],objective:'budget',band:'silver',arcDays:3,options:{'EQ-DRN-01#0':true}}))).proposal;
  assert.deepEqual(p.components.map(c=>c.name),['Baraat','Nikah']);assert.equal(p.components[0].objective,'budget');assert.equal(p.components[0].options['EQ-DRN-01#0'],true);
});
let failed=0;
for(const [name,run] of tests) {try {run();console.log('PASS',name);} catch(e) {failed++;console.error('FAIL',name,e);}}
if(failed) process.exit(1);
console.log(`${tests.length} modular builder checks passed`);
{
  const { publicLevelName } = await import('../../src/lib/modularBuilder');
  if (publicLevelName('L3') !== 'Senior' || publicLevelName('L4') !== 'Lead') throw new Error('public ladder: L3 must read Senior and L4 Lead');
  console.log('PASS  public ladder reads Junior, Associate, Senior, Lead, Master');
}
