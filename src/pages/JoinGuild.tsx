import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  BadgeCheck,
  Clock3,
  ArrowRight,
  MessageCircle,
  Scale,
  CheckCircle2,
  Camera,
  Aperture,
  Wallet,
  Users,
  TrendingUp,
  Clapperboard,
  Video,
  HardDrive,
} from 'lucide-react';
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
import { WHATSAPP_DISPLAY } from '@/lib/whatsapp';
import { submitTalentApplication } from '@/lib/talent/gateway';

/* ------------------------------------------------------------------ */
/* Options                                                             */
/* ------------------------------------------------------------------ */

const PAKISTAN_CITIES = [
  'Sialkot',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Gujranwala',
  'Faisalabad',
  'Multan',
  'Sargodha',
  'Bahawalpur',
  'Karachi',
  'Peshawar',
  'Hyderabad',
];

const WORK_TERRITORIES = [
  'Sialkot',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Gujranwala',
  'Faisalabad',
  'Multan',
  'Karachi',
  'Beyond',
];

const CRAFTS = [
  'Wedding Photography',
  'Wedding Film & Cinema',
  'Portrait & Heritage',
  'Events & Corporate',
  'Commercial & Brand',
  'Drone & Aerial',
  'Lighting & Camera Assisting',
  'Other',
];

const AVAILABILITY_OPTIONS = [
  'Full-time',
  'Freelance / Per Booking',
  'Peak Weekends Only',
  'Selective Dates',
];

/* ------------------------------------------------------------------ */
/* Form                                                                */
/* ------------------------------------------------------------------ */

const guildFormSchema = z.object({
  name: z.string().min(2, 'Enter your name or studio name as it should appear.'),
  homeCity: z.string().min(1, 'Select your home base.'),
  workCities: z.array(z.string()).min(1, 'Select at least one territory.'),
  phone: z.string().min(7, 'A direct number the desk can reach you on.'),
  craft: z.string().min(1, 'Select your primary craft.'),
  otherCraft: z.string().optional(),
  experience: z
    .string()
    .min(20, 'A couple of lines in your own words is plenty.'),
  links: z.string().optional(),
  womenOnlyCapable: z.boolean(),
  availability: z.array(z.string()).min(1, 'Select at least one option.'),
});

type GuildFormValues = z.infer<typeof guildFormSchema>;

