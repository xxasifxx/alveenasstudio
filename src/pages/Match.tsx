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
import {
  bookingFeeDisplay,
  BOOKING_FEE_MATRIX,
  DESK_BUSINESS_HOURS,
  DESK_DEPUTY,
  SLA_RESPONSE_WINDOW_HOURS,
} from '@/config/deskConfig';
import { NETWORK_CITIES, getSupplierBySlug } from '@/data/suppliers';
import { getCityFloor } from '@/lib/cityFloors';

const TRIGGER_ICONS: Record<EiTriggerId, LucideIcon> = {
  vendor_trauma_callback: ShieldCheck,
  women_only_reassurance: Heart,
  decision_maker_tone: Users,
  imminent_date_urgency: CalendarClock,
};

/** Renders a minutes-of-day value from DESK_BUSINESS_HOURS as "HH:00". */
const deskClock = (minute: number): string =>
  `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`;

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
          <Label htmlFor={`day-date-${dayIndex}`}>Date (approximate is fine)</Label>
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
            placeholder="e.g., Mehndi Night, Baraat, or Walima Reception"
            {...register(`days.${dayIndex}.label`)}
            className="h-11 border-stone-300 focus:border-yellow-700 focus:ring-yellow-700"
          />
        </div>
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center gap-1 text-sm text-stone-700 hover:text-red-700 h-11"
          >
            <Trash2 className="h-4 w-4" /> Remove Day
          </button>
        )}
      </div>

      <div className="space-y-2">
        <Label>Key Portions &amp; Timeline Segments</Label>
        <p className="text-sm text-stone-700">
          e.g., Bridal prep, stage arrivals, rukhsati, dinner &amp; family portraits.
        </p>
        {fields.length === 0 && (
          <p className="text-sm text-stone-700">No portions yet — add one below.</p>
        )}
        {fields.map((field, pIndex) => (
          <div
            key={field.id}
            className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-md border border-stone-200 bg-white p-3"
          >
            <Input
              aria-label="Segment name"
              {...register(`days.${dayIndex}.portions.${pIndex}.label` as const)}
              placeholder={`Segment name (e.g., Ladies' Dholki & Dances)`}
              className="h-10 flex-1 border-stone-300 focus:border-yellow-700 focus:ring-yellow-700"
            />
            <label className="flex items-start gap-2 text-sm text-stone-700 cursor-pointer sm:max-w-[16rem]">
              <input
                type="checkbox"
                {...register(`days.${dayIndex}.portions.${pIndex}.womenOnlyDesired` as const)}
                className="h-4 w-4 accent-yellow-700 mt-0.5"
              />
              <span>Ladies-Only / Privacy (Female Camera Operators Required)</span>
            </label>
            <button
              type="button"
              onClick={() => remove(pIndex)}
              className="text-stone-700 hover:text-red-700"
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
          <Plus className="h-4 w-4" /> Add Another Segment to This Day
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

  const SELECT_CLASS =
    'h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm text-stone-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-700/30 focus:border-yellow-700';

  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-900">
      <SEO
        title="The Production Desk Brief | Photo Studio Network"
        description="Plan your wedding or family celebration with the Photo Studio Network. Tell the desk your dates, city, and privacy preferences. Verified matches in 2 hours."
        canonical="/match"
        keywords="wedding photography matcher Pakistan, book wedding photographer Lahore, ladies only photographer booking, Sialkot wedding filmmakers, wedding payment protection photography Islamabad"
        breadcrumbs={[{ name: 'The Production Desk Brief', path: '/match' }]}
      />

      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* header */}
        <p className="text-sm uppercase tracking-[0.12em] text-yellow-700 mb-3">
          The Production Desk Brief
        </p>
        <h1 className="font-playfair text-3xl md:text-4xl mb-4">
          Tell the desk about your celebration.
        </h1>
        <p className="text-stone-600 mb-6">
          Share your dates, city, and the shape of your events. A senior desk
          coordinator reviews every request and matches accredited studios within{' '}
          {SLA_RESPONSE_WINDOW_HOURS} hours — with zero booking fee to brief.
        </p>

        {/* requested-supplier passthrough (§4.1: a request, never a probe) */}
        {requestedSupplier && (
          <div className="mb-6 flex items-start gap-2 rounded-lg border border-yellow-200 bg-yellow-50/60 px-4 py-3 text-sm text-stone-700">
            <Camera className="h-4 w-4 text-yellow-800 mt-0.5 shrink-0" />
            <span>
              Direct Studio Request: <strong>{requestedSupplier.name}</strong>. The desk
              will verify calendar availability and gear requirements first.
            </span>
          </div>
        )}

        {/* stage indicator */}
        {!result && (
          <ol className="flex flex-col sm:flex-row gap-3 mb-8 text-sm">
            <li
              className={`flex-1 rounded-lg border px-4 py-3 ${
                stage2Open
                  ? 'border-stone-200 bg-white text-stone-700'
                  : 'border-yellow-700 bg-yellow-50 text-yellow-900 font-medium'
              }`}
            >
              1 · The Essentials — Occasion, City &amp; Dates
            </li>
            <li
              className={`flex-1 rounded-lg border px-4 py-3 ${
                stage2Open
                  ? 'border-yellow-700 bg-yellow-50 text-yellow-900 font-medium'
                  : 'border-stone-200 bg-white text-stone-700'
              }`}
            >
              2 · Family Context &amp; Preferences — Opens as Needed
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
                  <p className="text-sm uppercase tracking-[0.12em] text-green-700 mb-1">
                    Production Brief Ready
                  </p>
                  <h2 className="font-playfair text-2xl mb-1">
                    Your brief is ready for the senior desk.
                  </h2>
                  <p className="text-sm text-stone-600">
                    Submit your brief directly to our human desk on WhatsApp (
                    {WHATSAPP_DISPLAY}). A senior coordinator will review crew
                    availability, calibrate gear requirements, and reply {slaCopy}.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium uppercase tracking-wide text-stone-700">
                  Structured Brief Summary (Compiled for WhatsApp)
                </p>
                <pre className="whitespace-pre-wrap rounded-lg bg-[#faf9f7] border border-stone-200 p-4 text-sm text-stone-800 font-sans">
                  {result.brief}
                </pre>
              </div>

              <div className="rounded-lg border border-yellow-200 bg-yellow-50/60 p-4 flex gap-3">
                <ShieldCheck className="h-5 w-5 text-yellow-800 shrink-0 mt-0.5" />
                <p className="text-sm text-stone-700">
                  Your deposit is held by the network — released only as the work is
                  delivered and you accept it.
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-md border border-stone-200 p-3">
                  <dt className="text-sm uppercase tracking-wide text-stone-700 mb-1">
                    Response SLA
                  </dt>
                  <dd className="text-stone-700">
                    Guaranteed reply {slaCopy} (
                    {deskClock(DESK_BUSINESS_HOURS.openMinute)}–
                    {deskClock(DESK_BUSINESS_HOURS.closeMinute)}). Active deputy
                    continuity 7 days a week — deputy coordinator {DESK_DEPUTY.name}.
                  </dd>
                </div>
                <div className="rounded-md border border-stone-200 p-3">
                  <dt className="text-sm uppercase tracking-wide text-stone-700 mb-1">
                    Billing Structure
                  </dt>
                  <dd className="text-stone-700">
                    Simple billing — {bookingFeeDisplay(feePercent)} to lock the date,
                    top up to 70% at T-14, remaining balance on the first day of
                    shooting. Zero surprise invoices.
                  </dd>
                </div>
                <div className="rounded-md border border-stone-200 p-3">
                  <dt className="text-sm uppercase tracking-wide text-stone-700 mb-1">
                    Pricing Transparency
                  </dt>
                  <dd className="text-stone-700">
                    {floor
                      ? `From PKR ${floor.fromRatePKR.toLocaleString()} against published city day-rate floors. `
                      : ''}
                    No artificial markups; full equipment underwrite included.
                  </dd>
                </div>
                <div className="rounded-md border border-stone-200 p-3">
                  <dt className="text-sm uppercase tracking-wide text-stone-700 mb-1">
                    Production Security
                  </dt>
                  <dd className="text-stone-700">
                    Raw media ingested into the network vault within 24–48 hours of
                    wrap. Balance held under the Secured Milestone Protocol until finished films are delivered.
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
                  <MessageCircle className="h-5 w-5" /> Send Brief to the Desk on WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 border-stone-300"
                  onClick={() => setResult(null)}
                >
                  Edit Brief Details
                </Button>
              </div>

              <p className="text-sm text-stone-700 border-t border-stone-100 pt-4">
                <span className="font-medium text-stone-600">Security Guarantee</span> —
                Photo Studio Network Client Pledge: Submitting a brief incurs zero
                financial obligation. No payment is collected until you review a matched
                studio portfolio and confirm your date reservation.
              </p>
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
                    <h2 className="font-playfair text-xl">Event Essentials</h2>
                    <p className="text-sm text-stone-700">
                      Occasion, city, and dates. This is all we need to check collective
                      availability.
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
                    <option value="">Select your occasion…</option>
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
                    <Label htmlFor="otherOccasion">Tell us the nature of your gathering</Label>
                    <Input
                      id="otherOccasion"
                      placeholder="e.g., Son's Aqeeqah, Golden Anniversary dinner, or private reception"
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
                  <Label htmlFor="city">Which city hosts the main celebration?</Label>
                  <select id="city" className={SELECT_CLASS} {...register('city')}>
                    <option value="">Select your city…</option>
                    {NETWORK_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {errors.city?.message && (
                    <p className="text-sm text-red-700">{errors.city.message}</p>
                  )}
                  <p className="text-sm text-stone-700">
                    Planning across multiple cities or an unlisted region? Select your
                    primary hub — our regional production desks coordinate cross-city
                    transport and gear logistics.
                  </p>
                </div>

                {/* 3 — the days (editable day-table, §3.1) */}
                <div className="space-y-3">
                  <Label>Schedule &amp; Portions of the Event</Label>
                  <p className="text-sm text-stone-700">
                    Add each day of your celebration. Approximate dates are completely
                    fine. For each day, you can specify key portions (e.g., ladies&rsquo;
                    mehndi, couple portraits, stage entrance) and mark segments that
                    require female camera operators for privacy.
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
                    <Plus className="h-4 w-4" /> Add Another Event Day
                  </button>
                </div>

                {!stage2Open && (
                  <div className="space-y-2">
                    <Button
                      type="button"
                      onClick={onContinue}
                      className="h-12 w-full sm:w-auto bg-yellow-700 hover:bg-yellow-800 text-white"
                    >
                      Continue to Production Brief <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <p className="text-sm text-stone-700">
                      If your brief needs no specialized privacy or tone adjustments,
                      your WhatsApp dispatch compiles immediately — a short brief is a
                      valid brief.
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
                      <h2 className="font-playfair text-xl">
                        Family Context &amp; Production Standards
                      </h2>
                      <p className="text-sm text-stone-700">
                        This section opened to help us configure your crew, privacy
                        protections, and communication preferences. Answer what feels
                        relevant; skip the rest.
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
                        <p className="text-sm uppercase tracking-wide text-yellow-700">
                          {panel.eyebrow}
                        </p>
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
                      <div className="rounded-lg border border-stone-200 bg-[#faf9f7] p-4 text-sm">
                        <p className="text-stone-700">
                          {TONE_PROFILE_BY_ID[decisionMaker].stage2Line}
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-stone-600">
                    Name the key portions of each day directly on the day rows above —
                    and flag any segment that requires female camera operators for
                    privacy.
                  </p>

                  <div className="space-y-1">
                    <Label htmlFor="contextBrief">
                      Specific stylistic or logistical notes (Optional)
                    </Label>
                    <Textarea
                      id="contextBrief"
                      rows={5}
                      placeholder="e.g., Grand entrance with special lighting, intimate home ceremony, preference for candid documentary moments over posed portraits…"
                      {...register('contextBrief')}
                      className="border-stone-300 focus:border-yellow-700 focus:ring-yellow-700"
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="adjacentFamilyEvents">
                      Any neighboring family celebrations around this date? (Optional)
                    </Label>
                    <Input
                      id="adjacentFamilyEvents"
                      placeholder="e.g., Cousin's Walima the night before in the same hall, or sister's Mayun two days prior."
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
                      <ArrowLeft className="mr-2 h-4 w-4" /> Return to Essentials
                    </Button>
                    <Button
                      type="submit"
                      className="h-12 bg-yellow-700 hover:bg-yellow-800 text-white"
                    >
                      Compile My Production Brief <ArrowRight className="ml-2 h-4 w-4" />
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
