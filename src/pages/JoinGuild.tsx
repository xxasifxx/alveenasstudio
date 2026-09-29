import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  BadgeCheck,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Camera,
  Aperture,
  Wallet,
  Users,
  TrendingUp,
  Clapperboard,
  Video,
  HardDrive,
  ShieldCheck,
  Landmark,
  Archive,
  Handshake,
  Building2,
  UserCheck,
  Link2,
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

type Archetype = 'studio' | 'operator' | 'vendor';

const ARCHETYPES: { id: Archetype; label: string; hint: string; icon: typeof Building2 }[] = [
  {
    id: 'studio',
    label: 'I run a studio',
    hint: 'Payroll, a gear fleet, five to ten dates on a peak weekend.',
    icon: Building2,
  },
  {
    id: 'operator',
    label: 'I shoot under my own name',
    hint: 'A senior lead DP or operator, on my own or as lead for others.',
    icon: UserCheck,
  },
  {
    id: 'vendor',
    label: 'I run another trade',
    hint: 'Marquee, decor, sound, catering, transport — the same halls.',
    icon: Handshake,
  },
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
  firmName: z.string().optional(),
  crewSize: z.string().optional(),
  seasonalCapacity: z.string().optional(),
  legacyArchiveEstimate: z.string().optional(),
  referrals: z.string().optional(),
});

type GuildFormValues = z.infer<typeof guildFormSchema>;

