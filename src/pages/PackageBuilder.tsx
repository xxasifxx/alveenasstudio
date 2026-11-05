import { useMemo, useState } from 'react';
import { Plus, Trash2, Share2, MessageCircle } from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  FILMS, LEVELS_FOR_ROLE, LEVEL_HELP, LEVEL_LABELS, PRODUCTS, REELS_MAX, REELS_PRICE, RETOUCH_HOURS_PER_DAY, RETOUCH_PER_DAY,
  ROLE_LABELS, briefFromSearch, briefHref, crewQuoteLine, dayName, encodeBrief,
  estimateBrief, juniorCapacity, money, newCrewMember, newDay,
  type Brief, type CrewLevel, type CrewMember, type CrewRole, type Deliverables, type Preferences,
} from '@/lib/quoteBuilder';

const field = 'min-h-11 border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] text-[color:var(--pb-ink)] text-base';
const muted = 'text-[color:var(--pb-stone)]';
const border = 'border-[color:var(--pb-rule)]';
const control = 'min-h-11 rounded-sm whitespace-normal text-start border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] text-[color:var(--pb-ink)] hover:bg-[color:var(--pb-hover)]';
const select = `${field} w-full rounded-sm border px-3`;
const removeControl = 'min-h-11 min-w-11 rounded-sm border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] text-[color:var(--pb-ink)] hover:bg-[color:var(--pb-hover)]';
const clamp = (v: string, min: number, max: number) => Math.min(max, Math.max(min, Math.trunc(Number(v)) || min));

const GENDERS = [
  { value: 'none', label: 'No preference' },
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
] as const;
const ROLES: CrewRole[] = ['photographer', 'videographer', 'drone', 'lighting', 'coordinator', 'sound'];
/** Roles whose extra kit the desk quotes separately. */
const EQUIP_NOTE: Partial<Record<CrewRole, string>> = {
  lighting: ' Extra lighting equipment is quoted by the desk.',
  sound: ' Extra sound equipment is quoted by the desk.',
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block min-w-0"><span className="mb-2 block text-base font-medium">{label}</span>{children}</label>;
}

function Segmented<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: ReadonlyArray<{ value: T; label: string }>; onChange: (v: T) => void;
}) {
  return <div role="group" aria-label={label} className="flex flex-wrap gap-2">
    {options.map(o => (
      <Button key={o.value} type="button" variant="outline" aria-pressed={value === o.value}
        className={`${control} ${value === o.value ? 'border-[color:var(--pb-ink)] bg-[color:var(--pb-sel)]' : ''}`}
        onClick={() => onChange(o.value)}>{o.label}</Button>
    ))}
  </div>;
}

