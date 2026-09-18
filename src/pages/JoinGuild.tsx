import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  BadgeCheck,
  Clock3,
  GraduationCap,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Scale,
  CheckCircle2,
  Camera,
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

const CRAFTS = [
  'Wedding photography',
  'Wedding film & cinema',
  'Portrait & family',
  'Events & occasions',
  'Commercial & brand',
  'Real estate & architecture',
  'Editing & retouching',
  'Drone & aerial',
];

const AVAILABILITY_OPTIONS = [
  'Full-time',
  'Freelance, per booking',
  'Mostly weekends',
  'Selective — a few bookings a month',
];

/* ------------------------------------------------------------------ */
/* Form                                                                */
/* ------------------------------------------------------------------ */

const guildFormSchema = z.object({
  name: z.string().min(2, 'Your name, as clients should see it.'),
  homeCity: z.string().min(1, 'Select the city you are based in.'),
  workCities: z.array(z.string()).min(1, 'Select at least one city you can work in.'),
  phone: z.string().min(7, 'A phone or WhatsApp number the desk can reach you on.'),
  craft: z.string().min(1, 'Select your main craft.'),
  otherCraft: z.string().optional(),
  experience: z
    .string()
    .min(20, 'A couple of lines in your own words is plenty — tell us what you have shot.'),
  links: z.string().optional(),
  womenOnlyCapable: z.boolean(),
  availability: z.array(z.string()).min(1, 'Select at least one that fits.'),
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
    // TN-002 HARVEST NOTE — the legacy JoinGuild intake path is SUPERSEDED by
    // the unified talent gateway (src/lib/talent/gateway.ts, §A1.1). This form
    // is now a thin UI over `submitTalentApplication`: exactly ONE intake path
    // exists, the gateway owns craft resolution + the desk brief, and B8
    // intake rules are enforced at the schema (`.strict()`).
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
        title="Join the Guild — Photo Studio Network"
        description="Apply to the accredited network of photographers and filmmakers behind Photo Studio Network. Applications open to all — every badge is desk-verified."
        canonical="https://photo-studio.online/join-guild"
      />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/lovable-uploads/three-generations-women.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-28 pb-20 text-center">
          <p className="text-yellow-500 text-sm font-medium tracking-[0.2em] uppercase mb-4">
            The trade door
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl text-white font-semibold leading-tight">
            Join the Guild
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-stone-200 max-w-2xl mx-auto leading-relaxed">
            The accredited network of photographers and filmmakers behind Photo Studio
            Network. The desk brings the bookings, holds the deposits, and protects your
            name — you do the work you are already great at.
          </p>
          <p className="mt-4 text-sm text-stone-300">
            Founded with the Women's Wing of the All Sialkot Movie &amp; Photographer
            Association.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-stone-950 px-7 py-3.5 rounded-full font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all"
            >
              Apply now <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#why"
              className="text-white/90 hover:text-yellow-400 underline underline-offset-4 transition-colors"
            >
              Why members join
            </a>
          </div>
        </div>
      </section>

      {/* Why block */}
      <section id="why" className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            Why working photographers join
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            {[
              {
                icon: MessageCircle,
                title: 'The bookings come to you',
                body: 'Clients brief the desk; the desk matches the work to verified members. You never chase a lead, quote blind, or haggle alone — the desk handles the client side.',
              },
              {
                icon: ShieldCheck,
                title: 'Your deposit is held, so you get paid',
                body: 'Clients pay through the network and the money is held until delivery — released on delivery. Clients book strangers confidently because of that escrow, and members are paid from funds the desk already holds.',
              },
              {
                icon: BadgeCheck,
                title: 'A badge that means something',
                body: 'Network-verified is earned through assessment, not bought. Because everyone applies and nobody is seeded, clients can actually trust what the badge says.',
              },
              {
                icon: Camera,
                title: 'Bigger productions, shared crew',
                body: 'Multi-day weddings, corporate volume, real-estate runs — the network assembles crews from members. The work scales because the bench is real.',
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
        </div>
      </section>

      {/* The ladder, in plain words */}
      <section className="py-20 sm:py-24 bg-white border-y border-stone-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            The ladder, in plain words
          </h2>
          <p className="mt-4 text-center text-stone-600 max-w-2xl mx-auto">
            There is no self-grading and no form asks you to rank yourself. You tell us
            what you have done; the desk decides where you stand.
          </p>
          <ol className="mt-12 space-y-8">
            {[
              {
                step: '1',
                title: 'You apply',
                body: 'Two minutes on this page. Your experience, in your own words — no gear manifest, no essays, no portfolio taxonomy.',
              },
              {
                step: '2',
                title: 'The desk assesses',
                body: 'A conversation, a look at your work, a word with people who have seen you shoot. Everyone who enters is assessed — nobody is waved through.',
              },
              {
                step: '3',
                title: 'Guild apprentice',
                body: 'New members work attached to experienced members on real bookings. You are paid for the work you deliver, covered by the network\'s continuity terms, and learning on live work — not in a classroom.',
              },
              {
                step: '4',
                title: 'Certified professional',
                body: 'As delivered work accumulates and clients come back, the desk lifts you to certified professional — full briefs in your own name, Network-verified badge on your profile.',
              },
              {
                step: '5',
                title: 'Studio Head',
                body: 'The network\'s top rung. Studio heads front the biggest productions and mentor the bench. The desk grants it on delivered proof.',
              },
            ].map((rung) => (
              <li key={rung.step} className="flex gap-5">
                <span className="flex-shrink-0 h-10 w-10 rounded-full bg-yellow-600/10 border border-yellow-600/30 text-yellow-700 font-semibold flex items-center justify-center">
                  {rung.step}
                </span>
                <div>
                  <h3 className="font-playfair text-xl font-semibold text-stone-900">
                    {rung.title}
                  </h3>
                  <p className="mt-1.5 text-stone-600 leading-relaxed">{rung.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Standards & badges */}
      <section className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            Standards &amp; what the badges mean
          </h2>
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <Card className="bg-white border-stone-200">
              <CardContent className="p-7">
                <div className="flex items-center gap-3">
                  <BadgeCheck className="h-8 w-8 text-green-700" strokeWidth={1.75} />
                  <div>
                    <p className="font-semibold text-stone-900">Network-verified</p>
                    <p className="text-xs text-stone-500 uppercase tracking-wider">
                      The badge clients see
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-stone-600 leading-relaxed">
                  The desk has assessed your work, checked your references, and confirmed
                  your standing. Your profile carries the badge and appears when clients
                  filter for verified members only.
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
                      The badge while formalities complete
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-stone-600 leading-relaxed">
                  You are working in the network while the association's formal
                  accreditation completes. Clients see exactly what is happening — no
                  inflated claims, ever.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-8 bg-white border border-stone-200 rounded-xl p-7">
            <h3 className="font-playfair text-lg font-semibold text-stone-900">
              The standard every member holds
            </h3>
            <ul className="mt-4 space-y-3">
              {[
                'You deliver what was agreed, by when it was agreed.',
                'You hold client privacy — absolutely, and especially on women-only assignments.',
                'Deposits are held by the desk and released on delivery — that is the trust clients book on, and it protects you too.',
                'The badge is the network\'s name before it is yours. Keep both clean.',
              ].map((line) => (
                <li key={line} className="flex gap-3 text-stone-600">
                  <CheckCircle2 className="h-5 w-5 text-yellow-700 flex-shrink-0 mt-0.5" strokeWidth={1.75} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Training & apprenticeship */}
      <section className="py-20 sm:py-24 bg-white border-y border-stone-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 justify-center">
            <GraduationCap className="h-8 w-8 text-yellow-700" strokeWidth={1.75} />
            <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900">
              Training &amp; apprenticeship
            </h2>
          </div>
          <p className="mt-6 text-stone-600 leading-relaxed text-center max-w-2xl mx-auto">
            Apprenticeships run under the{' '}
            <span className="font-medium text-stone-800">
              Punjab Apprenticeship Act 2021
            </span>{' '}
            — structured, legal, and paid. Apprentices shadow working members on real
            bookings; classroom hours are kept short, set hours are kept real.
          </p>
          <div className="mt-8 flex items-start gap-3 bg-stone-50 border border-stone-200 rounded-xl p-5 max-w-2xl mx-auto">
            <Scale className="h-5 w-5 text-stone-500 flex-shrink-0 mt-0.5" strokeWidth={1.75} />
            <p className="text-sm text-stone-600 leading-relaxed">
              The full training calendar — intake dates, stipend terms, and the craft
              syllabus — is published as the programme firms up. Members hear first on
              the Guild WhatsApp line.
            </p>
          </div>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="py-20 sm:py-24 scroll-mt-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            Apply in two minutes
          </h2>
          <p className="mt-4 text-center text-stone-600">
            Everyone applies — nobody is seeded. This page is the network's
            unified talent gateway: one application path, one desk brief. Your
            application opens as a WhatsApp message to the desk, from your own
            number.
          </p>

          {submittedHref ? (
            <Card className="mt-10 bg-white border-stone-200">
              <CardContent className="p-7 sm:p-9">
                <CheckCircle2 className="h-10 w-10 text-green-700 mb-4" strokeWidth={1.75} />
                <h3 className="font-playfair text-2xl font-semibold text-stone-900">
                  Your application is ready to send
                </h3>
                <p className="mt-3 text-stone-600 leading-relaxed">
                  Press the button below — WhatsApp will open with your application
                  written out. Press send, and the desk will reply the same day (evening
                  messages, next morning).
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
                    <MessageCircle className="h-4 w-4" /> Send on WhatsApp
                  </a>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmittedHref(null);
                      setSubmittedBrief('');
                    }}
                    className="border-stone-300 text-stone-700"
                  >
                    Edit application
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6">
              <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your name</Label>
                    <Input id="name" placeholder="e.g. Ayesha Khan" {...register('name')} />
                    {errors.name && (
                      <p className="text-sm text-red-600">{errors.name.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label>Home city</Label>
                    <Select
                      value={watch('homeCity')}
                      onValueChange={(v) => setValue('homeCity', v, { shouldValidate: true })}
                    >
                      <SelectTrigger aria-label="Home city">
                        <SelectValue placeholder="Where are you based?" />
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
                  <Label>Cities you can work in</Label>
                  <p className="text-xs text-stone-500">
                    Tick every city you can realistically take a booking in.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {PAKISTAN_CITIES.map((city) => {
                      const active = watchWorkCities.includes(city);
                      return (
                        <button
                          key={city}
                          type="button"
                          onClick={() => toggleArrayValue('workCities', city)}
                          className={`px-3.5 py-1.5 rounded-full text-sm border transition-colors ${
                            active
                              ? 'bg-yellow-700 border-yellow-700 text-white'
                              : 'bg-white border-stone-300 text-stone-600 hover:border-yellow-700'
                          }`}
                        >
                          {city}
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
                    <Label htmlFor="phone">Phone / WhatsApp</Label>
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
                    <Label>Your craft</Label>
                    <Select
                      value={watchCraft}
                      onValueChange={(v) => setValue('craft', v, { shouldValidate: true })}
                    >
                      <SelectTrigger aria-label="Your craft">
                        <SelectValue placeholder="What do you shoot?" />
                      </SelectTrigger>
                      <SelectContent>
                        {CRAFTS.map((craft) => (
                          <SelectItem key={craft} value={craft}>
                            {craft}
                          </SelectItem>
                        ))}
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.craft && (
                      <p className="text-sm text-red-600">{errors.craft.message}</p>
                    )}
                  </div>
                </div>

                {watchCraft === 'Other' && (
                  <div className="space-y-2">
                    <Label htmlFor="otherCraft">Tell us your craft</Label>
                    <Input
                      id="otherCraft"
                      placeholder="e.g. food photography, album design…"
                      {...register('otherCraft')}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="experience">Your experience, in your own words</Label>
                  <Textarea
                    id="experience"
                    rows={4}
                    placeholder="e.g. I've shot about thirty weddings around Sialkot and Gujranwala over five years, mostly with one assistant. I edit my own work in Lightroom."
                    {...register('experience')}
                  />
                  {errors.experience && (
                    <p className="text-sm text-red-600">{errors.experience.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="links">
                    Links to your work <span className="text-stone-500">(optional)</span>
                  </Label>
                  <Input
                    id="links"
                    placeholder="Instagram, YouTube, Drive folder, website…"
                    {...register('links')}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Availability</Label>
                  <p className="text-xs text-stone-500">Tick all that apply.</p>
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
                    <span className="font-medium">I can take women-only assignments.</span>{' '}
                    <span className="text-stone-500">
                      Many clients — brides, families, women's events — ask for
                      women-only crews. This capability is shown on your profile; who
                      sees it is always on your terms.
                    </span>
                  </Label>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-stone-950 hover:from-yellow-600 hover:to-yellow-700 font-semibold text-base py-6 rounded-full"
              >
                Continue to WhatsApp
              </Button>
              <p className="text-center text-sm text-stone-500">
                Questions first? WhatsApp the desk at {WHATSAPP_DISPLAY} — same-day
                replies.
              </p>
            </form>
          )}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default JoinGuild;
