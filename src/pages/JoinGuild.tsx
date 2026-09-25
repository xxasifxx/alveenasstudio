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
  leadDp: z.string().optional(),
  cameraSystems: z.string().optional(),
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
      leadDp: '',
      cameraSystems: '',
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
      leadDp: values.leadDp,
      cameraSystems: values.cameraSystems,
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
          <p className="text-yellow-500 text-sm font-medium tracking-[0.12em] uppercase mb-4">
            Photo Studio Network · Studio accreditation
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl text-white font-semibold leading-tight">
            Get paid two weeks before your first shoot day. Keep your gear covered. Fill your open dates.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-stone-200 max-w-2xl mx-auto leading-relaxed">
            The desk takes the client&rsquo;s money, owes you your fee, and runs the day. You shoot.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-stone-950 px-7 py-3.5 rounded-full font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all"
            >
              Apply for accreditation <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#tracks"
              className="text-white/90 hover:text-yellow-400 underline underline-offset-4 transition-colors"
            >
              See the two tracks
            </a>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-3 text-sm text-stone-200 sm:grid-cols-3">
            {['Advance 14 days before the event', 'Gear cover year-round', 'Day-shift pay within 48h of wrap'].map((t) => (
              <p key={t} className="border border-white/20 px-3 py-2">{t}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-stone-200 bg-stone-950 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-center text-sm uppercase tracking-[0.12em] text-yellow-500">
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
                <p className="mt-2 text-sm leading-relaxed text-stone-700">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            What accreditation gives you
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Aperture, title: 'Gear protection, year-round', body: 'Bodies, lenses and lighting covered through the network floater policy: drops, transit, storage and generator surges. If a body fails on set, the desk sends a loaner from the member pool the same day.' },
              { icon: Wallet, title: 'Your advance, 14 days out', body: 'When the client reaches 70% at the fourteen-day mark, up to 45% of the contract lands with you. Fuel, crew deposits and rentals are paid before the day, not out of your pocket.' },
              { icon: Clapperboard, title: 'Two tracks, per booking', body: 'Full-Service for your signature dates. Production-Only for open slots and demanding clients. You pick on each booking.' },
              { icon: BadgeCheck, title: 'Membership that pays for itself', body: 'A refundable verification bond, credited back after your first delivered booking. The annual fee is credited back booking by booking, so an active studio pays nothing net.' },
              { icon: TrendingUp, title: 'Qualified local enquiries', body: 'Families searching for your city and ceremony land on your profile. The desk confirms the date and ceremony list before the enquiry reaches you.' },
              { icon: Users, title: 'Extra camera shifts', body: 'Pick up B-camera and operator shifts for other member studios on open weekdays. Fixed day rates, paid by bank transfer within 48 hours of wrap.' },
            ].map((item) => (
              <Card key={item.title} className="bg-white border-stone-200 shadow-sm">
                <CardContent className="p-7">
                  <item.icon className="h-7 w-7 text-yellow-700 mb-4" strokeWidth={1.75} />
                  <h3 className="font-playfair text-xl font-semibold text-stone-900">{item.title}</h3>
                  <p className="mt-3 text-stone-600 leading-relaxed">{item.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="tracks" className="py-20 sm:py-24 bg-white border-y border-stone-200 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            Full-Service or Production-Only
          </h2>
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <Card className="bg-stone-50 border-stone-200">
              <CardContent className="p-7">
                <Video className="h-7 w-7 text-yellow-700 mb-4" strokeWidth={1.75} />
                <h3 className="font-playfair text-2xl font-semibold text-stone-900">Full-Service · 75% to you</h3>
                <p className="mt-3 text-stone-600 leading-relaxed">Direct, shoot and grade your own edit. The desk runs the contract, billing and the day.</p>
                <ul className="mt-4 space-y-2 text-sm text-stone-700">
                  <li>Up to 45% at the fourteen-day mark</li>
                  <li>20% after the on-site card backup, within 48h of wrap</li>
                  <li>10% when the client signs off the edit</li>
                </ul>
                <p className="mt-4 text-sm text-stone-700">Miss a delivery date and you lose the final 10%, nothing more. Our editors finish the film and your name stays clean with the family.</p>
              </CardContent>
            </Card>
            <Card className="bg-stone-50 border-stone-200">
              <CardContent className="p-7">
                <HardDrive className="h-7 w-7 text-yellow-700 mb-4" strokeWidth={1.75} />
                <h3 className="font-playfair text-2xl font-semibold text-stone-900">Production-Only · 60% to you</h3>
                <p className="mt-3 text-stone-600 leading-relaxed">Shoot in your own style, hand the cards to our liaison at wrap, and you&rsquo;re done. No editing backlog, no revision calls.</p>
                <ul className="mt-4 space-y-2 text-sm text-stone-700">
                  <li>Up to 40% at the fourteen-day mark</li>
                  <li>20% after the on-site card backup, within 48h of wrap</li>
                </ul>
                <p className="mt-4 text-sm text-stone-700">Use it to take more dates in peak season, and for clients you&rsquo;d rather not edit for.</p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6 text-sm text-stone-600">
            <p><span className="font-medium text-stone-900">Crew paid direct.</span> Day rates on your roster are held by the desk and paid to each crew member after the backup.</p>
            <p><span className="font-medium text-stone-900">You can walk away.</span> If the client hasn&rsquo;t reached 70% at the fourteen-day mark, the date goes back on your calendar.</p>
            <p><span className="font-medium text-stone-900">You get paid regardless.</span> The desk is your counterparty. A family&rsquo;s late balance is the desk&rsquo;s problem, not yours.</p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            Raise your direct rate to your network rate
          </h2>
          <p className="mt-4 text-center text-stone-600">
            A network booking pays you 75% with no collection risk. A direct client asking for more than 25% off leaves you with less, and you carry the risk. On shoot-only work the line is 40%.
          </p>
          <div className="mt-10 space-y-4">
            {[
              '“This is my network rate. It includes a confirmed crew, backup on the night and a delivery date the network stands behind.”',
              '“For shoot-only I can go 40% lower, and that’s the floor. Below that I’m better off taking a network date.”',
              '“I can’t hold a date without a deposit. Through the network you pay 25%, refundable for 48 hours.”',
            ].map((line) => (
              <blockquote key={line} className="border-l-2 border-yellow-700 bg-white px-5 py-4 text-stone-700">{line}</blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-white border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-6">
          <Card className="bg-stone-50 border-stone-200">
            <CardContent className="p-7">
              <Camera className="h-7 w-7 text-yellow-700 mb-4" strokeWidth={1.75} />
              <h3 className="font-playfair text-xl font-semibold text-stone-900">The member gear pool</h3>
              <p className="mt-3 text-stone-600 leading-relaxed">List idle bodies, lenses and lights for other members to rent. Everything in the pool is covered in transit, on set and in storage.</p>
            </CardContent>
          </Card>
          <Card className="bg-stone-50 border-stone-200">
            <CardContent className="p-7">
              <Scale className="h-7 w-7 text-yellow-700 mb-4" strokeWidth={1.75} />
              <h3 className="font-playfair text-xl font-semibold text-stone-900">Commercial and destination work</h3>
              <p className="mt-3 text-stone-600 leading-relaxed">On large commercial and destination productions the network directs, and member studios are hired as directors of photography at set day rates. No agency overhead, no waiting on corporate invoices.</p>
            </CardContent>
          </Card>
        </div>
        <div className="mt-8 text-center">
          <a href="/vendor-terms" className="text-sm text-yellow-800 underline underline-offset-4">Read the full studio terms</a>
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
                      autoComplete="name"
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
                  <p className="text-sm text-stone-700">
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
                    autoComplete="tel"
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
                  <p className="text-sm text-stone-700">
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
                    <span className="text-stone-700">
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
              <p className="text-center text-sm text-stone-700">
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