const JoinGuild = () => {
  const [archetype, setArchetype] = useState<Archetype>('studio');
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<string>('');
  const [referralLink, setReferralLink] = useState<string>('');
  const [referralShare, setReferralShare] = useState<string>('');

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
      firmName: '',
      crewSize: '',
      seasonalCapacity: '',
      legacyArchiveEstimate: '',
      referrals: '',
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
      archetype,
      firmName: values.firmName,
      crewSize: values.crewSize,
      seasonalCapacity: values.seasonalCapacity,
      legacyArchiveEstimate: values.legacyArchiveEstimate,
      referrals: values.referrals,
    });

    const code =
      values.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '')
        .slice(0, 10) + Math.random().toString(36).slice(2, 6);
    const link = `https://photo-studio.online/join-guild?ref=${code}`;
    setReferralLink(link);
    setReferralShare(
      `${values.name.trim()} recommends you apply to the Photo Studio Network clearing desk: ${link}`
    );

    setSubmittedBrief(brief);
    setSubmittedHref(whatsappHref);
  };

  const studioReasons = useMemo(
    () => [
      {
        icon: ShieldCheck,
        title: 'Gear covered 365 days a year',
        body: 'One generator surge at an ungrounded marquee or one tripod tip-over can end a season — a grey-market sensor import takes six to ten weeks. The network’s loss-damage waiver covers your bodies, glass and lighting on every shoot, your own or ours, backed by two-to-five-day component salvage through our Nisbat Road and Hafeez Centre repair partners. Funded by the annual membership, never out of your booking margin.',
      },
      {
        icon: Wallet,
        title: 'Mobilization cash 14 days out',
        body: 'Stop fronting van fuel, generator diesel, lighting rentals and assistant day-rates from family savings every November. On a confirmed booking, 45% (Full-Service) or 40% (Production-Only) releases from cleared client funds two weeks before call time. You arrive on set with costs covered.',
      },
      {
        icon: Users,
        title: 'Crew paid direct, by Raast',
        body: 'You already hire each other as B-camera operators and chase the day-rate for 45 days over WhatsApp. Through the desk, the rate is locked from cleared funds when the shift is accepted, and wired to the crew member’s Raast ID within 48 hours of wrap. Zero debt, zero awkwardness.',
      },
      {
        icon: Landmark,
        title: '4% withholding on corporate work',
        body: 'Direct corporate clients deduct 8–15% tax at source. Invoicing through the desk’s PSEB-registered ITeS status drops that to a concessionary 4%. On a single PKR 1.5M commercial contract, that is PKR 60,000–110,000 in liquid cash — your annual membership covered in one job.',
      },
      {
        icon: Archive,
        title: 'Your dead archives start earning',
        body: 'The MiniDV tapes, DVDs and drives on your back-office shelves earn nothing today. Pre-register them at intake and they are grandfathered in for priority digitization and ongoing royalty-share when the Heritage Vault launches. Digitization is billed to families as a separate service and split with you — never bundled into a booking cut.',
      },
      {
        icon: TrendingUp,
        title: 'Spillover capture and the Originator Override',
        body: 'The desk runs ad spend on your brand keywords and city searches. When you are already booked, the enquiry routes to a vetted peer instead of dying — and you are credited. And when your client clears the full event through the network’s parent event-management arm — marquee, catering, decor, sound, the 85–90% of the spend that is not media — you earn a 2–3% Originator Override on those contracts. On a PKR 5M wedding, that is PKR 100,000–150,000 for work you never staffed.',
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-800">
      <SEO
        title="Join the Guild | Photo Studio Network — Production Backing for Studios & Shooters"
        description="Apply to join Pakistan's accredited network of wedding photographers, filmmakers, and studios. Gear cover year-round, advances 14 days before call time, and crew paid direct by Raast."
        canonical="https://photo-studio.online/join-guild"
        keywords="join photographer guild Pakistan, wedding photography equipment protection Lahore, camera gear cover Sialkot, studio accreditation Islamabad, production clearing desk"
      />

      {/* Hero — disambiguation first */}
      <section className="relative min-h-[70vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/generated/alveena-three-generations.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-28 pb-20 text-center">
          <p className="text-yellow-500 text-sm font-medium tracking-[0.12em] uppercase mb-4">
            Photo Studio Network · The clearing desk
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl text-white font-semibold leading-tight">
            Get paid two weeks before call time. Protect your glass year-round. Fill your open dates.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-stone-200 max-w-2xl mx-auto leading-relaxed">
            You already borrow each other&rsquo;s lenses, hire each other as B-camera operators, and pass
            overflow gigs to friends — with no protection, no contract, and no fee for the referral.
            The desk puts a legal, financial and hardware shield around the network you already run.
          </p>

          <p className="mt-10 text-sm uppercase tracking-[0.12em] text-stone-300">
            Which of these are you?
          </p>
          <div className="mt-4 grid sm:grid-cols-3 gap-3 text-left">
            {ARCHETYPES.map((a) => {
              const active = archetype === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setArchetype(a.id)}
                  aria-pressed={active}
                  className={`border px-5 py-4 transition-colors ${
                    active
                      ? 'border-yellow-500 bg-yellow-500/10 text-white'
                      : 'border-white/25 text-stone-300 hover:border-yellow-500/60'
                  }`}
                >
                  <a.icon className="h-5 w-5 mb-2 text-yellow-500" strokeWidth={1.75} />
                  <span className="block font-semibold">{a.label}</span>
                  <span className="mt-1 block text-sm opacity-80">{a.hint}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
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
              See the commercial tracks
            </a>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3 text-sm text-stone-200 sm:grid-cols-3">
            {['Advance 14 days before the event', 'Gear cover 365 days a year', 'Crew paid within 48h of wrap'].map((t) => (
              <p key={t} className="border border-white/20 px-3 py-2">{t}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Studio-owner path */}
      {archetype === 'studio' && (
        <section id="why" className="py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
              Six reasons a studio head joins
            </h2>
            <p className="mt-4 text-center text-stone-600 max-w-2xl mx-auto">
              Not a future software ecosystem. A working shield around what you already do every weekend.
            </p>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {studioReasons.map((item) => (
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
      )}

      {/* Operator path */}
      {archetype === 'operator' && (
        <section id="why" className="py-20 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
              A named creative, not a gig worker
            </h2>
            <div className="mt-12 space-y-6">
              {[
                {
                  title: 'Presented under your own name',
                  body: 'Your profile carries your verified camera systems, your reel, and your credits. Clients and member studios book you, not an anonymous pair of hands.',
                },
                {
                  title: 'Deployed through member studios',
                  body: 'B-camera and lead-operator dispatches from accredited studios at fixed, transparent day rates. The rate is locked from cleared funds when you accept, and paid to your Raast ID within 48 hours of wrap.',
                },
                {
                  title: 'Women-only assignments',
                  body: 'If you can serve ladies-only functions, the desk routes dedicated women-only portions to you under strict family privacy protocols.',
                },
              ].map((item) => (
                <Card key={item.title} className="bg-white border-stone-200 shadow-sm">
                  <CardContent className="p-7">
                    <h3 className="font-playfair text-xl font-semibold text-stone-900">{item.title}</h3>
                    <p className="mt-3 text-stone-600 leading-relaxed">{item.body}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Peer vendor path */}
      {archetype === 'vendor' && (
        <section id="why" className="py-20 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
              The same disease, the same cure
            </h2>
            <p className="mt-4 text-center text-stone-600 max-w-2xl mx-auto">
              Caterers front hundreds of thousands for produce. Decorators wait three months on final
              balances. Marquee and power suppliers get blamed for every flicker. You already work the
              same halls as our crews — under the same informal, unprotected arrangements.
            </p>
            <div className="mt-12 space-y-6">
              {[
                {
                  title: 'Cleared advances and milestone security',
                  body: 'The desk holds the client’s money and owes you your fee. A family’s late balance is the desk’s problem, not yours.',
                },
                {
                  title: 'An independent producer on the floor',
                  body: 'Every desk booking runs with an on-site Technical Floor Producer who audits the generator, runs the stage timeline, and ends the inter-vendor blame game.',
                },
                {
                  title: 'Visibility inside real shoot records',
                  body: 'Our crews are on every major floor in the region this season. The vendors they work alongside are identified in ingested shoot records — that is how a peer firm enters the network graph and gets recommended to desk clients.',
                },
              ].map((item) => (
                <Card key={item.title} className="bg-white border-stone-200 shadow-sm">
                  <CardContent className="p-7">
                    <h3 className="font-playfair text-xl font-semibold text-stone-900">{item.title}</h3>
                    <p className="mt-3 text-stone-600 leading-relaxed">{item.body}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Two-tier client offering — reputation protection (studio path) */}
      {archetype === 'studio' && (
        <section className="py-20 sm:py-24 bg-white border-y border-stone-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
              Your old clients stay yours
            </h2>
            <p className="mt-4 text-center text-stone-600 max-w-2xl mx-auto">
              You cannot tell a family you have shot for fifteen years to pay more through an app.
              You never have to. Your direct relationship stays at your standard rate — the desk tier
              is a separate, elevated offer.
            </p>
            <div className="mt-10 space-y-4">
              {[
                '“For my personal shooting service, I am always here for you at my standard rate.”',
                '“If you want the institutional package, it runs through the clearing desk: an on-site producer who manages the floor, a replacement crew dispatched within the hour if anything fails, your footage verified and backed up on the night, and your family’s archive preserved in the Heritage Vault.”',
                '“The family that upgrades saves what they would have paid an outside event coordinator — and you net your full asking rate, with the advance in hand two weeks out and zero hardware liability.”',
              ].map((line) => (
                <blockquote key={line} className="border-l-2 border-yellow-700 bg-stone-50 px-5 py-4 text-stone-700">{line}</blockquote>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-stone-600">
              An elevated option, never a markup ultimatum. The client with a fixed ceiling keeps your
              traditional direct service.
            </p>
          </div>
        </section>
      )}

      {/* Commercial tracks */}
      <section id="tracks" className="py-20 sm:py-24 bg-white border-y border-stone-200 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            Full-Service or Production-Only
          </h2>
          <p className="mt-4 text-center text-stone-600">You pick the track on each booking.</p>
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <Card className="bg-stone-50 border-stone-200">
              <CardContent className="p-7">
                <Video className="h-7 w-7 text-yellow-700 mb-4" strokeWidth={1.75} />
                <h3 className="font-playfair text-2xl font-semibold text-stone-900">Full-Service · 75% to you</h3>
                <p className="mt-3 text-stone-600 leading-relaxed">
                  For your signature dates. Direct, shoot and grade your own master edit — services
                  bundled. The desk runs the contract, billing and the day.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-stone-700">
                  <li>45% accessible before the event</li>
                  <li>20% at ingest, within 48h of wrap</li>
                  <li>10% when the client signs off the edit</li>
                </ul>
                <p className="mt-4 text-sm text-stone-700">
                  Thirty of your seventy-five points ride on performance. Miss a delivery date and you
                  lose the final 10%, nothing more — our editors finish the film and your name stays
                  clean with the family.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-stone-50 border-stone-200">
              <CardContent className="p-7">
                <HardDrive className="h-7 w-7 text-yellow-700 mb-4" strokeWidth={1.75} />
                <h3 className="font-playfair text-2xl font-semibold text-stone-900">Production-Only · 60% to you</h3>
                <p className="mt-3 text-stone-600 leading-relaxed">
                  For open calendar slots. Shoot in your own style, hand the cards to our liaison at
                  wrap — editing bundled — and you&rsquo;re done. No editing backlog, no revision calls.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-stone-700">
                  <li>40% advanced before the event</li>
                  <li>20% at ingest, within 48h of wrap</li>
                </ul>
                <p className="mt-4 text-sm text-stone-700">
                  Twenty of your sixty points ride on performance. Use it to take more dates in peak
                  season, and for clients you&rsquo;d rather not edit for.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6 text-sm text-stone-600">
            <p><span className="font-medium text-stone-900">Crew paid direct.</span> Day rates on your roster are held by the desk and paid to each crew member after the backup.</p>
            <p><span className="font-medium text-stone-900">You can walk away.</span> If the client hasn&rsquo;t reached 70% at the fourteen-day mark, the date goes back on your calendar.</p>
            <p><span className="font-medium text-stone-900">You get paid regardless.</span> The desk is your counterparty. A family&rsquo;s late balance is the desk&rsquo;s problem, not yours.</p>
          </div>

          <Card className="mt-8 bg-white border-stone-200">
            <CardContent className="p-7">
              <h3 className="font-playfair text-xl font-semibold text-stone-900">
                The 90/10 self-covered exception
              </h3>
              <p className="mt-3 text-stone-600 leading-relaxed">
                An established firm with its own bench depth may elect 90/10 by declining the desk&rsquo;s
                protections — no desk backfill, no shared gear cover, no desk-chased delivery.
                The exposure rises, not just the approval bar: you still access only 45% in advance,
                so half of your ninety points ride on meeting the SLAs alone, with no desk backfill if
                you miss. Qualification requires demonstrating you can carry the downside yourself
                against the standards the desk sets for itself — replacement crew at no extra cost,
                delivery-date commitments, deposit custody. It is an exception, not a headline tier.
              </p>
              <p className="mt-3 text-sm text-stone-600">
                Desk services — post-production, the editing bench, liaison, gear cross-hire — are
                billed separately like any provider&rsquo;s work, never netted into the booking fee.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Membership economics */}
      <section className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            Membership that pays for itself
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            {[
              {
                icon: BadgeCheck,
                title: 'Refundable verification bond',
                body: 'Your initial registration deposit is credited back into your payout ledger the moment you complete and deliver your first qualifying booking.',
              },
              {
                icon: Wallet,
                title: 'Zero net membership cost',
                body: 'Every booking you take credits your annual fee back to your account. An active studio operates at zero net cost.',
              },
              {
                icon: TrendingUp,
                title: 'Qualified local enquiries',
                body: 'Families searching for your city and ceremony land on your verified profile. Confirmed enquiries, verified dates, no haggling over basic production standards.',
              },
              {
                icon: Clapperboard,
                title: 'Verified B-camera income',
                body: 'Pick up verified B-camera and lead-operator dispatches for fellow accredited studios. Fixed day rates, paid by bank transfer within 48 hours of wrap.',
              },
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

          <div className="mt-10 border border-stone-200 bg-stone-50 px-6 py-5 text-sm text-stone-600 leading-relaxed">
            <p className="font-medium text-stone-900">Stated plainly, so nobody is surprised later:</p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li>The on-site role is a Technical Floor Producer — generator audit, run-of-show, media card security on the day. Not a wedding planner.</li>
              <li>The Heritage Vault is three years of managed archiving, extendable by an annual lineage fee or renewed with future family bookings. Not free infinite storage.</li>
              <li>Legacy tape digitization and AI remastering are a separate paid service, split with the studio. Never bundled.</li>
              <li>Gear casualties are settled from the membership treasury, never from a booking&rsquo;s margin.</li>
            </ul>
          </div>

          <div className="mt-8 text-center">
            <a href="/vendor-terms" className="text-sm text-yellow-800 underline underline-offset-4">Read the full studio terms</a>
          </div>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="py-20 sm:py-24 scroll-mt-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center">
            Apply for accreditation
          </h2>
          <p className="mt-4 text-center text-stone-600">
            Applying as: <span className="font-medium text-stone-900">{ARCHETYPES.find((a) => a.id === archetype)?.label}</span>.
            Your answers become a brief the desk reads on WhatsApp.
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

                <div className="mt-8 border-t border-stone-200 pt-6">
                  <div className="flex items-center gap-2">
                    <Link2 className="h-5 w-5 text-yellow-700" strokeWidth={1.75} />
                    <h4 className="font-playfair text-lg font-semibold text-stone-900">
                      Your referral link
                    </h4>
                  </div>
                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                    Know a studio, DJ, decorator, caterer, marquee or transport firm that belongs on
                    the desk? Share this link. When a firm you refer signs up and a booking through
                    them fully resolves, the desk issues you a transferable credit. The collaborators
                    you name become the verified tags on your profile once ingested.
                  </p>
                  <p className="mt-3 break-all rounded-lg bg-stone-50 border border-stone-200 px-4 py-3 text-sm text-stone-800">
                    {referralLink}
                  </p>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(referralShare)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm text-yellow-800 underline underline-offset-4"
                  >
                    <MessageCircle className="h-4 w-4" /> Share it on WhatsApp
                  </a>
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

                {archetype === 'studio' && (
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="firmName">Firm / Brand Name</Label>
                      <Input id="firmName" placeholder="As it appears on your signage" {...register('firmName')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="crewSize">Crew Size</Label>
                      <Input id="crewSize" placeholder="e.g. 3 full-time, 6 on call" {...register('crewSize')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="seasonalCapacity">Peak-Season Capacity</Label>
                      <Input id="seasonalCapacity" placeholder="e.g. 8 dates per peak weekend" {...register('seasonalCapacity')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="legacyArchiveEstimate">Legacy Archives Held</Label>
                      <Input
                        id="legacyArchiveEstimate"
                        placeholder="Rough count of past weddings on tape, DVD or drive"
                        {...register('legacyArchiveEstimate')}
                      />
                      <p className="text-sm text-stone-700">
                        Pre-registers your archive for priority digitization and royalty-share when the
                        Heritage Vault launches.
                      </p>
                    </div>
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

                <div className="space-y-2 border-t border-stone-200 pt-6">
                  <Label htmlFor="referrals">Recommend a vendor or another studio (optional)</Label>
                  <Textarea
                    id="referrals"
                    rows={3}
                    placeholder="A DJ, decorator, caterer, marquee, sound or transport firm you work with — or a peer studio. Names and a contact for each."
                    {...register('referrals')}
                  />
                  <p className="text-sm text-stone-700">
                    When a firm you refer signs up and a booking through them fully resolves, the desk
                    issues you a transferable credit. Your referral link is generated on the next step.
                  </p>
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
