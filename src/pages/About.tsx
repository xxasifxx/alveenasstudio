import { Link } from "react-router-dom";
import {
  Anchor,
  ArrowRight,
  Ban,
  Bot,
  Building2,
  ChevronDown,
  Database,
  FileCheck,
  FileSignature,
  Flower2,
  Gem,
  Handshake,
  HardDrive,
  HeartHandshake,
  Landmark,
  Lock,
  MapPin,
  MessageCircle,
  ScrollText,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import SEO from "@/components/SEO";
import { DESK_BUSINESS_HOURS, SLA_RESPONSE_WINDOW_HOURS } from "@/config/deskConfig";
import { buildWhatsAppHref, CHROME_WHATSAPP_PREFILLS, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

/* ------------------------------------------------------------------ */
/* SEO — §3.1 AboutPage + Organization schema                          */
/* ------------------------------------------------------------------ */

const ABOUT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Photo Studio Network",
  description:
    "Institutional trade roots, governance standards, and production underwriting model of Photo Studio Network.",
  mainEntity: {
    "@type": "Organization",
    name: "Photo Studio Network",
    url: "https://photo-studio.online",
    foundingLocation: {
      "@type": "City",
      name: "Sialkot",
    },
    areaServed: [
      { "@type": "City", name: "Lahore" },
      { "@type": "City", name: "Islamabad" },
      { "@type": "City", name: "Rawalpindi" },
      { "@type": "City", name: "Sialkot" },
      { "@type": "City", name: "Gujranwala" },
    ],
    knowsAbout: [
      "Wedding Photography Underwriting",
      "Milestone Protection Governance",
      "Purdah and Ladies-Only Event Media",
      "Anti-Hostage Data Vaulting",
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Data — §2.1 credibility badges                                      */
/* ------------------------------------------------------------------ */

const CREDIBILITY_BADGES = [
  { icon: MapPin, label: "Founded in Sialkot Industrial Triangle" },
  { icon: FileSignature, label: "Merchant of Record Legal Backing" },
  { icon: Building2, label: "Active Physical Production Desks" },
  { icon: Lock, label: "Central Vault Data Underwrite" },
];

/* ------------------------------------------------------------------ */
/* Data — §2.2 genesis: the broken handshake economy                   */
/* ------------------------------------------------------------------ */

const CLIENT_TRAUMA = [
  {
    title: "Date Swapping",
    body: "Studios taking deposits, then swapping themselves out for junior freelancers when a bigger wedding called.",
  },
  {
    title: "Hostage Footage",
    body: "Six-month ghosting, lost SD cards, and arbitrary 40,000 PKR ransoms demanded just to release unedited files.",
  },
  {
    title: "Purdah Violations",
    body: "Male assistants barging into ladies' halls, and private family dances leaking onto public TikTok reels.",
  },
];

const STUDIO_BOTTLENECK = [
  {
    title: "Uncollected Balances",
    body: "Families withholding final 30% payments for 6–9 months while albums are designed, causing payroll debt.",
  },
  {
    title: "Capital Traps",
    body: "Inability to afford 25 lakh in cinema bodies and prime glass, losing high-tier clients to inferior photographers.",
  },
  {
    title: "Stage Haggling",
    body: "Uncles arguing over extra hours at 1:00 AM, turning professional storytellers into exhausted bargaining chips.",
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.3 merchant of record                                      */
/* ------------------------------------------------------------------ */

const MOR_ROWS = [
  {
    title: "Legal Contractual Party",
    body: "The network signs your booking agreement. We are legally accountable for delivery.",
  },
  {
    title: "Fiduciary Milestone Protection",
    body: "Your deposit is held in segregated collection account. Released to crews only upon vault ingest.",
  },
  {
    title: "Active Bench Redundancy",
    body: "If a lead falls ill, our regional bench mobilizes an accredited lead immediately.",
  },
  {
    title: "Takeover Guarantee",
    body: "If an editor stalls, held funds pay our senior bench to finish your heirloom film.",
  },
];

const TRIAD = [
  {
    icon: Ban,
    title: "We Are Not an Open Directory",
    body: "Classifieds sites let anyone pay 5,000 PKR to post a profile and vanish when things go wrong. In our network, every booking is an underwritten production. The network acts as the contracting party and financial milestone protection guarantor.",
  },
  {
    icon: Bot,
    title: "We Are Not a Software Agency",
    body: "You aren't dealing with automated chatbots or an offshore tech team. Our booking desks are operated by experienced production coordinators and trade veterans who know the physical roads, venues, and social realities of Punjab and Islamabad.",
  },
  {
    icon: Handshake,
    title: "Aligned Incentives",
    body: "Because shooting crews do not receive their payouts until raw cards are ingested into our central vault, and editing fees are held until client acceptance, our studios have a structural incentive to finish your films with speed and care.",
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.4 four foundational charters                              */
/* ------------------------------------------------------------------ */

const CHARTERS = [
  {
    icon: Gem,
    title: "Craft Over Capital",
    tag: "The Equipment Syndicate",
    principle: "A master filmmaker's eye should not be limited by personal bank balance.",
    operation:
      "We run centralized regional equipment pools in Sialkot, Lahore, and Islamabad. Accredited members access Sony cinema bodies, GM prime glass, continuous battery gaffer lighting, and wireless audio for active dates. Clients receive broadcast-grade production value without funding private studio debt.",
  },
  {
    icon: Flower2,
    title: "Modesty & Purdah Integrity",
    tag: "The Women's Floor Standard",
    principle: "A family's izzat and modesty are sacred trusts, never marketing collateral.",
    operation:
      "We field dedicated female floor operators for segregated halls and intimate bridal prep. We coordinate clear verbal warnings before male relatives step onto the stage, and we enforce a strict non-exhibition default (G7/R-11): zero footage or stills are ever published on social media without explicit, written family consent.",
  },
  {
    icon: HeartHandshake,
    title: "Uncompromised Set Decorum",
    tag: "Adab",
    principle: "Technical brilliance is useless if a crew causes stress on your wedding day.",
    operation:
      "Network crews are trained in quiet set presence. We respect prayer times, family hierarchies, and elder sensitivities. When dinner is delayed or a baraat arrives two hours late, our teams adapt with calm poise—never arguing on stage or creating friction.",
  },
  {
    icon: Database,
    title: "Absolute Data Sovereignty",
    tag: "The Central Vault",
    principle: "Your wedding footage belongs to your family, forever.",
    operation:
      "Within 24–48 hours of shooting wrap, master uncompressed raw files are backed up to our central physical and cloud vaults. We never charge \"raw file ransoms.\" Once your heirloom albums and films are approved, you have complete sovereignty over your archive.",
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.5 regional production desks                               */
/* ------------------------------------------------------------------ */

const DESKS = [
  {
    icon: Anchor,
    name: "Sialkot Founding Hub",
    lines: [
      "Production Anchor & Syndicate",
      "Serving: Paris Road, Cantt, Chenab Club, Daska, Sambrial",
      "Local Gear Pool & Data Ingest",
      "Physical Office & Handoff Desk",
    ],
  },
  {
    icon: Building2,
    name: "Lahore Metropolitan Desk",
    lines: [
      "Central Punjab Production Hub",
      "Serving: DHA, Gulberg, Bedian & Raiwind Farmhouses",
      "Dedicated Master Cinema Bench",
      "High-Capacity Editing Suites",
    ],
  },
  {
    icon: Landmark,
    name: "Twin Cities Desk (ISB / Pindi)",
    lines: [
      "Northern Circuit Desk",
      "Serving: Serena, F-Sectors, Cantt Messes, Bahria Town",
      "Diplomatic Protocol & Secure Multi-Camera Logistics",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.6 accreditation code                                      */
/* ------------------------------------------------------------------ */

const ACCREDITATION = [
  {
    icon: HardDrive,
    standard: "Hardware Redundancy",
    criteria: "Mandatory dual-card recording (dual CFexpress / SD slots) on set.",
    benefit: "Zero lost footage from memory card corruption.",
  },
  {
    icon: Database,
    standard: "Vault Ingest Window",
    criteria: "Uncompressed master files transferred to central vault within 24–48h.",
    benefit: "Field shooting payout unlocked; file safety guaranteed.",
  },
  {
    icon: ScrollText,
    standard: "Set Adab & Etiquette",
    criteria: "Documented track record of dignified stage conduct and punctuality.",
    benefit: "Courteous presence in front of elders and guests.",
  },
  {
    icon: Flower2,
    standard: "Purdah Protocol",
    criteria: "Vetted female camera operators trained in segregated floor safety.",
    benefit: "Complete freedom for female guests to celebrate unobserved.",
  },
  {
    icon: FileCheck,
    standard: "Evidenced Consent (G7)",
    criteria: "Two-step written authorization required prior to public exhibition.",
    benefit: "Guaranteed privacy: zero unauthorized Instagram posts.",
  },
];

/* ------------------------------------------------------------------ */
/* Data — §2.7 patriarch & institutional FAQ                           */
/* ------------------------------------------------------------------ */

const FAQS = [
  {
    q: "Who am I paying? If something goes wrong, who is legally responsible?",
    a: "You contract with and pay Photo Studio Network directly as the Merchant of Record. Your funds sit in segregated milestone protection. If a studio head falls ill, we dispatch an accredited senior lead from our active bench at zero extra charge. If a studio defaults, your money is 100% safeguarded.",
  },
  {
    q: "Is this a software platform or a real company in Pakistan?",
    a: "We are a real physical production collective with our founding studio roots in Sialkot and active operations across Lahore and the Twin Cities. You can speak directly with our senior desk coordinators on WhatsApp or phone, and physical raw drive hand-offs occur at our regional hubs.",
  },
  {
    q: "Why don't I just contact the photographer directly on Instagram and pay them cash?",
    a: "You can, but you assume 100% of the risk. A solo studio can take your cash, swap themselves out when a higher-paying job appears, demand a 40,000 PKR ransom for your raw footage, or take 8 months to deliver an album. Booking through the network gives you guaranteed lead locks, central data vault protection, and milestone protection leverage.",
  },
  {
    q: "What is the network's relationship with Alveena Asif and female photographers?",
    a: "Alveena Asif is our founding creative anchor for ladies-only wedding cinema and purdah protocol. Her work in Sialkot established our standards for female floor coverage, advance stage warnings, and private file handling. She mentors rising female shooters across our Central Punjab and Twin Cities benches.",
  },
  {
    q: "How does the network fund its operations?",
    a: "Our operations are funded through a standard 25% underwriting spread built into our published retail rates. This spread covers the central data vault servers, syndicate equipment leasing, backup bench retainers, and milestone protection administration. We do not extract hidden fees or commissions from families.",
  },
];

/* Desk-hours span rendered from the desk-adjustable config slot
   (DESK_BUSINESS_HOURS sample: 10:00–19:00 — desk overwrites, zero code). */
const fmtHour = (minute: number) => `${String(Math.floor(minute / 60)).padStart(2, "0")}:00`;
const DESK_HOURS_LABEL = `${fmtHour(DESK_BUSINESS_HOURS.openMinute)}–${fmtHour(
  DESK_BUSINESS_HOURS.closeMinute,
)} PKT`;

export default function About() {
  return (
    <>
      <SEO
        title="About the Collective | Trade Pedigree & Production Governance | Photo Studio Network"
        description="Learn about Photo Studio Network: Pakistan's accredited wedding photography collective and production guarantor founded in Sialkot. Discover our governance, milestone protection, and regional hubs."
        canonical="/about"
        keywords="about photo studio network, accredited wedding photographers pakistan, wedding production guarantor, sialkot wedding photography guild, lahore wedding film collective, wedding milestone protection pakistan"
        jsonLd={ABOUT_JSON_LD}
      />
      <main className="bg-[#faf9f7] text-stone-800">
        {/* ── 1. Hero: institutional mission (§2.1) ───────────────── */}
        <section className="px-6 pb-14 pt-16 text-center sm:pt-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
            Institutional Trade Pedigree &amp; Governance
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl font-playfair text-4xl leading-tight text-stone-900 sm:text-5xl">
            Built by working studios. Governed by production discipline.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-stone-600">
            Photo Studio Network is not an anonymous directory or an automated tech middleman. We
            are an accredited production collective and risk underwriter founded in Sialkot by
            working wedding filmmakers and studio leads. We replace the unbacked handshake economy
            with guaranteed lead locks, protected milestone protection, and centralized anti-hostage
            data custody.
          </p>

          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-3">
            {CREDIBILITY_BADGES.map(({ icon: Icon, label }) => (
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
            <Link
              to="/match"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-700 px-6 py-3 font-semibold text-white hover:bg-yellow-600"
            >
              Brief the Senior Desk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.ABOUT_SENIOR_DESK)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-stone-400 px-6 py-3 font-semibold text-stone-800 hover:border-yellow-700 hover:text-yellow-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Message Desk on WhatsApp
            </a>
          </div>
        </section>

        {/* ── 2. The Sialkot genesis (§2.2) ───────────────────────── */}
        <section className="border-t border-stone-200 bg-white px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              The Sialkot Genesis
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              The collapse of the street handshake economy.
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="border border-stone-300">
                <div className="border-b border-stone-200 bg-stone-50 px-6 py-5 text-center">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-stone-600">
                    The Client's Trauma
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">What Pakistani families endured</p>
                </div>
                <ul>
                  {CLIENT_TRAUMA.map((item) => (
                    <li key={item.title} className="border-b border-stone-100 px-6 py-4 last:border-b-0">
                      <div className="flex items-center gap-2">
                        <X className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                        <p className="text-sm font-semibold text-stone-800">{item.title}</p>
                      </div>
                      <p className="mt-1 pl-6 text-sm leading-relaxed text-stone-600">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-stone-300">
                <div className="border-b border-stone-200 bg-stone-50 px-6 py-5 text-center">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-stone-600">
                    The Studio's Bottleneck
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">What honest photographers faced</p>
                </div>
                <ul>
                  {STUDIO_BOTTLENECK.map((item) => (
                    <li key={item.title} className="border-b border-stone-100 px-6 py-4 last:border-b-0">
                      <div className="flex items-center gap-2">
                        <X className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                        <p className="text-sm font-semibold text-stone-800">{item.title}</p>
                      </div>
                      <p className="mt-1 pl-6 text-sm leading-relaxed text-stone-600">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mx-auto mt-10 max-w-3xl space-y-4 text-sm leading-relaxed text-stone-600">
              <p>
                For decades, wedding photography across Punjab has operated on an informal
                handshake. That handshake failed both sides. Families lived in terror of being
                ghosted or extorted after their wedding night, while talented independent studios
                struggled with late payments, expensive equipment debt, and chaotic floor
                management.
              </p>
              <p>
                In 2024, a circle of veteran wedding filmmakers, boutique studio owners, and female
                photographers in Sialkot decided that creative craft could not thrive without
                institutional structure. We established the Photo Studio Network: a formal
                collective where client funds are held in transparent milestone protection, master raw
                files are safeguarded centrally within 48 hours of shooting, and every crew member
                on stage is held to the highest standards of cultural adab.
              </p>
            </div>
          </div>
        </section>

        {/* ── 3. The production guarantor (§2.3) ──────────────────── */}
        <section className="border-t border-stone-200 px-6 py-16">
          <div className="mx-auto max-w-5xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              The Production Guarantor
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              The Photo Studio Network as Merchant of Record.
            </h2>

            <div className="mt-10 border border-stone-200 bg-white">
              {MOR_ROWS.map(({ title, body }, i) => (
                <div
                  key={title}
                  className={`grid gap-1 px-6 py-5 sm:grid-cols-[220px_1fr] sm:gap-6 ${
                    i < MOR_ROWS.length - 1 ? "border-b border-stone-100" : ""
                  }`}
                >
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-stone-900">
                    <span className="text-yellow-700">{i + 1}. </span>
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {TRIAD.map(({ icon: Icon, title, body }) => (
                <div key={title} className="border border-stone-200 bg-white p-6">
                  <Icon className="h-5 w-5 text-yellow-700" aria-hidden="true" />
                  <h3 className="mt-3 font-semibold text-stone-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. The four foundational charters (§2.4) ────────────── */}
        <section className="border-t border-stone-200 bg-white px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              Foundational Charters
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Four principles guiding every production.
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {CHARTERS.map(({ icon: Icon, title, tag, principle, operation }, i) => (
                <div key={title} className="flex flex-col border border-stone-200 bg-[#faf9f7] p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white">
                      <Icon className="h-5 w-5 text-yellow-700" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-stone-400">0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-playfair text-xl text-stone-900">{title}</h3>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                    {tag}
                  </p>
                  <p className="mt-3 text-sm font-medium text-stone-800">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-yellow-800">
                      Principle:{" "}
                    </span>
                    {principle}
                  </p>
                  <p className="mt-3 border-t border-stone-100 pt-3 text-sm leading-relaxed text-stone-600">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-yellow-800">
                      Operation:{" "}
                    </span>
                    {operation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Physical desks & the senior human desk (§2.5) ────── */}
        <section className="border-t border-stone-200 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              Leadership &amp; The Physical Booking Desk
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Physically anchored across Pakistan's wedding corridors.
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {DESKS.map(({ icon: Icon, name, lines }) => (
                <div key={name} className="border border-stone-200 bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-300 bg-[#faf9f7]">
                      <Icon className="h-5 w-5 text-yellow-700" aria-hidden="true" />
                    </span>
                    <h3 className="font-playfair text-lg leading-tight text-stone-900">{name}</h3>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {lines.map((line) => (
                      <li key={line} className="flex items-start gap-2 text-sm text-stone-600">
                        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-yellow-700" aria-hidden="true" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 border-2 border-yellow-700 bg-white p-6 shadow-lg sm:p-8">
              <h3 className="text-center font-playfair text-2xl text-stone-900">
                The Senior Human Desk
              </h3>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Clock2h />
                    <p className="text-sm font-semibold text-stone-800">The 2-Hour SLA</p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    All incoming inquiries, brief evaluations, and date checks receive a
                    personalized human review within {SLA_RESPONSE_WINDOW_HOURS} hours during desk
                    hours ({DESK_HOURS_LABEL}).
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-yellow-700" aria-hidden="true" />
                    <p className="text-sm font-semibold text-stone-800">Deputy Continuity</p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    The booking desk operates 7 days a week. If a primary coordinator is mobilized
                    on set, active deputy coordinators ensure constant communication for clients,
                    overseas bookers, and field crews.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 6. The accreditation code (§2.6) ────────────────────── */}
        <section className="border-t border-stone-200 bg-white px-6 py-16">
          <div className="mx-auto max-w-5xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              The Accreditation Code
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              What &ldquo;Network-Verified&rdquo; really means.
            </h2>

            <div className="mt-10 space-y-4">
              {ACCREDITATION.map(({ icon: Icon, standard, criteria, benefit }) => (
                <div key={standard} className="border border-stone-200 bg-[#faf9f7] p-6">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-stone-900">
                      {standard}
                    </h3>
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <p className="text-sm leading-relaxed text-stone-600">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-stone-500">
                        Verification:{" "}
                      </span>
                      {criteria}
                    </p>
                    <p className="text-sm leading-relaxed text-stone-600">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-yellow-800">
                        Your benefit:{" "}
                      </span>
                      {benefit}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. Patriarch & institutional FAQ (§2.7) ─────────────── */}
        <section className="border-t border-stone-200 px-6 py-16">
          <div className="mx-auto max-w-3xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-800">
              Patriarch &amp; Institutional FAQ
            </p>
            <h2 className="mt-3 text-center font-playfair text-3xl text-stone-900">
              Direct answers for Abbu, family councils &amp; planners.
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

        {/* ── 8. Closing concierge bar (§2.8) ─────────────────────── */}
        <section className="bg-stone-950 px-6 py-16 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-yellow-500">
            Direct Production Intake
          </p>
          <h2 className="mx-auto mt-3 max-w-xl font-playfair text-3xl text-stone-50">
            Plan your celebration with Pakistan's accredited collective.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-400">
            Submit your event dates, city, and privacy requirements. A senior desk coordinator will
            review collective availability and return a comprehensive brief within{" "}
            {SLA_RESPONSE_WINDOW_HOURS} hours.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/match?source=about"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-700 px-6 py-3 font-semibold text-white hover:bg-yellow-600"
            >
              Brief the Desk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.ABOUT_SENIOR_DESK)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-stone-700 px-6 py-3 font-semibold text-stone-100 hover:border-yellow-600 hover:text-yellow-500"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp the Senior Desk
            </a>
          </div>
          <p className="mt-4 font-mono text-[11px] tracking-wide text-stone-500">
            {WHATSAPP_DISPLAY}
          </p>
        </section>
      </main>
    </>
  );
}

/** Small inline clock glyph for the SLA band. */
const Clock2h = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4 text-yellow-700"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
