import { useState } from 'react';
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
import { LANG, urPath } from '@/i18n';
import { JT } from '@/i18n/join';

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

const ARCHETYPES: { id: Archetype; icon: typeof Building2 }[] = [
  { id: 'studio', icon: Building2 },
  { id: 'operator', icon: UserCheck },
  { id: 'vendor', icon: Handshake },
];

const REASON_ICONS = [ShieldCheck, Wallet, Users, Landmark, Archive, TrendingUp];
const MEMBER_ICONS = [BadgeCheck, Wallet, TrendingUp, Clapperboard];

const guildFormSchema = z.object({
  name: z.string().min(2, JT.err.name),
  homeCity: z.string().min(1, JT.err.homeCity),
  workCities: z.array(z.string()).min(1, JT.err.workCities),
  phone: z.string().min(7, JT.err.phone),
  craft: z.string().min(1, JT.err.craft),
  otherCraft: z.string().optional(),
  experience: z.string().min(20, JT.err.experience),
  links: z.string().optional(),
  leadDp: z.string().optional(),
  cameraSystems: z.string().optional(),
  womenOnlyCapable: z.boolean(),
  availability: z.array(z.string()).min(1, JT.err.availability),
  firmName: z.string().optional(),
  crewSize: z.string().optional(),
  seasonalCapacity: z.string().optional(),
  legacyArchiveEstimate: z.string().optional(),
  referrals: z.string().optional(),
});

type GuildFormValues = z.infer<typeof guildFormSchema>;

