import { useMemo, useState } from 'react';
import { Plus, Trash2, ArrowRight, ArrowLeft, Share2, MessageCircle, Check } from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { circuitById } from '@/lib/publishedFloors';
import { builderOptions, WEDDING_FUNCTIONS, type BuilderObjective, type BuilderBand } from '@/lib/packageBuilderEngine';
import { newComponent, proposalFromSearch, resolveProposal, resolveComponent, proposalHref, encodeProposal, finishingAllowed, objectives, bands, genders, money, type Proposal, type CoverageComponent } from '@/lib/modularBuilder';

const steps = ['Your coverage', 'Compare production', 'Your proposal'];
const productionCopy = {
  budget: 'Essential coverage. Small crew with bounded roles.',
  standard: 'Separate photo and video roles, portraits and controlled lighting.',
  cinematic: 'Senior-led direction, cinema capture and advanced sound and finishing.',
};
const field = 'min-h-11 border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] text-[color:var(--pb-ink)] text-base';
const muted = 'text-[color:var(--pb-stone)]';
const border = 'border-[color:var(--pb-rule)]';
const control = 'min-h-11 rounded-sm whitespace-normal text-start border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] text-[color:var(--pb-ink)] hover:bg-[color:var(--pb-hover)]';
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block min-w-0"><span className="mb-2 block text-base font-medium">{label}</span>{children}</label>;
}
function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return <label className={`flex min-h-11 items-center justify-between gap-4 border-b py-3 ${border}`}><span>{label}</span><Switch aria-label={label} checked={checked} onCheckedChange={onChange} className="shrink-0 data-[state=checked]:bg-[color:var(--pb-gold-deep)] data-[state=unchecked]:bg-[color:var(--pb-rule)]" /></label>;
}
function Choices<T extends string>({ label, values, value, onChange, disabled }: { label: string; values: readonly T[]; value: T; onChange: (v: T) => void; disabled?: (v: T) => boolean }) {
  return <div><p className="mb-2 font-medium">{label}</p><div role="group" aria-label={label} className="flex flex-wrap gap-2">{values.map(v => <Button key={v} variant="outline" className={`${control} capitalize ${value === v ? 'border-[color:var(--pb-ink)] bg-[color:var(--pb-sel)]' : ''}`} aria-pressed={value === v} disabled={disabled?.(v)} onClick={() => onChange(v)}>{v}</Button>)}</div></div>;
}

