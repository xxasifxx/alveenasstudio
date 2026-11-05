import { useMemo, useState } from 'react';
import { Plus, Trash2, Share2, MessageCircle } from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  EDITING_GUIDANCE, briefFromSearch, briefHref, editingDisciplines, editingQuoteLine,
  encodeBrief, estimateBrief, extraCatalog, extraQuoteLine, levelsForFamily, money, newEditingLine,
  newPersonnelLine, personnelDisciplines, personnelQuoteLine, publicLevelName,
  type Brief, type EditingLine, type ExtraLine, type PersonnelLine,
} from '@/lib/quoteBuilder';

const field = 'min-h-11 border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] text-[color:var(--pb-ink)] text-base';
const muted = 'text-[color:var(--pb-stone)]';
const border = 'border-[color:var(--pb-rule)]';
const control = 'min-h-11 rounded-sm whitespace-normal text-start border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] text-[color:var(--pb-ink)] hover:bg-[color:var(--pb-hover)]';
const select = `${field} w-full rounded-sm border px-3`;
const clamp = (v: string, min: number, max: number) => Math.min(max, Math.max(min, Math.trunc(Number(v)) || min));
const GENDERS = [
  { value: 'none', label: 'No preference' },
  { value: 'female', label: 'Female professionals' },
  { value: 'male', label: 'Male professionals' },
] as const;

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block min-w-0"><span className="mb-2 block text-base font-medium">{label}</span>{children}</label>;
}

const removeControl = 'min-h-11 min-w-11 rounded-sm border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] text-[color:var(--pb-ink)] hover:bg-[color:var(--pb-hover)]';

