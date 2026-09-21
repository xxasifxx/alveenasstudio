import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  BatteryCharging,
  Building2,
  Castle,
  Check,
  ChevronDown,
  Clock,
  FileCheck,
  Flower2,
  Handshake,
  Landmark,
  Lightbulb,
  Link2,
  MessageCircle,
  Package,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Tent,
  Trees,
  TrendingUp,
  Users,
  UtensilsCrossed,
  Volume2,
  X,
} from "lucide-react";
import SEO from "@/components/SEO";
import { REFERRAL_CREDIT_PKR, SLA_RESPONSE_WINDOW_HOURS } from "@/config/deskConfig";
import {
  buildPartnerBrief,
  buildWhatsAppHref,
  CHROME_WHATSAPP_PREFILLS,
  openWhatsApp,
  WHATSAPP_DISPLAY,
} from "@/lib/whatsapp";

/* ------------------------------------------------------------------ */
/* SEO — §3.1 Service schema (City-typed areaServed)                   */
/* ------------------------------------------------------------------ */

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Venue & Event Production Syndicate",
  serviceType: "B2B Event Production & Multi-Vendor Partnership",
  provider: {
    "@type": "Organization",
    name: "Photo Studio Network",
    url: "https://photo-studio.online",
  },
  areaServed: [
    { "@type": "City", name: "Lahore" },
    { "@type": "City", name: "Islamabad" },
    { "@type": "City", name: "Rawalpindi" },
    { "@type": "City", name: "Sialkot" },
    { "@type": "City", name: "Gujranwala" },
  ],
  description:
    "B2B partnership program for wedding planners, banquet halls, and multi-trade event vendors. Zero-liability gaffer protocols, decor preservation, schedule fluidity, structured referral incentives, and category expansion waitlist for non-media event vendors.",
};

/* ------------------------------------------------------------------ */
/* Data — §2.1 trust badges                                            */
/* ------------------------------------------------------------------ */

const TRUST_BADGES = [
  { icon: BatteryCharging, label: "Independent Power & Gaffer Protocols" },
  { icon: Flower2, label: "Unobtrusive Decor & Sightline Etiquette" },
  { icon: Clock, label: "Guaranteed Schedule Fluidity & Stamina" },
  { icon: Handshake, label: "Formal Desk Referral Credit Program" },
];

/* ------------------------------------------------------------------ */
/* Data — §2.2 field reality contrast                                  */
/* ------------------------------------------------------------------ */

interface ContrastRow {
  label: string;
  liabilityStatus: string;
  liabilityBody: string;
  standardTitle: string;
  standardStatus: string;
  standardBody: string;
}

