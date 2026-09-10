import React, { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MessageCircle, ShieldCheck, Camera } from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { buildMatchBrief, buildWhatsAppHref, WHATSAPP_DISPLAY } from '@/lib/whatsapp';
import { NETWORK_CITIES, getSupplierBySlug } from '@/data/suppliers';

const OCCASION_FAMILIES: { family: string; options: string[] }[] = [
  {
    family: 'Celebrations',
    options: [
      'Wedding — full coverage',
      'Nikah ceremony',
      'Mehndi / mayoun',
      'Walima / reception',
      'Engagement',
      'Birthday & private party',
      'Aqiqa & family blessing',
    ],
  },
  {
    family: 'Portraits & family',
    options: [
      'Family portraits',
      'Bridal portraits',
      'Maternity & newborn',
      'Couple session',
    ],
  },
  {
    family: 'Business & volume',
    options: [
      'Corporate event coverage',
      'Brand & product shoot',
      'Real estate & architecture',
      'Conference & stage',
    ],
  },
  {
    family: 'Experiences',
    options: [
      'Destination & travel shoot',
      'Adventure & outdoor session',
    ],
  },
];
const OTHER_OCCASION = 'Something else';
const OCCASION_OPTIONS = [...OCCASION_FAMILIES.flatMap((f) => f.options), OTHER_OCCASION];

const GUEST_BANDS = [
  'Under 100 guests',
  '100–300 guests',
  '300–600 guests',
  '600–1,000 guests',
  '1,000+ guests',
  'Not sure yet',
];

const VENUE_OPTIONS = [
  'Venue booked',
  'Shortlisting venues',
  'At home',
  'Outdoor or destination',
  'Not sure yet',
];

const BUDGET_OPTIONS = [
  'Under PKR 100,000',
  'PKR 100,000–250,000',
  'PKR 250,000+',
  'Advise me',
];

const COVERAGE_DAYS_OPTIONS = [
  'Single day',
  'Two days',
  'Three days',
  'Full wedding week',
  'Not sure yet',
];

const COVERAGE_HOURS_OPTIONS = [
  'A few hours (2–4)',
  'Half day (4–6)',
  'Full day (8–10)',
  'Until the last dance',
  'Not sure yet',
];

const DELIVERABLE_OPTIONS = [
  'Full gallery',
  'Highlights reel',
  'Cinematic film',
  'Printed album',
  'Social edits',
  'Drone footage',
  'Raw files',
];

const matchSchema = z
  .object({
    occasion: z.string().min(1, 'Please choose an occasion'),
    otherOccasion: z.string().optional(),
    city: z.string().min(1, 'Please choose a city'),
    date: z.string().min(1, 'Please add a date — approximate is fine'),
    guests: z.string().min(1, 'Please choose a guest count'),
    venue: z.string().min(1, 'Please choose a venue status'),
    budget: z.string().min(1, 'Please choose a budget (or "Advise me")'),
    womenOnly: z.boolean(),
    returningClient: z.boolean(),
    coverageDays: z.string().optional(),
    coverageHours: z.string().optional(),
    deliverables: z.array(z.string()),
    secondShooter: z.boolean(),
    notes: z.string().optional(),
  })
  .refine((v) => v.occasion !== OTHER_OCCASION || (v.otherOccasion ?? '').trim().length > 0, {
    message: 'Please tell us the occasion in a few words',
    path: ['otherOccasion'],
  });

type MatchFormValues = z.infer<typeof matchSchema>;

const STEP1_FIELDS: (keyof MatchFormValues)[] = [
  'occasion',
  'otherOccasion',
  'city',
  'date',
  'guests',
  'venue',
  'budget',
];