export default function PackageBuilder() {
  const [initial] = useState(() => briefFromSearch(window.location.search));
  const [brief, setBrief] = useState<Brief>(initial.brief);
  const [share, setShare] = useState('');
  const [feedback, setFeedback] = useState('');
  const [opened, setOpened] = useState(false);
  const [activeDay, setActiveDay] = useState(() => initial.brief.days[0]?.id ?? '');
  const estimate = useMemo(() => estimateBrief(brief), [brief]);
  const currentDay = brief.days.find(d => d.id === activeDay) ?? brief.days[0];
  const touch = () => { setShare(''); setOpened(false); };

  const setInfo = (changes: Partial<Brief>) => { setBrief(b => ({ ...b, ...changes })); touch(); };
  const setDeliverables = (changes: Partial<Deliverables>) => {
    setBrief(b => ({ ...b, deliverables: { ...b.deliverables, ...changes } })); touch();
  };
  const setPreferences = (changes: Partial<Preferences>) => {
    setBrief(b => ({ ...b, preferences: { ...b.preferences, ...changes } })); touch();
  };
  const setDayLabel = (dayId: string, label: string) => {
    setBrief(b => ({ ...b, days: b.days.map(d => d.id === dayId ? { ...d, label } : d) })); touch();
  };
  const addDay = () => {
    const id = crypto.randomUUID();
    setBrief(b => ({ ...b, days: [...b.days, newDay(id)] }));
    setActiveDay(id);
    touch();
  };
  const removeDay = (dayId: string) => {
    setBrief(b => b.days.length <= 1 ? b : { ...b, days: b.days.filter(d => d.id !== dayId) }); touch();
  };
  const setCrew = (dayId: string, memberId: string, changes: Partial<CrewMember>) => {
    setBrief(b => ({
      ...b,
      days: b.days.map(d => d.id === dayId
        ? { ...d, crew: d.crew.map(m => m.id === memberId ? { ...m, ...changes } : m) } : d),
    })); touch();
  };
  const changeCrewRole = (dayId: string, memberId: string, role: CrewRole) => {
    setBrief(b => ({
      ...b,
      days: b.days.map(d => d.id === dayId ? {
        ...d,
        crew: d.crew.map(m => {
          if (m.id !== memberId) return m;
          const levels = LEVELS_FOR_ROLE[role];
          const level: CrewLevel = levels.includes(m.level) ? m.level : levels[0];
          return { ...m, role, level };
        }),
      } : d),
    })); touch();
  };
  const addCrew = (dayId: string, role: CrewRole) => {
    setBrief(b => ({
      ...b,
      days: b.days.map(d => d.id === dayId && d.crew.length < 12
        ? { ...d, crew: [...d.crew, newCrewMember(crypto.randomUUID(), role)] } : d),
    })); touch();
  };
  const removeCrew = (dayId: string, memberId: string) => {
    setBrief(b => ({
      ...b,
      days: b.days.map(d => d.id === dayId ? { ...d, crew: d.crew.filter(m => m.id !== memberId) } : d),
    })); touch();
  };

  const shareBrief = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('scope', encodeBrief(brief));
    setShare(url.toString());
    try { await navigator.clipboard.writeText(url.toString()); setFeedback('Quote link copied. It contains your entered details.'); }
    catch { setFeedback('Your quote link is ready to copy. It contains your entered details.'); }
  };

  const crewGroups = useMemo(() => {
    const groups: Array<{ day: string; lines: typeof estimate.crew }> = [];
    for (const line of estimate.crew) {
      const g = groups.find(x => x.day === line.day);
      if (g) g.lines.push(line); else groups.push({ day: line.day, lines: [line] });
    }
    return groups;
  }, [estimate]);

  return <div className="pb-root min-h-[100dvh]">
    <SEO title="Quote Builder | Photo Studio Network" description="Plan each day's crew, pick your deliverables and tell us how the day runs. Every price comes from the published rate card and the desk confirms the final quotation." canonical="/package-builder" noindex />
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-6">
      <h1 id="builder-title" className="scroll-mt-24 font-newsreader text-3xl leading-tight sm:text-4xl">Build your quote</h1>
      <p className={`mt-3 max-w-2xl text-lg ${muted}`}>Plan each day's crew, pick your deliverables and tell us how the day runs. Prices come from the published rate card and update as you choose.</p>
      {initial.invalid && <p role="alert" className="mt-4">This shared quote could not be read. Your new quote is below.</p>}
      <div className="mt-7 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">

          <section aria-labelledby="days-heading">
            <h2 id="days-heading" className="font-newsreader text-2xl">Your days</h2>
            <p className={`mt-2 text-base ${muted}`}>One tab per day of coverage. A shift is up to five active hours. Each professional brings their own kit; the rate already includes it.</p>
            <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Coverage days">
              {brief.days.map((day, di) => (
                <Button key={day.id} type="button" variant="outline" aria-pressed={day.id === currentDay.id}
                  className={`${control} ${day.id === currentDay.id ? 'border-[color:var(--pb-ink)] bg-[color:var(--pb-sel)]' : ''}`}
                  onClick={() => setActiveDay(day.id)}>{dayName(di, day.label)}</Button>
              ))}
              <Button variant="ghost" className={control} onClick={addDay} disabled={brief.days.length >= 14}><Plus strokeWidth={1.5} />Add a day</Button>
            </div>
            {(() => {
              const day = currentDay;
              const di = brief.days.findIndex(d => d.id === day.id);
              return (
              <div className={`mt-6 border-b pb-6 ${border}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-newsreader text-xl">{dayName(di, day.label)}</h3>
                  {brief.days.length > 1 && (
                    <Button size="icon" variant="ghost" className={removeControl} aria-label={`Remove day ${di + 1}`} title={`Remove day ${di + 1}`} onClick={() => removeDay(day.id)}><Trash2 strokeWidth={1.5} /></Button>
                  )}
                </div>
                <div className="mt-4 max-w-sm">
                  <Field label="Name this day (optional)">
                    <Input className={field} value={day.label} maxLength={60} placeholder="e.g. Mehndi" onChange={e => setDayLabel(day.id, e.target.value)} />
                  </Field>
                </div>
                {day.crew.map(m => {
                  const q = crewQuoteLine(dayName(di, day.label), m);
                  const levels = LEVELS_FOR_ROLE[m.role];
                  return <div key={m.id} className="mt-5 rounded-sm border p-4 border-[color:var(--pb-rule)]">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Role">
                        <select className={select} value={m.role} onChange={e => changeCrewRole(day.id, m.id, e.target.value as CrewRole)}>
                          {ROLES.map(r => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}
                        </select>
                      </Field>
                      <Field label="Seniority">
                        <select className={select} value={m.level} onChange={e => setCrew(day.id, m.id, { level: e.target.value as CrewLevel })} disabled={levels.length === 1}>
                          {levels.map(v => <option key={v} value={v}>{LEVEL_LABELS[v]}</option>)}
                        </select>
                      </Field>
                    </div>
                    <p className={`mt-2 text-base ${muted}`}>{LEVEL_HELP[m.level]}{EQUIP_NOTE[m.role] ?? ''}</p>
                    <div className="mt-4">
                      <p className="mb-2 font-medium">Team preference</p>
                      <Segmented label="Team preference" value={m.gender} options={GENDERS} onChange={g => setCrew(day.id, m.id, { gender: g })} />
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <p className="tabular-nums">{q.rate === null ? 'Awaiting quotation' : `${money(q.rate)} for the shift`}</p>
                      <Button size="icon" variant="ghost" className={removeControl} aria-label={`Remove ${q.label} from day ${di + 1}`} title={`Remove ${q.label}`} onClick={() => removeCrew(day.id, m.id)}><Trash2 strokeWidth={1.5} /></Button>
                    </div>
                  </div>;
                })}
                {juniorCapacity(day).over && (
                  <p role="alert" className="mt-4 text-base">Each junior needs a Senior or Lead plus another independent professional on the same day. The desk will confirm this crew.</p>
                )}
                <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={`Add crew to day ${di + 1}`}>
                  {ROLES.map(r => (
                    <Button key={r} type="button" variant="ghost" className={control} disabled={day.crew.length >= 12} onClick={() => addCrew(day.id, r)}>
                      <Plus strokeWidth={1.5} />{ROLE_LABELS[r]}
                    </Button>
                  ))}
                </div>
              </div>
              );
            })()}
          </section>

          <section className="mt-10" aria-labelledby="deliverables-heading">
            <h2 id="deliverables-heading" className="font-newsreader text-2xl">Deliverables</h2>
            <p className={`mt-2 text-base ${muted}`}>What you take home. Editing and films are priced per the published finishing rows; albums and keepsakes at the published product prices.</p>
            <div className="mt-5 rounded-sm border p-4 border-[color:var(--pb-rule)]">
              <Segmented label="Curated photo editing" value={brief.deliverables.retouch ? 'yes' : 'no'}
                options={[{ value: 'no', label: 'No photo editing' }, { value: 'yes', label: 'Curated photo editing' }]}
                onChange={v => setDeliverables({ retouch: v === 'yes' })} />
              <p className={`mt-2 text-base tabular-nums ${muted}`}>
                About {RETOUCH_HOURS_PER_DAY} editor hours per event day
                {RETOUCH_PER_DAY !== null && ` — ${money(RETOUCH_PER_DAY)} per day${brief.deliverables.retouch && brief.days.length > 1 ? ` × ${brief.days.length} days = ${money(RETOUCH_PER_DAY * brief.days.length)}` : ''}`}.
              </p>
            </div>
            <div className="mt-5">
              <p className="mb-2 font-medium">Film</p>
              <Segmented label="Film" value={brief.deliverables.film}
                options={[{ value: 'none' as const, label: 'No film' }, ...FILMS.map(f => ({ value: f.id as typeof brief.deliverables.film, label: f.label }))]}
                onChange={v => setDeliverables({ film: v })} />
              {brief.deliverables.film !== 'none' && (() => {
                const f = FILMS.find(x => x.id === brief.deliverables.film);
                return f ? <p className={`mt-2 text-base tabular-nums ${muted}`}>{f.blurb} {f.price !== null && `— ${money(f.price)}`}.</p> : null;
              })()}
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label={`Short-form reels — ${money(REELS_PRICE)} each`}>
                <Input type="number" min={0} max={REELS_MAX} className={field} value={brief.deliverables.reels}
                  aria-label="Short-form reels quantity"
                  onChange={e => setDeliverables({ reels: clamp(e.target.value, 0, REELS_MAX) })} />
              </Field>
              {PRODUCTS.map(p => (
                <Field key={p.key} label={`${p.name}${p.price !== null ? ` — ${money(p.price)}` : ''}`}>
                  <Input type="number" min={0} max={p.key === 'usb' ? 10 : 6} className={field} value={brief.deliverables[p.key]}
                    aria-label={`${p.name} quantity`}
                    onChange={e => setDeliverables({ [p.key]: clamp(e.target.value, 0, p.key === 'usb' ? 10 : 6) })} />
                </Field>
              ))}
            </div>
          </section>

          <section className="mt-10" aria-labelledby="preferences-heading">
            <h2 id="preferences-heading" className="font-newsreader text-2xl">How the day runs</h2>
            <p className={`mt-2 text-base ${muted}`}>These choices guide staffing and the final quotation. They do not change this estimate.</p>
            <div className="mt-5">
              <p className="mb-2 font-medium">Coverage layout</p>
              <Segmented label="Coverage layout" value={brief.preferences.layout}
                options={[{ value: 'mixed', label: 'Mixed' }, { value: 'segregated', label: 'Segregated' }]}
                onChange={v => setPreferences({ layout: v })} />
            </div>
            {brief.preferences.layout === 'segregated' && (
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {([
                  { areaKey: 'areaA', teamKey: 'womenOnlyA', side: "Family / ladies' side", restricted: 'Women-only team' },
                  { areaKey: 'areaB', teamKey: 'menOnlyB', side: "Gents' side", restricted: 'Men-only team' },
                ] as const).map(({ areaKey, teamKey, side, restricted }) => (
                  <div key={areaKey} className="rounded-sm border p-4 border-[color:var(--pb-rule)]">
                    <Field label={side}>
                      <Input className={field} value={brief.preferences[areaKey]} maxLength={60}
                        onChange={e => setPreferences({ [areaKey]: e.target.value })} />
                    </Field>
                    <div className="mt-3">
                      <Segmented label={`Team for the ${side.toLowerCase()}`} value={brief.preferences[teamKey] ? 'restricted' : 'any'}
                        options={[{ value: 'any', label: 'Any team' }, { value: 'restricted', label: restricted }]}
                        onChange={v => setPreferences({ [teamKey]: v === 'restricted' })} />
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-5">
              <p className="mb-2 font-medium">Off-site shoot</p>
              <Segmented label="Off-site shoot" value={brief.preferences.offSite ? 'yes' : 'no'}
                options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }]}
                onChange={v => setPreferences({ offSite: v === 'yes' })} />
              {brief.preferences.offSite && (
                <div className="mt-3 max-w-md">
                  <Field label="Where and when (optional)">
                    <Input className={field} value={brief.preferences.offSiteDetail} maxLength={200}
                      placeholder="e.g. a garden shoot the next morning" onChange={e => setPreferences({ offSiteDetail: e.target.value })} />
                  </Field>
                </div>
              )}
            </div>
          </section>

          <section className="mt-10" aria-labelledby="about-heading">
            <h2 id="about-heading" className="font-newsreader text-2xl">About you</h2>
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
            {crewGroups.map(g => (
              <div key={g.day}>
                <p className={`text-sm font-medium ${muted}`}>{g.day}</p>
                <ul className="mt-2 space-y-2">
                  {g.lines.map((l, i) => <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <span className="min-w-0">{l.label}{l.quantity > 1 && <span className={`block text-sm ${muted}`}>× {l.quantity}</span>}{l.detail && <span className={`block text-sm ${muted}`}>{l.detail}</span>}</span>
                    <span className="font-medium tabular-nums">{money(l.total)}</span>
                  </li>)}
                </ul>
              </div>
            ))}
            {estimate.deliverables.length > 0 && (
              <div>
                <p className={`text-sm font-medium ${muted}`}>Deliverables</p>
                <ul className="mt-2 space-y-2">
                  {estimate.deliverables.map((l, i) => <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <span className="min-w-0">{l.label}{l.quantity > 1 && <span className={`block text-sm ${muted}`}>× {l.quantity}</span>}</span>
                    <span className="font-medium tabular-nums">{money(l.total)}</span>
                  </li>)}
                </ul>
              </div>
            )}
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