export default function PackageBuilder() {
  const [initial] = useState(() => briefFromSearch(window.location.search));
  const [brief, setBrief] = useState<Brief>(initial.brief);
  const [share, setShare] = useState('');
  const [feedback, setFeedback] = useState('');
  const [opened, setOpened] = useState(false);
  const estimate = useMemo(() => estimateBrief(brief), [brief]);
  const touch = () => { setShare(''); setOpened(false); };

  const setInfo = (changes: Partial<Brief>) => { setBrief(b => ({ ...b, ...changes })); touch(); };
  const setPersonnel = (id: string, changes: Partial<PersonnelLine>) => {
    setBrief(b => ({ ...b, personnel: b.personnel.map(l => l.id === id ? { ...l, ...changes } : l) })); touch();
  };
  const changePersonnelDiscipline = (id: string, familyId: string) => {
    setBrief(b => {
      const levels = levelsForFamily(familyId);
      const line = b.personnel.find(l => l.id === id);
      const level: PersonnelLine['level'] = line && levels.includes(line.level) ? line.level : levels.includes('L3') ? 'L3' : levels[levels.length - 1] as PersonnelLine['level'];
      return { ...b, personnel: b.personnel.map(l => l.id === id ? { ...l, familyId, level } : l) };
    }); touch();
  };
  const addPersonnelLine = () => { setBrief(b => ({ ...b, personnel: [...b.personnel, newPersonnelLine(crypto.randomUUID())] })); touch(); };
  const removePersonnelLine = (id: string) => { setBrief(b => ({ ...b, personnel: b.personnel.filter(l => l.id !== id) })); touch(); };
  const setEditing = (id: string, changes: Partial<EditingLine>) => {
    setBrief(b => ({ ...b, editing: b.editing.map(l => l.id === id ? { ...l, ...changes } : l) })); touch();
  };
  const changeEditingDiscipline = (id: string, familyId: string) => {
    setBrief(b => {
      const levels = levelsForFamily(familyId);
      const line = b.editing.find(l => l.id === id);
      const level: EditingLine['level'] = line && levels.includes(line.level) ? line.level : levels.includes('L2') ? 'L2' : levels[levels.length - 1] as EditingLine['level'];
      return { ...b, editing: b.editing.map(l => l.id === id ? { ...l, familyId, level } : l) };
    }); touch();
  };
  const addEditingLine = () => { setBrief(b => ({ ...b, editing: [...b.editing, newEditingLine(crypto.randomUUID())] })); touch(); };
  const removeEditingLine = (id: string) => { setBrief(b => ({ ...b, editing: b.editing.filter(l => l.id !== id) })); touch(); };
  const setExtra = (index: number, changes: Partial<ExtraLine>) => {
    setBrief(b => ({ ...b, extras: b.extras.map((l, i) => i === index ? { ...l, ...changes } : l) })); touch();
  };
  const addExtraLine = () => { setBrief(b => ({ ...b, extras: [...b.extras, { token: extraCatalog[0]?.token ?? '', quantity: 1 }] })); touch(); };
  const removeExtraLine = (index: number) => { setBrief(b => ({ ...b, extras: b.extras.filter((_, i) => i !== index) })); touch(); };

  const shareBrief = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('scope', encodeBrief(brief));
    setShare(url.toString());
    try { await navigator.clipboard.writeText(url.toString()); setFeedback('Quote link copied. It contains your entered details.'); }
    catch { setFeedback('Your quote link is ready to copy. It contains your entered details.'); }
  };

  return <div className="pb-root min-h-[100dvh]">
    <SEO title="Quote Builder | Photo Studio Network" description="Choose the professionals, editing hours and deliverables you want. Every line is priced from the published rate card and sent to the desk for a confirmed quotation." canonical="/package-builder" noindex />
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-6">
      <h1 id="builder-title" className="scroll-mt-24 font-newsreader text-3xl leading-tight sm:text-4xl">Build your quote</h1>
      <p className={`mt-3 max-w-2xl text-lg ${muted}`}>Choose the professionals, editing hours and deliverables you want. Prices come from the published rate card and update as you choose.</p>
      {initial.invalid && <p role="alert" className="mt-4">This shared quote could not be read. Your new quote is below.</p>}
      <div className="mt-7 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <section>
            <h2 className="font-newsreader text-2xl">Production personnel</h2>
            <p className={`mt-2 text-base ${muted}`}>Add one line per discipline and seniority. Qualified professionals bring their own standard kit; nothing here charges for it. Shifts are a total you buy and are not tied to a date.</p>
            {brief.personnel.map(l => {
              const q = personnelQuoteLine(l);
              return <div key={l.id} className={`mt-6 border-b pb-6 ${border}`}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Service or discipline">
                    <select className={select} value={l.familyId} onChange={e => changePersonnelDiscipline(l.id, e.target.value)}>
                      {personnelDisciplines.map(d => <option key={d.familyId} value={d.familyId}>{d.family}</option>)}
                    </select>
                  </Field>
                  <Field label="Seniority">
                    <select className={select} value={l.level} onChange={e => setPersonnel(l.id, { level: e.target.value as PersonnelLine['level'] })}>
                      {levelsForFamily(l.familyId).map(v => <option key={v} value={v}>{publicLevelName(v)}</option>)}
                    </select>
                  </Field>
                  <Field label="Professionals (minimum)">
                    <Input type="number" min={1} max={12} className={field} value={l.people} onChange={e => setPersonnel(l.id, { people: clamp(e.target.value, 1, 12) })} />
                  </Field>
                  <Field label="Total shifts">
                    <Input type="number" min={1} max={30} className={field} value={l.shifts} onChange={e => setPersonnel(l.id, { shifts: clamp(e.target.value, 1, 30) })} />
                  </Field>
                </div>
                <div className="mt-5">
                  <p className="mb-2 font-medium">Team preference</p>
                  <div role="group" aria-label="Team preference" className="flex flex-wrap gap-2">
                    {GENDERS.map(g => <Button key={g.value} variant="outline" aria-pressed={l.gender === g.value} className={`${control} ${l.gender === g.value ? 'border-[color:var(--pb-ink)] bg-[color:var(--pb-sel)]' : ''}`} onClick={() => setPersonnel(l.id, { gender: g.value })}>{g.label}</Button>)}
                  </div>
                  <p className={`mt-2 text-base ${muted}`}>A staffing request only. It never changes the rate.</p>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="tabular-nums">{q.rate === null ? 'Awaiting quotation' : `${money(q.rate)} per shift × ${l.shifts} shift${l.shifts === 1 ? '' : 's'} = ${money(q.total)}`}</p>
                  <div className="flex items-center gap-3">
                    <span className={`text-base ${muted}`}>{q.detail}</span>
                    <Button size="icon" variant="ghost" className={removeControl} aria-label={`Remove ${q.label}`} title={`Remove ${q.label}`} onClick={() => removePersonnelLine(l.id)}><Trash2 strokeWidth={1.5} /></Button>
                  </div>
                </div>
                {q.note && <p className={`mt-2 text-base ${muted}`}>{q.note}</p>}
              </div>;
            })}
            <Button variant="ghost" className={`mt-5 ${control}`} onClick={addPersonnelLine} disabled={brief.personnel.length >= 24}><Plus strokeWidth={1.5} />Add a discipline</Button>
          </section>

          <section className="mt-10">
            <h2 className="font-newsreader text-2xl">Editing hours</h2>
            <ul className={`mt-2 space-y-1 text-base ${muted}`}>
              {EDITING_GUIDANCE.map(g => <li key={g.hours} className="tabular-nums">{g.text}</li>)}
            </ul>
            <p className={`mt-2 text-base ${muted}`}>Guides only. Choose any number of hours in any editing discipline. Hours buy editor time; they do not promise formats, retouch counts or delivery dates.</p>
            {brief.editing.map(l => {
              const q = editingQuoteLine(l);
              return <div key={l.id} className={`mt-6 border-b pb-6 ${border}`}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Editing discipline">
                    <select className={select} value={l.familyId} onChange={e => changeEditingDiscipline(l.id, e.target.value)}>
                      {editingDisciplines.map(d => <option key={d.familyId} value={d.familyId}>{d.family}</option>)}
                    </select>
                  </Field>
                  <Field label="Seniority">
                    <select className={select} value={l.level} onChange={e => setEditing(l.id, { level: e.target.value as EditingLine['level'] })}>
                      {levelsForFamily(l.familyId).map(v => <option key={v} value={v}>{publicLevelName(v)}</option>)}
                    </select>
                  </Field>
                  <Field label="Hours">
                    <Input type="number" min={1} max={500} className={field} value={l.hours} onChange={e => setEditing(l.id, { hours: clamp(e.target.value, 1, 500) })} />
                  </Field>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="tabular-nums">{q.rate === null ? 'Awaiting quotation' : `${money(q.rate)} per hour × ${l.hours} hour${l.hours === 1 ? '' : 's'} = ${money(q.total)}`}</p>
                  <Button size="icon" variant="ghost" className={removeControl} aria-label={`Remove ${q.label}`} title={`Remove ${q.label}`} onClick={() => removeEditingLine(l.id)}><Trash2 strokeWidth={1.5} /></Button>
                </div>
              </div>;
            })}
            <Button variant="ghost" className={`mt-5 ${control}`} onClick={addEditingLine} disabled={brief.editing.length >= 12}><Plus strokeWidth={1.5} />Add editing hours</Button>
          </section>

          <section className="mt-10">
            <h2 className="font-newsreader text-2xl">Additional deliverables</h2>
            <p className={`mt-2 text-base ${muted}`}>Only clearly priced products are listed. Anything else you want goes in the requests box below and is quoted separately.</p>
            {brief.extras.map((l, i) => {
              const q = extraQuoteLine(l);
              return <div key={i} className={`mt-6 border-b pb-6 ${border}`}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Deliverable">
                    <select className={select} value={l.token} onChange={e => setExtra(i, { token: e.target.value })}>
                      {extraCatalog.map(p => <option key={p.token} value={p.token}>{p.name}</option>)}
                    </select>
                  </Field>
                  <Field label="Quantity">
                    <Input type="number" min={1} max={50} className={field} value={l.quantity} onChange={e => setExtra(i, { quantity: clamp(e.target.value, 1, 50) })} />
                  </Field>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="tabular-nums">{q.rate === null ? 'Awaiting quotation' : `${money(q.rate)} per item × ${l.quantity} item${l.quantity === 1 ? '' : 's'} = ${money(q.total)}`}</p>
                  <Button size="icon" variant="ghost" className={removeControl} aria-label={`Remove ${q.label}`} title={`Remove ${q.label}`} onClick={() => removeExtraLine(i)}><Trash2 strokeWidth={1.5} /></Button>
                </div>
              </div>;
            })}
            <Button variant="ghost" className={`mt-5 ${control}`} onClick={addExtraLine} disabled={brief.extras.length >= 12}><Plus strokeWidth={1.5} />Add a deliverable</Button>
          </section>

          <section className="mt-10">
            <h2 className="font-newsreader text-2xl">Technical requirements</h2>
            <Field label="Unusual technical requirements">
              <Textarea className={field} value={brief.technical} onChange={e => setInfo({ technical: e.target.value })} maxLength={1000} />
            </Field>
            <p className={`mt-2 text-base ${muted}`}>Anything beyond each professional's standard kit has no listed price here and stays subject to quotation.</p>
          </section>

          <section className="mt-10">
            <h2 className="font-newsreader text-2xl">About you</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Your name"><Input className={field} value={brief.name} onChange={e => setInfo({ name: e.target.value })} maxLength={80} /></Field>
              <Field label="Contact"><Input className={field} value={brief.contact} onChange={e => setInfo({ contact: e.target.value })} maxLength={120} /></Field>
            </div>
            <div className="mt-5">
              <Field label="Event or project">
                <Textarea className={field} value={brief.eventDescription} onChange={e => setInfo({ eventDescription: e.target.value })} maxLength={1500} />
              </Field>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Location"><Input className={field} value={brief.location} onChange={e => setInfo({ location: e.target.value })} maxLength={200} /></Field>
            </div>
            <div className="mt-5">
              <Field label="Requests needing quotation">
                <Textarea className={field} value={brief.notes} onChange={e => setInfo({ notes: e.target.value })} maxLength={2000} />
              </Field>
              <p className={`mt-2 text-base ${muted}`}>Custom requests without a listed price go here. Nothing is added to your estimate without a published rate.</p>
            </div>
          </section>
        </div>

        <aside className={`self-start border-t pt-6 lg:sticky lg:top-24 ${border}`} aria-label="Live estimate">
          <h2 className="font-newsreader text-2xl">Your estimate</h2>
          <p className="mt-4 font-newsreader text-3xl tabular-nums" aria-live="polite">{estimate.hasLines ? money(estimate.total) : 'Nothing selected yet'}</p>
          {estimate.awaiting && <p className={`mt-3 text-base ${muted}`}>Some lines have no published rate and stay awaiting quotation.</p>}
          {estimate.lines.length > 0 && <div className={`mt-5 space-y-4 border-t pt-4 ${border}`}>
            {([['Production personnel', estimate.personnel], ['Editing hours', estimate.editing], ['Additional deliverables', estimate.extras]] as const).map(([title, lines]) => lines.length ? (
              <div key={title}>
                <p className={`text-sm font-medium ${muted}`}>{title}</p>
                <ul className="mt-2 space-y-2">
                  {lines.map((l, i) => <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <span className="min-w-0">{l.label}<span className={`block text-sm ${muted}`}>{l.detail}</span></span>
                    <span className="font-medium tabular-nums">{money(l.total)}</span>
                  </li>)}
                </ul>
              </div>
            ) : null)}
            <div className={`flex items-baseline justify-between border-t pt-4 ${border}`}>
              <span>Priced subtotal</span>
              <span className="font-medium tabular-nums">{money(estimate.pricedSubtotal)}</span>
            </div>
          </div>}
          <p className={`mt-5 text-base ${muted}`}>Working public benchmarks, not a confirmed studio offer. The desk confirms scope, professionals and the final quotation.</p>
          <p className={`mt-3 text-base ${muted}`}>No availability or booking is confirmed.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button variant="outline" className={control} onClick={shareBrief}><Share2 strokeWidth={1.5} />Share quote</Button>
            <Button asChild className="min-h-11 bg-[color:var(--pb-gold)] text-[color:var(--pb-ink)] hover:bg-[color:var(--pb-sel)]">
              <a href={briefHref(brief)} target="_blank" rel="noopener noreferrer" onClick={() => setOpened(true)}><MessageCircle strokeWidth={1.5} />Send to desk</a>
            </Button>
          </div>
          {share && <Field label="Quote link"><Input aria-label="Quote link" className={field} value={share} readOnly onFocus={e => e.target.select()} /><p role="status" className={`mt-2 ${muted}`}>{feedback}</p></Field>}
          {opened && <p role="status" className="mt-3">WhatsApp opened with your complete brief. Press Send there to submit it. Nothing is booked or paid.</p>}
        </aside>
      </div>
    </div>
    <SiteFooter />
  </div>;
}
