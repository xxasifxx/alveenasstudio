import React, { useMemo, useRef, useState } from 'react';
import {
  useFieldArray,
  useForm,
  useFormState,
  useWatch,
  type Control,
  type UseFormRegister,
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Camera,
  Heart,
  MessageCircle,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
  type LucideIcon,
} from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import {
  matchSchema,
  NETWORK_SAFE_OCCASIONS,
  OCCASION_SKELETONS,
  isNetworkSafeOccasion,
  networkSafeOccasionLabel,
  type MatchFormValues,
  type NetworkSafeOccasion,
} from '@/lib/matcherSchema';
import {
  detectEiTriggers,
  shouldOpenStage2,
  todayIso,
  TRIGGER_PANELS,
  TONE_PROFILES,
  TONE_PROFILE_BY_ID,
  type DecisionMakerId,
  type EiDayRef,
  type EiTriggerId,
  type EiTriggerInput,
} from '@/lib/eiTriggers';
import {
  buildMatchBrief,
  buildWhatsAppHref,
  toDayTable,
  WHATSAPP_DISPLAY,
} from '@/lib/whatsapp';
import { bookingFeeDisplay, BOOKING_FEE_MATRIX, SLA_RESPONSE_WINDOW_HOURS } from '@/config/deskConfig';
import { NETWORK_CITIES, getSupplierBySlug } from '@/data/suppliers';
import { getCityFloor } from '@/lib/cityFloors';
import { routeBooking } from '@/lib/matcherRouting';

const TRIGGER_ICONS: Record<EiTriggerId, LucideIcon> = {
  vendor_trauma_callback: ShieldCheck,
  women_only_reassurance: Heart,
  decision_maker_tone: Users,
  imminent_date_urgency: CalendarClock,
};

/* ------------------------------------------------------------------ */
/* Day-row editor — date + label + portions (the §3.1 day table,       */
/* editable from Stage 1). Extracted as its own component so the       */
/* nested useFieldArray keeps the hooks order stable when day rows     */
/* are added or removed.                                               */
/* ------------------------------------------------------------------ */

interface DayRowEditorProps {
  control: Control<MatchFormValues>;
  register: UseFormRegister<MatchFormValues>;
  dayIndex: number;
  onRemove: () => void;
  canRemove: boolean;
}