const JoinGuild = () => {
  const [archetype, setArchetype] = useState<Archetype | null>(null);
  const vendor = archetype === 'vendor';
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

  const pick = (id: Archetype) => {
    setArchetype(id);
    setValue('craft', id === 'vendor' ? 'Other' : '');
    requestAnimationFrame(() => document.getElementById('why')?.scrollIntoView({ behavior: 'smooth' }));
  };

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

    const slug = values.name.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 10) || 'member';
    const code = slug + Math.random().toString(36).slice(2, 6);
    const path = LANG === 'ur' ? urPath('/join-guild') : '/join-guild';
    const link = `https://photo-studio.online${path}?ref=${code}`;
    setReferralLink(link);
    setReferralShare(JT.refShare(values.name.trim(), link));
    setSubmittedBrief(brief);
    setSubmittedHref(whatsappHref);
  };

  const card = (item: { title: string; body: string }, Icon?: typeof Building2) => (
    <Card key={item.title} className="bg-white border-stone-200 shadow-sm">
      <CardContent className="p-6">
        {Icon && <Icon className="h-6 w-6 text-yellow-700 mb-3" strokeWidth={1.75} />}
        <h3 className="font-playfair text-xl font-semibold text-stone-900">{item.title}</h3>
        <p className="mt-2 text-stone-600 leading-relaxed">{item.body}</p>
      </CardContent>
    </Card>
  );
  const h2 = 'font-playfair text-3xl sm:text-4xl font-semibold text-stone-900 text-center';
  const chip = (active: boolean) =>
    `px-3.5 py-1.5 rounded-full text-sm border transition-colors ${
      active ? 'bg-yellow-700 border-yellow-700 text-white' : 'bg-white border-stone-300 text-stone-600 hover:border-yellow-700'
    }`;
  const Err = ({ m }: { m?: string }) => (m ? <p className="text-sm text-red-600">{m}</p> : null);

  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-800">
      <SEO
        title={JT.seoTitle}
        description={JT.seoDesc}
        canonical="https://photo-studio.online/join-guild"
        keywords="join photographer guild Pakistan, wedding photography equipment protection Lahore, camera gear cover Sialkot, studio accreditation Islamabad"
      />

      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/generated/alveena-three-generations.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-28 pb-20 text-center">
          <p className="text-yellow-500 text-sm font-medium tracking-[0.12em] uppercase mb-4">{JT.eyebrow}</p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl text-white font-semibold leading-tight">{JT.h1}</h1>
          <p className="mt-6 text-lg sm:text-xl text-stone-200 max-w-2xl mx-auto leading-relaxed">{JT.intro}</p>
          <p className="mt-10 text-sm uppercase tracking-[0.12em] text-stone-300">{JT.which}</p>
          <div className="mt-4 grid sm:grid-cols-3 gap-3 text-start">
            {ARCHETYPES.map((a) => {
              const active = archetype === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => pick(a.id)}
                  aria-pressed={active}
                  className={`border px-5 py-4 transition-colors ${
                    active ? 'border-yellow-500 bg-yellow-500/10 text-white' : 'border-white/25 text-stone-300 hover:border-yellow-500/60'
                  }`}
                >
                  <a.icon className="h-5 w-5 mb-2 text-yellow-500" strokeWidth={1.75} />
                  <span className="block font-semibold">{JT.arche[a.id].label}</span>
                  <span className="mt-1 block text-sm opacity-80">{JT.arche[a.id].hint}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {archetype && (<>
      <section id="why" className="py-16 sm:py-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {archetype === 'studio' && (
            <>
              <h2 className={h2}>{JT.studioH2}</h2>
              <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {JT.studioReasons.map((r, i) => card(r, REASON_ICONS[i]))}
              </div>
            </>
          )}
          {archetype === 'operator' && (
            <>
              <h2 className={h2}>{JT.operatorH2}</h2>
              <div className="mt-10 grid md:grid-cols-3 gap-5">{JT.operatorItems.map((r) => card(r))}</div>
            </>
          )}
          {vendor && (
            <>
              <h2 className={h2}>{JT.vendorH2}</h2>
              <p className="mt-4 text-center text-stone-600 max-w-2xl mx-auto">{JT.vendorSub}</p>
              <div className="mt-10 grid md:grid-cols-3 gap-5">{JT.vendorItems.map((r) => card(r))}</div>
              <div className="mt-8 max-w-3xl mx-auto border border-stone-200 bg-stone-50 px-6 py-5 text-sm text-stone-600 leading-relaxed">
                <p className="font-medium text-stone-900">{JT.vendorMoneyH}</p>
                <p className="mt-2">{JT.vendorMoneyBody}</p>
              </div>
            </>
          )}
        </div>
      </section>

      {archetype === 'studio' && (<>
        <section className="py-16 sm:py-20 bg-white border-y border-stone-200">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className={h2}>{JT.clientsH2}</h2>
            <p className="mt-4 text-center text-stone-600">{JT.clientsSub}</p>
            <div className="mt-8 space-y-3">
              {JT.clientLines.map((line) => (
                <blockquote key={line} className="border-s-2 border-yellow-700 bg-stone-50 px-5 py-3 text-stone-700">{line}</blockquote>
              ))}
            </div>
            <p className="mt-5 text-center text-sm text-stone-600">{JT.clientsNote}</p>
          </div>
        </section>

      <section id="tracks" className="py-16 sm:py-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className={h2}>{JT.tracksH2}</h2>
          <p className="mt-4 text-center text-stone-600">{JT.tracksSub}</p>
          <div className="mt-10 grid md:grid-cols-2 gap-5">
            {[{ t: JT.full, Icon: Video }, { t: JT.prod, Icon: HardDrive }].map(({ t, Icon }) => (
              <Card key={t.title} className="bg-white border-stone-200">
                <CardContent className="p-6">
                  <Icon className="h-6 w-6 text-yellow-700 mb-3" strokeWidth={1.75} />
                  <h3 className="font-playfair text-2xl font-semibold text-stone-900">{t.title}</h3>
                  <p className="mt-2 text-stone-600 leading-relaxed">{t.body}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-stone-700">{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <p className="mt-4 text-sm text-stone-700">{t.risk}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-5 text-sm text-stone-600">
            {JT.trackNotes.map((n) => (
              <p key={n.lead}><span className="font-medium text-stone-900">{n.lead}</span> {n.body}</p>
            ))}
          </div>
          <Card className="mt-8 bg-white border-stone-200">
            <CardContent className="p-6">
              <h3 className="font-playfair text-xl font-semibold text-stone-900">{JT.x90.title}</h3>
              <p className="mt-2 text-stone-600 leading-relaxed">{JT.x90.body}</p>
              <p className="mt-2 text-sm text-stone-600">{JT.x90.services}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className={h2}>{JT.memberH2}</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {JT.memberItems.map((r, i) => card(r, MEMBER_ICONS[i]))}
          </div>
          <div className="mt-8 border border-stone-200 bg-stone-50 px-6 py-5 text-sm text-stone-600 leading-relaxed">
            <p className="font-medium text-stone-900">{JT.plainTitle}</p>
            <ul className="mt-2 list-disc ps-5 space-y-1">{JT.plainItems.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="mt-6 text-center">
            <a href="/vendor-terms" className="text-sm text-yellow-800 underline underline-offset-4">{JT.termsLink}</a>
          </div>
        </div>
      </section>
      </>)}

      <section id="apply" className="py-16 sm:py-20 scroll-mt-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className={h2}>{JT.applyH2}</h2>
          <p className="mt-4 text-center text-stone-600">
            {JT.applyingAs} <span className="font-medium text-stone-900">{JT.arche[archetype].label}</span>. {JT.briefNote}
          </p>

          {submittedHref ? (
            <Card className="mt-10 bg-white border-stone-200">
              <CardContent className="p-7 sm:p-9">
                <CheckCircle2 className="h-10 w-10 text-green-700 mb-4" strokeWidth={1.75} />
                <h3 className="font-playfair text-2xl font-semibold text-stone-900">{JT.readyH}</h3>
                <p className="mt-3 text-stone-600 leading-relaxed">{JT.readyBody}</p>
                <pre dir="ltr" className="mt-5 bg-stone-50 border border-stone-200 rounded-lg p-4 text-sm text-stone-700 whitespace-pre-wrap font-sans text-left">{submittedBrief}</pre>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a href={submittedHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-stone-950 px-7 py-3.5 rounded-full font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all">
                    <MessageCircle className="h-4 w-4" /> {JT.sendWa}
                  </a>
                  <Button variant="outline" onClick={() => { setSubmittedHref(null); setSubmittedBrief(''); }} className="border-stone-300 text-stone-700">
                    {JT.edit}
                  </Button>
                </div>
                <div className="mt-8 border-t border-stone-200 pt-6">
                  <div className="flex items-center gap-2">
                    <Link2 className="h-5 w-5 text-yellow-700" strokeWidth={1.75} />
                    <h4 className="font-playfair text-lg font-semibold text-stone-900">{JT.refH}</h4>
                  </div>
                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">{JT.refBody}</p>
                  <p dir="ltr" className="mt-3 break-all rounded-lg bg-stone-50 border border-stone-200 px-4 py-3 text-sm text-stone-800">{referralLink}</p>
                  <a href={`https://wa.me/?text=${encodeURIComponent(referralShare)}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm text-yellow-800 underline underline-offset-4">
                    <MessageCircle className="h-4 w-4" /> {JT.shareWa}
                  </a>
                </div>
              </CardContent>
            </Card>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6">
              <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">{JT.f.name}</Label>
                    <Input id="name" autoComplete="name" placeholder={JT.f.namePh} {...register('name')} />
                    <Err m={errors.name?.message} />
                  </div>
                  <div className="space-y-2">
                    <Label>{JT.f.homeCity}</Label>
                    <Select value={watch('homeCity')} onValueChange={(v) => setValue('homeCity', v, { shouldValidate: true })}>
                      <SelectTrigger aria-label={JT.f.homeCity}><SelectValue placeholder={JT.f.homeCityPh} /></SelectTrigger>
                      <SelectContent>
                        {PAKISTAN_CITIES.map((c) => <SelectItem key={c} value={c}>{JT.city(c)}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <Err m={errors.homeCity?.message} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>{JT.f.territory}</Label>
                  <p className="text-sm text-stone-700">{JT.f.territoryHint}</p>
                  <div className="flex flex-wrap gap-2">
                    {WORK_TERRITORIES.map((t) => (
                      <button key={t} type="button" onClick={() => toggleArrayValue('workCities', t)} className={chip(watchWorkCities.includes(t))}>
                        {JT.city(t)}
                      </button>
                    ))}
                  </div>
                  <Err m={errors.workCities?.message} />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="phone">{JT.f.phone}</Label>
                    <Input id="phone" dir="ltr" autoComplete="tel" placeholder="03xx xxxxxxx" inputMode="tel" {...register('phone')} />
                    <Err m={errors.phone?.message} />
                  </div>
                  {vendor ? (
                    <div className="space-y-2">
                      <Label htmlFor="otherCraft">{JT.f.trade}</Label>
                      <Input id="otherCraft" placeholder={JT.f.tradePh} {...register('otherCraft')} />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Label>{JT.f.craft}</Label>
                      <Select value={watchCraft} onValueChange={(v) => setValue('craft', v, { shouldValidate: true })}>
                        <SelectTrigger aria-label={JT.f.craft}><SelectValue placeholder={JT.f.craftPh} /></SelectTrigger>
                        <SelectContent>
                          {CRAFTS.map((c) => <SelectItem key={c} value={c}>{JT.craftLabel(c)}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <Err m={errors.craft?.message} />
                    </div>
                  )}
                </div>

                {!vendor && watchCraft === 'Other' && (
                  <div className="space-y-2">
                    <Label htmlFor="otherCraft">{JT.f.otherCraft}</Label>
                    <Input id="otherCraft" placeholder={JT.f.otherCraftPh} {...register('otherCraft')} />
                  </div>
                )}

                {archetype === 'studio' && (
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="firmName">{JT.f.firmName}</Label>
                      <Input id="firmName" placeholder={JT.f.firmPh} {...register('firmName')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="crewSize">{JT.f.crewSize}</Label>
                      <Input id="crewSize" placeholder={JT.f.crewPh} {...register('crewSize')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="seasonalCapacity">{JT.f.capacity}</Label>
                      <Input id="seasonalCapacity" placeholder={JT.f.capacityPh} {...register('seasonalCapacity')} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="legacyArchiveEstimate">{JT.f.archives}</Label>
                      <Input id="legacyArchiveEstimate" placeholder={JT.f.archivesPh} {...register('legacyArchiveEstimate')} />
                      <p className="text-sm text-stone-700">{JT.f.archivesHint}</p>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="experience">{JT.f.experience}</Label>
                  <Textarea id="experience" rows={4} placeholder={vendor ? JT.f.experiencePhVendor : JT.f.experiencePh} {...register('experience')} />
                  <Err m={errors.experience?.message} />
                </div>

                {!vendor && (
                  <div className="grid sm:grid-cols-2 gap-5">
                    {archetype === 'operator' && (
                      <div className="space-y-2">
                        <Label htmlFor="leadDp">{JT.f.leadDp}</Label>
                        <Input id="leadDp" placeholder={JT.f.leadDpPh} {...register('leadDp')} />
                      </div>
                    )}
                    <div className="space-y-2">
                      <Label htmlFor="cameraSystems">{JT.f.cameras}</Label>
                      <Input id="cameraSystems" dir="ltr" placeholder="Sony FX3, Canon R5, DJI Mini" {...register('cameraSystems')} />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="links">{JT.f.links}</Label>
                  <Input id="links" placeholder={JT.f.linksPh} {...register('links')} />
                  <p className="text-sm text-stone-700">{JT.f.linksHint}</p>
                </div>

                <div className="space-y-2">
                  <Label>{JT.f.availability}</Label>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABILITY_OPTIONS.map((o) => (
                      <button key={o} type="button" onClick={() => toggleArrayValue('availability', o)} className={chip(watchAvailability.includes(o))}>
                        {JT.availLabel(o)}
                      </button>
                    ))}
                  </div>
                  <Err m={errors.availability?.message} />
                </div>

                {!vendor && (
                  <div className="flex items-start gap-3 bg-stone-50 border border-stone-200 rounded-lg p-4">
                    <input id="womenOnlyCapable" type="checkbox" checked={watchWomenOnly} onChange={(e) => setValue('womenOnlyCapable', e.target.checked)} className="mt-1 h-4 w-4 accent-yellow-700" />
                    <Label htmlFor="womenOnlyCapable" className="font-normal cursor-pointer">
                      <span className="font-medium">{JT.f.womenTitle}</span> <span className="text-stone-700">{JT.f.womenBody}</span>
                    </Label>
                  </div>
                )}

                <div className="space-y-2 border-t border-stone-200 pt-6">
                  <Label htmlFor="referrals">{JT.f.referrals}</Label>
                  <Textarea id="referrals" rows={3} placeholder={JT.f.referralsPh} {...register('referrals')} />
                  <p className="text-sm text-stone-700">{JT.f.referralsHint}</p>
                </div>
              </div>

              <Button type="submit" className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-stone-950 hover:from-yellow-600 hover:to-yellow-700 font-semibold text-base py-6 rounded-full">
                {JT.f.submit}
              </Button>
              <p className="text-center text-sm text-stone-700">{JT.f.foot(WHATSAPP_DISPLAY)}</p>
            </form>
          )}
        </div>
      </section>
      </>)}

      <SiteFooter />
    </div>
  );
};

// TN-002 HARVEST NOTE: JoinGuild is a thin UI over the unified talent gateway
// (src/lib/talent/gateway.ts, §A1.1) — exactly ONE intake path exists; craft
// resolution and the desk brief live in the gateway, and B8 probes are
// refused at the strict schema.
export default JoinGuild;
