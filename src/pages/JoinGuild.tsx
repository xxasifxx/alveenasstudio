import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { WHATSAPP_DISPLAY, buildVoiceNotePrefill, buildWhatsAppHref } from '@/lib/whatsapp';
import { submitTalentApplication } from '@/lib/talent/gateway';
import type { WorkMode } from '@/lib/talent/gateway';
import { LANG, urPath } from '@/i18n';
import {
  JT, FAMILIES, FAMILY_LABEL, AVAILABILITY, CHARGE_UNITS,
  PREWORK_COSTS, ADVANCE_TIMING, TOP_PROBLEMS,
  modeCrafts, craftById, CITY_LABEL, AVAIL_LABEL, CHARGE_LABEL,
  PREWORK_LABEL, ADVANCE_LABEL, PROBLEM_LABEL,
} from '@/i18n/join';

/* ------------------------------------------------------------------ */
/* docs/02 §7: a 10-step wizard over the unified talent gateway.       */
/* Back preserves answers; changing the path clears fields that no     */
/* longer apply; no default path; WhatsApp opens only on Send.         */
/* ------------------------------------------------------------------ */

const PAKISTAN_CITIES = [
  'Sialkot', 'Lahore', 'Islamabad', 'Rawalpindi', 'Gujranwala', 'Faisalabad',
  'Multan', 'Sargodha', 'Bahawalpur', 'Karachi', 'Peshawar', 'Hyderabad', 'Beyond',
];

type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

interface FormValues {
  workMode: WorkMode | '';
  craftFamily: string;
  craft: string; // catalog id, 'other' or 'not_sure'
  otherCraft: string;
  name: string;
  homeCity: string;
  phone: string;
  workCities: string[];
  availability: string[];
  years: string;
  chargeUnit: string;
  links: string;
  womenOnlyCapable: boolean;
  /* Path A business */
  firmName: string;
  crewSize: string;
  /* shoot crew */
  kit: string;
  role: string;
  rawHandoffYes: boolean;
  /* post-production */
  postWorkType: string;
  software: string;
  workstation: string;
  monthlyCapacity: string;
  turnaround: string;
  reviewRounds: string;
  fileTransfer: string;
  /* technical crew */
  kitOwnership: string;
  setupStrike: string;
  overtimeRule: string;
  powerNeeds: string;
  /* drivers and dispatch individuals */
  vehicle: string;
  licenceStatus: string;
  outstationRoutes: string;
  overnightYes: boolean;
  fuelTollNeeds: string;
  /* allied universal questions */
  teamSize: string;
  jobSize: string;
  craftNotes: string;
  signOff: string;
  settlementNeed: string;
  /* money + referrals */
  stuckMoney: string;
  preWorkCosts: string[];
  advanceTiming: string[];
  topProblem: string[];
  referrals: string;
}

const EMPTY: FormValues = {
  workMode: '',
  craftFamily: '',
  craft: '',
  otherCraft: '',
  name: '',
  homeCity: '',
  phone: '',
  workCities: [],
  availability: [],
  years: '',
  chargeUnit: '',
  links: '',
  womenOnlyCapable: false,
  firmName: '',
  crewSize: '',
  kit: '',
  role: '',
  rawHandoffYes: false,
  postWorkType: '',
  software: '',
  workstation: '',
  monthlyCapacity: '',
  turnaround: '',
  reviewRounds: '',
  fileTransfer: '',
  kitOwnership: '',
  setupStrike: '',
  overtimeRule: '',
  powerNeeds: '',
  vehicle: '',
  licenceStatus: '',
  outstationRoutes: '',
  overnightYes: false,
  fuelTollNeeds: '',
  teamSize: '',
  jobSize: '',
  craftNotes: '',
  signOff: '',
  settlementNeed: '',
  stuckMoney: '',
  preWorkCosts: [],
  advanceTiming: [],
  topProblem: [],
  referrals: '',
};

/** Fields only meaningful for one path — cleared when the path changes (§7). */
const MODE_SPECIFIC_KEYS = [
  'craftFamily', 'craft', 'otherCraft', 'firmName', 'crewSize',
  'kit', 'role', 'rawHandoffYes', 'postWorkType', 'software', 'workstation',
  'monthlyCapacity', 'turnaround', 'reviewRounds', 'fileTransfer',
  'kitOwnership', 'setupStrike', 'overtimeRule', 'powerNeeds',
  'vehicle', 'licenceStatus', 'outstationRoutes', 'overnightYes', 'fuelTollNeeds',
  'teamSize', 'jobSize', 'craftNotes', 'signOff', 'settlementNeed',
  'stuckMoney', 'preWorkCosts', 'advanceTiming', 'topProblem', 'chargeUnit', 'years',
] as const;

interface Submission {
  brief: string;
  whatsappHref: string;
}