export default function PackageBuilder() {
  const [initial] = useState(() => proposalFromSearch(window.location.search));
  const [proposal, setProposal] = useState<Proposal>(initial.proposal);
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(initial.proposal.components[0]?.id ?? 'baraat');
  const [share, setShare] = useState('');
  const [feedback, setFeedback] = useState('');
  const [opened, setOpened] = useState(false);
  const resolved = useMemo(() => resolveProposal(proposal), [proposal]);
  const current = proposal.components.find(c => c.id === active) ?? proposal.components[0];
  if (!current) return null;
  const currentResolved = resolved.components.find(r => r.component.id === current.id);
  const update = (patch: Partial<CoverageComponent>) => { setProposal(p => ({ ...p, components: p.components.map(c => c.id === current.id ? { ...c, ...patch } : c) })); setShare(''); setOpened(false); };
  const selectProduction = (objective: BuilderObjective, band: BuilderBand) => update({ objective, band, finish: objective, options: {} });
  const add = (kind: CoverageComponent['kind']) => {
    const c = newComponent(crypto.randomUUID(), kind === 'session' ? 'Outdoor portraits' : 'Nikah', kind);
    setProposal(p => ({ ...p, components: [...p.components, c] })); setActive(c.id); setStage(0); setShare('');
  };
  const next = () => { setStage(s => Math.min(2,s+1)); document.getElementById('builder-title')?.scrollIntoView({ behavior: 'auto', block: 'start' }); };
  const shareProposal = async () => {
    const url = new URL(window.location.href); url.searchParams.set('scope', encodeProposal(proposal));
    setShare(url.toString());
    try { await navigator.clipboard.writeText(url.toString()); setFeedback('Proposal link copied. It contains your entered details.'); }
    catch { setFeedback('Your proposal link is ready to copy. It contains your entered details.'); }
  };
  const areaChange = (index: number, patch: Partial<CoverageComponent['areas'][number]>) => update({ areas: current.areas.map((a,i) => i === index ? { ...a, ...patch } : a) });
  const options = builderOptions(current.objective, current.band, 1);
  return <div className="pb-root min-h-[100dvh]">
    <SEO title="Wedding Package Builder | Photo Studio Network" description="Configure functions, separate sessions, crew preferences and finishing. Share your wedding coverage proposal with Dignitas for a confirmed quotation." canonical="/package-builder" noindex />
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-6">
      <h1 id="builder-title" className="scroll-mt-24 font-newsreader text-3xl leading-tight sm:text-4xl">Build your wedding coverage</h1>
      <p className={`mt-3 max-w-2xl text-lg ${muted}`}>Tell us what you want covered. Compare production, then send your complete brief to the desk.</p>
      {initial.invalid && <p role="alert" className="mt-4">This shared proposal could not be read. Your new proposal is below.</p>}
      <nav aria-label="Proposal progress" className={`mt-7 flex flex-wrap gap-2 border-b pb-5 ${border}`}>
        {steps.map((s,i) => <Button key={s} variant="ghost" aria-current={stage === i ? 'step' : undefined} className={`${control} ${stage === i ? 'bg-[color:var(--pb-sel)]' : ''}`} onClick={() => setStage(i)}>{s}</Button>)}
      </nav>
      <div className="mt-7 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <Field label="Wedding region"><select aria-label="Wedding region" className={`${field} w-full rounded-sm border px-3`} value={proposal.region} onChange={e => { setProposal(p => ({ ...p, region: e.target.value as Proposal['region'] })); setShare(''); }}>{(['sialkot','lahore','twin-cities'] as const).map(r => <option key={r} value={r}>{circuitById(r).tab}</option>)}</select></Field>
          <div className={`mt-6 flex flex-wrap items-center gap-2 border-b pb-5 ${border}`} role="group" aria-label="Coverage components">
            {proposal.components.map(c => <Button key={c.id} variant="outline" className={`${control} ${current.id === c.id ? 'bg-[color:var(--pb-sel)] border-[color:var(--pb-ink)]' : ''}`} aria-pressed={current.id === c.id} onClick={() => setActive(c.id)}>{c.name || 'Untitled coverage'}</Button>)}
            <Button variant="ghost" className={control} onClick={() => add('function')} disabled={proposal.components.length >= 12}><Plus strokeWidth={1.5} />Function</Button>
            <Button variant="ghost" className={control} onClick={() => add('session')} disabled={proposal.components.length >= 12}><Plus strokeWidth={1.5} />Separate session</Button>
          </div>
          <div className="mt-6 flex items-center justify-between gap-4"><h2 className="font-newsreader text-2xl">{current.name || 'Your coverage'}</h2>{proposal.components.length > 1 && <Button size="icon" variant="ghost" className={control} aria-label={`Remove ${current.name}`} title={`Remove ${current.name}`} onClick={() => { const remaining = proposal.components.filter(c => c.id !== current.id); setProposal(p => ({ ...p, components: remaining })); setActive(remaining[0]?.id ?? ''); setShare(''); }}><Trash2 strokeWidth={1.5} /></Button>}</div>
          {stage === 0 && <div className="mt-5 space-y-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={current.kind === 'function' ? 'Function' : 'Session name'}>{current.kind === 'function' ? <select aria-label="Function" className={`${field} w-full rounded-sm border px-3`} value={WEDDING_FUNCTIONS.includes(current.name as typeof WEDDING_FUNCTIONS[number]) ? current.name : 'Other'} onChange={e => update({ name: e.target.value })}>{WEDDING_FUNCTIONS.map(f => <option key={f}>{f}</option>)}<option>Other</option></select> : <Input aria-label="Session name" className={field} value={current.name} onChange={e => update({ name: e.target.value })} maxLength={100} />}</Field>
              {current.kind === 'function' && !WEDDING_FUNCTIONS.includes(current.name as typeof WEDDING_FUNCTIONS[number]) && <Field label="Custom function name"><Input aria-label="Custom function name" className={field} value={current.name === 'Other' ? '' : current.name} onChange={e => update({ name: e.target.value })} maxLength={100} /></Field>}
              <Field label="Shooting date"><Input aria-label="Shooting date" type="date" className={field} value={current.date} onChange={e => update({ date: e.target.value })} /></Field>
              <Field label="City and venue"><Input aria-label="City and venue" className={field} value={current.venue} onChange={e => update({ venue: e.target.value })} maxLength={200} /></Field>
              <Field label="Coverage hours"><Input aria-label="Coverage hours" className={field} type="number" min={1} max={24} value={current.hours} onChange={e => update({ hours: Math.min(24,Math.max(1,Number(e.target.value))) })} /></Field>
            </div>
            <section><h3 className="font-newsreader text-xl">What should we capture?</h3>
              <Toggle label="Photography" checked={current.photo} onChange={photo => update({ photo })} />
              <Toggle label="Videography" checked={current.video} onChange={video => update({ video })} />
              <Field label="People and moments"><Input aria-label="People and moments" className={`${field} mt-2`} value={current.subjects} onChange={e => update({ subjects: e.target.value })} maxLength={300} /></Field>
            </section>
            <section><h3 className="font-newsreader text-xl">Access and coverage</h3>
              <Choices label="Event layout" values={['Mixed','Segregated'] as const} value={current.segregated ? 'Segregated' : 'Mixed'} onChange={layout => { const segregated = layout === 'Segregated'; update({ segregated, areas: segregated && current.areas.length === 1 ? [{ name: "Women's side", photo: current.photo, video: current.video, womenOnly: true }, { name: "Mixed side", photo: current.photo, video: current.video, womenOnly: false }] : current.areas }); }} />
              <Toggle label="Photo and video needed simultaneously" checked={current.simultaneous} onChange={simultaneous => update({ simultaneous })} />
              {current.segregated && <div className="mt-4 space-y-5">{current.areas.map((a,i) => <fieldset key={i} className={`border-b pb-4 ${border}`}><legend className="mb-2 font-medium">Coverage area {i+1}</legend><Input aria-label={`Area ${i+1} name`} className={field} value={a.name} onChange={e => areaChange(i,{ name: e.target.value })} maxLength={100} />
                <Toggle label={`Photography in ${a.name}`} checked={a.photo} onChange={photo => areaChange(i,{ photo })} />
                <Toggle label={`Videography in ${a.name}`} checked={a.video} onChange={video => areaChange(i,{ video })} />
                <Toggle label={`Women-only access in ${a.name}`} checked={a.womenOnly} onChange={womenOnly => areaChange(i,{ womenOnly })} />
              </fieldset>)}</div>}
              <p className={`mt-3 text-base ${muted}`}>Choose Segregated when women and men sit in separate areas. Area names are yours to edit. Gender preferences do not add a team. Simultaneous coverage in separate areas can require extra operators.</p>
            </section>
            <section className="space-y-5"><h3 className="font-newsreader text-xl">Your team preferences</h3>
              {current.photo && <Choices label="Photographer preference" values={genders} value={current.photoGender} onChange={photoGender => update({ photoGender })} />}
              {current.video && <Choices label="Videographer preference" values={genders} value={current.videoGender} onChange={videoGender => update({ videoGender })} />}
              <Field label="Request a particular professional"><Input aria-label="Request a particular professional" className={field} placeholder="Name and requested role, if any" value={current.professional} onChange={e => update({ professional: e.target.value })} maxLength={150} /></Field>
              <p className={`text-base ${muted}`}>A named request needs individual confirmation. It is not a request for any operator of that gender.</p>
              <Field label="Privacy and access requirements"><Textarea aria-label="Privacy and access requirements" className={field} value={current.privacy} onChange={e => update({ privacy: e.target.value })} maxLength={1000} /></Field>
            </section>
            <Choices label="Creative direction" values={['Documentary','Posed portraits','Cinematic outdoor portraits'] as const} value={current.creative} onChange={creative => update({ creative })} />
            {current.creative === 'Cinematic outdoor portraits' && <p className={muted}>This describes the look. It does not upgrade your function to Cinematic production.</p>}
            <Button className="min-h-12 bg-[color:var(--pb-gold)] text-[color:var(--pb-ink)] hover:bg-[color:var(--pb-sel)]" onClick={next} disabled={!current.photo && !current.video}>Compare production<ArrowRight strokeWidth={1.5} /></Button>
          </div>}
          {stage === 1 && <div className="mt-5 space-y-7">
            <p className={muted}>Compare the full-package references for this component. Tailored media-only coverage and sessions need a separate quotation.</p>
            <div className="space-y-5">{objectives.map(objective => <section key={objective} className={`border-b pb-5 ${border}`}><h3 className="font-newsreader text-xl capitalize">{objective}</h3><p className={`mt-1 ${muted}`}>{productionCopy[objective]}</p><div className="mt-3 grid gap-2 sm:grid-cols-3">{bands.map(band => {
              const candidate = resolveComponent({ ...current, objective, band, finish: objective, options: {} }, proposal.region);
              const selected = current.objective === objective && current.band === band;
              const ref = candidate.outcome.costing.benchmarks?.msrp ?? null;
              return <Button key={band} variant="outline" aria-label={`${objective} ${band}`} aria-pressed={selected} className={`${control} h-auto min-h-24 flex-col items-start p-3 ${selected ? 'bg-[color:var(--pb-sel)] border-[color:var(--pb-ink)]' : ''}`} onClick={() => selectProduction(objective,band)}><span className="capitalize font-semibold">{band}{selected && <Check className="ms-2 inline" strokeWidth={1.5} />}</span><span className="tabular-nums">{money(ref)}</span><span className="text-sm">{candidate.unresolved ? 'Scope review required' : 'Qualified package reference'}</span></Button>;
            })}</div></section>)}</div>
            <section className="space-y-4"><h3 className="font-newsreader text-xl">Finishing</h3><Choices label="Finishing level" values={objectives} value={current.finish} disabled={finish => !finishingAllowed(current,finish)} onChange={finish => update({ finish })} /><p className={muted}>Finishing never falls below the included baseline. Higher finishing is selectable on any configuration: Silver upgrades carry a defined catalogue delta, and on other configurations the desk quotes the upgrade with its capture requirements.</p><p className="text-base leading-relaxed">{currentResolved?.finishScope}</p></section>
            <section className="space-y-4"><h3 className="font-newsreader text-xl">Add to this coverage</h3>
              <Field label="Social reels"><Input aria-label="Social reels" type="number" className={field} min={0} max={20} value={current.reels} onChange={e => update({ reels: Math.min(20,Math.max(0,Math.trunc(Number(e.target.value)))) })} /></Field>
              <Toggle label="Album" checked={current.album} onChange={album => update({ album })} />
              <div className="grid gap-4 sm:grid-cols-2"><Field label="Extra photography coverage"><Input aria-label="Extra photography coverage" type="number" className={field} min={0} max={10} value={current.extraPhoto} onChange={e => update({ extraPhoto: Math.min(10,Math.max(0,Math.trunc(Number(e.target.value)))) })} /></Field><Field label="Extra video coverage"><Input aria-label="Extra video coverage" type="number" className={field} min={0} max={10} value={current.extraVideo} onChange={e => update({ extraVideo: Math.min(10,Math.max(0,Math.trunc(Number(e.target.value)))) })} /></Field></div>
              {options.map(o => <Toggle key={o.key} label={o.label} checked={current.options[o.key] ?? false} onChange={on => update({ options: { ...current.options, [o.key]: on } })} />)}
              <Toggle label="Platinum leadership attendance" checked={current.platinum} onChange={platinum => update({ platinum })} />
            </section>
            <div className="flex flex-wrap gap-3"><Button variant="outline" className={control} onClick={() => setStage(0)}><ArrowLeft strokeWidth={1.5} />Requirements</Button><Button className="min-h-12 bg-[color:var(--pb-gold)] text-[color:var(--pb-ink)] hover:bg-[color:var(--pb-sel)]" onClick={next}>Review proposal<ArrowRight strokeWidth={1.5} /></Button></div>
          </div>}
          {stage === 2 && <div className="mt-5 space-y-8">
            {resolved.components.map(r => <section key={r.component.id} className={`border-b pb-6 ${border}`}>
              <h3 className="font-newsreader text-2xl">{r.component.name}</h3><p className={`mt-1 capitalize ${muted}`}>{r.component.objective} {r.component.band} production. {r.component.finish} finishing.</p>
              <p className="mt-3">{[r.component.photo ? 'Photography' : '',r.component.video ? 'Videography' : ''].filter(Boolean).join(' + ')}. {r.component.date || 'Date to confirm'}. {r.component.venue || 'Venue to confirm'}.</p>
              <ul className="mt-4 space-y-2">{r.capacity.assignments.map((a,i) => <li key={i}>{a.area}: {a.gender.toLowerCase()} {a.media === 'photo' ? 'photographer' : 'videographer'}{a.restricted ? ' (women-only access)' : ''}</li>)}</ul>
              {r.component.professional && <p className="mt-2">Named request: {r.component.professional}. Individual confirmation required.</p>}
              <dl className="mt-5">{r.lines.map((l,i) => <div key={i} className={`border-b py-3 ${border}`}><div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"><dt className="capitalize">{l.label}</dt><dd className="font-medium tabular-nums">{l.included ? 'Included' : money(l.amount)}</dd></div>{l.map !== null && <p className={`mt-1 text-sm tabular-nums ${muted}`}>Advertised minimum reference (MAP): {money(l.map)}</p>}<p className={`mt-1 text-base ${muted}`}>{l.note}</p></div>)}</dl>
              {[...r.notes,...r.pending].map((n,i) => <p key={i} className={`mt-3 text-base ${muted}`}>{n}</p>)}
              <details className="mt-4"><summary className="min-h-11 cursor-pointer py-2 font-medium">Qualification and included scope</summary><p className="mt-2">Full-package crew requirements:</p><ul className="mt-2 space-y-1">{r.crew.map((l,i) => <li key={i}>{l.quantity} {l.label}</li>)}</ul><p className="mt-3">Included equipment and delivery:</p><ul className="mt-2 space-y-1">{r.included.map((l,i) => <li key={i}>{l.quantity} {l.label}</li>)}</ul><p className="mt-3">{r.finishScope}</p>{r.outcome.findings.filter(f => f.severity !== 'advisory').map((f,i) => <p key={i} className="mt-2 text-sm">{f.message}</p>)}</details>
              <Button variant="ghost" className={`mt-3 ${control}`} onClick={() => { setActive(r.component.id); setStage(0); }}>Edit coverage</Button>
            </section>)}
            {resolved.notes.map(n => <p key={n}>{n}</p>)}
            <Field label="Other requirements"><Textarea aria-label="Other requirements" className={field} value={proposal.notes} onChange={e => { setProposal(p => ({ ...p, notes: e.target.value })); setShare(''); }} maxLength={3000} /></Field>
            <div className="flex flex-wrap gap-3"><Button variant="outline" className={control} onClick={shareProposal}><Share2 strokeWidth={1.5} />Share proposal</Button><Button asChild className="min-h-12 bg-[color:var(--pb-gold)] text-[color:var(--pb-ink)] hover:bg-[color:var(--pb-sel)]"><a href={proposalHref(proposal)} target="_blank" rel="noopener noreferrer" onClick={() => setOpened(true)}><MessageCircle strokeWidth={1.5} />Send to desk</a></Button></div>
            {share && <Field label="Proposal link"><Input aria-label="Proposal link" className={field} value={share} readOnly onFocus={e => e.target.select()} /><p role="status" className={`mt-2 ${muted}`}>{feedback}</p></Field>}
            {opened && <p role="status">WhatsApp opened with your complete brief. Press Send there to submit it. Nothing is booked or paid.</p>}
          </div>}
        </div>
        <aside className={`self-start border-t pt-6 lg:sticky lg:top-24 ${border}`} aria-label="Indicative quotation">
          <h2 className="font-newsreader text-2xl">Indicative quotation</h2><p className="mt-4 font-newsreader text-3xl tabular-nums" aria-live="polite">{money(resolved.total)}</p>
          {resolved.unresolved && <p className={`mt-3 tabular-nums ${muted}`}>Known customer references: {money(resolved.knownSubtotal)}. Not a complete total.</p>}
          <ul className={`mt-5 space-y-3 border-t pt-4 ${border}`}>{resolved.components.map(r => <li key={r.component.id}><span className="font-medium">{r.component.name}</span><span className={`block capitalize ${muted}`}>{r.component.objective} {r.component.band}, {r.component.finish} finish</span><span className="tabular-nums">{r.unresolved ? 'Awaiting quotation' : money(r.knownSubtotal)}</span></li>)}</ul>
          <p className={`mt-5 text-base ${muted}`}>MSRP is the catalogue reference. MAP is the advertised minimum reference, not a discount or confirmed quote.</p>
          <p className={`mt-3 text-base ${muted}`}>The desk confirms scope, prices and personnel. No availability is assumed.</p>
          {stage < 2 && <Button variant="outline" className={`mt-5 w-full ${control}`} onClick={() => setStage(2)}>Review proposal<ArrowRight strokeWidth={1.5} /></Button>}
        </aside>
      </div>
    </div><SiteFooter />
  </div>;
}
