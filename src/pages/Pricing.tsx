import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Banknote,
  CalendarCheck,
  Camera,
  Check,
  ChevronDown,
  FileCheck,
  Lock,
  MessageCircle,
  ShieldCheck,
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
/* Data — published regional floors (§2.2)                             */
/* ------------------------------------------------------------------ */

interface TierSpec {
  name: string;
  bracket: string;
  badge?: string;
  dayRate: string;
  arcRate: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

interface CircuitSpec {
  id: string;
  tab: string;
  title: string;
  tiers: TierSpec[];
}

const TRUST_PILLS = [
  "Published Regional Floors",
  "Dual-Slot Stills + Cinema",
  "100% Protected Milestone Payments",
  "Zero Raw File Fees",
];

const CIRCUITS: CircuitSpec[] = [
  {
    id: "lahore",
    tab: "Lahore District",
    title: "Lahore District & Environs",
    tiers: [
      {
        name: "Core Crew",
        bracket: "Entry Production Floor",
        dayRate: "PKR 50,000",
        arcRate: "PKR 150,000",
        features: [
          "1 Lead Stills + 1 Cinema Op",
          "Dual-slot redundant backup",
          "300–400 Stills + 2–4m Reel",
          "Archival Lay-Flat Album",
          "FREE Raw Footage Ingest",
        ],
        cta: "Brief for Core Floor",
      },
      {
        name: "Senior Auteur",
        bracket: "Most Popular — 2× Floor",
        badge: "Most Popular",
        dayRate: "PKR 85,000",
        arcRate: "PKR 255,000",
        features: [
          "2 Stills + 2 Cinema (4 crew)",
          "4K Aerial Drone Coverage",
          "1 Luxury Flush-Mount Album",
          "Cinematic Teaser + Doc Cut",
          "FREE Raw Footage Ingest",
        ],
        cta: "Brief for Senior Auteur",
        featured: true,
      },
      {
        name: "Master Production",
        bracket: "Signature Studio Head",
        dayRate: "PKR 150,000+",
        arcRate: "PKR 450,000+",
        features: [
          "Studio Founder + 6–8 Crew",
          "Full Cinema Primes + Female Crew",
          "2 Heirloom Flush-Mounts",
          "Feature Documentary Film",
          "Priority Central Vaulting",
        ],
        cta: "Inquire for Master Date",
      },
    ],
  },
  {
    id: "twin-cities",
    tab: "Twin Cities (ISB/RWP)",
    title: "Twin Cities Desk (Islamabad / Rawalpindi)",
    tiers: [
      {
        name: "Core Crew",
        bracket: "Entry Production Floor",
        dayRate: "PKR 48,000",
        arcRate: "PKR 145,000",
        features: [
          "1 Lead Stills + 1 Cinema Op (2 crew)",
          "Lay-flat storybook album",
          "Highlight reel",
          "Uncompressed raw hand-off",
        ],
        cta: "Brief for Core Floor",
      },
      {
        name: "Senior Auteur",
        bracket: "Most Popular — 2× Floor",
        badge: "Most Popular",
        dayRate: "PKR 80,000",
        arcRate: "PKR 240,000",
        features: [
          "2 Stills + 2 Cinema Ops (4 crew)",
          "4K drone coverage",
          "Margalla portrait session",
          "30-page flush-mount album",
          "Raw hand-off",
        ],
        cta: "Brief for Senior Auteur",
        featured: true,
      },
      {
        name: "Master Production",
        bracket: "Signature Studio Head",
        dayRate: "PKR 140,000+",
        arcRate: "PKR 420,000+",
        features: [
          "Studio head + 6 crew",
          "Full cinema line glass",
          "Serena/cantonment protocol mastery",
          "2 heirloom albums",
        ],
        cta: "Inquire for Master Date",
      },
    ],
  },
  {
    id: "sialkot",
    tab: "Sialkot & Industrial Hub",
    title: "Founding Hub & Industrial Triangle (Sialkot / Gujranwala Hub)",
    tiers: [
      {
        name: "Core Crew",
        bracket: "Entry Production Floor",
        dayRate: "PKR 45,000",
        arcRate: "PKR 135,000",
        features: [
          "1 Lead Stills + 1 Cinema Op (2 crew)",
          "Chenab Club/Paris Road setups",
          "Lay-flat album",
          "Highlight reel",
          "Raw hand-off",
        ],
        cta: "Brief for Core Floor",
      },
      {
        name: "Senior Auteur",
        bracket: "Most Popular — 2× Floor",
        badge: "Most Popular",
        dayRate: "PKR 75,000",
        arcRate: "PKR 225,000",
        features: [
          "2 Stills + 2 Cinema Ops (4 crew)",
          "4K drone",
          "Estate portrait session",
          "30-page flush-mount album",
          "Raw hand-off",
        ],
        cta: "Brief for Senior Auteur",
        featured: true,
      },
      {
        name: "Master Production",
        bracket: "Signature Studio Head",
        dayRate: "PKR 120,000+",
        arcRate: "PKR 360,000+",
        features: [
          "Studio head + 5–6 crew",
          "Signature cinema primes",
          "Privacy floor ready",
          "2 archival albums",
          "Full doc film",
        ],
        cta: "Inquire for Master Date",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* §2.2 RateCardGrid — per-day / 3-day arc toggle                      */
/* ------------------------------------------------------------------ */

const RateCardGrid = ({ tiers, arcView }: { tiers: TierSpec[]; arcView: boolean }) => (
  <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
    {tiers.map((t) => (
      <article
        key={t.name}
        className={
          t.featured
            ? "relative border-2 border-yellow-700 bg-white shadow-lg md:-translate-y-2"
            : "border border-stone-200 bg-white"
        }
      >
        {t.badge ? (
          <div className="bg-yellow-700 py-1.5 text-center font-mono text-sm uppercase tracking-[0.12em] text-white">
            {t.badge}
          </div>
        ) : null}

        <div className="flex h-full flex-col p-6">
          <h3 className="font-playfair text-xl text-stone-900">{t.name}</h3>
          <p className="mt-0.5 text-sm uppercase tracking-[0.18em] text-stone-700">{t.bracket}</p>

          <div className="mt-5 border-b border-stone-100 pb-5">
            <p className="font-playfair text-3xl text-stone-900">
              {arcView ? t.arcRate : t.dayRate}
            </p>
            <p className="mt-1 text-sm text-stone-700">
              {arcView ? "complete 3-day wedding arc" : "per ceremony day"}
            </p>
            <p className="mt-1.5 font-mono text-sm tracking-wide text-stone-700">
              {arcView ? `${t.dayRate} / day` : `${t.arcRate} · 3-day arc`}
            </p>
          </div>

          <ul className="mt-5 flex-1 space-y-2.5">
            {t.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-stone-600">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>

          <Link
            to="/match"
            className={
              t.featured
                ? "mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-yellow-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-yellow-800"
                : "mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-800 hover:border-yellow-700 hover:text-yellow-800"
            }
          >
            {t.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    ))}
  </div>
);

/* ------------------------------------------------------------------ */
/* §2.3 The Street Math — 75k bait vs. network standard                */
/* ------------------------------------------------------------------ */

const STREET_TRAPS = [
  {
    label: "Trap 1: Raw Footage Ransom",
    amount: "+PKR 30,000",
    note: "Studio locks camera files until you pay",
  },
  {
    label: "Trap 2: Paper Quality \u201CUpgrade\u201D",
    amount: "+PKR 15,000",
    note: "Quoted album curls in humidity; pay extra",
  },
  {
    label: "Trap 3: Stage Tips & Overtime",
    amount: "+PKR 10,000",
    note: "Crew demands stage cash before leaving",
  },
];

const StreetMath = () => (
  <section className="border-y border-stone-200 bg-stone-100/60 px-6 py-16">
    <div className="mx-auto max-w-6xl">
      <p className="text-center font-mono text-sm uppercase tracking-[0.12em] text-yellow-800">
        The Street Math
      </p>
      <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
        Advertised 75k vs. real value.
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-stone-600">
        Why the street &ldquo;cheap&rdquo; rate is an illusion — and what the same family
        actually pays by the end.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Street bait-and-switch */}
        <div className="border border-stone-300 bg-white">
          <div className="border-b border-stone-200 bg-stone-50 px-6 py-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-stone-700">
              The Street Bait-and-Switch
            </h3>
            <p className="mt-1 text-sm text-stone-700">
              Advertised as &ldquo;75,000 PKR for 3 Days&rdquo;
            </p>
          </div>
          <div className="px-6 py-5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-medium text-stone-700">Advertised Upfront Rate</span>
              <span className="font-playfair text-xl text-stone-900">PKR 75,000</span>
            </div>
            <p className="mt-1 text-sm text-stone-700">
              Solo shooter, single SD card, zero backup
            </p>

            <ul className="mt-5 space-y-4">
              {STREET_TRAPS.map((t) => (
                <li key={t.label} className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-sm font-medium text-stone-800">{t.label}</span>
                      <span className="text-sm font-semibold text-red-700">{t.amount}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-stone-700">{t.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-stone-200 bg-stone-50 px-6 py-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-bold uppercase tracking-[0.12em] text-stone-700">
                Real Cash Paid Out
              </span>
              <span className="font-playfair text-2xl text-stone-900">PKR 130,000</span>
            </div>
            <p className="mt-1 text-sm text-red-700">+ 8 months of stress &amp; unbacked files</p>
          </div>
        </div>

        {/* Network standard */}
        <div className="border-2 border-yellow-700 bg-white shadow-lg">
          <div className="border-b border-yellow-700/20 bg-yellow-700/5 px-6 py-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-yellow-800">
              The Photo Studio Network Standard
            </h3>
            <p className="mt-1 text-sm text-stone-700">All-Inclusive Entry Floor: 135,000 PKR</p>
          </div>
          <div className="px-6 py-5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-medium text-stone-700">
                Published Entry Floor (3 Days)
              </span>
              <span className="font-playfair text-xl text-stone-900">PKR 135,000</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              <li className="flex items-start gap-2 text-sm text-stone-600">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                1 Lead Stills + 1 Cinema Op (Both Days)
              </li>
              <li className="flex items-start gap-2 text-sm text-stone-600">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                Dual-slot redundant backup on set
              </li>
            </ul>

            <ul className="mt-5 space-y-4">
              {[
                {
                  label: "Raw Files Freely Ingested",
                  note: "Ingested to central vault within 48h of wrap",
                },
                {
                  label: "Lay-Flat Archival Album",
                  note: "Thermal photographic sheets, lay-flat",
                },
                {
                  label: "Zero Stage Haggling",
                  note: "Locked milestone contract; zero cash tips",
                },
              ].map((r) => (
                <li key={r.label}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm font-medium text-stone-800">{r.label}</span>
                    <span className="text-sm font-semibold uppercase tracking-wide text-yellow-800">
                      Included
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-stone-700">{r.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-yellow-700/20 bg-yellow-700/5 px-6 py-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-bold uppercase tracking-[0.12em] text-yellow-800">
                Real Cash Paid Out
              </span>
              <span className="font-playfair text-2xl text-stone-900">PKR 135,000</span>
            </div>
            <p className="mt-1 text-sm text-emerald-700">
              + Guaranteed vault backup &amp; protected milestone payments
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* §2.4 The Guild Shield — supplier flywheel                           */
/* ------------------------------------------------------------------ */

const GUILD_CARDS = [
  {
    icon: ShieldCheck,
    title: "Depersonalized Pricing",
    body: "Relatives pressure studio heads to work for pennies. By referring families to our published rates, the studio protects their value without awkward personal haggling.",
  },
  {
    icon: Banknote,
    title: "100% Cash Realization",
    body: "In Pakistan, studios lose 30% of income to unpaid balances. Through protected milestone payments, studios receive shooting pay within 48 hours of verified raw-card ingest—ending ghosted edits.",
  },
  {
    icon: Camera,
    title: "Syndicate Equipment",
    body: "Instead of shooting on worn-out consumer gear, our teams access FX3/FX6 bodies, prime glass, and lighting rigs from the collective—elevating your film quality without gear debt.",
  },
];

const GuildShield = () => (
  <section className="px-6 py-16">
    <div className="mx-auto max-w-6xl">
      <p className="text-center font-mono text-sm uppercase tracking-[0.12em] text-yellow-800">
        The Guild Shield
      </p>
      <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
        Why independent studios send you here.
      </h2>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {GUILD_CARDS.map((c) => (
          <div key={c.title} className="border border-stone-200 bg-white p-6">
            <c.icon className="h-7 w-7 text-yellow-700" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-4 font-playfair text-lg text-stone-900">{c.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{c.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* §2.5 The 3-Step Milestone Stepper (config-driven percentages)       */
/* ------------------------------------------------------------------ */

const MilestoneStepper = () => (
  <section className="border-y border-stone-200 bg-white px-6 py-16">
    <div className="mx-auto max-w-6xl">
      <p className="text-center font-mono text-sm uppercase tracking-[0.12em] text-yellow-800">
        Protected Milestone Payments
      </p>
      <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
        Three milestones. Zero surprises.
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-stone-600">
        Simple payment milestones — your money is never exposed before your crew is.
      </p>

      <div className="relative mt-12 grid gap-8 md:grid-cols-3">
        <div
          className="absolute left-0 right-0 top-5 hidden border-t border-dashed border-stone-300 md:block"
          aria-hidden="true"
        />
        {[
          {
            icon: CalendarCheck,
            step: "Step 1",
            title: `${DEPOSIT_TARGET_FLOOR_PERCENT}% at Booking`,
            body: "Secures the lead artist\u2019s calendar against an estimated quote. The fee sits in desk custody until T-14 — zero equipment or crew funds are spent at this stage.",
          },
          {
            icon: Lock,
            step: "Step 2",
            title: `${DEPOSIT_TARGET_CEILING_PERCENT}% of the Exact Quote (By T-14)`,
            body: "The exact quote is locked 14 days before your first event. The top-up funds second cameras, cinema gear leases, and transport logistics.",
          },
          {
            icon: FileCheck,
            step: "Step 3",
            title: "Final 30% Before First Call Time",
            body: "Due before first call time on the first shooting day. Raw files are released at 90% and editing starts at 100% — crew payouts stay gated behind verified media ingest, never the other way around.",
          },
        ].map((s) => (
          <div key={s.step} className="relative text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-yellow-700/40 bg-[#faf9f7]">
              <s.icon className="h-5 w-5 text-yellow-700" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <p className="mt-4 font-mono text-sm uppercase tracking-[0.12em] text-stone-700">
              {s.step}
            </p>
            <h3 className="mt-1.5 font-playfair text-xl text-stone-900">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-stone-600">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* §2.6 PricingFAQ — collapsible drawers                               */
/* ------------------------------------------------------------------ */

const FAQS = [
  {
    q: "Why don't you offer a 75,000 PKR 3-day package?",
    a: "Because a 75k package cannot pay competent second shooters, maintain equipment backups, or provide archival albums without extorting the family for file ransoms later. Our 135k entry floor is the true cost of complete, professional 2-operator coverage.",
  },
  {
    q: "Why do most families choose the Senior Auteur tier (225k–255k PKR)?",
    a: "A wedding happens once. For double the entry floor, families get 4 crew members, 4K aerial drone footage, luxury flush-mount albums, and dedicated female operators for segregated ladies' halls.",
  },
  {
    q: "Are raw unedited files really free?",
    a: "Yes. All uncompressed raw stills and video files are backed up to our central vault within 48 hours of wrap and handed over freely upon request. We never charge file ransoms.",
  },
  {
    q: "What happens if our dates shift or an emergency occurs?",
    a: "Up to 14 days before your event (T-14), half of your 25% booking fee is refunded and every amount above it comes back in full. Inside T-14, balances are non-refundable but may transfer as desk-issued credit, subject to studio availability.",
  },
  {
    q: "Can the desk also handle venue, decor, catering and hospitality?",
    a: "Yes — optional event coordination is arranged by the desk separately from your media coverage. It is quoted on its own, and your photography and film booking never depends on it.",
  },
];

const PricingFAQ = () => (
  <section className="px-6 py-16">
    <div className="mx-auto max-w-3xl">
      <p className="text-center font-mono text-sm uppercase tracking-[0.12em] text-yellow-800">
        Quick Answers
      </p>
      <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
        For Abbu &amp; the family council.
      </h2>

      <div className="mt-10 border-t border-stone-200">
        {FAQS.map((f) => (
          <details key={f.q} className="group border-b border-stone-200">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left">
              <span className="font-medium text-stone-800">{f.q}</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-stone-700 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="pb-5 text-sm leading-relaxed text-stone-600">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const Pricing = () => {
  const [circuitIdx, setCircuitIdx] = useState(0);
  const [arcView, setArcView] = useState(false);
  const circuit = CIRCUITS[circuitIdx];

  return (
    <>
      <SEO
        title="Transparent Wedding Photography Pricing & Day Rates | Photo Studio Network"
        description="Published wedding photography rate floors across Lahore, Islamabad, and Sialkot. Complete 3-day arcs from 135k PKR; senior cinema ensembles at 225k PKR. Zero raw footage ransoms."
        canonical="/pricing"
        keywords="wedding photography rates Pakistan, shaadi photography cost Lahore, 3 day wedding package price Islamabad, Sialkot wedding photographer rates, wedding media pricing guide"
      />

      <div className="bg-background text-foreground">
        {/* ── 1. Hero ─────────────────────────────────────────────── */}
        <section className="px-6 pb-12 pt-16 text-center md:pt-20">
          <p className="font-mono text-sm uppercase tracking-[0.12em] text-yellow-800">
            Transparent Wedding Economics
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl font-playfair text-4xl text-stone-900 md:text-5xl">
            Real production rates. Zero hidden ransoms.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-stone-600">
            Social media is flooded with cheap 75,000 PKR wedding packages that end in unbacked
            memory cards, missing second shooters, and 30,000 PKR raw footage ransoms. We publish
            authentic, all-inclusive production floors across Pakistan—guaranteeing your crew is
            funded, your files are vaulted centrally, and your price never changes after the stage
            clears.
          </p>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {TRUST_PILLS.map((p) => (
              <li
                key={p}
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-sm font-medium text-stone-600"
              >
                <Check className="h-3.5 w-3.5 text-yellow-700" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>

          {/* Circuit switcher */}
          <div
            className="mt-10 inline-flex flex-wrap justify-center gap-2 rounded-full border border-stone-200 bg-white p-1.5"
            role="group"
            aria-label="Regional circuit"
          >
            {CIRCUITS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={i === circuitIdx}
                onClick={() => setCircuitIdx(i)}
                className={
                  i === circuitIdx
                    ? "rounded-full bg-yellow-700 px-4 py-2 text-sm font-semibold text-white md:text-sm"
                    : "rounded-full px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-100 hover:text-stone-800 md:text-sm"
                }
              >
                {c.tab}
              </button>
            ))}
          </div>
        </section>

        {/* ── 2. Rate cards ───────────────────────────────────────── */}
        <section id="rate-cards" className="px-6 pb-16">
          <div className="mx-auto mb-8 max-w-6xl">
            <h2 className="text-center font-playfair text-2xl text-stone-900 md:text-3xl">
              {circuit.title}
            </h2>
            <div className="mt-5 flex justify-center">
              <div className="inline-flex rounded-full border border-stone-200 bg-white p-1">
                <button
                  type="button"
                  aria-pressed={!arcView}
                  onClick={() => setArcView(false)}
                  className={
                    !arcView
                      ? "rounded-full bg-stone-900 px-4 py-1.5 text-sm font-semibold text-white"
                      : "rounded-full px-4 py-1.5 text-sm font-semibold text-stone-700 hover:text-stone-800"
                  }
                >
                  Per Day
                </button>
                <button
                  type="button"
                  aria-pressed={arcView}
                  onClick={() => setArcView(true)}
                  className={
                    arcView
                      ? "rounded-full bg-stone-900 px-4 py-1.5 text-sm font-semibold text-white"
                      : "rounded-full px-4 py-1.5 text-sm font-semibold text-stone-700 hover:text-stone-800"
                  }
                >
                  3-Day Arc
                </button>
              </div>
            </div>
          </div>
          <RateCardGrid tiers={circuit.tiers} arcView={arcView} />
        </section>

        {/* ── 3. Street math ──────────────────────────────────────── */}
        <StreetMath />

        {/* ── 4. Guild shield ─────────────────────────────────────── */}
        <GuildShield />


        {/* ── 7. Concierge bar ────────────────────────────────────── */}
        <section className="bg-stone-950 px-6 py-16 text-center">
          <p className="font-mono text-sm uppercase tracking-[0.12em] text-yellow-500">
            Need an exact configuration?
          </p>
          <h2 className="mx-auto mt-3 max-w-xl font-playfair text-3xl text-stone-50">
            Calculate your celebration with the desk.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-700">
            Submit your dates and requirements. Receive a verified studio match and exact quote
            within {SLA_RESPONSE_WINDOW_HOURS} hours.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/match"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-700 px-6 py-3 font-semibold text-white hover:bg-yellow-600"
            >
              Estimate Your Celebration
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.PRICING_DESK)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-stone-700 px-6 py-3 font-semibold text-stone-100 hover:border-yellow-600 hover:text-yellow-500"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Consult Desk on WhatsApp
            </a>
          </div>
          <p className="mt-4 font-mono text-sm tracking-wide text-stone-700">
            {WHATSAPP_DISPLAY}
          </p>
        </section>
      </div>
    </>
  );
};

export default Pricing;
