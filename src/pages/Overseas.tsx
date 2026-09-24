import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Banknote,
  CalendarCheck,
  Check,
  ChevronDown,
  Cloud,
  FileCheck,
  Globe,
  Lock,
  MessageCircle,
  MessageSquare,
  PackageCheck,
  ShieldCheck,
  Users,
  Video,
} from "lucide-react";
import SEO from "@/components/SEO";
import {
  DEPOSIT_TARGET_CEILING_PERCENT,
  DEPOSIT_TARGET_FLOOR_PERCENT,
  SLA_RESPONSE_WINDOW_HOURS,
} from "@/config/deskConfig";
import {
  buildWhatsAppHref,
  CHROME_WHATSAPP_PREFILLS,
  WHATSAPP_DISPLAY,
} from "@/lib/whatsapp";

/* ------------------------------------------------------------------ */
/* Data — currency tiers mapped to published PKR floors (§2.4)         */
/* ------------------------------------------------------------------ */

type CurrencyId = "GBP" | "USD" | "AED" | "PKR";

const CURRENCIES: { id: CurrencyId; tab: string }[] = [
  { id: "GBP", tab: "GBP £" },
  { id: "USD", tab: "USD $" },
  { id: "AED", tab: "AED / SAR" },
  { id: "PKR", tab: "PKR ₨" },
];