const JoinGuild = () => {
  const [params] = useSearchParams();
  const referredBy = (params.get('ref') ?? '').trim();
  const [step, setStep] = useState<Step>(0);
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [shareLink, setShareLink] = useState<string>('');

  // Manual validation (docs/02 §7) — no zodResolver; z.infer is banned here.
  const { setValue, watch, getValues } = useForm<FormValues>({ defaultValues: { ...EMPTY } });

  const mode = watch('workMode');
  const craftId = watch('craft');
  const craftOpt = craftId ? craftById(craftId) : undefined;
  const group = craftOpt?.group;
  const localError = (m?: string) => (m ? <p className="text-sm text-red-600">{m}</p> : null);
  const chip = (active: boolean) =>
    `px-3.5 py-1.5 rounded-full text-sm border transition-colors ${
      active ? 'bg-yellow-700 border-yellow-700 text-white' : 'bg-white border-stone-300 text-stone-600 hover:border-yellow-700'
    }`;

  const modeCraftList = useMemo(() => (mode ? modeCrafts(mode) : []), [mode]);
  const familyCraftList = useMemo(
    () => (mode === 'allied_trade' && watch('craftFamily')
      ? modeCrafts('allied_trade').filter((c) => c.family === watch('craftFamily'))
      : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, watch('craftFamily')],
  );

  const scrollToForm = () => {
    requestAnimationFrame(() => document.getElementById('wizard')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  /** §7: changing the top-level path clears fields that no longer apply. */
  const pickMode = (m: WorkMode) => {
    if (m === mode) return;
    setValue('workMode', m);
    MODE_SPECIFIC_KEYS.forEach((k) => {
      setValue(k, (EMPTY as unknown as Record<string, unknown>)[k] as never);
    });
    scrollToForm();
  };

  const pickCraft = (id: string) => {
    setValue('craft', id);
    const c = craftById(id);
    if (mode === 'allied_trade') setValue('craftFamily', c?.family ?? 'other');
    if (id !== 'other' && id !== 'not_sure') setValue('otherCraft', '');
    scrollToForm();
  };

  const toggleArrayValue = (field: 'workCities' | 'availability' | 'preWorkCosts' | 'advanceTiming' | 'topProblem', value: string) => {
    const current = watch(field);
    setValue(
      field,
      current.includes(value) ? current.filter((v) => v !== value) : [...current, value],
    );
  };

  const go = (s: Step) => {
    setFormError(null);
    setStep(s);
    scrollToForm();
  };

  const stepValue = (label: string, value?: string | string[] | boolean): string => {
    if (typeof value === 'boolean') return value ? '✓' : '—';
    const v = Array.isArray(value) ? value.filter(Boolean).join(', ') : (value ?? '').trim();
    return v ? `${label}: ${v}` : '';
  };

  const submit = () => {
    const v = getValues();
    if (!v.workMode) return setFormError(JT.errors.mode);
    if (!v.craft) return setFormError(JT.errors.craft);
    if (v.craft === 'other' && !v.otherCraft.trim()) return setFormError(JT.errors.otherCraft);
    if (v.name.trim().length < 2) return setFormError(JT.errors.name);
    if (!v.homeCity) return setFormError(JT.errors.city);
    if (v.phone.trim().length < 7) return setFormError(JT.errors.whatsapp);
    if (v.workCities.length === 0) return setFormError(JT.errors.area);

    const opt = craftById(v.craft);
    const craftValue =
      v.craft === 'other' ? 'other'
        : v.craft === 'not_sure' ? 'other'
          : (opt?.en ?? v.craft);
    const otherCraftValue =
      v.craft === 'other' ? v.otherCraft
        : v.craft === 'not_sure' ? JT.craft.notSure
          : undefined;

    try {
      const { brief, whatsappHref } = submitTalentApplication(
        {
          work_mode: v.workMode,
          craft_family: opt?.family ?? 'other',
          craft: craftValue,
          otherCraft: otherCraftValue,
          name: v.name,
          homeCity: v.homeCity,
          workCities: v.workCities,
          phone: v.phone,
          womenOnlyCapable: v.womenOnlyCapable,
          availability: v.availability.length ? v.availability : undefined,
          years: v.years || undefined,
          chargeUnit: v.chargeUnit || undefined,
          teamSize: v.teamSize || undefined,
          jobSize: v.jobSize || undefined,
          firmName: v.firmName || undefined,
          crewSize: v.crewSize || undefined,
          kit: v.kit || undefined,
          role: v.role || undefined,
          rawHandoff: v.rawHandoffYes ? 'yes' : undefined,
          postWorkType: v.postWorkType || undefined,
          software: v.software || undefined,
          workstation: v.workstation || undefined,
          monthlyCapacity: v.monthlyCapacity || undefined,
          turnaround: v.turnaround || undefined,
          reviewRounds: v.reviewRounds || undefined,
          fileTransfer: v.fileTransfer || undefined,
          kitOwnership: v.kitOwnership || undefined,
          setupStrike: v.setupStrike || undefined,
          overtimeRule: v.overtimeRule || undefined,
          powerNeeds: v.powerNeeds || undefined,
          vehicle: v.vehicle || undefined,
          licenceStatus: v.licenceStatus || undefined,
          outstationRoutes: v.outstationRoutes || undefined,
          overnightAvailability: v.overnightYes ? 'yes' : undefined,
          fuelTollNeeds: v.fuelTollNeeds || undefined,
          craftNotes: v.craftNotes || undefined,
          stuckMoney: v.stuckMoney || undefined,
          preWorkCosts: v.preWorkCosts.length ? v.preWorkCosts : undefined,
          advanceTiming: v.advanceTiming.length ? v.advanceTiming : undefined,
          topProblem: v.topProblem.length ? v.topProblem : undefined,
          signOff: v.signOff || undefined,
          settlementNeed: v.settlementNeed || undefined,
          links: v.links || undefined,
          referrals: v.referrals || undefined,
          referredBy: referredBy || undefined,
        },
        LANG === 'ur' ? 'ur' : 'en',
      );
      const slug = v.name.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 10) || 'member';
      const path = LANG === 'ur' ? urPath('/join-guild') : '/join-guild';
      setShareLink(`https://photo-studio.online${path}?ref=${slug}${Math.random().toString(36).slice(2, 6)}`);
      setSubmission({ brief, whatsappHref });
      go(9);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : String(err));
    }
  };

  const modeLabel = mode ? JT.mode.cards[mode].label : '';
  const craftLabel = craftOpt
    ? (LANG === 'ur' ? craftOpt.ur : craftOpt.en)
    : (watch('otherCraft') || '—');
  const voiceHref = buildWhatsAppHref(
    buildVoiceNotePrefill({
      pathLabel: modeLabel || (LANG === 'ur' ? 'پتہ نہیں' : 'Not chosen yet'),
      craftLabel,
      lang: LANG === 'ur' ? 'ur' : 'en',
    }),
  );

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800">
      <SEO title={JT.seoTitle} description={JT.seoDesc} />

      {/* §2 first screen — no path is pre-selected */}
      <header className="bg-gradient-to-b from-stone-900 to-stone-800 text-stone-100 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-yellow-400 text-sm font-semibold tracking-wide uppercase">{JT.hero.eyebrow}</p>
          <h1 className="font-playfair text-4xl md:text-5xl font-bold mt-3">{JT.hero.headline}</h1>
          <p className="mt-4 text-stone-300 text-lg">{JT.hero.sentence}</p>
        </div>
      </header>

      <main id="wizard" className="max-w-3xl mx-auto px-4 py-10">
        {submission ? (
          /* ---------- step 9: honest WhatsApp result (docs/02 §8) ---------- */
          <section className="space-y-6" data-testid="join-result">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-600" size={28} />
              <h2 className="text-2xl font-semibold">{JT.review.result}</h2>
            </div>
            <a
              href={submission.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="send-whatsapp"
            >
              <Button size="lg" className="w-full bg-green-600 hover:bg-green-700 text-white">
                <MessageCircle size={18} />
                {mode === 'allied_trade' ? JT.review.submitPreregistration : JT.review.submitAccreditation}
              </Button>
            </a>
            <div>
              <p className="text-sm text-stone-500 mb-2">WhatsApp — {WHATSAPP_DISPLAY}</p>
              <pre className="whitespace-pre-wrap bg-white border border-stone-200 rounded-lg p-4 text-sm overflow-x-auto">{submission.brief}</pre>
            </div>
            <div className="bg-white border border-stone-200 rounded-lg p-4 space-y-3">
              <p>{JT.review.voiceNote.line}</p>
              <a href={voiceHref} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm">
                  <MessageCircle size={16} />
                  {JT.review.voiceNote.button}
                </Button>
              </a>
            </div>
            <div className="bg-white border border-stone-200 rounded-lg p-4 space-y-3">
              <Label htmlFor="share-link">{JT.referrals.label}</Label>
              <Input id="share-link" readOnly dir="ltr" value={shareLink} />
              <p className="text-sm text-stone-500">{JT.referrals.honesty}</p>
            </div>
          </section>
        ) : (
          <>
            {/* step rail (§7 ten steps) */}
            <ol className="flex flex-wrap gap-1.5 mb-8 text-xs">
              {JT.steps.slice(0, 9).map((label, i) => (
                <li
                  key={label}
                  className={`px-2.5 py-1 rounded-full border ${
                    i === step ? 'bg-yellow-700 border-yellow-700 text-white' : 'bg-white border-stone-200 text-stone-500'
                  }`}
                >
                  {i + 1}. {label}
                </li>
              ))}
            </ol>

            {step === 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-semibold">{JT.mode.legend}</h2>
                {(Object.keys(JT.mode.cards) as WorkMode[]).map((m) => (
                  <Card
                    key={m}
                    data-testid={`mode-${m}`}
                    onClick={() => pickMode(m)}
                    className={`cursor-pointer transition-colors ${mode === m ? 'border-yellow-700 ring-1 ring-yellow-700' : 'hover:border-yellow-600'}`}
                  >
                    <CardContent className="p-5">
                      <p className="font-semibold text-lg">{JT.mode.cards[m].label}</p>
                      <p className="text-sm text-stone-500 mt-1">{JT.mode.cards[m].hint}</p>
                    </CardContent>
                  </Card>
                ))}
              </section>
            )}

            {step === 1 && (
              <section className="space-y-5">
                <h2 className="text-xl font-semibold">{JT.craft.legend}</h2>
                {mode === 'allied_trade' && (
                  <div>
                    <div className="flex flex-wrap gap-2">
                      {FAMILIES.map((f) => (
                        <button
                          key={f}
                          type="button"
                          className={chip(watch('craftFamily') === f)}
                          onClick={() => {
                            setValue('craftFamily', f);
                            setValue('craft', '');
                            scrollToForm();
                          }}
                        >
                          {LANG === 'ur' ? FAMILY_LABEL[f].ur : FAMILY_LABEL[f].en}
                        </button>
                      ))}
                    </div>
                    {watch('craftFamily') && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {familyCraftList.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            data-testid={`craft-${c.id}`}
                            className={chip(craftId === c.id)}
                            onClick={() => pickCraft(c.id)}
                          >
                            {LANG === 'ur' ? c.ur : c.en}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                {(mode === 'media_business' || mode === 'individual_crew') && (
                  <div className="flex flex-wrap gap-2">
                    {modeCraftList.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        data-testid={`craft-${c.id}`}
                        className={chip(craftId === c.id)}
                        onClick={() => pickCraft(c.id)}
                      >
                        {LANG === 'ur' ? c.ur : c.en}
                      </button>
                    ))}
                  </div>
                )}
                {!mode && localError(JT.errors.mode)}
                {craftId === 'other' && (
                  <div className="space-y-2">
                    <Label htmlFor="otherCraft">{JT.craft.otherPlaceholder}</Label>
                    <Input
                      id="otherCraft"
                      value={watch('otherCraft')}
                      onChange={(e) => setValue('otherCraft', e.target.value)}
                      placeholder={JT.craft.otherPlaceholder}
                    />
                  </div>
                )}
              </section>
            )}

            {step === 2 && (
              <section className="space-y-4">
                <h2 className="text-xl font-semibold">{JT.promise.heading}</h2>
                {mode === 'media_business' && (
                  (() => {
                    const branch =
                      craftId === 'post_production_house' ? 'post'
                        : craftId === 'equipment_rental' ? 'equipment'
                          : (craftId === 'production_dispatch_agency' || craftId === 'media_transport_logistics') ? 'dispatch'
                            : 'studioFilm';
                    const p = JT.promise.media_business[branch];
                    return (
                      <div className="bg-white border border-stone-200 rounded-lg p-5 space-y-3">
                        <p className="font-semibold text-lg">{p.headline}</p>
                        <p className="text-stone-600">{p.sentence}</p>
                        <ul className="list-disc pl-5 space-y-1 text-stone-600">
                          {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                        </ul>
                      </div>
                    );
                  })()
                )}
                {mode === 'individual_crew' && (
                  <div className="bg-white border border-stone-200 rounded-lg p-5 space-y-3">
                    <p className="font-semibold text-lg">{JT.promise.individual_crew.core.headline}</p>
                    <p className="text-stone-600">{JT.promise.individual_crew.core.sentence}</p>
                    <p className="text-sm text-yellow-800 bg-yellow-50 border border-yellow-200 rounded p-3">
                      {JT.promise.individual_crew.groups[group ?? 'generic']}
                    </p>
                  </div>
                )}
                {mode === 'allied_trade' && (
                  <p className="text-yellow-900 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    {JT.promise.allied_trade.banner}
                  </p>
                )}
                {!mode && localError(JT.errors.mode)}
              </section>
            )}

            {step === 3 && (
              <section className="space-y-5">
                <h2 className="text-xl font-semibold">{JT.essentials.heading}</h2>
                <div className="space-y-2">
                  <Label htmlFor="name">{JT.essentials.name.label}</Label>
                  <Input
                    id="name"
                    value={watch('name')}
                    onChange={(e) => setValue('name', e.target.value)}
                    placeholder={JT.essentials.name.placeholder}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{JT.essentials.city.label}</Label>
                  <Select value={watch('homeCity')} onValueChange={(v) => setValue('homeCity', v)}>
                    <SelectTrigger aria-label={JT.essentials.city.label} className="w-full"><SelectValue placeholder={JT.essentials.city.label} /></SelectTrigger>
                    <SelectContent>
                      {PAKISTAN_CITIES.map((c) => (
                        <SelectItem key={c} value={c}>{CITY_LABEL(c)}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">{JT.essentials.whatsapp.label}</Label>
                  <Input
                    id="phone"
                    type="tel"
                    dir="ltr"
                    value={watch('phone')}
                    onChange={(e) => setValue('phone', e.target.value)}
                    placeholder="03xx xxxxxxx"
                  />
                  <p className="text-sm text-stone-500">{JT.essentials.whatsapp.hint}</p>
                </div>
              </section>
            )}

            {step === 4 && (
              <section className="space-y-5">
                <h2 className="text-xl font-semibold">{JT.capacity.heading}</h2>
                <div className="space-y-2">
                  <Label>{JT.capacity.area.label}</Label>
                  <div className="flex flex-wrap gap-2">
                    {PAKISTAN_CITIES.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className={chip(watch('workCities').includes(c))}
                        onClick={() => toggleArrayValue('workCities', c)}
                      >
                        {CITY_LABEL(c)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>{JT.capacity.availability.label}</Label>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABILITY.map((a) => (
                      <button
                        key={a}
                        type="button"
                        className={chip(watch('availability').includes(a))}
                        onClick={() => toggleArrayValue('availability', a)}
                      >
                        {AVAIL_LABEL(a)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="years">{JT.capacity.years.label}</Label>
                    <Input
                      id="years"
                      value={watch('years')}
                      onChange={(e) => setValue('years', e.target.value)}
                      placeholder={JT.capacity.years.placeholder}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="links">{JT.capacity.links.label}</Label>
                    <Input
                      id="links"
                      dir="ltr"
                      value={watch('links')}
                      onChange={(e) => setValue('links', e.target.value)}
                      placeholder={JT.capacity.links.placeholder}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>{JT.capacity.unit.label}</Label>
                  <div className="flex flex-wrap gap-2">
                    {CHARGE_UNITS.map((u) => (
                      <button
                        key={u}
                        type="button"
                        className={chip(watch('chargeUnit') === u)}
                        onClick={() => setValue('chargeUnit', watch('chargeUnit') === u ? '' : u)}
                      >
                        {CHARGE_LABEL(u)}
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {step === 5 && (
              <section className="space-y-5">
                <h2 className="text-xl font-semibold">{JT.steps[5]}</h2>
                {mode === 'media_business' && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firmName">{JT.essentials.name.label}</Label>
                        <Input
                          id="firmName"
                          value={watch('firmName')}
                          onChange={(e) => setValue('firmName', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="crewSize">{JT.alliedQ.team.label}</Label>
                        <Input
                          id="crewSize"
                          value={watch('crewSize')}
                          onChange={(e) => setValue('crewSize', e.target.value)}
                          placeholder={JT.alliedQ.team.placeholder}
                        />
                      </div>
                    </div>
                    {craftId === 'post_production_house' && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="postWorkType">{JT.craftFields.post.workType.label}</Label>
                          <Input id="postWorkType" value={watch('postWorkType')} onChange={(e) => setValue('postWorkType', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="software">{JT.craftFields.post.software.label}</Label>
                          <Input id="software" value={watch('software')} onChange={(e) => setValue('software', e.target.value)} placeholder={JT.craftFields.post.software.placeholder} />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="workstation">{JT.craftFields.post.workstation.label}</Label>
                            <Input id="workstation" value={watch('workstation')} onChange={(e) => setValue('workstation', e.target.value)} />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="monthlyCapacity">{JT.craftFields.post.monthly.label}</Label>
                            <Input id="monthlyCapacity" value={watch('monthlyCapacity')} onChange={(e) => setValue('monthlyCapacity', e.target.value)} />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="turnaround">{JT.craftFields.post.turnaround.label}</Label>
                            <Input id="turnaround" value={watch('turnaround')} onChange={(e) => setValue('turnaround', e.target.value)} />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="reviewRounds">{JT.craftFields.post.rounds.label}</Label>
                            <Input id="reviewRounds" value={watch('reviewRounds')} onChange={(e) => setValue('reviewRounds', e.target.value)} />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fileTransfer">{JT.craftFields.post.transfer.label}</Label>
                          <Input id="fileTransfer" value={watch('fileTransfer')} onChange={(e) => setValue('fileTransfer', e.target.value)} placeholder={JT.craftFields.post.transfer.hint} />
                        </div>
                      </div>
                    )}
                    {(craftId === 'equipment_rental' || craftId === 'production_dispatch_agency' || craftId === 'media_transport_logistics') && (
                      <div className="space-y-2">
                        <Label htmlFor="craftNotes">{JT.notes.label}</Label>
                        <Textarea
                          id="craftNotes"
                          rows={3}
                          value={watch('craftNotes')}
                          onChange={(e) => setValue('craftNotes', e.target.value)}
                          placeholder={JT.notes.placeholder}
                        />
                      </div>
                    )}
                  </>
                )}
                {mode === 'individual_crew' && group === 'shoot' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="kit">{JT.craftFields.camera.kit.label}</Label>
                      <Input id="kit" value={watch('kit')} onChange={(e) => setValue('kit', e.target.value)} placeholder={JT.craftFields.camera.kit.placeholder} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="role">{JT.craftFields.camera.role.label}</Label>
                      <Input id="role" value={watch('role')} onChange={(e) => setValue('role', e.target.value)} placeholder={JT.craftFields.camera.role.hint} />
                    </div>
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        className="h-4 w-4"
                        checked={watch('womenOnlyCapable')}
                        onChange={(e) => setValue('womenOnlyCapable', e.target.checked)}
                      />
                      {JT.craftFields.camera.womenOnly}
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        className="h-4 w-4"
                        checked={watch('rawHandoffYes')}
                        onChange={(e) => setValue('rawHandoffYes', e.target.checked)}
                      />
                      {JT.craftFields.camera.rawHandoff}
                    </label>
                  </div>
                )}
                {mode === 'individual_crew' && group === 'post' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="postWorkType">{JT.craftFields.post.workType.label}</Label>
                      <Input id="postWorkType" value={watch('postWorkType')} onChange={(e) => setValue('postWorkType', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="software">{JT.craftFields.post.software.label}</Label>
                      <Input id="software" value={watch('software')} onChange={(e) => setValue('software', e.target.value)} placeholder={JT.craftFields.post.software.placeholder} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="workstation">{JT.craftFields.post.workstation.label}</Label>
                        <Input id="workstation" value={watch('workstation')} onChange={(e) => setValue('workstation', e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="monthlyCapacity">{JT.craftFields.post.monthly.label}</Label>
                        <Input id="monthlyCapacity" value={watch('monthlyCapacity')} onChange={(e) => setValue('monthlyCapacity', e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="turnaround">{JT.craftFields.post.turnaround.label}</Label>
                        <Input id="turnaround" value={watch('turnaround')} onChange={(e) => setValue('turnaround', e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reviewRounds">{JT.craftFields.post.rounds.label}</Label>
                        <Input id="reviewRounds" value={watch('reviewRounds')} onChange={(e) => setValue('reviewRounds', e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fileTransfer">{JT.craftFields.post.transfer.label}</Label>
                      <Input id="fileTransfer" value={watch('fileTransfer')} onChange={(e) => setValue('fileTransfer', e.target.value)} placeholder={JT.craftFields.post.transfer.hint} />
                    </div>
                  </div>
                )}
                {mode === 'individual_crew' && group === 'technical' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="kitOwnership">{JT.craftFields.technical.kit.label}</Label>
                      <Input id="kitOwnership" value={watch('kitOwnership')} onChange={(e) => setValue('kitOwnership', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="setupStrike">{JT.craftFields.technical.setup.label}</Label>
                      <Input id="setupStrike" value={watch('setupStrike')} onChange={(e) => setValue('setupStrike', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="overtimeRule">{JT.craftFields.technical.overtime.label}</Label>
                      <Input id="overtimeRule" value={watch('overtimeRule')} onChange={(e) => setValue('overtimeRule', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="powerNeeds">{JT.craftFields.technical.power.label}</Label>
                      <Input id="powerNeeds" value={watch('powerNeeds')} onChange={(e) => setValue('powerNeeds', e.target.value)} />
                    </div>
                  </div>
                )}
                {mode === 'individual_crew' && group === 'driver' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="vehicle">{JT.craftFields.driver.vehicle.label}</Label>
                      <Input id="vehicle" value={watch('vehicle')} onChange={(e) => setValue('vehicle', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="licenceStatus">{JT.craftFields.driver.licence.label}</Label>
                      <Input id="licenceStatus" value={watch('licenceStatus')} onChange={(e) => setValue('licenceStatus', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="outstationRoutes">{JT.craftFields.driver.routes.label}</Label>
                      <Input id="outstationRoutes" value={watch('outstationRoutes')} onChange={(e) => setValue('outstationRoutes', e.target.value)} />
                    </div>
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        className="h-4 w-4"
                        checked={watch('overnightYes')}
                        onChange={(e) => setValue('overnightYes', e.target.checked)}
                      />
                      {JT.craftFields.driver.overnight}
                    </label>
                    <div className="space-y-2">
                      <Label htmlFor="fuelTollNeeds">{JT.craftFields.driver.costs.label}</Label>
                      <Input id="fuelTollNeeds" value={watch('fuelTollNeeds')} onChange={(e) => setValue('fuelTollNeeds', e.target.value)} />
                    </div>
                  </div>
                )}
                {mode === 'individual_crew' && (group === 'dispatch' || group === 'generic') && (
                  <p className="text-sm text-yellow-800 bg-yellow-50 border border-yellow-200 rounded p-3">
                    {JT.promise.individual_crew.groups[group]}
                  </p>
                )}
                {mode === 'allied_trade' && (
                  <div className="space-y-4">
                    {craftId && JT.prompts[craftId as keyof typeof JT.prompts] && (
                      <p className="text-sm text-yellow-800 bg-yellow-50 border border-yellow-200 rounded p-3">
                        {JT.prompts[craftId as keyof typeof JT.prompts]}
                      </p>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="teamSize">{JT.alliedQ.team.label}</Label>
                        <Input id="teamSize" value={watch('teamSize')} onChange={(e) => setValue('teamSize', e.target.value)} placeholder={JT.alliedQ.team.placeholder} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="jobSize">{JT.alliedQ.jobSize.label}</Label>
                        <Input id="jobSize" value={watch('jobSize')} onChange={(e) => setValue('jobSize', e.target.value)} placeholder={JT.alliedQ.jobSize.placeholder} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signOff">{JT.alliedQ.complete.label}</Label>
                        <Input id="signOff" value={watch('signOff')} onChange={(e) => setValue('signOff', e.target.value)} placeholder={JT.alliedQ.complete.placeholder} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="settlementNeed">{JT.alliedQ.deskSettle.label}</Label>
                        <Input id="settlementNeed" value={watch('settlementNeed')} onChange={(e) => setValue('settlementNeed', e.target.value)} placeholder={JT.alliedQ.deskSettle.placeholder} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="craftNotes">{JT.notes.label}</Label>
                      <Textarea
                        id="craftNotes"
                        rows={3}
                        value={watch('craftNotes')}
                        onChange={(e) => setValue('craftNotes', e.target.value)}
                        placeholder={JT.notes.placeholder}
                      />
                    </div>
                  </div>
                )}
                {!mode && localError(JT.errors.mode)}
              </section>
            )}

            {step === 6 && (
              <section className="space-y-5">
                <h2 className="text-xl font-semibold">{JT.money.heading}</h2>
                <div className="space-y-2">
                  <Label htmlFor="stuckMoney">{JT.money.stuck}</Label>
                  <Input
                    id="stuckMoney"
                    inputMode="numeric"
                    value={watch('stuckMoney')}
                    onChange={(e) => setValue('stuckMoney', e.target.value)}
                    placeholder="0 / 10"
                  />
                </div>
                <div className="space-y-2">
                  <Label>{JT.money.prework}</Label>
                  <div className="flex flex-wrap gap-2">
                    {PREWORK_COSTS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        className={chip(watch('preWorkCosts').includes(p))}
                        onClick={() => toggleArrayValue('preWorkCosts', p)}
                      >
                        {PREWORK_LABEL(p)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>{JT.money.advance}</Label>
                  <div className="flex flex-wrap gap-2">
                    {ADVANCE_TIMING.map((a) => (
                      <button
                        key={a}
                        type="button"
                        className={chip(watch('advanceTiming').includes(a))}
                        onClick={() => toggleArrayValue('advanceTiming', a)}
                      >
                        {ADVANCE_LABEL(a)}
                      </button>
                    ))}
                  </div>
                  {watch('advanceTiming').includes('Other') && (
                    <div className="space-y-2 pt-1">
                      <Label htmlFor="advanceCustom">{JT.money.advanceCustom}</Label>
                      <Input
                        id="advanceCustom"
                        value={watch('advanceTiming').filter((v) => !ADVANCE_TIMING.includes(v)).join('')}
                        onChange={(e) => {
                          const kept = watch('advanceTiming').filter((v) => ADVANCE_TIMING.includes(v));
                          setValue('advanceTiming', e.target.value.trim() ? [...kept, e.target.value.trim()] : kept);
                        }}
                      />
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>{JT.money.problem}</Label>
                  <p className="text-sm text-stone-500">{JT.money.problemLow}</p>
                  <div className="flex flex-wrap gap-2">
                    {TOP_PROBLEMS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        className={chip(watch('topProblem').includes(p))}
                        onClick={() => toggleArrayValue('topProblem', p)}
                      >
                        {PROBLEM_LABEL(p)}
                      </button>
                    ))}
                  </div>
                  {watch('topProblem').includes('Other') && (
                    <div className="space-y-2 pt-1">
                      <Label htmlFor="problemCustom">{JT.money.problemCustom}</Label>
                      <Input
                        id="problemCustom"
                        value={watch('topProblem').filter((v) => !TOP_PROBLEMS.includes(v)).join('')}
                        onChange={(e) => {
                          const kept = watch('topProblem').filter((v) => TOP_PROBLEMS.includes(v));
                          setValue('topProblem', e.target.value.trim() ? [...kept, e.target.value.trim()] : kept);
                        }}
                      />
                    </div>
                  )}
                </div>
              </section>
            )}

            {step === 7 && (
              <section className="space-y-4">
                <h2 className="text-xl font-semibold">{JT.steps[7]}</h2>
                <div className="space-y-2">
                  <Label htmlFor="referrals">{JT.referrals.label}</Label>
                  <Textarea
                    id="referrals"
                    rows={3}
                    value={watch('referrals')}
                    onChange={(e) => setValue('referrals', e.target.value)}
                    placeholder={JT.referrals.placeholder}
                  />
                  <p className="text-sm text-stone-500">{JT.referrals.honesty}</p>
                </div>
                {referredBy && (
                  <p className="text-sm text-stone-500">
                    {LANG === 'ur' ? `تعارف: ${referredBy}` : `Introduced by: ${referredBy}`}
                  </p>
                )}
              </section>
            )}

            {step === 8 && (
              <section className="space-y-5">
                <h2 className="text-xl font-semibold">{JT.review.heading}</h2>
                {(() => {
                  const v = getValues();
                  const c = craftById(v.craft);
                  const craftLine = c
                    ? (LANG === 'ur' ? c.ur : c.en)
                    : (v.craft === 'other' ? v.otherCraft : JT.craft.notSure);
                  const groups: { step: Step; lines: string[] }[] = [
                    { step: 0, lines: [stepValue(JT.steps[0], v.workMode ? JT.mode.cards[v.workMode].label : '')] },
                    { step: 1, lines: [stepValue(JT.steps[1], craftLine)] },
                    {
                      step: 3,
                      lines: [
                        stepValue(JT.essentials.name.label, v.name),
                        stepValue(JT.essentials.city.label, v.homeCity && CITY_LABEL(v.homeCity)),
                        stepValue(JT.essentials.whatsapp.label, v.phone),
                      ],
                    },
                    {
                      step: 4,
                      lines: [
                        stepValue(JT.capacity.area.label, v.workCities.map(CITY_LABEL)),
                        stepValue(JT.capacity.availability.label, v.availability.map(AVAIL_LABEL)),
                        stepValue(JT.capacity.years.label, v.years),
                        stepValue(JT.capacity.unit.label, v.chargeUnit && CHARGE_LABEL(v.chargeUnit)),
                        stepValue(JT.capacity.links.label, v.links),
                      ],
                    },
                    {
                      step: 6,
                      lines: [
                        stepValue(JT.money.stuck, v.stuckMoney),
                        stepValue(JT.money.prework, v.preWorkCosts.map(PREWORK_LABEL)),
                        stepValue(JT.money.advance, v.advanceTiming.map(ADVANCE_LABEL)),
                        stepValue(JT.money.problem, v.topProblem.map(PROBLEM_LABEL)),
                      ],
                    },
                    { step: 7, lines: [stepValue(JT.referrals.label, v.referrals)] },
                  ];
                  if (mode === 'media_business') {
                    groups.splice(2, 0, {
                      step: 5,
                      lines: [
                        stepValue(JT.essentials.name.label, v.firmName),
                        stepValue(JT.alliedQ.team.label, v.crewSize),
                        ...(v.craft === 'post_production_house'
                          ? [
                              stepValue(JT.craftFields.post.workType.label, v.postWorkType),
                              stepValue(JT.craftFields.post.software.label, v.software),
                              stepValue(JT.craftFields.post.workstation.label, v.workstation),
                              stepValue(JT.craftFields.post.monthly.label, v.monthlyCapacity),
                              stepValue(JT.craftFields.post.turnaround.label, v.turnaround),
                              stepValue(JT.craftFields.post.rounds.label, v.reviewRounds),
                              stepValue(JT.craftFields.post.transfer.label, v.fileTransfer),
                            ]
                          : [stepValue(JT.notes.label, v.craftNotes)]),
                      ],
                    });
                  }
                  if (mode === 'individual_crew') {
                    const lines =
                      group === 'shoot'
                        ? [
                            stepValue(JT.craftFields.camera.kit.label, v.kit),
                            stepValue(JT.craftFields.camera.role.label, v.role),
                            stepValue(JT.craftFields.camera.womenOnly, v.womenOnlyCapable),
                            stepValue(JT.craftFields.camera.rawHandoff, v.rawHandoffYes),
                          ]
                        : group === 'post'
                          ? [
                              stepValue(JT.craftFields.post.workType.label, v.postWorkType),
                              stepValue(JT.craftFields.post.software.label, v.software),
                              stepValue(JT.craftFields.post.workstation.label, v.workstation),
                              stepValue(JT.craftFields.post.monthly.label, v.monthlyCapacity),
                              stepValue(JT.craftFields.post.turnaround.label, v.turnaround),
                              stepValue(JT.craftFields.post.rounds.label, v.reviewRounds),
                              stepValue(JT.craftFields.post.transfer.label, v.fileTransfer),
                            ]
                          : group === 'technical'
                            ? [
                                stepValue(JT.craftFields.technical.kit.label, v.kitOwnership),
                                stepValue(JT.craftFields.technical.setup.label, v.setupStrike),
                                stepValue(JT.craftFields.technical.overtime.label, v.overtimeRule),
                                stepValue(JT.craftFields.technical.power.label, v.powerNeeds),
                              ]
                            : group === 'driver'
                              ? [
                                  stepValue(JT.craftFields.driver.vehicle.label, v.vehicle),
                                  stepValue(JT.craftFields.driver.licence.label, v.licenceStatus),
                                  stepValue(JT.craftFields.driver.routes.label, v.outstationRoutes),
                                  stepValue(JT.craftFields.driver.overnight, v.overnightYes),
                                  stepValue(JT.craftFields.driver.costs.label, v.fuelTollNeeds),
                                ]
                              : [];
                    groups.splice(2, 0, { step: 5, lines });
                  }
                  if (mode === 'allied_trade') {
                    groups.splice(2, 0, {
                      step: 5,
                      lines: [
                        stepValue(JT.alliedQ.team.label, v.teamSize),
                        stepValue(JT.alliedQ.jobSize.label, v.jobSize),
                        stepValue(JT.alliedQ.complete.label, v.signOff),
                        stepValue(JT.alliedQ.deskSettle.label, v.settlementNeed),
                        stepValue(JT.notes.label, v.craftNotes),
                      ],
                    });
                  }
                  return groups.map(({ step: s, lines }) => (
                    <div key={s} className="bg-white border border-stone-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold">{s + 1}. {JT.steps[s]}</p>
                        <Button variant="ghost" size="sm" onClick={() => go(s)}>{JT.review.edit}</Button>
                      </div>
                      <ul className="space-y-1 text-sm text-stone-600">
                        {lines.filter(Boolean).map((line) => <li key={line}>{line}</li>)}
                      </ul>
                    </div>
                  ));
                })()}
              </section>
            )}

            {/* navigation — Back preserves answers; no default path; WhatsApp opens only on Send */}
            <div className="flex items-center justify-between gap-3 mt-10">
              <Button
                variant="outline"
                disabled={step === 0}
                onClick={() => go((step - 1) as Step)}
              >
                <ArrowLeft size={16} />
                {JT.mode.back}
              </Button>
              {localError(formError ?? undefined)}
              {step < 8 && (
                <Button onClick={() => go((step + 1) as Step)}>
                  {JT.mode.next}
                  <ArrowRight size={16} />
                </Button>
              )}
              {step === 8 && (
                <Button
                  size="lg"
                  onClick={submit}
                  data-testid="join-submit"
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <MessageCircle size={18} />
                  {mode === 'allied_trade' ? JT.review.submitPreregistration : JT.review.submitAccreditation}
                </Button>
              )}
            </div>
          </>
        )}
      </main>

      <SiteFooter />
    </div>
  );
};

// TN-002 HARVEST NOTE: JoinGuild is a thin UI over the unified talent gateway
// (src/lib/talent/gateway.ts, §A1.1) — exactly ONE intake path exists; craft
// resolution and the desk brief live in the gateway, and B8 probes are
// refused at the strict schema.
export default JoinGuild;