const Match: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState<1 | 2>(1);
  const [result, setResult] = useState<{ brief: string; href: string } | null>(null);

  const cityParam = searchParams.get('city') ?? '';
  const supplierParam = searchParams.get('supplier') ?? '';
  const requestedSupplier = useMemo(
    () => (supplierParam ? getSupplierBySlug(supplierParam) : undefined),
    [supplierParam],
  );

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors },
  } = useForm<MatchFormValues>({
    resolver: zodResolver(matchSchema),
    defaultValues: {
      occasion: '',
      otherOccasion: '',
      city: NETWORK_CITIES.includes(cityParam) ? cityParam : '',
      date: '',
      guests: '',
      venue: '',
      budget: '',
      womenOnly: false,
      returningClient: false,
      coverageDays: '',
      coverageHours: '',
      deliverables: [],
      secondShooter: false,
      notes: '',
    },
  });

  const occasion = watch('occasion');
  const budget = watch('budget');
  const deliverables = watch('deliverables');
  const returningClient = watch('returningClient');
  const womenOnly = watch('womenOnly');
  const secondShooter = watch('secondShooter');

  const toggleDeliverable = (value: string) => {
    const cur = watch('deliverables');
    setValue('deliverables', cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value], { shouldValidate: true });
  };

  const goToStep2 = async () => {
    const ok = await trigger(STEP1_FIELDS);
    if (ok) setStep(2);
  };

  const onSubmit = (v: MatchFormValues) => {
    const brief = buildMatchBrief({
      occasion: v.occasion === OTHER_OCCASION ? `Other — ${(v.otherOccasion ?? '').trim()}` : v.occasion,
      city: v.city,
      date: v.date,
      guests: v.guests,
      venue: v.venue,
      budget: v.budget,
      womenOnly: v.womenOnly,
      returningClient: v.returningClient,
      requestedSupplier: requestedSupplier?.name,
      coverageDays: v.coverageDays || undefined,
      coverageHours: v.coverageHours || undefined,
      deliverables: v.deliverables.length ? v.deliverables : undefined,
      secondShooter: v.secondShooter || undefined,
      notes: (v.notes ?? '').trim() || undefined,
    });
    setResult({ brief, href: buildWhatsAppHref(brief) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const chipClass = (selected: boolean) =>
    `px-4 py-2 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
      selected
        ? 'bg-yellow-700 border-yellow-700 text-white'
        : 'bg-white border-stone-300 text-stone-700 hover:border-yellow-700 hover:text-yellow-800'
    }`;

  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-900">
      <SEO
        title="Book a Verified Photographer — Photo Studio Network"
        description="Tell the desk what you're planning and get matched with a verified photographer or filmmaker in your city. Same-day reply, deposit held until delivery."
        canonical="/match"
        keywords="book photographer Pakistan, verified photographer Sialkot, wedding photographer booking, ladies only photographer, photographer matcher"
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Book', path: '/match' }]}
      />

      {/* Header */}
      <section className="pt-32 pb-10 md:pt-40 md:pb-12">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-4">
            Book through the network
          </p>
          <h1 className="font-playfair text-4xl md:text-5xl leading-tight mb-4">
            Tell us what you&rsquo;re planning.
          </h1>
          <p className="text-stone-600 text-lg">
            Two short steps. Your brief goes straight to the network desk on WhatsApp —
            a human replies the same day with a matched, verified photographer.
            Your deposit is held by the network and released only on delivery.
          </p>
          {requestedSupplier && (
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-50 border border-yellow-300 text-yellow-900 text-sm">
              <Camera className="h-4 w-4 text-yellow-700" />
              <span>
                Requesting:{' '}
                <Link to={`/talent/${requestedSupplier.slug}`} className="font-semibold underline underline-offset-2">
                  {requestedSupplier.name}
                </Link>{' '}
                — the desk will confirm availability first.
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Steps indicator */}
      {!result && (
        <div className="max-w-3xl mx-auto px-6 mb-8">
          <div className="flex items-center justify-center gap-3 text-sm">
            <span className={`flex items-center gap-2 ${step === 1 ? 'text-stone-900 font-semibold' : 'text-stone-500'}`}>
              <span className={`flex items-center justify-center h-6 w-6 rounded-full border ${step === 1 ? 'bg-yellow-700 border-yellow-700 text-white' : 'border-stone-300'}`}>1</span>
              The occasion
            </span>
            <span className="h-px w-8 bg-stone-300" />
            <span className={`flex items-center gap-2 ${step === 2 ? 'text-stone-900 font-semibold' : 'text-stone-500'}`}>
              <span className={`flex items-center justify-center h-6 w-6 rounded-full border ${step === 2 ? 'bg-yellow-700 border-yellow-700 text-white' : 'border-stone-300'}`}>2</span>
              Coverage
            </span>
          </div>
        </div>
      )}

      {/* Confirmation */}
      {result ? (
        <section className="max-w-2xl mx-auto px-6 pb-24">
          <Card className="bg-white border-stone-200 shadow-sm">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center h-10 w-10 rounded-full bg-green-100">
                  <Check className="h-5 w-5 text-green-700" />
                </span>
                <h2 className="font-playfair text-2xl">Your brief is ready</h2>
              </div>

              <p className="text-stone-600 mb-6">
                Read it below, then send it to the desk on WhatsApp —{' '}
                <span className="font-medium text-stone-900">{WHATSAPP_DISPLAY}</span>.
                A human replies the same day. Messages sent in the evening are answered
                by the next morning.
              </p>

              <pre className="whitespace-pre-wrap font-sans text-sm text-stone-700 bg-[#faf9f7] border border-stone-200 rounded-lg p-5 mb-6">
                {result.brief}
              </pre>

              <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-sm text-stone-700">
                <ShieldCheck className="h-5 w-5 text-yellow-700 shrink-0 mt-0.5" />
                <p>
                  <span className="font-semibold text-stone-900">Your deposit is held by the network.</span>{' '}
                  It is released to your photographer only when the work is delivered.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a href={result.href} target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button className="w-full bg-yellow-700 hover:bg-yellow-800 text-white h-12 text-base">
                    <MessageCircle className="mr-2 h-5 w-5" /> Send on WhatsApp
                  </Button>
                </a>
                <Button
                  variant="outline"
                  className="border-stone-300 text-stone-700 hover:bg-stone-100 h-12"
                  onClick={() => {
                    setResult(null);
                    setStep(1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Edit details
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      ) : (
        <section className="max-w-3xl mx-auto px-6 pb-24">
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* STEP 1 */}
            {step === 1 && (
              <Card className="bg-white border-stone-200 shadow-sm">
                <CardContent className="p-6 md:p-10 space-y-8">
                  <div>
                    <h2 className="font-playfair text-2xl mb-1">The occasion</h2>
                    <p className="text-stone-500 text-sm">Eight quick questions — nothing else.</p>
                  </div>

                  {/* Occasion */}
                  <div className="space-y-2">
                    <Label htmlFor="occasion">What are we capturing?</Label>
                    <select
                      id="occasion"
                      {...register('occasion')}
                      className="w-full h-11 rounded-md border border-stone-300 bg-white px-3 text-stone-900 focus:border-yellow-700 focus:outline-none focus:ring-1 focus:ring-yellow-700"
                    >
                      <option value="">Choose an occasion…</option>
                      {OCCASION_FAMILIES.map((f) => (
                        <optgroup key={f.family} label={f.family}>
                          {f.options.map((o) => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </optgroup>
                      ))}
                      <option value={OTHER_OCCASION}>{OTHER_OCCASION}</option>
                    </select>
                    {errors.occasion && <p className="text-sm text-red-700">{errors.occasion.message}</p>}
                    {occasion === OTHER_OCCASION && (
                      <div className="pt-2">
                        <Input
                          {...register('otherOccasion')}
                          placeholder="Tell us in a few words…"
                          className="h-11 border-stone-300 focus:border-yellow-700 focus:ring-yellow-700"
                        />
                        {errors.otherOccasion && (
                          <p className="text-sm text-red-700 mt-1">{errors.otherOccasion.message}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* City + date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="city">Which city?</Label>
                      <select
                        id="city"
                        {...register('city')}
                        className="w-full h-11 rounded-md border border-stone-300 bg-white px-3 text-stone-900 focus:border-yellow-700 focus:outline-none focus:ring-1 focus:ring-yellow-700"
                      >
                        <option value="">Choose a city…</option>
                        {NETWORK_CITIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      {errors.city && <p className="text-sm text-red-700">{errors.city.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="date">When? (approximate is fine)</Label>
                      <Input
                        id="date"
                        type="date"
                        {...register('date')}
                        className="h-11 border-stone-300 focus:border-yellow-700 focus:ring-yellow-700"
                      />
                      {errors.date && <p className="text-sm text-red-700">{errors.date.message}</p>}
                    </div>
                  </div>

                  {/* Guests + venue */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="guests">How many guests?</Label>
                      <select
                        id="guests"
                        {...register('guests')}
                        className="w-full h-11 rounded-md border border-stone-300 bg-white px-3 text-stone-900 focus:border-yellow-700 focus:outline-none focus:ring-1 focus:ring-yellow-700"
                      >
                        <option value="">Choose…</option>
                        {GUEST_BANDS.map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                      {errors.guests && <p className="text-sm text-red-700">{errors.guests.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="venue">Venue status?</Label>
                      <select
                        id="venue"
                        {...register('venue')}
                        className="w-full h-11 rounded-md border border-stone-300 bg-white px-3 text-stone-900 focus:border-yellow-700 focus:outline-none focus:ring-1 focus:ring-yellow-700"
                      >
                        <option value="">Choose…</option>
                        {VENUE_OPTIONS.map((v) => (
                          <option key={v} value={v}>{v}</option>
                        ))}
                      </select>
                      {errors.venue && <p className="text-sm text-red-700">{errors.venue.message}</p>}
                    </div>
                  </div>

                  {/* Budget */}
                  <div className="space-y-3">
                    <Label>Budget band</Label>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_OPTIONS.map((b) => (
                        <button key={b} type="button" className={chipClass(budget === b)} onClick={() => setValue('budget', b, { shouldValidate: true })}>
                          {b}
                        </button>
                      ))}
                    </div>
                    {errors.budget && <p className="text-sm text-red-700">{errors.budget.message}</p>}
                    <p className="text-xs text-stone-500">
                      A band helps the desk match you fairly. Final rates are always quoted directly, never estimated here.
                    </p>
                  </div>

                  {/* Women-only */}
                  <div className="rounded-lg border border-stone-200 bg-[#faf9f7] p-4">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        {...register('womenOnly')}
                        className="mt-1 h-4 w-4 accent-yellow-700"
                      />
                      <span>
                        <span className="font-medium text-stone-900">A women-only crew</span>
                        <span className="block text-sm text-stone-600 mt-1">
                          Many occasions call for an all-women team. Your request is shared only with
                          suppliers who offer this — nothing else about your booking changes.
                        </span>
                      </span>
                    </label>
                  </div>

                  {/* Returning client */}
                  <div className="space-y-3">
                    <Label>Booked with the network before?</Label>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" className={chipClass(returningClient)} onClick={() => setValue('returningClient', true)}>
                        Yes — we&rsquo;re back
                      </button>
                      <button type="button" className={chipClass(!returningClient)} onClick={() => setValue('returningClient', false)}>
                        First time
                      </button>
                    </div>
                  </div>

                  <Button
                    type="button"
                    onClick={goToStep2}
                    className="w-full bg-yellow-700 hover:bg-yellow-800 text-white h-12 text-base"
                  >
                    Continue <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <Card className="bg-white border-stone-200 shadow-sm">
                <CardContent className="p-6 md:p-10 space-y-8">
                  <div>
                    <h2 className="font-playfair text-2xl mb-1">Coverage preferences</h2>
                    <p className="text-stone-500 text-sm">
                      Optional but helpful — everything here can also be decided with the desk.
                    </p>
                  </div>

                  {/* Days + hours */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="coverageDays">Days of coverage</Label>
                      <select
                        id="coverageDays"
                        {...register('coverageDays')}
                        className="w-full h-11 rounded-md border border-stone-300 bg-white px-3 text-stone-900 focus:border-yellow-700 focus:outline-none focus:ring-1 focus:ring-yellow-700"
                      >
                        <option value="">Not sure yet</option>
                        {COVERAGE_DAYS_OPTIONS.filter((o) => o !== 'Not sure yet').map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                        <option value="Not sure yet">Not sure yet</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="coverageHours">Hours per day</Label>
                      <select
                        id="coverageHours"
                        {...register('coverageHours')}
                        className="w-full h-11 rounded-md border border-stone-300 bg-white px-3 text-stone-900 focus:border-yellow-700 focus:outline-none focus:ring-1 focus:ring-yellow-700"
                      >
                        <option value="">Not sure yet</option>
                        {COVERAGE_HOURS_OPTIONS.filter((o) => o !== 'Not sure yet').map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                        <option value="Not sure yet">Not sure yet</option>
                      </select>
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div className="space-y-3">
                    <Label>What would you like to receive?</Label>
                    <div className="flex flex-wrap gap-2">
                      {DELIVERABLE_OPTIONS.map((d) => (
                        <button
                          key={d}
                          type="button"
                          className={chipClass(deliverables.includes(d))}
                          onClick={() => toggleDeliverable(d)}
                        >
                          {deliverables.includes(d) && <Check className="inline h-3.5 w-3.5 mr-1" />}
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Second shooter */}
                  <div className="rounded-lg border border-stone-200 bg-[#faf9f7] p-4">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        {...register('secondShooter')}
                        className="mt-1 h-4 w-4 accent-yellow-700"
                      />
                      <span>
                        <span className="font-medium text-stone-900">A second photographer or filmmaker</span>
                        <span className="block text-sm text-stone-600 mt-1">
                          Useful for large guest counts — two angles, nothing missed.
                        </span>
                      </span>
                    </label>
                  </div>

                  {/* Notes */}
                  <div className="space-y-2">
                    <Label htmlFor="notes">Anything else the desk should know?</Label>
                    <Textarea
                      id="notes"
                      rows={4}
                      {...register('notes')}
                      placeholder="Cultural or family preferences, must-have moments, timing constraints…"
                      className="border-stone-300 focus:border-yellow-700 focus:ring-yellow-700"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="border-stone-300 text-stone-700 hover:bg-stone-100 h-12"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" /> Back
                    </Button>
                    <Button type="submit" className="flex-1 bg-yellow-700 hover:bg-yellow-800 text-white h-12 text-base">
                      Compile my brief
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </form>

          {/* Trust strip */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-sm text-stone-600">
            <div className="p-4">
              <MessageCircle className="h-5 w-5 mx-auto mb-2 text-yellow-700" />
              Same-day reply from a human
            </div>
            <div className="p-4">
              <ShieldCheck className="h-5 w-5 mx-auto mb-2 text-yellow-700" />
              Deposit held, released on delivery
            </div>
            <div className="p-4">
              <Camera className="h-5 w-5 mx-auto mb-2 text-yellow-700" />
              Verified suppliers only
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
};

export default Match;