const CONTRAST_ROWS: ContrastRow[] = [
  {
    label: "Power Management",
    liabilityStatus: "Risky",
    liabilityBody:
      "Plugs heavy continuous lights into domestic outlets; trips venue breakers mid-event.",
    standardTitle: "Independent Distribution",
    standardStatus: "Regulated",
    standardBody:
      "Battery-powered LED heads, silenced packs; zero overload on marquee generator lines.",
  },
  {
    label: "Decor & Spatial Respect",
    liabilityStatus: "Careless",
    liabilityBody: "Tapes high-tack cables across aisles, tramples fresh florals, blocks sightlines.",
    standardTitle: "Low-Profile Staging",
    standardStatus: "Disciplined",
    standardBody:
      "Gaffer-taped perimeter cable runs, zero obstruction of guest sightlines or decor.",
  },
  {
    label: "Schedule Delays",
    liabilityStatus: "Aggressive",
    liabilityBody:
      "Argues with host elders over 30-min delays; threatens overtime fees or packs up early.",
    standardTitle: "Timeline Fluidity",
    standardStatus: "Gracious",
    standardBody:
      "Understands natural shaadi pacing; maintains calm presence and shoots through delays.",
  },
  {
    label: "Privacy & Modesty",
    liabilityStatus: "Awkward",
    liabilityBody: "Male camera operators wander into private ladies' sections, embarrassing family.",
    standardTitle: "Discrete Floor Control",
    standardStatus: "Protocol-Driven",
    standardBody:
      "Accredited female floor units; clear stage warnings before male relatives enter.",
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.3 four operational pillars                                */
/* ------------------------------------------------------------------ */

interface Pillar {
  icon: typeof BatteryCharging;
  title: string;
  bullets: string[];
  detail: string;
}

const PILLARS: Pillar[] = [
  {
    icon: BatteryCharging,
    title: "Power & Gaffer Integrity",
    bullets: ["Pure battery & silent packs", "No venue generator overdraw", "Heavy-duty rubber cable mat"],
    detail:
      "We never compromise your venue's electrical grid. Our teams deploy high-output, battery-operated LED fixtures and independent power distribution. Zero domestic plug-in spikes, zero tripped breakers during the bridal walk, and all perimeter lines secured with professional gaffer tape.",
  },
  {
    icon: Flower2,
    title: "Stage & Floral Preservation",
    bullets: ["Zero-tread floral zones", "Unobtrusive stage angles", "Low-profile wireless rigs"],
    detail:
      "Your stage and floral installations represent months of design. Our crews operate with strict spatial discipline: zero stepping on raised flower beds, zero dangling light stands in prime guest sightlines, and compact gimbal setups that capture the scale of your decor without dominating the room.",
  },
  {
    icon: Clock,
    title: "Timeline Fluidity & Adab",
    bullets: ["Natural delay tolerance", "Respect for family elders", "No on-stage payment disputes"],
    detail:
      "Pakistani weddings do not follow stopwatch schedules. When dinner runs late or the baraat is held up, our crews maintain poise. We never create scenes on stage, never confront tired family elders, and never threaten to walk off. We adjust call times seamlessly with your floor manager.",
  },
  {
    icon: ShieldCheck,
    title: "Screened Seating",
    bullets: ["Dedicated female operators", "Strict hall barrier respect", "Verified non-exhibition"],
    detail:
      "When a family requests a segregated or ladies-only celebration, our protocol is airtight. We deploy accredited female floor operators who manage the stage with total cultural discretion, coordinating advance stage warnings before male family members enter for ceremonial moments.",
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.4 spatial archetype mastery                               */
/* ------------------------------------------------------------------ */

interface Archetype {
  icon: typeof Trees;
  name: string;
  venues: string;
  fluency: string;
}

const ARCHETYPES: Archetype[] = [
  {
    icon: Trees,
    name: "Multi-Acre Open Farmhouses",
    venues: "Bedian · Raiwind · Chak Shahzad · Defence Raya",
    fluency:
      "Wide-aperture low-light primes, long-range wireless video links, synchronized drone coverage, and high-wind audio filtration.",
  },
  {
    icon: Landmark,
    name: "Cantt & Regimental Messes",
    venues: "Army Auditorium · PAF Messes · Garrison Halls",
    fluency:
      "Strict gate security compliance, dress code adherence, and protocol decorum for civil and military family functions.",
  },
  {
    icon: Castle,
    name: "Heritage Mughal Havelis",
    venues: "Walled City · Badshahi · Haveli Barood Khana",
    fluency:
      "Architectural brickwork illumination, low-impact equipment footprints, and quiet movement through delicate historic structures.",
  },
  {
    icon: Building2,
    name: "High-Capacity Marquees",
    venues: "Grand Ballrooms · PC · Serena · Monal Terraces",
    fluency:
      "Balanced ambient lighting against high-output chandeliers, multi-camera stage switching, and unified director comms.",
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.5 referral engine                                         */
/* ------------------------------------------------------------------ */

const REFERRAL_STEPS = [
  { title: "Refer Client", body: "Share desk WhatsApp or custom partner link." },
  { title: "Desk Coordinates", body: "We match accredited leads under protected milestone payments & contract." },
  { title: "Credit / Payout", body: "Formal referral credit logged & paid on wrap." },
];

/* ------------------------------------------------------------------ */
/* Data — §2.6 multi-trade horizon                                     */
/* ------------------------------------------------------------------ */

const TRADE_CATEGORIES = [
  { icon: Flower2, label: "Floral & Spatial Decor" },
  { icon: Lightbulb, label: "Truss, Stage & Moving Heads" },
  { icon: Volume2, label: "Live Sound & Mic Rigs" },
  { icon: UtensilsCrossed, label: "Premium Catering Units" },
  { icon: Sparkles, label: "Bridal Styling & Master MUA" },
  { icon: Tent, label: "Marquee & Venue Leases" },
];

const EXPANSION_PROVIDES = [
  {
    icon: FileCheck,
    title: "Contract-Backed Protected Milestone Payments",
    body: "Funds deposited into segregated collection account before load-in; zero chasing families for final stage balances at 3:00 AM.",
  },
  {
    icon: Package,
    title: "Syndicate Gear & Material Pools",
    body: "Shared regional inventory access for high-end moving heads, trussing, floral cold-storage, and backup generators.",
  },
  {
    icon: Users,
    title: "Verified Trade Bench",
    body: "Emergency replacement labor and technical operators when seasonal staff call in sick.",
  },
  {
    icon: TrendingUp,
    title: "Protected Rate Floors",
    body: "An institutional shield that ends client underbidding and protects craft margins across Punjab and the capital.",
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.7 partner FAQ                                             */
/* ------------------------------------------------------------------ */

const FAQS = [
  {
    q: "How does the network interact with our event coordinators on the day of the shoot?",
    a: "Our lead cinematographer or stills director checks in directly with your on-site floor manager upon arrival. We sync call sheets, align on entrance cues, review pyrotechnic or smoke timing, and operate on an agreed cue channel to keep the show running seamlessly.",
  },
  {
    q: "Do your teams require venue power drops or generator hookups?",
    a: "Standard coverage packages operate entirely on high-capacity V-mount battery systems and mobile wireless units, drawing zero power from venue circuits. For large multi-camera ballroom builds requiring continuous heavy lighting, our gaffer coordinates directly with your technical electrician in advance.",
  },
  {
    q: "What happens if the wedding schedule runs significantly past the original call time?",
    a: "We build timeline fluidity into our standard production briefs. Minor shifts and natural delays are absorbed with grace and set adab. If a celebration extends significantly, your floor coordinator and our lead resolve the extension calmly off-stage—never in front of the family.",
  },
  {
    q: "How are partner referral credits tracked and disbursed?",
    a: "When you register as a syndicate partner, your firm receives a dedicated desk reference code. When clients book using your reference, your credit is logged in our central register and disbursed via bank transfer immediately upon project wrap.",
  },
  {
    q: "Can we request specific female floor operators for our clients who require strict privacy?",
    a: "Yes. We maintain an accredited roster of female camera operators and stills photographers led by our Women's Wing trade leadership. You can specify privacy requirements directly during initial date checks.",
  },
  {
    q: "When will the network launch underwriting for decor, catering, or lighting?",
    a: "Category expansion is slated in rolling seasonal cohorts across Lahore, Islamabad, and the Golden Triangle. Registering your interest below places your firm on the priority advisory board, giving you early access to pilot the payments and booking engine before public launch.",
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.8 intake options                                          */
/* ------------------------------------------------------------------ */

const DISCIPLINES = [
  "Wedding Planning & Direction",
  "Venue & Marquee Operations",
  "Spatial Floral & Decor Design",
  "Lighting, Truss & Stage Tech",
  "Sound Engineering & Live Audio",
  "Luxury Catering & Banqueting",
  "Bridal Makeup & Styling",
];

const CITIES = ["Lahore", "Islamabad / Rawalpindi", "Sialkot", "Gujranwala", "Faisalabad", "Other"];

const GOALS = [
  "Refer media clients for formal credit",
  "Require zero-liability media crew on our floor",
  "Register for category syndicate rollout alert",
];

/* Config-driven referral credit copy (§2.5 — deskConfig:REFERRAL_CREDIT_PKR). */
const CREDIT_COPY =
  REFERRAL_CREDIT_PKR != null
    ? `PKR ${REFERRAL_CREDIT_PKR.toLocaleString("en-PK")}`
    : "a desk-confirmed credit";

/** Shared chip styles for the intake multi-selects. */
const chipClass = (selected: boolean) =>
  `rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
    selected
      ? "border-yellow-600 bg-yellow-700/10 text-yellow-500"
      : "border-stone-700 text-stone-300 hover:border-stone-500"
  }`;

export default function Partners() {
  /* §2.8 intake state */
  const [org, setOrg] = useState("");
  const [disciplines, setDisciplines] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [goals, setGoals] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);
  const orgMissing = touched && !org.trim();

  const toggleValue = (
    list: string[],
    setList: (next: string[]) => void,
    value: string,
  ) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  /* "Submits intake modal & alerts desk" — the brief compiles into the
     trade-desk WhatsApp alert (same single-source channel as every form). */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!org.trim()) return;
    openWhatsApp(buildPartnerBrief({ organization: org, disciplines, cities, goals }));
  };

  return (
    <>
      <SEO
        title="Event Planners, Venues & Multi-Vendor Syndicate | Photo Studio Network"
        description="Partner with Pakistan's premier event media collective. Zero electrical overload, respectful stage etiquette, schedule fluidity, and structured B2B referral credits. Sign up for the multi-vendor guild expansion."
        canonical="/partners"
        keywords="wedding planner partner pakistan, venue photography syndicate lahore, event media production partner islamabad, marquee photography protocol, banquet media referral program sialkot, event vendor guild pakistan, decor and lighting payment protection pakistan"
        jsonLd={SERVICE_JSON_LD}
      />
      <main className="bg-[#faf9f7] text-stone-800">
        {/* ── 1. Hero: B2B value proposition (§2.1) ───────────────── */}
        <section className="px-6 pb-14 pt-16 text-center sm:pt-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
            Venue &amp; Event Production Syndicate
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl font-playfair text-4xl leading-tight text-stone-900 sm:text-5xl">
            Zero friction on your floor. Total protection for your reputation.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-stone-600">
            When an unvetted photography crew blows a circuit, steps on your floral installations,
            or argues with an elder on stage, you take the blame. We partner with wedding planners
            and marquee directors to deliver broadcast-grade visual coverage with quiet backstage
            discipline, independent power setups, and formal referral incentives.
          </p>

          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-3">
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-stone-700"
              >
                <Icon className="h-3.5 w-3.5 text-yellow-700" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#partner-brief"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-700 px-6 py-3 font-semibold text-white hover:bg-yellow-600"
            >
              Join Partner Syndicate
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.PARTNER_TRADE_DESK)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-stone-400 px-6 py-3 font-semibold text-stone-800 hover:border-yellow-700 hover:text-yellow-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Desk Manager
            </a>
          </div>
        </section>

        {/* ── 2. The field reality: rogue crews vs. the standard (§2.2) ── */}
        <section className="border-t border-stone-200 bg-white px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              The Field Reality
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Rogue freelancers vs. the network standard.
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {/* Liability column */}
              <div className="border border-stone-300">
                <div className="border-b border-stone-200 bg-stone-50 px-6 py-5 text-center">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-stone-600">
                    The Unvetted Instagram Crew
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">Operational liability for your team</p>
                </div>
                <ul>
                  {CONTRAST_ROWS.map((row) => (
                    <li key={row.label} className="border-b border-stone-100 px-6 py-4 last:border-b-0">
                      <div className="flex items-center gap-2">
                        <X className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                        <p className="text-sm font-semibold text-stone-800">{row.label}</p>
                        <span className="ml-auto rounded bg-red-100 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-red-800">
                          {row.liabilityStatus}
                        </span>
                      </div>
                      <p className="mt-1 pl-6 text-sm leading-relaxed text-stone-600">
                        {row.liabilityBody}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Network standard column */}
              <div className="border-2 border-yellow-700 bg-white shadow-lg">
                <div className="border-b border-yellow-700/20 bg-yellow-700/5 px-6 py-5 text-center">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-yellow-800">
                    The Photo Studio Network Partner
                  </h3>
                  <p className="mt-1 text-xs text-stone-600">Zero-liability technical unit</p>
                </div>
                <ul>
                  {CONTRAST_ROWS.map((row) => (
                    <li key={row.standardTitle} className="border-b border-stone-100 px-6 py-4 last:border-b-0">
                      <div className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-yellow-800" aria-hidden="true" />
                        <p className="text-sm font-semibold text-stone-800">{row.standardTitle}</p>
                        <span className="ml-auto rounded bg-yellow-100 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-yellow-800">
                          {row.standardStatus}
                        </span>
                      </div>
                      <p className="mt-1 pl-6 text-sm leading-relaxed text-stone-600">
                        {row.standardBody}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. The four operational pillars (§2.3) ──────────────── */}
        <section className="border-t border-stone-200 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              Operational Pillars
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Four pillars for venues &amp; production managers.
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {PILLARS.map(({ icon: Icon, title, bullets, detail }, i) => (
                <div key={title} className="flex flex-col border border-stone-200 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-yellow-700" aria-hidden="true" />
                    <span className="font-mono text-xs text-stone-400">0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-stone-900">
                    {title}
                  </h3>
                  <ul className="mt-3 space-y-1.5">
                    {bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-stone-600">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-yellow-700" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 border-t border-stone-100 pt-4 text-sm leading-relaxed text-stone-600">
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. Spatial archetype mastery (§2.4) ─────────────────── */}
        <section className="border-t border-stone-200 bg-white px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              Spatial Archetype Mastery
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Fluency across complex layouts.
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {ARCHETYPES.map(({ icon: Icon, name, venues, fluency }) => (
                <div key={name} className="border border-stone-200 bg-[#faf9f7] p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-300 bg-white">
                      <Icon className="h-5 w-5 text-yellow-700" aria-hidden="true" />
                    </span>
                    <h3 className="font-playfair text-xl text-stone-900">{name}</h3>
                  </div>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-stone-500">
                    {venues}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">{fluency}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. The partner referral engine (§2.5) ───────────────── */}
        <section className="border-t border-stone-200 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              The Partner Referral Engine
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              The structured partner incentive flywheel.
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {REFERRAL_STEPS.map((step, i) => (
                <div key={step.title} className="relative border border-stone-200 bg-white p-6">
                  <span className="font-mono text-3xl text-yellow-700">0{i + 1}</span>
                  <h3 className="mt-3 font-semibold text-stone-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{step.body}</p>
                  {i < REFERRAL_STEPS.length - 1 && (
                    <ArrowRight
                      className="absolute -right-5 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-stone-300 md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="border border-stone-200 bg-white p-6">
                <Banknote className="h-5 w-5 text-yellow-700" aria-hidden="true" />
                <h3 className="mt-3 font-semibold text-stone-900">
                  Fixed commission or direct client courtesy
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Planners earn a verified referral allocation of {CREDIT_COPY} per confirmed wedding
                  arc — or choose to pass this value directly to their client as a courtesy
                  production credit.
                </p>
              </div>
              <div className="border border-stone-200 bg-white p-6">
                <ShieldCheck className="h-5 w-5 text-yellow-700" aria-hidden="true" />
                <h3 className="mt-3 font-semibold text-stone-900">Reputational shield</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Because all bookings carry our Lead Calendar Lock, Secure Media Vault, and
                  Protected Milestone Payments, referring clients to the network never comes back to bite you.
                  If a lead artist falls ill, our active regional bench steps in automatically.
                </p>
              </div>
              <div className="border border-stone-200 bg-white p-6">
                <ScrollText className="h-5 w-5 text-yellow-700" aria-hidden="true" />
                <h3 className="mt-3 font-semibold text-stone-900">Co-branded client presentations</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Access branded lookbooks, moodboard consultation templates, and floor plan
                  lighting specs to include directly in your master client proposals.
                </p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <BadgeCheck className="mx-auto h-5 w-5 text-yellow-700" aria-hidden="true" />
              <p className="mt-2 text-sm text-stone-600">
                Every referral is honored through the desk register — logged, contracted, and paid
                on wrap.
              </p>
              <a
                href="#partner-brief"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-yellow-700 px-6 py-3 font-semibold text-white hover:bg-yellow-600"
              >
                Join Partner Syndicate
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* ── 6. Multi-trade horizon (§2.6) ───────────────────────── */}
        <section className="border-t border-stone-200 bg-white px-6 py-16">
          <div className="mx-auto max-w-5xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              The Expansion Horizon
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Bringing institutional trust to the entire wedding floor.
            </h2>

            <div className="mx-auto mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-stone-600">
              <p>
                We proved in photography and film that you can eradicate vendor fraud, eliminate
                stage friction, and protect supplier cash flow through protected milestone payments, equipment
                syndicates, and centralized quality underwrite. Now, we are preparing to extend the
                exact same operational infrastructure to the trades that build the rest of the
                celebration.
              </p>
              <p>
                Whether you run a floral atelier, a concert-grade truss and lighting company, a
                luxury catering outfit, or an independent bridal studio—register your interest to be
                notified when our syndicate surface launches for your trade.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {TRADE_CATEGORIES.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#partner-brief"
                  className="flex items-center gap-3 rounded-lg border border-stone-200 bg-[#faf9f7] px-4 py-3 text-sm font-medium text-stone-700 hover:border-yellow-700 hover:text-yellow-800"
                >
                  <Icon className="h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>

            <h3 className="mt-12 text-center font-playfair text-2xl text-stone-900">
              What the expanded syndicate will provide to other trades
            </h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {EXPANSION_PROVIDES.map(({ icon: Icon, title, body }) => (
                <div key={title} className="border border-stone-200 bg-[#faf9f7] p-6">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-yellow-700" aria-hidden="true" />
                    <p className="text-sm font-semibold text-stone-800">{title}</p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. Partner FAQ (§2.7) ───────────────────────────────── */}
        <section className="border-t border-stone-200 px-6 py-16">
          <div className="mx-auto max-w-3xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              Partner FAQ
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Quick answers for hall directors &amp; planners.
            </h2>

            <div className="mt-10 border-t border-stone-200">
              {FAQS.map((f) => (
                <details key={f.q} className="group border-b border-stone-200">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left">
                    <span className="font-medium text-stone-800">{f.q}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-stone-400 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-5 text-sm leading-relaxed text-stone-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── 8. Onboarding & alert intake (§2.8) ─────────────────── */}
        <section id="partner-brief" className="scroll-mt-16 bg-stone-950 px-6 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-500">
              Trade Syndicate Onboarding &amp; Category Alerts
            </p>
            <h2 className="mt-3 font-playfair text-3xl text-stone-50">
              Register your firm or join the category expansion waitlist.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">
              Connect directly with our senior trade desk. Register your venue specs, join our
              wedding planner media referral roster, or sign up for priority notification as we open
              syndicate underwriting to other wedding verticals.
            </p>

            <form onSubmit={handleSubmit} className="mt-10 space-y-8 text-left" noValidate>
              {/* Intake field 1 — Organization / Brand Name */}
              <div>
                <label
                  htmlFor="partner-org"
                  className="font-mono text-[11px] uppercase tracking-[0.25em] text-yellow-500"
                >
                  Organization / Brand Name
                </label>
                <input
                  id="partner-org"
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder="e.g. Saffron Events, Grand Marquee Lahore"
                  className="mt-2 w-full rounded-lg border border-stone-700 bg-stone-900 px-4 py-3 text-sm text-stone-100 placeholder:text-stone-500 focus:border-yellow-600 focus:outline-none"
                />
                {orgMissing && (
                  <p className="mt-2 text-xs text-red-400">
                    Please add your organization or brand name — the desk needs it to log your
                    partner reference.
                  </p>
                )}
              </div>

              {/* Intake field 2 — Primary Trade Discipline (multi-select) */}
              <fieldset>
                <legend className="font-mono text-[11px] uppercase tracking-[0.25em] text-yellow-500">
                  Primary Trade Discipline
                </legend>
                <p className="mt-1 text-xs text-stone-500">Select all that apply.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {DISCIPLINES.map((d) => (
                    <button
                      key={d}
                      type="button"
                      aria-pressed={disciplines.includes(d)}
                      onClick={() => toggleValue(disciplines, setDisciplines, d)}
                      className={chipClass(disciplines.includes(d))}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Intake field 3 — Primary Operational Cities (multi-select chips) */}
              <fieldset>
                <legend className="font-mono text-[11px] uppercase tracking-[0.25em] text-yellow-500">
                  Primary Operational Cities
                </legend>
                <p className="mt-1 text-xs text-stone-500">Select all that apply.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CITIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={cities.includes(c)}
                      onClick={() => toggleValue(cities, setCities, c)}
                      className={chipClass(cities.includes(c))}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Intake field 4 — Collaboration Goals (checkboxes) */}
              <fieldset>
                <legend className="font-mono text-[11px] uppercase tracking-[0.25em] text-yellow-500">
                  Collaboration Goals
                </legend>
                <div className="mt-3 space-y-2">
                  {GOALS.map((g) => (
                    <label key={g} className="flex cursor-pointer items-start gap-3 text-sm text-stone-300">
                      <input
                        type="checkbox"
                        checked={goals.includes(g)}
                        onChange={() => toggleValue(goals, setGoals, g)}
                        className="mt-0.5 h-4 w-4 accent-yellow-700"
                      />
                      {g}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-yellow-700 px-6 py-3 font-semibold text-white hover:bg-yellow-600"
                >
                  Submit Partner Brief &amp; Alert Sign-Up
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.PARTNER_TRADE_DESK)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-700 px-6 py-3 font-semibold text-stone-100 hover:border-yellow-600 hover:text-yellow-500"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Trade Desk
                </a>
              </div>
            </form>

            <p className="mt-6 text-xs text-stone-400">
              The senior trade desk responds within {SLA_RESPONSE_WINDOW_HOURS} hours during desk
              hours.
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-wide text-stone-500">
              {WHATSAPP_DISPLAY}
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