const DayRowEditor: React.FC<DayRowEditorProps> = ({
  control,
  register,
  dayIndex,
  onRemove,
  canRemove,
}) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `days.${dayIndex}.portions`,
  });
  const { errors } = useFormState({ control });
  const dayErr = errors.days?.[dayIndex] as
    | { date?: { message?: string }; portions?: { message?: string } }
    | undefined;

  return (
    <div className="rounded-lg border border-stone-200 bg-[#faf9f7] p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-end gap-3">
        <div className="space-y-1 sm:w-44">
          <Label htmlFor={`day-date-${dayIndex}`}>Date</Label>
          <Input
            id={`day-date-${dayIndex}`}
            type="date"
            {...register(`days.${dayIndex}.date`)}
            className="h-11 border-stone-300 focus:border-yellow-700 focus:ring-yellow-700"
          />
          {dayErr?.date?.message && <p className="text-sm text-red-700">{dayErr.date.message}</p>}
        </div>
        <div className="space-y-1 flex-1">
          <Label htmlFor={`day-label-${dayIndex}`}>Day name (optional)</Label>
          <Input
            id={`day-label-${dayIndex}`}
            placeholder="e.g. Mehndi"
            {...register(`days.${dayIndex}.label`)}
            className="h-11 border-stone-300 focus:border-yellow-700 focus:ring-yellow-700"
          />
        </div>
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-red-700 h-11"
          >
            <Trash2 className="h-4 w-4" /> Remove day
          </button>
        )}
      </div>

      <div className="space-y-2">
        <Label>Portions of the day</Label>
        <p className="text-xs text-stone-500">
          e.g. the ladies&rsquo; mehndi, the couple&rsquo;s portraits, the reception entrance.
        </p>
        {fields.length === 0 && (
          <p className="text-sm text-stone-400">No portions yet — add one below.</p>
        )}
        {fields.map((field, pIndex) => (
          <div
            key={field.id}
            className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-md border border-stone-200 bg-white p-3"
          >
            <Input
              {...register(`days.${dayIndex}.portions.${pIndex}.label` as const)}
              placeholder={`Portion ${pIndex + 1} — name it`}
              className="h-10 flex-1 border-stone-300 focus:border-yellow-700 focus:ring-yellow-700"
            />
            <label className="flex items-center gap-2 text-sm text-stone-700 whitespace-nowrap cursor-pointer">
              <input
                type="checkbox"
                {...register(`days.${dayIndex}.portions.${pIndex}.womenOnlyDesired` as const)}
                className="h-4 w-4 accent-yellow-700"
              />
              Women-only
            </label>
            <button
              type="button"
              onClick={() => remove(pIndex)}
              className="text-stone-400 hover:text-red-700"
              aria-label="Remove portion"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => append({ label: '' })}
          className="inline-flex items-center gap-1 text-sm font-medium text-yellow-800 hover:text-yellow-900"
        >
          <Plus className="h-4 w-4" /> Add portion
        </button>
        {dayErr?.portions?.message && (
          <p className="text-sm text-red-700">{dayErr.portions.message}</p>
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* The matcher — two stages (§4.1)                                     */
/* ------------------------------------------------------------------ */

const Match: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [stage2Open, setStage2Open] = useState(false);
  const [decisionMaker, setDecisionMaker] = useState<DecisionMakerId | ''>('');
  const [result, setResult] = useState<{
    brief: string;
    href: string;
    city: string;
    occasion: NetworkSafeOccasion;
    womenOnlyDesired: boolean;
  } | null>(null);

  const cityParam = searchParams.get('city') ?? '';

  // Viewport anchors — newly revealed content is scrolled INTO view,
  // never yanked to the top of the page.
  const stage2Ref = useRef<HTMLDivElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);
  const scrollRefIntoView = (ref: React.MutableRefObject<HTMLDivElement | null>) => {
    window.setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  };

  const supplierParam = searchParams.get('supplier') ?? '';
  const requestedSupplier = useMemo(
    () => (supplierParam ? getSupplierBySlug(supplierParam) : undefined),
    [supplierParam],
  );

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    control,
    formState: { errors },
  } = useForm<MatchFormValues>({
    resolver: zodResolver(matchSchema),
    defaultValues: {
      occasion: '' as unknown as MatchFormValues['occasion'],
      otherOccasion: '',
      city: NETWORK_CITIES.includes(cityParam) ? cityParam : '',
      days: [{ date: '', label: '', portions: [] }],
      contextBrief: '',
      adjacentFamilyEvents: '',
    },
  });

  const {
    fields: dayFields,
    append: appendDay,
    remove: removeDay,
    replace: replaceDays,
  } = useFieldArray({ control, name: 'days' });

  /* ---------------- state & derived ---------------- */

  // §4.1: the gate stays closed until the family asks to continue.

  // Live detection — once Stage 2 is open, typing re-feeds the triggers (§4.1).
  const watched = useWatch({ control }) as Partial<MatchFormValues> | undefined;
  const otherOccasionOpen = watched?.occasion === 'OTHER';

  /** Occasion in the family's own words (only when the code is OTHER). */
  const familyWording = (
    occ: string | undefined,
    other?: string,
  ): string | undefined =>
    occ === 'OTHER' ? other?.trim() || 'something else' : undefined;

  const buildEiInput = (v: Partial<MatchFormValues>): EiTriggerInput => ({
    occasionWording: familyWording(v.occasion as string | undefined, v.otherOccasion),
    days: (v.days ?? []) as EiDayRef[],
    contextBrief: v.contextBrief,
    adjacentFamilyEvents: v.adjacentFamilyEvents,
    todayIso: todayIso(),
  });

  const liveTriggerIds: EiTriggerId[] =
    !stage2Open || result || !watched
      ? []
      : detectEiTriggers(buildEiInput(watched));

  /* ---------------- handlers ---------------- */

  /** Skeleton day rows, seeded only while the family hasn't customized days. */
  const daysArePristine = (): boolean => {
    const v = getValues();
    return v.days.every(
      (d) => !d.date && !d.label?.trim() && (d.portions ?? []).length === 0,
    );
  };

  const handleOccasionChange = (code: string) => {
    if (!code || !isNetworkSafeOccasion(code)) return;
    if (!daysArePristine()) return;
    replaceDays(
      OCCASION_SKELETONS[code].map((label) => ({ date: '', label, portions: [] })),
    );
  };

  /** Compile the day-table brief and hand it to the desk (MATCH-011). */
  const submitBrief = (v: MatchFormValues) => {
    const dm = decisionMaker ? TONE_PROFILE_BY_ID[decisionMaker] : undefined;
    const dmLine = dm ? `Decision sits with: ${dm.label}. ${dm.deskNote}` : '';
    const contextBrief =
      [v.contextBrief?.trim(), dmLine].filter(Boolean).join('\n') || undefined;

    const table = toDayTable({
      occasion: v.occasion,
      occasionWording: familyWording(v.occasion, v.otherOccasion),
      city: v.city,
      // tsconfig strictNullChecks:false makes zod mark every inferred property
      // optional — re-map explicitly so date/label/portions arrive as present
      // keys matching MatcherIntake (values are zod-validated before this runs).
      days: v.days.map((d) => ({
        date: d.date,
        label: d.label,
        portions: (d.portions ?? []).map((p) => ({
          label: p.label,
          womenOnlyDesired: p.womenOnlyDesired,
        })),
      })),
      contextBrief,
      adjacentFamilyEvents: v.adjacentFamilyEvents?.trim() || undefined,
    });
    const brief = buildMatchBrief({
      table,
      requestedSupplier: requestedSupplier?.name,
    });

    setResult({
      brief,
      href: buildWhatsAppHref(brief),
      city: v.city,
      occasion: v.occasion,
      womenOnlyDesired: v.days.some((d) =>
        (d.portions ?? []).some((p) => p.womenOnlyDesired === true),
      ),
    });
    scrollRefIntoView(resultRef);
  };

  /**
   * Stage-1 continue (§4.1): validate the three concern groups, then open
   * Stage 2 ONLY on one of the four EI triggers; otherwise compile directly —
   * a thin brief is a valid brief (§3.1).
   */
  const onContinue = async () => {
    const ok = await trigger(['occasion', 'otherOccasion', 'city', 'days']);
    if (!ok) return;
    const ids = detectEiTriggers(buildEiInput(getValues()));
    if (shouldOpenStage2(ids)) {
      setStage2Open(true);
      scrollRefIntoView(stage2Ref);
      return;
    }
    submitBrief(getValues());
  };

  /** Form submit honours the same gate when Enter-key skips the button. */
  const onFormSubmit = (v: MatchFormValues) => {
    if (!stage2Open) {
      const ids = detectEiTriggers(buildEiInput(v));
      if (shouldOpenStage2(ids)) {
        setStage2Open(true);
        scrollRefIntoView(stage2Ref);
        return;
      }
    }
    submitBrief(v);
  };

  /* ---------------- result-panel extras (desk config, never hardcoded) --- */

  const slaCopy = `within ${SLA_RESPONSE_WINDOW_HOURS} hours during business hours`;
  const feePercent = BOOKING_FEE_MATRIX[0]?.percent ?? null;
  const floor = result ? getCityFloor(result.city) : null;
  const routing = result
    ? routeBooking({ city: result.city, womenOnlyDesired: result.womenOnlyDesired })
    : null;

  const SELECT_CLASS =
    'h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm text-stone-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-700/30 focus:border-yellow-700';

  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-900">
      <SEO
        title="Find your photographer | Photo Studio Network"
        description={`Tell the desk your occasion, city and days. A human reads every request — first reply ${slaCopy}. Deposit held until you accept the work.`}
        canonical="/match"
        keywords="book photographer Pakistan, wedding photographer matcher, ladies only photographer, photography network Pakistan"
        breadcrumbs={[{ name: 'Find your photographer', path: '/match' }]}
      />

      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* header */}
        <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">Booking request</p>
        <h1 className="font-playfair text-3xl md:text-4xl mb-4">
          Tell the desk about your occasion.
        </h1>
        <p className="text-stone-600 mb-6">
          Three things to start — what the occasion is, which city, and which days.
          A human reads every request.
        </p>

        {/* requested-supplier passthrough (§4.1: a request, never a probe) */}
        {requestedSupplier && (
          <div className="mb-6 flex items-start gap-2 rounded-lg border border-yellow-200 bg-yellow-50/60 px-4 py-3 text-sm text-stone-700">
            <Camera className="h-4 w-4 text-yellow-800 mt-0.5 shrink-0" />
            <span>
              Requested photographer: <strong>{requestedSupplier.name}</strong> — the
              desk confirms availability first.
            </span>
          </div>
        )}

        {/* stage indicator */}
        {!result && (
          <ol className="flex flex-col sm:flex-row gap-3 mb-8 text-sm">
            <li
              className={`flex-1 rounded-lg border px-4 py-3 ${
                stage2Open
                  ? 'border-stone-200 bg-white text-stone-500'
                  : 'border-yellow-700 bg-yellow-50 text-yellow-900 font-medium'
              }`}
            >
              1 · The essentials — occasion, city, days
            </li>
            <li
              className={`flex-1 rounded-lg border px-4 py-3 ${
                stage2Open
                  ? 'border-yellow-700 bg-yellow-50 text-yellow-900 font-medium'
                  : 'border-stone-200 bg-white text-stone-500'
              }`}
            >
              2 · Context &amp; preferences — opens when it helps
            </li>
          </ol>
        )}

        {result ? (
          /* ---------------- result panel ---------------- */
          <Card
            ref={resultRef}
            className="bg-white border-green-200 shadow-sm scroll-mt-6"
          >
            <CardContent className="p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-3">
                <BadgeCheck className="h-6 w-6 text-green-700 mt-0.5 shrink-0" />
                <div>
                  <h2 className="font-playfair text-2xl mb-1">Your brief is ready.</h2>
                  <p className="text-sm text-stone-600">
                    Send it on WhatsApp ({WHATSAPP_DISPLAY}) — a human reads it and
                    replies {slaCopy}.
                  </p>
                </div>
              </div>

              <pre className="whitespace-pre-wrap rounded-lg bg-[#faf9f7] border border-stone-200 p-4 text-sm text-stone-800 font-sans">
                {result.brief}
              </pre>

              <div className="rounded-lg border border-yellow-200 bg-yellow-50/60 p-4 flex gap-3">
                <ShieldCheck className="h-5 w-5 text-yellow-800 shrink-0 mt-0.5" />
                <p className="text-sm text-stone-700">
                  Your deposit is held by the network — released only as the work is
                  delivered and you accept it.
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-md border border-stone-200 p-3">
                  <dt className="text-xs uppercase tracking-wide text-stone-500 mb-1">First reply</dt>
                  <dd className="text-stone-700">{slaCopy}.</dd>
                </div>
                <div className="rounded-md border border-stone-200 p-3">
                  <dt className="text-xs uppercase tracking-wide text-stone-500 mb-1">Booking fee</dt>
                  <dd className="text-stone-700">{bookingFeeDisplay(feePercent)}</dd>
                </div>
                <div className="rounded-md border border-stone-200 p-3">
                  <dt className="text-xs uppercase tracking-wide text-stone-500 mb-1">Rates</dt>
                  <dd className="text-stone-700">
                    {floor
                      ? `From PKR ${floor.fromRatePKR.toLocaleString()} — the bare minimum; any actual quote will be higher.`
                      : 'Rates are quoted by the desk directly — never estimated here.'}
                  </dd>
                </div>
                <div className="rounded-md border border-stone-200 p-3">
                  <dt className="text-xs uppercase tracking-wide text-stone-500 mb-1">Your city</dt>
                  <dd className="text-stone-700">
                    {routing &&
                      (routing.underfloor.kind === 'DESK_HANDOFF'
                        ? `${result.city} isn't on our own roster yet — the desk confirms arrangements there personally.`
                        : `Backed by ${routing.underfloor.set.name}.`)}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={result.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-[#25D366] hover:bg-[#1eb855] text-white font-medium"
                >
                  <MessageCircle className="h-5 w-5" /> Send on WhatsApp
                </a>
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 border-stone-300"
                  onClick={() => setResult(null)}
                >
                  Edit details
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          /* ---------------- the form ---------------- */
          <form onSubmit={handleSubmit(onFormSubmit)} noValidate className="space-y-6">
            {/* ---------- Stage 1 — exactly three concern groups (MATCH-005) ---------- */}
            <Card className="bg-white border-stone-200 shadow-sm">
              <CardContent className="p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center h-8 w-8 rounded-full bg-yellow-50 border border-yellow-200 text-sm font-medium text-yellow-800">
                    1
                  </span>
                  <div>
                    <h2 className="font-playfair text-xl">The essentials</h2>
                    <p className="text-xs text-stone-500">
                      Occasion · city · days. That&rsquo;s all we ask to start.
                    </p>
                  </div>
                </div>

                {/* 1 — occasion (network-safe subset only, B4/G6) */}
                <div className="space-y-1">
                  <Label htmlFor="occasion">What is the occasion?</Label>
                  <select
                    id="occasion"
                    className={SELECT_CLASS}
                    {...register('occasion', {
                      onChange: (e) => handleOccasionChange(e.target.value),
                    })}
                  >
                    <option value="">Choose one…</option>
                    {NETWORK_SAFE_OCCASIONS.map((o) => (
                      <option key={o.code} value={o.code}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  {errors.occasion?.message && (
                    <p className="text-sm text-red-700">{errors.occasion.message}</p>
                  )}
                </div>

                {otherOccasionOpen && (
                  <div className="space-y-1">
                    <Label htmlFor="otherOccasion">In a few words — what is it?</Label>
                    <Input
                      id="otherOccasion"
                      placeholder="e.g. Aqeeqah for our son"
                      {...register('otherOccasion')}
                      className="h-11 border-stone-300 focus:border-yellow-700 focus:ring-yellow-700"
                    />
                    {errors.otherOccasion?.message && (
                      <p className="text-sm text-red-700">{errors.otherOccasion.message}</p>
                    )}
                  </div>
                )}

                {/* 2 — city */}
                <div className="space-y-1">
                  <Label htmlFor="city">Which city?</Label>
                  <select id="city" className={SELECT_CLASS} {...register('city')}>
                    <option value="">Choose your city…</option>
                    {NETWORK_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {errors.city?.message && (
                    <p className="text-sm text-red-700">{errors.city.message}</p>
                  )}
                  <p className="text-xs text-stone-500">
                    Not listed? Choose the nearest city — the desk confirms what&rsquo;s
                    possible personally.
                  </p>
                </div>

                {/* 3 — the days (editable day-table, §3.1) */}
                <div className="space-y-3">
                  <Label>The days</Label>
                  <p className="text-xs text-stone-500">
                    Add each day of the occasion — approximate dates are fine. On each
                    day you can name the portions (e.g. the ladies&rsquo; mehndi) and mark
                    any portion women-only.
                  </p>
                  {dayFields.map((field, dayIndex) => (
                    <DayRowEditor
                      key={field.id}
                      control={control}
                      register={register}
                      dayIndex={dayIndex}
                      onRemove={() => removeDay(dayIndex)}
                      canRemove={dayFields.length > 1}
                    />
                  ))}
                  {(errors.days as { root?: { message?: string } } | undefined)?.root
                    ?.message && (
                    <p className="text-sm text-red-700">
                      {(errors.days as { root?: { message?: string } }).root?.message}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => appendDay({ date: '', label: '', portions: [] })}
                    className="inline-flex items-center gap-1 text-sm font-medium text-yellow-800 hover:text-yellow-900"
                  >
                    <Plus className="h-4 w-4" /> Add day
                  </button>
                </div>

                {!stage2Open && (
                  <div className="space-y-2">
                    <Button
                      type="button"
                      onClick={onContinue}
                      className="h-12 w-full sm:w-auto bg-yellow-700 hover:bg-yellow-800 text-white"
                    >
                      Continue <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <p className="text-xs text-stone-500">
                      If nothing needs a closer look, your brief is ready right away — a
                      short brief is a valid brief.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* ---------- Stage 2 — opens ONLY on the four EI triggers (MATCH-006) ---------- */}
            {stage2Open && (
              <Card
                ref={stage2Ref}
                className="bg-white border-yellow-200 shadow-sm scroll-mt-6"
              >
                <CardContent className="p-6 sm:p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center h-8 w-8 rounded-full bg-yellow-50 border border-yellow-200 text-sm font-medium text-yellow-800">
                      2
                    </span>
                    <div>
                      <h2 className="font-playfair text-xl">Context &amp; preferences</h2>
                      <p className="text-xs text-stone-500">
                        This opened because of what you&rsquo;ve told us so far. Answer
                        what feels right — skip the rest.
                      </p>
                    </div>
                  </div>

                  {liveTriggerIds.map((id) => {
                    const Icon = TRIGGER_ICONS[id];
                    const panel = TRIGGER_PANELS[id];
                    return (
                      <div
                        key={id}
                        className="rounded-lg border border-yellow-200 bg-yellow-50/50 p-4 space-y-1"
                      >
                        <h3 className="font-medium text-yellow-900 flex items-center gap-2">
                          <Icon className="h-4 w-4" /> {panel.title}
                        </h3>
                        <p className="text-sm text-stone-700">{panel.body}</p>
                      </div>
                    );
                  })}

                  <div className="space-y-2">
                    <Label htmlFor="decisionMaker">Who is this decision sitting with?</Label>
                    <select
                      id="decisionMaker"
                      className={SELECT_CLASS}
                      value={decisionMaker}
                      onChange={(e) =>
                        setDecisionMaker(e.target.value as DecisionMakerId | '')
                      }
                    >
                      <option value="">Choose, or leave blank…</option>
                      {TONE_PROFILES.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                    {decisionMaker && (
                      <div className="rounded-lg border border-stone-200 bg-[#faf9f7] p-4 text-sm space-y-2">
                        <p className="text-stone-700">
                          {TONE_PROFILE_BY_ID[decisionMaker].stage2Line}
                        </p>
                        <p className="text-xs text-stone-500">
                          {TONE_PROFILE_BY_ID[decisionMaker].respectLine}
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-stone-600">
                    You can name the portions of each day directly on the day rows above —
                    and mark any portion women-only.
                  </p>

                  <div className="space-y-1">
                    <Label htmlFor="contextBrief">
                      Anything else the desk should know? (optional)
                    </Label>
                    <Textarea
                      id="contextBrief"
                      rows={5}
                      placeholder="In your own words — anything at all."
                      {...register('contextBrief')}
                      className="border-stone-300 focus:border-yellow-700 focus:ring-yellow-700"
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="adjacentFamilyEvents">
                      Any other family occasions around the same time? (optional)
                    </Label>
                    <Input
                      id="adjacentFamilyEvents"
                      placeholder="e.g. A cousin's walima two days before"
                      {...register('adjacentFamilyEvents')}
                      className="h-11 border-stone-300 focus:border-yellow-700 focus:ring-yellow-700"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="h-12 border-stone-300"
                      onClick={() => setStage2Open(false)}
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" /> Back
                    </Button>
                    <Button
                      type="submit"
                      className="h-12 bg-yellow-700 hover:bg-yellow-800 text-white"
                    >
                      Compile my brief <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </form>
        )}

        {/* trust strip (E4) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-stone-600">
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-yellow-700 shrink-0" /> Verified suppliers
            only.
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-yellow-700 shrink-0" /> Deposit held until
            you accept the work.
          </div>
          <div className="flex items-center gap-2">
            <CalendarClock className="h-5 w-5 text-yellow-700 shrink-0" /> {`First reply ${slaCopy}.`}
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
};

export default Match;
