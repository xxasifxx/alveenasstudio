/* Dignitas deterministic builder core, November 2026.
 * Load dignitas-builder-rules.v1.json outside this module, and supply the parsed object.
 * Prices are WORKING PUBLIC BENCHMARKS, not a confirmed studio offer.
 * This file does not require private cost / managed wholesale tables.
 */
export type CraftQualification = { family: string; level: number };
export type Person = { id: string; crafts: CraftQualification[]; gender?: string };
export type Gear = { rate_id: string; quantity: number; days: number };
export type Assignment = {
  person_id: string; rate_id: string; day: string; shift_id: string;
  area_id: string; start_minute: number; end_minute: number;
};
export type CoverageDemand={id:string;area_id:string;family:string;gender?:string;day:string;start_minute:number;end_minute:number};
export type Configuration = {
  people: Person[]; equipment: Gear[]; assignments?: Assignment[]; coverage_demands?: CoverageDemand[];
  studio_authorized_tiers?: string[]; sessions?: string[];
};
export type Rulepack = {
  package_rules: any[];
  public_labor_benchmarks: Record<string,{family_id:string;level:number;map_pkr:number|null;msrp_pkr:number|null;unit:string}>;
  public_equipment_benchmarks: Record<string,{name:string;map_pkr:number|null;unit:string}>;
  finishing_benchmarks:Record<string,{rate_id:string;map_pkr:number;msrp_pkr:number}>;
  finishing_matrix:Record<string,{status:string;indicative_delta_map_pkr:number|null;confirmed_package_delta_only_for:string|null}>;
  resource_pairings:Array<{equipment:string;requires_role:{family:string;min_level:number;count:number};when?:string}>;
};
export type Validation = { id: string; qualified: boolean; studio_authorized: boolean|null; missing:string[]; status:'qualified'|'missing_resources'|'studio_not_authorized'|'studio_unconfirmed' };
const qty=(xs:Gear[],id:string)=>xs.filter(x=>x.rate_id===id).reduce((s,x)=>s+x.quantity,0);
const gearDays=(xs:Gear[],id:string)=>xs.filter(x=>x.rate_id===id).reduce((s,x)=>s+x.quantity*x.days,0);
const asNum=(v:any)=>typeof v==='number'&&Number.isFinite(v)?v:null;
function checkRoleSlots(people:Person[], requirements:any[]):string[] {
  const slots:{family:string; min_level:number}[]=[];
  for(const r of requirements)for(let i=0;i<(r.count||1);i++)slots.push({family:r.family,min_level:r.min_level||1});
  const candidates=slots.map(s=>people.filter(p=>p.crafts.some(c=>s.family.split('|').includes(c.family)&&c.level>=s.min_level)).map(p=>p.id));
  // Max bipartite matching: one person cannot fill two simultaneous package-core crew slots.
  const matched=new Map<string,number>();
  const visit=(slot:number,seen:Set<string>):boolean=>{
    for(const id of candidates[slot]){
      if(seen.has(id))continue; seen.add(id);
      const prev=matched.get(id);
      if(prev===undefined||visit(prev,seen)){matched.set(id,slot);return true;}
    }
    return false;
  };
  const missing:string[]=[];
  slots.forEach((s,i)=>{if(!visit(i,new Set()))missing.push(`${s.family} L${s.min_level}+ (one distinct qualified person)`);});
  return missing;
}
export function classify(config:Configuration,book:Rulepack):Validation[]{
  return book.package_rules.map(p=>{
    const missing=checkRoleSlots(config.people,p.roles);
    for(const e of p.equipment){
      if(qty(config.equipment,e.rate_id)<e.quantity||gearDays(config.equipment,e.rate_id)<e.quantity*e.min_days){
        missing.push(`${e.rate_id} quantity ${e.quantity}, total asset-days >= ${e.quantity*e.min_days}`);
      }
    }
    for(const r of book.resource_pairings){
      if(!p.equipment.some((g:any)=>g.rate_id===r.equipment))continue;
      if(r.equipment==='EQ-AUD-01'&&p.tier==='Cinematic')continue; // audio operation by cinematic DOP/sound team
      if(r.equipment==='EQ-CAM-04'&&p.tier==='Cinematic')continue; // cinema body intrinsic to senior DOP
      if(r.equipment==='EQ-OPT-06'&&p.tier==='Cinematic')continue;
      if(checkRoleSlots(config.people,[r.requires_role]).length)
        missing.push(`operator pairing ${r.equipment}: ${r.requires_role.family} L${r.requires_role.min_level}+`);
    }
    if(p.tier==='Budget'){
      const locked=['EQ-CAM-04','EQ-CAM-05','EQ-OPT-05','EQ-OPT-06','EQ-LGT-03','EQ-DRN-02'];
      for(const id of locked)if(qty(config.equipment,id)>0)missing.push(`${id} prohibited in ordinary Budget production`);
      const restricted=new Set(['LAB-05','LAB-10','LAB-13','LAB-25']);
      for(const a of config.assignments||[]){
        const family=book.public_labor_benchmarks[a.rate_id]?.family_id;
        if(family&&restricted.has(family))missing.push(`${a.rate_id} assigned in a prohibited Budget specialist function`);
      }
    }
    if(p.tier==='Standard'&&qty(config.equipment,'EQ-DRN-02')>0){
      if(p.id!=='PKG-06')missing.push('Master drone restricted to qualified Standard Gold 3-day exceptional access');
      else if(!config.sessions?.includes('approved_standard_gold_3_day_cinema_gate'))missing.push('Standard Gold three-day exceptional-access gate not established');
    }
    for(const s of p.mandatory_sessions||[])if(!config.sessions?.includes(s))missing.push(`mandatory session ${s}`);
    const qualified=missing.length===0;
    const auth=config.studio_authorized_tiers?config.studio_authorized_tiers.includes(p.tier):null;
    return {id:p.id,qualified,studio_authorized:auth,missing,
      status:!qualified?'missing_resources':auth===false?'studio_not_authorized':auth===null?'studio_unconfirmed':'qualified'};
  });
}
export function checkEquipmentGates(config:Configuration,book:Rulepack,tier?:string):string[]{
  const issues:string[]=[];
  for(const r of book.resource_pairings){
    if(qty(config.equipment,r.equipment)===0)continue;
    if(tier==='Cinematic'&&['EQ-AUD-01','EQ-CAM-04','EQ-OPT-06'].includes(r.equipment))continue;
    if(checkRoleSlots(config.people,[r.requires_role]).length){
      issues.push(`${r.equipment} requires ${r.requires_role.family} L${r.requires_role.min_level}+`);
    }
  }
  return issues;
}
export function checkConcurrentAssignments(a:Assignment[]):string[]{
  const warnings:string[]=[];
  for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
    const x=a[i],y=a[j];
    if(x.person_id!==y.person_id||x.day!==y.day||x.shift_id!==y.shift_id)continue;
    if(x.area_id===y.area_id)continue;
    if(Math.max(x.start_minute,y.start_minute)<Math.min(x.end_minute,y.end_minute))
      warnings.push(`${x.person_id} assigned to ${x.area_id} and ${y.area_id} concurrently on ${x.day}`);
  }
  return warnings;
}
export function checkCoverageDemands(config:Configuration,book:Rulepack):string[]{
  const errors:string[]=[];
  for(const demand of config.coverage_demands||[]){
    const valid=(config.assignments||[]).some(a=>{
      if(a.day!==demand.day||a.area_id!==demand.area_id||a.start_minute>demand.start_minute||a.end_minute<demand.end_minute)return false;
      const person=config.people.find(p=>p.id===a.person_id);
      const role=book.public_labor_benchmarks[a.rate_id];
      return !!person && (!demand.gender || person.gender===demand.gender) && role?.family_id===demand.family &&
        person.crafts.some(c=>c.family===demand.family && c.level>=role.level);
    });
    if(!valid)errors.push(`Unfilled coverage request ${demand.id}: ${demand.family} for ${demand.area_id} (${demand.gender||'any gender'})`);
  }
  return errors;
}
export function evaluateFinishing(config:Configuration,book:Rulepack,packageId:string,target:string){
  const p=book.package_rules.find(x=>x.id===packageId);if(!p)throw Error(`Unknown package: ${packageId}`);
  const item=book.finishing_matrix[`${p.finishing}->${target}`];if(!item)throw Error(`Unknown finishing: ${target}`);
  const missing:string[]=[];
  if(target==='Standard'&&p.finishing==='Budget'){
    if(qty(config.equipment,'EQ-CAM-03')+qty(config.equipment,'EQ-CAM-04')===0)missing.push('4K/10-bit Pro Hybrid or suitable cinema source');
    if(checkRoleSlots(config.people,[{family:'LAB-06',min_level:4,count:1}]).length)missing.push('Lead qualified gimbal/video operator');
  }
  if(target==='Cinematic'&&p.finishing!=='Cinematic'){
    if(qty(config.equipment,'EQ-CAM-03')+qty(config.equipment,'EQ-CAM-04')===0)missing.push('Capture suitable cinematic source (minimum eligible 4K/10-bit path)');
    if(checkRoleSlots(config.people,[{family:'LAB-14',min_level:3,count:1}]).length)missing.push('Qualified DIT/media custody assignment');
    if(qty(config.equipment,'EQ-AUD-01')===0)missing.push('Multitrack/audio capture capability where dialogue soundtrack is promised');
    if(p.finishing==='Budget'&&checkRoleSlots(config.people,[{family:'LAB-06',min_level:4,count:1}]).length)missing.push('Lead videography/gimbal qualification');
  }
  return {base:p.finishing,target,permitted:item.status!=='prohibited_downgrade',
    technically_ready:missing.length===0&&item.status!=='prohibited_downgrade',
    missing,indicative_delta_map_pkr:item.indicative_delta_map_pkr,
    priced_status:item.status==='included_baseline'?'included':item.confirmed_package_delta_only_for===p.id?'published_managed_silver_delta':'derived_indicative_delta',
    output_promisable:missing.length===0&&item.status!=='prohibited_downgrade'};
}
export type QuoteLine={source:string;label:string;quantity:number;unit:string;unit_price_pkr:number|null;amount_pkr:number|null;status:'benchmark'|'pending'|'included'};
export function priceCustomResources(config:Configuration,book:Rulepack,finishing:'Budget'|'Standard'|'Cinematic'|null=null){
  const lines:QuoteLine[]=[];
  const byPersonShift=new Map<string,{day:string;shift:string;person:string;rate:number;rate_id:string}>();
  for(const a of config.assignments||[]){
    const entry=book.public_labor_benchmarks[a.rate_id];
    const value=entry?asNum(entry.map_pkr):null;
    const key=`${a.person_id}|${a.day}|${a.shift_id}`;
    if(value===null){lines.push({source:a.rate_id,label:'Crew rate needs a source',quantity:1,unit:'shift',unit_price_pkr:null,amount_pkr:null,status:'pending'});continue;}
    const old=byPersonShift.get(key);
    if(!old||old.rate<value)byPersonShift.set(key,{day:a.day,person:a.person_id,shift:a.shift_id,rate:value,rate_id:a.rate_id});
  }
  for(const x of byPersonShift.values())lines.push({source:x.rate_id,label:`${x.person} ${x.day} / ${x.shift}`,quantity:1,unit:'5 active hours',unit_price_pkr:x.rate,amount_pkr:x.rate,status:'benchmark'});
  for(const a of config.equipment){
    const e=book.public_equipment_benchmarks[a.rate_id];const value=e?asNum(e.map_pkr):null;
    lines.push({source:a.rate_id,label:e?.name||a.rate_id,quantity:a.quantity*a.days,unit:'asset-rental days',unit_price_pkr:value,amount_pkr:value===null?null:value*a.quantity*a.days,status:value===null?'pending':'benchmark'});
  }
  if(finishing){const f=book.finishing_benchmarks[finishing];lines.push({source:f.rate_id,label:`${finishing} finishing bundle`,quantity:1,unit:'scoped bundle',unit_price_pkr:f.map_pkr,amount_pkr:f.map_pkr,status:'benchmark'});}
  const issues=[...checkEquipmentGates(config,book),...checkConcurrentAssignments(config.assignments||[]),...checkCoverageDemands(config,book)];
  if(config.people.length>0&&(config.assignments||[]).length===0)issues.push('Crew have not been allocated to billable shifts');
  return {lines,issues,known_map_reference_subtotal_pkr:lines.reduce((s,l)=>s+(l.amount_pkr||0),0),complete:issues.length===0&&lines.every(l=>l.amount_pkr!==null),
    note:'Resource-reference MAP benchmark, not an approved studio price; apply package inclusion logic separately when a validated package offer exists.'};
}