const JoinGuild = () => {
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<string>('');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<GuildFormValues>({
    resolver: zodResolver(guildFormSchema),
    defaultValues: {
      name: '',
      homeCity: '',
      workCities: [],
      phone: '',
      craft: '',
      otherCraft: '',
      experience: '',
      links: '',
      womenOnlyCapable: false,
      availability: [],
    },
  });

  const watchCraft = watch('craft');
  const watchWorkCities = watch('workCities');
  const watchAvailability = watch('availability');
  const watchWomenOnly = watch('womenOnlyCapable');

  const toggleArrayValue = (field: 'workCities' | 'availability', value: string) => {
    const current = watch(field);
    setValue(
      field,
      current.includes(value) ? current.filter((v) => v !== value) : [...current, value],
      { shouldValidate: true }
    );
  };

  const onSubmit = (values: GuildFormValues) => {
    const { brief, whatsappHref } = submitTalentApplication({
      name: values.name,
      homeCity: values.homeCity,
      workCities: values.workCities,
      phone: values.phone,
      craft: values.craft,
      otherCraft: values.otherCraft,
      experience: values.experience,
      links: values.links,
      womenOnlyCapable: values.womenOnlyCapable,
      availability: values.availability,
    });

    setSubmittedBrief(brief);
    setSubmittedHref(whatsappHref);
  };

  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-800">
      <SEO
        title="Join the Guild | Photo Studio Network — Production Backing for Studios & Shooters"
        description="Apply to join Pakistan's accredited network of wedding photographers, filmmakers, and studios. Access cinema equipment, protected milestone payouts, and modular crew backing."
        canonical="https://photo-studio.online/join-guild"
        keywords="join photographer guild Pakistan, wedding photography equipment rental Lahore, camera gear leasing Sialkot, freelance videographer jobs Islamabad, on-set assistant network"
      />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/generated/alveena-three-generations.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-28 pb-20 text-center">
          <p className="text-yellow-500 text-sm font-medium tracking-[0.2em] uppercase mb-4">
            The Photo Studio Network Guild
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl text-white font-semibold leading-tight">
            You run your studio. We back you with production power.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-stone-200 max-w-2xl mx-auto leading-relaxed">
            Stop losing bookings to equipment limits, turning down large multi-day
            weddings, or chasing families for uncollected balances. Join
            Pakistan&rsquo;s accredited network of independent studios, lead
            filmmakers, and agile field crew.
          </p>
          <p className="mt-4 text-sm text-stone-300">
            Founded with the Women's Wing of the All Sialkot Photography and Movie
            Association.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-stone-950 px-7 py-3.5 rounded-full font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all"
            >
              Apply to join <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#why"
              className="text-white/90 hover:text-yellow-400 underline underline-offset-4 transition-colors"
            >
              Why studios join
            </a>
          </div>
        </div>
      </section>

      {/* What the founding operation ran, in its own numbers */}
      <section className="border-b border-stone-200 bg-stone-950 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-yellow-500">
            The founding studio&rsquo;s own book, 2021&ndash;2023
          </p>
          <div className="mt-8 grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {[
              { figure: '44', label: 'weddings and functions booked' },
              { figure: 'PKR 7.28m', label: 'invoiced across those dates' },
              { figure: 'PKR 165,000', label: 'average booking value' },
              { figure: '3 days', label: 'average length of each wedding booking' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-playfair text-3xl text-white sm:text-4xl">{stat.figure}</p>
                <p className="mt-2 text-xs leading-relaxed text-stone-400">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-stone-400">
            Bronze, Silver, Gold and Platinum tiers, three to four day weddings, crews of
            three to nine. That desk workload is what the network now runs for every
            member studio.
          </p>
        </div>
      </section>

      {/* The four reasons studios join */}
      <section id="why" className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            Four reasons a studio joins
          </h2>
          <p className="mt-4 text-center text-stone-600 max-w-2xl mx-auto">
            Leads, money, crew and a shopfront. The desk carries the administration so
            your team stays on set.
          </p>
          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            {[
              {
                icon: TrendingUp,
                title: 'Lead volume, matched to your city',
                body: 'Families arrive through city and ceremony pages — mehndi photographers in Lahore, ladies-only nikah teams in Islamabad, walima film crews in Karachi. The desk confirms the dates and the ceremony list before the enquiry reaches you, and routes it to the studios that cover that city.',
              },
              {
                icon: Wallet,
                title: 'Payment certainty on every date',
                body: 'Clients pay 25% at booking, top up to 70% fourteen days before the first event, and settle the last 30% on the first shooting day before call time. The money is collected and held centrally. You hand raw cards to the vault, the family approves final edits, and your payout is released. No chasing balances at the stage.',
              },
              {
                icon: Users,
                title: 'Crew and kit when the date is bigger than your team',
                body: 'Take the four-day wedding with nine crew. Pull second camera operators, lighting technicians, drone pilots and female floor shooters from the network bench, and lease cinema bodies and lighting for the assignment. You stay the lead studio on the booking.',
              },
              {
                icon: Camera,
                title: 'A profile that works as your shopfront',
                body: 'Your own page carries your name, your rates, your packages, your album and your client words — indexed for the cities and ceremonies you cover. Clients open the album, read your terms and enquire against your calendar. No commission on the work you bring in yourself.',
              },
            ].map((item) => (
              <Card
                key={item.title}
                className="bg-white border-stone-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <CardContent className="p-7">
                  <item.icon className="h-7 w-7 text-yellow-700 mb-4" strokeWidth={1.75} />
                  <h3 className="font-playfair text-xl font-semibold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-stone-600 leading-relaxed">{item.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-10 rounded-xl border border-stone-200 bg-white p-7 text-center">
            <p className="font-playfair text-xl text-stone-900">
              See a member profile as a client sees it.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-stone-600">
              Rates, packages, crew, album and enquiry button — the page your studio gets.
            </p>
            <a
              href="/talent/alveena"
              className="mt-5 inline-flex items-center gap-2 border border-stone-900 px-6 py-3 text-sm font-medium text-stone-900 transition-colors hover:bg-stone-900 hover:text-white"
            >
              Open a live profile <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>


      {/* Production profiles */}
      <section className="py-20 sm:py-24 bg-white border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            How Creators Work Within the Collective
          </h2>
          <p className="mt-4 text-center text-stone-600 max-w-2xl mx-auto">
            There is no artificial ranking or self-grading. We match assignments to
            the exact production capacity of your team.
          </p>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Clapperboard,
                title: 'Lead Studios & Production Anchors',
                body: 'Front major multi-day weddings, commercial campaigns, and institutional productions. Bring your visual signature and brand identity; the desk coordinates client milestone payments, logistics, and additional vetted crew when dates overlap.',
              },
              {
                icon: Camera,
                title: 'Specialist & Solo Leads',
                body: 'Take dedicated bookings under your own profile — intimate nikahs, portrait sessions, commercial runs, or privacy functions — with complete contract and deposit protection. You shoot the day; the desk handles client administration.',
              },
              {
                icon: TrendingUp,
                title: 'Field Crew & Rising Talent',
                body: 'Work paid day-rate shifts on live sets as supporting shooters, lighting assistants, gimbal operators, and sound technicians. Learn set dynamics on high-stakes luxury weddings, access pro-grade gear, and build delivered proof with compensation locked on wrap.',
              },
            ].map((profile) => (
              <Card key={profile.title} className="bg-stone-50 border-stone-200">
                <CardContent className="p-7">
                  <profile.icon className="h-7 w-7 text-yellow-700 mb-4" strokeWidth={1.75} />
                  <h3 className="font-playfair text-xl font-semibold text-stone-900">
                    {profile.title}
                  </h3>
                  <p className="mt-3 text-stone-600 leading-relaxed">{profile.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Standards & badges */}
      <section className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            Standards &amp; What the Badges Mean
          </h2>
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <Card className="bg-white border-stone-200">
              <CardContent className="p-7">
                <div className="flex items-center gap-3">
                  <BadgeCheck className="h-8 w-8 text-green-700" strokeWidth={1.75} />
                  <div>
                    <p className="font-semibold text-stone-900">Network-verified</p>
                    <p className="text-xs text-stone-500 uppercase tracking-wider">
                      The badge clients trust
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-stone-600 leading-relaxed">
                  The desk has reviewed your portfolio, confirmed references, and
                  verified your equipment redundancy and set etiquette. Your profile
                  carries the verified badge and receives direct client matches and
                  lead bookings.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border-stone-200">
              <CardContent className="p-7">
                <div className="flex items-center gap-3">
                  <Clock3 className="h-8 w-8 text-amber-600" strokeWidth={1.75} />
                  <div>
                    <p className="font-semibold text-stone-900">
                      Association-verified — accreditation in progress
                    </p>
                    <p className="text-xs text-stone-500 uppercase tracking-wider">
                      Active bench member
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-stone-600 leading-relaxed">
                  You are actively shooting network assignments while your technical
                  onboarding and redundancy checks complete. Full deposit protection,
                  day-rate floors, and equipment access apply from day one.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-8 bg-white border border-stone-200 rounded-xl p-7">
            <h3 className="font-playfair text-lg font-semibold text-stone-900">
              The Set Standard Every Member Holds
            </h3>
            <ul className="mt-4 space-y-3">
              {[
                {
                  lead: 'Prompt Raw Ingest:',
                  rest: ' All camera media handed off to the network vault within 24 hours of wrap.',
                },
                {
                  lead: 'Absolute Modesty & Privacy:',
                  rest: ' Uncompromising discretion on all ladies-only and private family assignments.',
                },
                {
                  lead: 'Set Etiquette (Adab):',
                  rest: ' Unshakable respect for elders, prayer times, set protocols, and family boundaries.',
                },
                {
                  lead: 'Absolute Calendar Integrity:',
                  rest: ' When a date is locked and funded under the Secured Milestone Protocol, your commitment to that family is non-negotiable.',
                },
              ].map((line) => (
                <li key={line.lead} className="flex gap-3 text-stone-600">
                  <CheckCircle2 className="h-5 w-5 text-yellow-700 flex-shrink-0 mt-0.5" strokeWidth={1.75} />
                  <span>
                    <span className="font-medium text-stone-800">{line.lead}</span>
                    {line.rest}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Equipment Syndicate & Ingest Vault */}
      <section className="py-20 sm:py-24 bg-white border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            The Equipment Syndicate &amp; Ingest Vault
          </h2>
          <p className="mt-6 text-stone-600 leading-relaxed text-center max-w-2xl mx-auto">
            High-end production requires serious hardware and ironclad data
            pipelines. The network solves both so individual creators don&rsquo;t
            carry the burden alone.
          </p>
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <Card className="bg-stone-50 border-stone-200">
              <CardContent className="p-7">
                <Video className="h-7 w-7 text-yellow-700 mb-4" strokeWidth={1.75} />
                <p className="text-xs text-stone-500 uppercase tracking-wider">
                  The Equipment Syndicate — Hardware Access
                </p>
                <h3 className="mt-1 font-playfair text-xl font-semibold text-stone-900">
                  Cinema Kits on Demand
                </h3>
                <p className="mt-3 text-stone-600 leading-relaxed">
                  Through our local equipment relationships in Sialkot, Lahore, and
                  the Twin Cities, verified members can reserve high-end camera
                  bodies, cinema primes, gimbal packages, and wireless lighting rigs
                  for network assignments. If hardware malfunctions on set, our local
                  network hot-swaps replacement units within the hour.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-stone-50 border-stone-200">
              <CardContent className="p-7">
                <HardDrive className="h-7 w-7 text-yellow-700 mb-4" strokeWidth={1.75} />
                <p className="text-xs text-stone-500 uppercase tracking-wider">
                  The Network Ingest Vault — Cash-Flow Engine
                </p>
                <h3 className="mt-1 font-playfair text-xl font-semibold text-stone-900">
                  24-Hour Raw Custody &amp; Payout Release
                </h3>
                <p className="mt-3 text-stone-600 leading-relaxed">
                  Within 24 hours of wrap, original camera cards are backed up across
                  physical studio drives and our redundant cloud vault. Data ingest
                  immediately clears your production day-rate. Because client funds
                  are already secured under the Secured Milestone Protocol, you never wait on album approvals to
                  get paid for shooting.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="py-20 sm:py-24 scroll-mt-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            Apply for studio accreditation
          </h2>
          <p className="mt-4 text-center text-stone-600">
            Everyone applies, including the founding studio. Your answers become a brief
            the desk reads on WhatsApp.
          </p>

          {submittedHref ? (
            <Card className="mt-10 bg-white border-stone-200">
              <CardContent className="p-7 sm:p-9">
                <CheckCircle2 className="h-10 w-10 text-green-700 mb-4" strokeWidth={1.75} />
                <h3 className="font-playfair text-2xl font-semibold text-stone-900">
                  Your application brief is ready
                </h3>
                <p className="mt-3 text-stone-600 leading-relaxed">
                  Click below to open WhatsApp with your formatted brief. Send the
                  message, and the senior desk will review your portfolio and reply
                  within 24 hours.
                </p>
                <pre className="mt-5 bg-stone-50 border border-stone-200 rounded-lg p-4 text-sm text-stone-700 whitespace-pre-wrap font-sans">
                  {submittedBrief}
                </pre>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={submittedHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-stone-950 px-7 py-3.5 rounded-full font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all"
                  >
                    <MessageCircle className="h-4 w-4" /> Send Application via WhatsApp
                  </a>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmittedHref(null);
                      setSubmittedBrief('');
                    }}
                    className="border-stone-300 text-stone-700"
                  >
                    Edit Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6">
              <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name or Studio Name</Label>
                    <Input
                      id="name"
                      placeholder="e.g. Ayesha Khan / Horizon Films"
                      {...register('name')}
                    />
                    {errors.name && (
                      <p className="text-sm text-red-600">{errors.name.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label>Home City</Label>
                    <Select
                      value={watch('homeCity')}
                      onValueChange={(v) => setValue('homeCity', v, { shouldValidate: true })}
                    >
                      <SelectTrigger aria-label="Home City">
                        <SelectValue placeholder="Select where you are based…" />
                      </SelectTrigger>
                      <SelectContent>
                        {PAKISTAN_CITIES.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.homeCity && (
                      <p className="text-sm text-red-600">{errors.homeCity.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Working Territory</Label>
                  <p className="text-xs text-stone-500">
                    Select every territory you can realistically take bookings in.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {WORK_TERRITORIES.map((territory) => {
                      const active = watchWorkCities.includes(territory);
                      return (
                        <button
                          key={territory}
                          type="button"
                          onClick={() => toggleArrayValue('workCities', territory)}
                          className={`px-3.5 py-1.5 rounded-full text-sm border transition-colors ${
                            active
                              ? 'bg-yellow-700 border-yellow-700 text-white'
                              : 'bg-white border-stone-300 text-stone-600 hover:border-yellow-700'
                          }`}
                        >
                          {territory}
                        </button>
                      );
                    })}
                  </div>
                  {errors.workCities && (
                    <p className="text-sm text-red-600">{errors.workCities.message}</p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone / WhatsApp Number</Label>
                    <Input
                      id="phone"
                      placeholder="03xx xxxxxxx"
                      inputMode="tel"
                      {...register('phone')}
                    />
                    {errors.phone && (
                      <p className="text-sm text-red-600">{errors.phone.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label>Primary Craft</Label>
                    <Select
                      value={watchCraft}
                      onValueChange={(v) => setValue('craft', v, { shouldValidate: true })}
                    >
                      <SelectTrigger aria-label="Primary Craft">
                        <SelectValue placeholder="Select your primary craft" />
                      </SelectTrigger>
                      <SelectContent>
                        {CRAFTS.map((craft) => (
                          <SelectItem key={craft} value={craft}>
                            {craft}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.craft && (
                      <p className="text-sm text-red-600">{errors.craft.message}</p>
                    )}
                  </div>
                </div>

                {watchCraft === 'Other' && (
                  <div className="space-y-2">
                    <Label htmlFor="otherCraft">Tell us your specialization (if Other)</Label>
                    <Input
                      id="otherCraft"
                      placeholder="e.g. Food photography, album design, color grading"
                      {...register('otherCraft')}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="experience">Your Work &amp; Set Experience</Label>
                  <Textarea
                    id="experience"
                    rows={4}
                    placeholder="In a few lines: how long have you been shooting, what scale of events do you handle, and what is your setup?"
                    {...register('experience')}
                  />
                  {errors.experience && (
                    <p className="text-sm text-red-600">{errors.experience.message}</p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="leadDp">Lead DP / Lead Photographer</Label>
                    <Input id="leadDp" placeholder="Who leads your shoots" {...register('leadDp')} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cameraSystems">Primary Camera Systems</Label>
                    <Input
                      id="cameraSystems"
                      placeholder="e.g. Sony FX3, Canon R5, DJI Mini"
                      {...register('cameraSystems')}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="links">Portfolio &amp; Recent Work Links</Label>
                  <Input
                    id="links"
                    placeholder="Instagram handle, YouTube reel, Drive folder, or portfolio website"
                    {...register('links')}
                  />
                  <p className="text-xs text-stone-500">
                    Direct links to recent live work are preferred.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Availability</Label>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABILITY_OPTIONS.map((option) => {
                      const active = watchAvailability.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleArrayValue('availability', option)}
                          className={`px-3.5 py-1.5 rounded-full text-sm border transition-colors ${
                            active
                              ? 'bg-yellow-700 border-yellow-700 text-white'
                              : 'bg-white border-stone-300 text-stone-600 hover:border-yellow-700'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  {errors.availability && (
                    <p className="text-sm text-red-600">{errors.availability.message}</p>
                  )}
                </div>

                <div className="flex items-start space-x-3 bg-stone-50 border border-stone-200 rounded-lg p-4">
                  <input
                    id="womenOnlyCapable"
                    type="checkbox"
                    checked={watchWomenOnly}
                    onChange={(e) => setValue('womenOnlyCapable', e.target.checked)}
                    className="mt-1 h-4 w-4 accent-yellow-700"
                  />
                  <Label htmlFor="womenOnlyCapable" className="font-normal cursor-pointer">
                    <span className="font-medium">
                      I can serve as a dedicated female camera operator for ladies-only (privacy) functions.
                    </span>{' '}
                    <span className="text-stone-500">
                      Checked members are eligible for dedicated women-only
                      assignments. Strict family modesty and privacy protocols apply.
                    </span>
                  </Label>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-stone-950 hover:from-yellow-600 hover:to-yellow-700 font-semibold text-base py-6 rounded-full"
              >
                Submit portfolio for accreditation
              </Button>
              <p className="text-center text-sm text-stone-500">
                We review reels and kit lists within 48 hours. No exclusivity. Questions first?
                WhatsApp {WHATSAPP_DISPLAY}.
              </p>
            </form>
          )}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

// TN-002 HARVEST NOTE: JoinGuild is a thin UI over the unified talent gateway
// (src/lib/talent/gateway.ts, §A1.1) — exactly ONE intake path exists; craft
// resolution and the desk brief live in the gateway, and B8 probes are
// refused at the strict schema.
export default JoinGuild;
