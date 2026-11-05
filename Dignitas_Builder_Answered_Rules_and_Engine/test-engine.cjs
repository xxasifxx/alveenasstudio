const assert=require('node:assert/strict');
const fs=require('node:fs');const b=JSON.parse(fs.readFileSync(__dirname+'/dignitas-builder-rules.v1.json','utf8'));
const e=require('./dist/dignitas-rule-engine.js');
const person=(id,crafts)=>({id,crafts:crafts.map(([family,level])=>({family,level}))});
const eq=(rate_id,days=1,quantity=1)=>({rate_id,days,quantity});
let cfg={people:[person('photo',[['LAB-02',4]]),person('gimbal',[['LAB-06',4]]),person('grip',[['LAB-09',2]])],equipment:b.package_rules.find(x=>x.id==='PKG-04').equipment.map(x=>eq(x.rate_id,x.min_days,x.quantity)),studio_authorized_tiers:['Standard']};
assert.equal(e.classify(cfg,b).find(x=>x.id==='PKG-04').status,'qualified');
let short={...cfg,people:cfg.people.filter(p=>p.id!=='grip')};
assert.equal(e.classify(short,b).find(x=>x.id==='PKG-04').qualified,false);
assert.equal(e.classify(short,b).find(x=>x.id==='PKG-04').missing.some(s=>s.includes('LAB-09')),true);
assert.equal(e.evaluateFinishing(cfg,b,'PKG-04','Cinematic').indicative_delta_map_pkr,29800);
assert.equal(e.evaluateFinishing(cfg,b,'PKG-04','Cinematic').technically_ready,false);
const assignments=[{person_id:'photo',rate_id:'LAB-02-L4',day:'2026-11-26',shift_id:'A',area_id:'women',start_minute:600,end_minute:900},{person_id:'photo',rate_id:'LAB-02-L4',day:'2026-11-26',shift_id:'A',area_id:'mixed',start_minute:800,end_minute:1100}];
assert.equal(e.checkConcurrentAssignments(assignments).length,1);
const q=e.priceCustomResources({people:cfg.people,equipment:[],assignments:[...assignments,{person_id:'gimbal',rate_id:'LAB-06-L4',day:'2026-11-26',shift_id:'A',area_id:'mixed',start_minute:600,end_minute:900},{person_id:'grip',rate_id:'LAB-09-L2',day:'2026-11-26',shift_id:'A',area_id:'mixed',start_minute:600,end_minute:900}]},b);
assert.equal(q.known_map_reference_subtotal_pkr,25000+20000+3500); // MAP, not MSRP
assert.equal(b.sample_source_check.minimum_staff_individual_msrp_sum_pkr,62200);
assert.equal(b.package_rules.find(x=>x.id==='PKG-04').pricing['1_day_msrp'],45000);
console.log('7 verified assertions/groups: classification, missing roles, finishing delta and prerequisites, concurrency, no duplicate same-person shift, source economics.');
const oneShift={people:[{id:'a',gender:'female',crafts:[{family:'LAB-01',level:2}]},{id:'b',gender:'male',crafts:[{family:'LAB-04',level:2}]}],
 equipment:[eq('EQ-CAM-02',1,2),eq('EQ-OPT-01'),eq('EQ-OPT-04')],
 assignments:[{person_id:'a',rate_id:'LAB-01-L2',day:'2026-11-26',shift_id:'A',area_id:'women',start_minute:600,end_minute:900},{person_id:'b',rate_id:'LAB-04-L2',day:'2026-11-26',shift_id:'A',area_id:'mixed',start_minute:600,end_minute:900}],
 coverage_demands:[{id:'photo-women',area_id:'women',family:'LAB-01',gender:'female',day:'2026-11-26',start_minute:600,end_minute:900},{id:'video-mixed',area_id:'mixed',family:'LAB-04',gender:'male',day:'2026-11-26',start_minute:600,end_minute:900}]};
assert.equal(e.checkCoverageDemands(oneShift,b).length,0);
assert.equal(e.classify(oneShift,b).find(x=>x.id==='PKG-04').qualified,false);
const sample=e.priceCustomResources(oneShift,b,'Budget');
assert.equal(sample.known_map_reference_subtotal_pkr,46250);
assert.equal(sample.complete,true);
let changed={...oneShift,coverage_demands:[...oneShift.coverage_demands,{id:'photo-mixed',area_id:'mixed',family:'LAB-01',gender:'female',day:'2026-11-26',start_minute:600,end_minute:900}]};
assert.equal(e.checkCoverageDemands(changed,b).length,1);
console.log('Additional checks pass: two-role Lahore brief is not Standard Bronze; gender/area fulfillment; concrete PKR 46,250 resource MAP example; extra photo-area coverage gap.');