interface OverseasTier {
  name: string;
  bracket: string;
  badge?: string;
  price: Record<CurrencyId, string>;
  /** The binding transactional figure — PKR published domestic floor. */
  pkrArc: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

const OVERSEAS_TIERS: OverseasTier[] = [
  {
    name: "Core Production Crew",
    bracket: "Entry All-Inclusive Arc",
    price: {
      GBP: "~£420",
      USD: "~$530",
      AED: "~1,950 AED",
      PKR: "PKR 135,000–150,000",
    },
    pkrArc: "PKR 135,000–150,000 · 3-Day Arc",
    features: [
      "1 Lead Stills + 1 Cinema Op",
      "Dual-slot backup on set",
      "Complete 3-day arc coverage",
      "Archival Lay-Flat Album",
      "Cloud Gallery & Free Raw",
      "Optional Int'l Album Courier",
    ],
    cta: "Select Core Arc",
  },
  {
    name: "Senior Auteur Ensemble",
    bracket: "Most Popular Diaspora Tier",
    badge: "Most Popular",
    price: {
      GBP: "~£790",
      USD: "~$1,000",
      AED: "~3,650 AED",
      PKR: "PKR 225,000–255,000",
    },
    pkrArc: "PKR 225,000–255,000 · 3-Day Arc",
    features: [
      "2 Stills + 2 Cinema (4 crew)",
      "4K Aerial Drone Coverage",
      "1 Luxury Flush-Mount Album",
      "Cinematic Teaser + Doc Cut",
      "Worldwide Cloud Access",
      "Insured Int'l Album Courier",
    ],
    cta: "Select Senior Auteur",
    featured: true,
  },
  {
    name: "Master Cinema Production",
    bracket: "Signature Studio Head",
    price: {
      GBP: "~£1,400+",
      USD: "~$1,750+",
      AED: "~6,400 AED",
      PKR: "PKR 450,000+",
    },
    pkrArc: "PKR 450,000+ · 3-Day Arc",
    features: [
      "Studio Head + 6–8 Crew",
      "Full Cinema Primes + Female Crew",
      "2 Heirloom Flush-Mounts",
      "4K Feature Documentary Film",
      "Priority Master Vaulting",
      "White-Glove Direct Courier",
    ],
    cta: "Inquire for Master Date",
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.2 The Overseas Tax Trap                                   */
/* ------------------------------------------------------------------ */

const TRAP_ROWS = [
  {
    label: "Arbitrary Overseas Rate",
    value: "£2,800–£4,500",
    note: "Rates quietly doubled upon foreign enquiry",
  },
  {
    label: "Informal Payment Risk",
    value: "HIGH",
    note: "Cash sent to personal bank accounts; no contract, zero legal recourse",
  },
  {
    label: "Ground Coordination",
    value: "CHAOTIC",
    note: "Local uncle/chachi pressured to visit studio to negotiate; conflicting promises",
  },
  {
    label: "Turnaround & Delivery",
    value: "HOSTAGE",
    note: "Couple returns abroad; studio ghosts DMs; requires relatives to pick up buggy USBs",
  },
];

const PARITY_ROWS = [
  {
    label: "Published Rate Floor (3 Days)",
    value: "£420–£790",
    note: "Exact same published rates local families pay",
  },
  {
    label: "Segregated Protected Milestone Payments",
    value: "GUARANTEED",
    note: "Funds secured in protected milestone payments; released only upon vault ingest and client sign-off",
  },
  {
    label: "Dual-Liaison Coordination",
    value: "STRUCTURED",
    note: "Desk coordinates physical logistics with local elders while you hold contract veto",
  },
  {
    label: "Global Cloud Vault + Courier",
    value: "INCLUDED",
    note: "Raw cards in vault at 48h; high-res gallery online; flush-mount albums shipped by DHL",
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.3 Dual-Liaison feature cards                              */
/* ------------------------------------------------------------------ */

const LIAISON_CARDS = [
  {
    icon: ShieldCheck,
    title: "You Hold the Contractual Reins",
    body: "Your local relatives shouldn't have to carry bags of cash or negotiate package details. You sign the digital brief, set the privacy standards, approve the moodboard, and authorize milestone releases from your phone.",
  },
  {
    icon: Users,
    title: "We Respect Local Family Elders",
    body: "Our regional coordinators liaise directly with your nominated ground contact (Mamu, Chacha, or wedding planner) in Urdu or Punjabi. We confirm stage timings, sound setups, and venue permits with gracious set adab—zero friction for your family.",
  },
  {
    icon: Globe,
    title: "Time-Zone Aligned Support",
    body: "No waiting 12 hours for a vague WhatsApp voice note. The overseas desk operates dedicated shifts covering GMT (UK), EST/PST (US/Canada), and GST (Gulf), guaranteeing prompt brief reviews and video consultations.",
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.6 Diaspora FAQ                                            */
/* ------------------------------------------------------------------ */

const FAQS = [
  {
    q: "How do we know we won't be charged an \u201Coverseas markup\u201D?",
    a: "Our rates are published openly on our platform. The rate you are quoted is tied directly to our published domestic regional floors in Lahore, Islamabad, and Sialkot. We never adjust pricing based on your phone country code or location.",
  },
  {
    q: "Can we schedule a video consultation before booking?",
    a: "Yes. The senior desk coordinates private video calls over Google Meet or WhatsApp during UK (GMT), US (EST/CST), or Gulf (GST) evening hours to review your schedule, venue lighting, privacy requirements, and portfolio preferences.",
  },
  {
    q: "Who handles day-of coordination if we only arrive in Pakistan 3 days before the Mehndi?",
    a: "That is the standard timeline for overseas couples. You designate a local ground contact (such as a Mamu, Chacha, or coordinator). Our team handles call times, venue access permits, and stage briefings with them in Pakistan, while all creative directives and contract terms remain locked with you.",
  },
  {
    q: "How do we get our physical albums if we leave Pakistan right after the Walima?",
    a: "Because luxury flush-mount albums take 4–6 weeks for thermal binding and quality inspection, we ship your finished albums directly to your international address via insured DHL Express with end-to-end tracking.",
  },
  {
    q: "What if our flight dates or wedding days shift due to visa or travel issues?",
    a: "Up to 14 days before your first scheduled date (T-14), date changes are accommodated at zero penalty subject to lead artist availability, or transferred seamlessly to an equivalent accredited collective studio.",
  },
];

/* ------------------------------------------------------------------ */
/* §3.1 Service JSON-LD                                                */
/* ------------------------------------------------------------------ */

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Overseas Diaspora Wedding Media Concierge",
  serviceType: "International Wedding Media Coordination",
  provider: {
    "@type": "Organization",
    name: "Photo Studio Network",
    url: "https://photo-studio.online",
  },
  areaServed: [
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "Canada" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Saudi Arabia" },
    { "@type": "Country", name: "Pakistan" },
  ],
  description:
    "Remote wedding media planning for overseas Pakistani diaspora. Published domestic rate parity, digital protected milestone payments, local relative coordination, and insured worldwide delivery.",
};

/* ------------------------------------------------------------------ */
/* Currency tier card                                                  */
/* ------------------------------------------------------------------ */

const OverseasTierCard = ({ tier, currency }: { tier: OverseasTier; currency: CurrencyId }) => (
  <article
    className={
      tier.featured
        ? "relative border-2 border-yellow-700 bg-white shadow-lg md:-translate-y-2"
        : "border border-stone-200 bg-white"
    }
  >
    {tier.badge ? (
      <div className="bg-yellow-700 py-1.5 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-white">
        {tier.badge}
      </div>
    ) : null}

    <div className="flex h-full flex-col p-6">
      <h3 className="font-playfair text-xl text-stone-900">{tier.name}</h3>
      <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-stone-400">{tier.bracket}</p>

      <div className="mt-5 border-b border-stone-100 pb-5">
        <p className="font-playfair text-3xl text-stone-900">{tier.price[currency]}</p>
        <p className="mt-1 text-sm text-stone-500">
          {currency === "PKR" ? "binding 3-day arc floor" : "approximate · 3-day arc"}
        </p>
        <p className="mt-1.5 font-mono text-[11px] tracking-wide text-stone-400">
          Binding: {tier.pkrArc}
        </p>
      </div>

      <ul className="mt-5 flex-1 space-y-2.5">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-stone-600">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>

      <Link
        to="/match?source=overseas"
        className={
          tier.featured
            ? "mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-yellow-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-yellow-800"
            : "mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-800 hover:border-yellow-700 hover:text-yellow-800"
        }
      >
        {tier.cta}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  </article>
);

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const Overseas = () => {
  const [currency, setCurrency] = useState<CurrencyId>("GBP");

  return (
    <>
      <SEO
        title="Overseas Pakistani Wedding Photography Desk | Photo Studio Network"
        description="Plan your Pakistan wedding from the UK, US, Canada, or Gulf with complete peace of mind. Published domestic rate parity, zero overseas markups, remote protected milestone payments, and DHL album delivery."
        canonical="/overseas"
        keywords="overseas pakistani wedding photography, book wedding photographer pakistan from uk, wedding videography lahore from abroad, british pakistani shaadi photographer, diaspora wedding photography pakistan, wedding photo payment protection pakistan"
        jsonLd={SERVICE_JSON_LD}
      />

      <main className="bg-[#faf9f7] text-stone-800">
        {/* ── 1. Hero ─────────────────────────────────────────────── */}
        <section className="px-6 pb-12 pt-16 text-center md:pt-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
            The Overseas Diaspora Concierge
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl font-playfair text-4xl text-stone-900 md:text-5xl">
            Planning your Pakistan wedding from abroad? Zero overseas tax. 100% remote certainty.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-stone-600">
            The moment most Pakistani studios see a +44, +1, or +971 number, rates double and
            coordination turns into chaotic voice notes. We offer direct parity with our published
            domestic rate floors, contract terms in plain English, remote protected milestone payments, and
            dedicated coordinators aligned to GMT, EST, and GST.
          </p>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {[
              "Published Domestic Rate Parity",
              "Wise / International Wire Transfer",
              "Dedicated Ground Liaison Protocol",
              "Insured Worldwide Album Courier",
            ].map((p) => (
              <li
                key={p}
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-600"
              >
                <Check className="h-3.5 w-3.5 text-yellow-700" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>

          {/* Currency switcher */}
          <div
            className="mt-10 inline-flex flex-wrap justify-center gap-2 rounded-full border border-stone-200 bg-white p-1.5"
            role="group"
            aria-label="Reference currency"
          >
            {CURRENCIES.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={c.id === currency}
                onClick={() => setCurrency(c.id)}
                className={
                  c.id === currency
                    ? "rounded-full bg-yellow-700 px-4 py-2 text-xs font-semibold text-white md:text-sm"
                    : "rounded-full px-4 py-2 text-xs font-semibold text-stone-500 hover:bg-stone-100 hover:text-stone-800 md:text-sm"
                }
              >
                {c.tab}
              </button>
            ))}
          </div>
        </section>

        {/* ── 2. The Overseas Tax Trap ────────────────────────────── */}
        <section className="border-y border-stone-200 bg-stone-100/60 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              The Overseas Tax Trap
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Street gouging vs. our published parity.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-stone-600">
              The +150% foreign dialing-code markup is arbitrary — and avoidable.
            </p>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {/* Street studio */}
              <div className="border border-stone-300 bg-white">
                <div className="border-b border-stone-200 bg-stone-50 px-6 py-4">
                  <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-stone-700">
                    The Unregulated Street Studio
                  </h3>
                  <p className="mt-1 text-sm text-stone-500">
                    The +44 / +1 / +971 WhatsApp Markup
                  </p>
                </div>
                <ul className="space-y-4 px-6 py-5">
                  {TRAP_ROWS.map((r) => (
                    <li key={r.label} className="flex items-start gap-3">
                      <AlertTriangle
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="text-sm font-medium text-stone-800">{r.label}</span>
                          <span className="text-sm font-semibold uppercase text-red-700">
                            {r.value}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-stone-400">{r.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Network standard */}
              <div className="border-2 border-yellow-700 bg-white shadow-lg">
                <div className="border-b border-yellow-700/20 bg-yellow-700/5 px-6 py-4">
                  <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-yellow-800">
                    The Photo Studio Network Standard
                  </h3>
                  <p className="mt-1 text-sm text-stone-500">
                    Strict Domestic Rate Floor Parity
                  </p>
                </div>
                <ul className="space-y-4 px-6 py-5">
                  {PARITY_ROWS.map((r) => (
                    <li key={r.label} className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700"
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="text-sm font-medium text-stone-800">{r.label}</span>
                          <span className="text-sm font-semibold uppercase text-yellow-800">
                            {r.value}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-stone-400">{r.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. The Dual-Liaison Engine ──────────────────────────── */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              The Dual-Liaison Engine
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Remote lead + local Mamu — without losing vision.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-stone-600">
              Keep creative and contractual control while delegating physical day-of logistics to
              relatives in Pakistan.
            </p>

            <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
              {/* Overseas client */}
              <div className="border border-stone-200 bg-white p-6 text-center">
                <Globe className="mx-auto h-7 w-7 text-yellow-700" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-3 font-playfair text-lg text-stone-900">
                  Overseas Client (You)
                </h3>
                <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-stone-400">
                  London / New York / Dubai
                </p>
                <ul className="mt-4 space-y-2 text-left">
                  {[
                    "Controls master brief & dates",
                    "Selects visual aesthetic",
                    "Holds digital contract & veto",
                    "Releases milestone payment",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-stone-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
                <ArrowDown />
              </div>

              {/* Local liaison */}
              <div className="border border-stone-200 bg-white p-6 text-center">
                <Users className="mx-auto h-7 w-7 text-yellow-700" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-3 font-playfair text-lg text-stone-900">
                  Local Liaison (Ground Team)
                </h3>
                <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-stone-400">
                  Lahore / Pindi / Sialkot
                </p>
                <ul className="mt-4 space-y-2 text-left">
                  {[
                    "Nominated local family point (e.g., Mamu, Chacha, or Sister)",
                    "Handles hall access & passes",
                    "Coordinates stage decor calls",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-stone-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
                <ArrowDown />
              </div>
            </div>

            {/* Desk band */}
            <div className="mx-auto mt-6 max-w-4xl border-2 border-yellow-700 bg-stone-950 p-6 text-center">
              <MessageSquare
                className="mx-auto h-6 w-6 text-yellow-500"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="mt-3 font-playfair text-xl text-stone-50">
                The Photo Studio Network Booking Desk
              </h3>
              <p className="mt-1 text-sm text-stone-300">
                Single point of communication. Aligned to your operational time zone.
              </p>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-400">
                We keep your local elders informed with gracious set adab, while keeping your
                contract, footage, and money 100% digitally secured.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {LIAISON_CARDS.map((c) => (
                <div key={c.title} className="border border-stone-200 bg-white p-6">
                  <c.icon className="h-7 w-7 text-yellow-700" strokeWidth={1.5} aria-hidden="true" />
                  <h4 className="mt-4 font-playfair text-lg text-stone-900">{c.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. Estimated currency tiers ─────────────────────────── */}
        <section className="border-y border-stone-200 bg-white px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              Estimated International Rate Equivalents
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Direct conversion of published PKR floors.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-stone-500">
              Approximate benchmarks at current exchange rates. PKR remains the binding
              transactional currency — every card shows the binding floor.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {OVERSEAS_TIERS.map((t) => (
                <OverseasTierCard key={t.name} tier={t} currency={currency} />
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Remote protected milestone payments & courier ──────────────────────────── */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              Remote Protected Milestone Payments &amp; Courier
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Pay safely from abroad. Receive everything at home.
            </h2>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {/* Protected Milestone Payments */}
              <div className="border border-stone-200 bg-white p-6 md:p-8">
                <Banknote className="h-7 w-7 text-yellow-700" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4 font-playfair text-xl text-stone-900">
                  1. Frictionless Remote Protected Milestone Payments
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  <span className="font-semibold text-stone-800">
                    Zero Informal Cash Hand-offs:
                  </span>{" "}
                  Never wire money to an unverified individual's personal account. Payments clear
                  safely through international wire (SWIFT), Wise, or foreign debit/credit rails
                  into the network's corporate collection account.
                </p>

                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.25em] text-stone-400">
                  The 3-Step Remote Settlement
                </p>
                <ol className="mt-3 space-y-3.5">
                  <li className="flex items-start gap-3 text-sm text-stone-600">
                    <CalendarCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="font-semibold text-stone-800">
                        {DEPOSIT_TARGET_FLOOR_PERCENT}% Date Lock:
                      </span>{" "}
                      Blocks your lead artist's calendar exclusively.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-stone-600">
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                    <span>
                      <span className="font-semibold text-stone-800">{DEPOSIT_TARGET_CEILING_PERCENT}% at T-14:</span>{" "}
                      Locks your exact crew, shared equipment, and travel logistics 14
                      days before your first event.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-stone-600">
                    <FileCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="font-semibold text-stone-800">Final 30%:</span>{" "}
                      Requested before the first day of shooting; your ground contact can settle in cash with our liaison at wrap where agreed. Post-production funds remain locked under the Secured Milestone Protocol
                      until you approve your films online.
                    </span>
                  </li>
                </ol>
              </div>

              {/* Vault & courier */}
              <div className="border border-stone-200 bg-white p-6 md:p-8">
                <Cloud className="h-7 w-7 text-yellow-700" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4 font-playfair text-xl text-stone-900">
                  2. The Secure Media Vault &amp; Global Courier
                </h3>
                <ul className="mt-5 space-y-5">
                  <li>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-yellow-700" aria-hidden="true" />
                      <p className="text-sm font-semibold text-stone-800">
                        24–48h Central Vault Ingest
                      </p>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">
                      Even after you board your flight home, your camera files are safe. Raw
                      footage is ingested into our central digital vault before shooting crews
                      receive their payouts.
                    </p>
                  </li>
                  <li>
                    <div className="flex items-center gap-2">
                      <Video className="h-4 w-4 text-yellow-700" aria-hidden="true" />
                      <p className="text-sm font-semibold text-stone-800">
                        Private Cloud Streaming
                      </p>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">
                      High-bitrate cinematic teasers, documentary cuts, and full-resolution stills
                      galleries accessible via private, expirable web links for your family in the
                      UK, US, or Gulf.
                    </p>
                  </li>
                  <li>
                    <div className="flex items-center gap-2">
                      <PackageCheck className="h-4 w-4 text-yellow-700" aria-hidden="true" />
                      <p className="text-sm font-semibold text-stone-800">
                        Insured Doorstep Album Delivery
                      </p>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">
                      Your hand-bound, lay-flat photographic albums are securely packaged and
                      dispatched via tracked DHL Express or FedEx directly to your home abroad—
                      with zero reliance on busy local cousins to package and mail them.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── 6. Diaspora FAQ ─────────────────────────────────────── */}
        <section className="border-t border-stone-200 bg-white px-6 py-16">
          <div className="mx-auto max-w-3xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              Diaspora FAQ
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Quick answers for overseas brides &amp; parents.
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

        {/* ── 7. Concierge bar ────────────────────────────────────── */}
        <section className="bg-stone-950 px-6 py-16 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-500">
            Direct Diaspora Intake
          </p>
          <h2 className="mx-auto mt-3 max-w-xl font-playfair text-3xl text-stone-50">
            Brief the overseas desk for your celebration.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-400">
            Submit your tentative dates and cities. A senior coordinator reviews calendar
            availability and replies with an exact quote within {SLA_RESPONSE_WINDOW_HOURS} hours
            in your time zone.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/match?source=overseas"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-700 px-6 py-3 font-semibold text-white hover:bg-yellow-600"
            >
              Start Overseas Brief
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.OVERSEAS_DESK)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-stone-700 px-6 py-3 font-semibold text-stone-100 hover:border-yellow-600 hover:text-yellow-500"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp the Overseas Desk
            </a>
          </div>
          <p className="mt-4 font-mono text-[11px] tracking-wide text-stone-500">
            {WHATSAPP_DISPLAY}
          </p>
        </section>
      </main>
    </>
  );
};

/** Decorative connector between the liaison cards and the desk band. */
const ArrowDown = () => (
  <div className="mt-4 flex justify-center" aria-hidden="true">
    <ArrowRight className="h-4 w-4 rotate-90 text-stone-300" />
  </div>
);

export default Overseas;
