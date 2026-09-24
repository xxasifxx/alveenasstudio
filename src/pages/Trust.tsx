import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Camera,
  HardDrive,
  MessageCircle,
  RefreshCcw,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DESK_DEPUTY, SLA_RESPONSE_WINDOW_HOURS } from "@/config/deskConfig";
import { buildWhatsAppHref, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

/**
 * §8 — The Completion Guarantee & Client Charter. The monolithic legal memo
 * is dismantled into the dual-ledger charter: client billing (3 cash-clean
 * steps, settled in full on the first shooting day) is visually separated from supplier incentive
 * gates (funds held until raw cards are vaulted and finished edits are
 * delivered). The four network safety-net underwrites follow, then dignified
 * summary cards delegate the deep operational rules to their dedicated
 * routes: /cancellation (cancellation law) and /privacy (privacy & consent).
 * The anchored law sections below remain as on-page references.
 *
 * TRUST-002: cancellation law below remains §1.4 verbatim + operator fee law
 * (C-16). Zero unbacked claims.
 *
 * TRUST-008: operator sign-off is a placeholder only — the operator has
 * NOT self-certified this page (ruling R-12). The orchestrator records
 * sign-off post hoc.
 */

const POLICY_VERSION = "Policy version 2026-09-12";

// §2.3 — the client billing journey (cash-clean, settled on the first shooting day).
const BILLING_STEPS = [
  {
    step: "Step 1",
    headline: "25% Date Lock",
    timing: "At Booking (Estimated Quote)",
    body: "Confirms lead availability and blocks their calendar across the network. No gear or crew expenses are spent at this stage — this is purely a date reservation against an estimated quote.",
  },
  {
    step: "Step 2",
    headline: "Top up to 70% Preparation Lock",
    timing: "T-14 (Two Weeks Before First Event — Exact Quote Locked)",
    body: "Why T-14? Because suppliers spend zero out-of-pocket expenses until two weeks before your event. At T-14, shift workers (second shooters, lighting techs, assistants) are booked, shared equipment leases are confirmed, and production logistics are funded. Any early stipulated fees sit inside this 70% pool, not on top of it.",
  },
  {
    step: "Step 3",
    headline: "Remaining 30% Settlement",
    timing: "First Day of Shooting, Before Call Time",
    body: "The booking is paid in full before the first camera is raised. Nothing is collected once the event is under way, and nothing is chased during the months your films and albums are being edited.",
  },
];

// §2.4 — the supplier incentive ledger (why studios deliver).
const INCENTIVE_GATES = [
  {
    icon: HardDrive,
    title: "Gate 1: Shooting Payout Requires Vault Ingest (24–48h)",
    body: "Studios and field crews do not receive their shooting payout just for packing up their tripods. Production funds are released only after raw camera cards are delivered to the network vault and verified. Your master footage is safely backed up and never trapped on an unbacked hard drive in someone's home.",
  },
  {
    icon: BadgeCheck,
    title: "Gate 2: Post-Production Payout Requires Approved Delivery",
    body: "The remaining editing allocation stays protected until your cinematic teaser, full-length film, digital gallery, and heirloom albums are delivered to your complete satisfaction. The studio has a direct financial incentive to finish your edit with care and speed.",
  },
  {
    icon: RefreshCcw,
    title: "The Delivery-SLA Takeover Guarantee",
    body: "If a studio blows past the agreed delivery deadline or becomes unresponsive, you don't have to chase them. Because the network holds your master raw files and the withheld editing funds, our desk can immediately reassign your post-production to an accredited senior editor from our bench. Your films finish on time, and the delinquent studio forfeits their editing fee.",
  },
];

// §2.5 — the network safety net: underwriting the four structural failure points.
const SAFETY_NET = [
  {
    icon: Camera,
    risk: "Lack of Equipment",
    headline: "Local Syndicate Equipment Pool & Hot-Swapping",
    body: "Independent creators shouldn't be limited by personal gear budgets. The network provides access to top-tier cinema bodies, prime lenses, wireless audio, and lighting setups through our local shared equipment pool. If a lens drops or a sensor fails on set, replacement gear is hot-swapped immediately from the local pool.",
  },
  {
    icon: Users,
    risk: "Lack of Day-Shift Crew",
    headline: "Vetted Bench of Second Shooters & Privacy Operators",
    body: "If an assistant falls ill, transport stalls, or a family needs emergency female photographers for a ladies-only function, the lead studio doesn't scramble on WhatsApp. The network dispatches accredited female shooters from our active regional bench.",
  },
  {
    icon: HardDrive,
    risk: "Lack of Editing Timeliness",
    headline: "Secure Media Vault & Bench Takeover",
    body: "Peak winter season often buries studios under an editing backlog. Because raw camera cards are safely held in the central network vault, the client is never trapped. If a studio stalls, the network uses the held post-production funds to finish the film with an accredited backup editor.",
  },
  {
    icon: Scale,
    risk: "Failure to Satisfy Expectations",
    headline: "Concierge Mediation & Uncompromised Set Adab",
    body: "Acceptance is mediated calmly by the desk. We differentiate objective defects from subjective aesthetic preferences, enforce capped revision rounds, and ensure all crew members adhere to strict cultural decorum (adab) on stage — respecting elders, prayer times, and family boundaries.",
  },
];

// §2.6 — deep-dive portals delegate to the anchored law sections below.
const PORTALS = [
  {
    title: "Cancellation & Fair Refund Policy",
    summary:
      "Clear, documented rules for date shifts and cancellations. Explains why costs begin at T-14, our 48-hour full grace window, and our 50% transferable platform credit.",
    cta: "View Cancellation Rules",
    to: "/terms#cancellation",
  },
  {
    title: "Privacy, Modesty & Evidenced Consent",
    summary:
      "Strict privacy protocols for ladies-only functions. Dedicated female photographers, zero social media publication, and a two-step written consent model.",
    cta: "View Modesty Charter",
    to: "/privacy",
  },
];

// TRUST-002 — cancellation law, §1.4 verbatim + operator fee law (C-16).
const CANCELLATION_WINDOWS = [
  {
    window: "≤ 48h after booking payment",
    rule: "100% full refund — everything collected, including any stipulated fees, comes back.",
  },
  {
    window: "48h → T-14",
    rule: "The network retains 50% of the initial deposit for calendar lock + setup, plus any supplier-stipulated fees in full. Everything else collected is refunded.",
  },
  {
    window: "Inside T-14",
    rule: "Refund only the excess above 70% of the quote in force. The 70% pool clears committed shift labor, equipment lease locks, and documented non-recoverable supplier preparations — stipulated fees sit inside this pool and are nonrefundable per stipulation.",
  },
];

const Trust: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-900">
      <SEO
        title="Completion Guarantee & Client Charter | Photo Studio Network"
        description="Published standards for wedding bookings in Pakistan: 3-step client settlement, protected milestone payments, secure data vault, and network equipment underwriting."
        canonical="/trust"
        keywords="wedding photography guarantee, protected payments shaadi, secure wedding video custody, photographer network trust Pakistan, wedding cancellation policy"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "The Completion Guarantee & Client Charter", path: "/trust" },
        ]}
      />

      {/* §2.1 Hero */}
      <section className="bg-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p className="text-sm uppercase tracking-[0.12em] text-yellow-400 mb-5">
            The Completion Guarantee &amp; Client Charter
          </p>
          <h1 className="font-playfair text-4xl md:text-5xl leading-tight mb-6">
            Every date protected. Every frame delivered.
          </h1>
          <p className="text-white/90 text-lg max-w-3xl mb-4">
            A wedding cannot be repeated. These published standards govern how your
            dates are locked, how your investment is safeguarded in segregated
            protected milestone payments, and how our central network vault ensures your films
            and heirloom albums are completed without delay.
          </p>
          <p className="text-white/90 text-sm max-w-3xl mb-8">
            Payment of the initial 25% date reservation deposit constitutes mutual
            acceptance of the published standards on this page, versioned by date.{" "}
            {POLICY_VERSION}.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 text-white/90">
              <ShieldCheck className="h-4 w-4 text-yellow-400" />
              {SLA_RESPONSE_WINDOW_HOURS}-Hour Response SLA on All Inquiries
            </span>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 text-white/90">
              <Users className="h-4 w-4 text-yellow-400" />
              Active Deputy Desk ({DESK_DEPUTY.name}): Continuity Guaranteed 7 Days
              a Week
            </span>
          </div>
        </div>
      </section>

      {/* §2.2 The Two-Ledger Architecture */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-sm uppercase tracking-[0.12em] text-yellow-700 mb-3">
          Two Ledgers · One Complete Guarantee
        </p>
        <h2 className="font-playfair text-3xl md:text-4xl mb-4">
          Aligned incentives. Zero post-event friction.
        </h2>
        <p className="text-stone-600 max-w-3xl mb-10">
          Families need simple, predictable billing that is finished before the
          event begins. Studios need verified protection for committed dates, equipment
          leases, and editing hours. We align both through two synchronized
          ledgers.
        </p>

        <div className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
          {/* Client billing journey */}
          <div className="p-8 border-b border-stone-200 bg-[#faf9f7]">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-stone-700 mb-6">
              Client Billing Journey — 3 Simple Steps, Paid Before the First Frame
            </p>
            <div className="flex flex-col md:flex-row md:items-stretch gap-3">
              <div className="flex-1 bg-white border border-stone-200 rounded-xl p-5">
                <p className="font-playfair text-lg text-stone-900 mb-1">1. Date Lock: 25%</p>
                <p className="text-stone-600 text-sm">Calendar reserved · Estimated quote</p>
              </div>
              <ArrowRight className="hidden md:block self-center h-5 w-5 text-yellow-700 shrink-0" />
              <ArrowDown className="md:hidden self-center h-5 w-5 text-yellow-700 mx-auto" />
              <div className="flex-1 bg-white border border-stone-200 rounded-xl p-5">
                <p className="font-playfair text-lg text-stone-900 mb-1">2. Prep Lock: Top up to 70%</p>
                <p className="text-stone-600 text-sm">
                  T-14: Exact quote locked. Shift crew &amp; cinema gear funded.
                </p>
              </div>
              <ArrowRight className="hidden md:block self-center h-5 w-5 text-yellow-700 shrink-0" />
              <ArrowDown className="md:hidden self-center h-5 w-5 text-yellow-700 mx-auto" />
              <div className="flex-1 bg-white border border-stone-200 rounded-xl p-5">
                <p className="font-playfair text-lg text-stone-900 mb-1">3. Final 30%</p>
                <p className="text-stone-600 text-sm">
                  Before the first day of shooting, or in cash to the liaison at wrap where agreed. Raw files at 90%, editing at 100%.
                </p>
              </div>
            </div>
            <p className="text-stone-700 text-sm mt-5 max-w-3xl">
              Suppliers spend zero out-of-pocket until this 14-day threshold. The
              client is completely settled — the network holds the remaining balance until delivery.
            </p>
          </div>
          {/* Supplier incentive gates */}
          <div className="p-8 bg-stone-900 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-400 mb-6">
              Supplier Incentive Gates — Skin in the Game &amp; Data Safety
            </p>
            <div className="flex flex-col md:flex-row md:items-stretch gap-3">
              <div className="flex-1 bg-white/5 border border-white/15 rounded-xl p-5">
                <p className="font-playfair text-lg mb-1">Gate 1: Vault Ingest Payout</p>
                <p className="text-white/90 text-sm">
                  Raw camera cards verified in the network master vault within
                  24–48 hours of wrap to clear shooting fees.
                </p>
              </div>
              <ArrowRight className="hidden md:block self-center h-5 w-5 text-yellow-400 shrink-0" />
              <ArrowDown className="md:hidden self-center h-5 w-5 text-yellow-400 mx-auto" />
              <div className="flex-1 bg-white/5 border border-white/15 rounded-xl p-5">
                <p className="font-playfair text-lg mb-1">Gate 2: Delivery &amp; Acceptance Payout</p>
                <p className="text-white/90 text-sm">
                  Final films &amp; heirloom albums approved; forfeited to a backup
                  editor if stalled.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* §2.3 The Client Billing Journey */}
      <section className="bg-white border-y border-stone-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-sm uppercase tracking-[0.12em] text-yellow-700 mb-3">
            The Client Billing Journey
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-10">
            3 steps to total settlement.
          </h2>
          <div className="space-y-6 max-w-4xl">
            {BILLING_STEPS.map((s) => (
              <div
                key={s.step}
                className="bg-[#faf9f7] border border-stone-200 rounded-xl p-7"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 mb-2">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700 shrink-0">
                    {s.step}
                  </p>
                  <h3 className="font-playfair text-xl text-stone-900">{s.headline}</h3>
                </div>
                <p className="text-sm text-stone-700 mb-3">{s.timing}</p>
                <p className="text-stone-600 text-sm leading-relaxed">{s.body}</p>
                {s.step === "Step 2" && (
                  <p className="text-stone-600 text-sm leading-relaxed mt-4">
                    <strong>Missed T-14?</strong> There is a ~72h grace window with
                    direct outreach from the desk before any crew hold is released.
                  </p>
                )}
              </div>
            ))}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-7">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 mb-2">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700 shrink-0">
                  Callout
                </p>
                <h3 className="font-playfair text-xl text-stone-900">Conditional Early Lock</h3>
              </div>
              <p className="text-sm text-stone-700 mb-3">
                Between Booking &amp; T-14 (Agreed in Writing)
              </p>
              <p className="text-stone-700 text-sm leading-relaxed">
                In general, suppliers do not spend a dime until two weeks out.
                However, if you require an exceptionally in-demand artist to lock
                their calendar months early, or if the studio secures specialized
                cinema gear at an early-bird leasing discount, a stipulated
                nonrefundable fee is agreed upon and documented inside your quote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2.4 The Supplier Incentive Ledger */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-sm uppercase tracking-[0.12em] text-yellow-700 mb-3">
          The Delivery Mechanism
        </p>
        <h2 className="font-playfair text-3xl md:text-4xl mb-4">
          Why network studios finish your films on time.
        </h2>
        <p className="text-stone-600 max-w-3xl mb-10">
          Solo photographers often take months to deliver because they collected
          100% of the cash upfront and moved on to shooting the next wedding. We
          eliminate this dynamic entirely.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INCENTIVE_GATES.map((g) => (
            <Card key={g.title} className="bg-white border-stone-200 shadow-sm">
              <CardContent className="p-7">
                <span className="flex items-center justify-center h-11 w-11 rounded-full bg-yellow-50 border border-yellow-200 mb-4">
                  <g.icon className="h-5 w-5 text-yellow-700" />
                </span>
                <h3 className="font-playfair text-lg mb-2 leading-snug">{g.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{g.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* §2.5 The Network Safety Net */}
      <section className="bg-white border-y border-stone-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-sm uppercase tracking-[0.12em] text-yellow-700 mb-3">
            The Network Safety Net
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-4">
            Four ways the network underwrites your studio.
          </h2>
          <p className="text-stone-600 max-w-3xl mb-10">
            The network acts as a completion guarantor — solving the four
            structural points of failure in private event media.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SAFETY_NET.map((n) => (
              <Card key={n.headline} className="bg-[#faf9f7] border-stone-200 shadow-sm">
                <CardContent className="p-7">
                  <span className="flex items-center justify-center h-11 w-11 rounded-full bg-yellow-50 border border-yellow-200 mb-4">
                    <n.icon className="h-5 w-5 text-yellow-700" />
                  </span>
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-stone-700 mb-1">
                    {n.risk}
                  </p>
                  <h3 className="font-playfair text-lg mb-2 leading-snug">{n.headline}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">{n.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* §2.6 Modular Deep-Dive Portals */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTALS.map((p) => (
            <Card key={p.title} className="bg-stone-900 text-white border-stone-800 shadow-sm">
              <CardContent className="p-8 flex flex-col h-full">
                <h3 className="font-playfair text-2xl mb-3">{p.title}</h3>
                <p className="text-white/90 text-sm leading-relaxed mb-6">{p.summary}</p>
                <Link
                  to={p.to}
                  className="mt-auto inline-flex items-center text-yellow-400 hover:text-yellow-300 text-sm font-medium"
                >
                  {p.cta} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Full law — cancellation (TRUST-002: §1.4 verbatim + C-16) */}
      <section id="cancellation" className="bg-white border-y border-stone-200 py-20 scroll-mt-6">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-sm uppercase tracking-[0.12em] text-yellow-700 mb-3">
            Cancellation &amp; Fair Refund Policy
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-4">
            Refunds follow the windows below.
          </h2>
          <p className="text-stone-600 max-w-3xl mb-10">
            &ldquo;T-14&rdquo; means fourteen days before your first scheduled event — the
            point where shift workers, equipment leases, and studio labor become
            non-refundable commitments. The law below is the same for every booking.
          </p>
          <div className="space-y-4 max-w-4xl">
            {CANCELLATION_WINDOWS.map((w) => (
              <div
                key={w.window}
                className="flex flex-col sm:flex-row gap-2 sm:gap-6 bg-[#faf9f7] border border-stone-200 rounded-lg px-6 py-5"
              >
                <p className="font-playfair text-lg text-stone-900 sm:w-64 shrink-0">{w.window}</p>
                <p className="text-stone-600 text-sm leading-relaxed">{w.rule}</p>
              </div>
            ))}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 bg-yellow-50 border border-yellow-200 rounded-lg px-6 py-5">
              <p className="font-playfair text-lg text-stone-900 sm:w-64 shrink-0">
                Credit reconciliation
              </p>
              <p className="text-stone-700 text-sm leading-relaxed">
                Any forfeited remainder converts to <strong>transferable</strong> platform
                credit at 50% of face value, net of receipted sunk costs (shift
                retainers, gear deposits, studio labor, stipulated fees). If sunk
                costs consume the pool, no credit is issued. Credit is fully
                transferable to family or friends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full law — privacy & consent (declared + evidenced, R-11/G7) */}
      <section id="privacy" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-6">
        <p className="text-sm uppercase tracking-[0.12em] text-yellow-700 mb-3">
          Privacy, Modesty &amp; Evidenced Consent
        </p>
        <h2 className="font-playfair text-3xl md:text-4xl mb-4">
          Nothing publishes without declared consent and evidence.
        </h2>
        <div className="max-w-3xl space-y-4 text-stone-600 leading-relaxed">
          <p>
            Consent here is a two-step model. First, consent is <strong>declared</strong> —
            a family or supplier says yes. Second, the declaration is{" "}
            <strong>evidenced</strong> — the desk checks it against the record before
            anything goes public. A verbal nod alone never publishes.
          </p>
          <p>
            Female camera operators cover the ladies' hall, project files never
            face the studio's front desk, and your films and albums are delivered
            directly to your nominated family contact — modesty safeguarded from
            call time to heirloom delivery. The
            guild-held backups tied to the milestone gates are for delivery continuity
            — they do <strong>not</strong> confer any publication rights. Testimonials
            are collected only at the acceptance milestone, when a project has
            fully resolved.
          </p>
        </div>
      </section>

      {/* §2.7 Private Concierge Intake */}
      <section className="bg-white border-y border-stone-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-sm uppercase tracking-[0.12em] text-yellow-700 mb-3">
            Private Intake
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-6">
            Discreet planning for high-profile and bespoke events.
          </h2>
          <div className="max-w-3xl space-y-4 text-stone-600 leading-relaxed mb-8">
            <p>
              Certain celebrations require tailored production configurations —
              including strict non-disclosure agreements, custom security
              coordination, or specialized multi-city coverage.
            </p>
            <p>
              Connect directly with our senior desk on WhatsApp for a confidential
              consultation. Terms and crew allocations are customized per occasion.
            </p>
          </div>
          <a
            href={buildWhatsAppHref(
              "Hello — I would like a confidential consultation with the senior desk about a bespoke event."
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-yellow-700 hover:bg-yellow-800 text-white h-12 px-8 text-base">
              <MessageCircle className="mr-2 h-4 w-4" />
              Consult the Senior Desk
            </Button>
          </a>
        </div>
      </section>

      {/* §2.8 Closing CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="font-playfair text-2xl md:text-3xl mb-4">
          Questions about a term or how your dates are protected?
        </h2>
        <p className="text-stone-600 max-w-2xl mx-auto mb-8">
          Our human booking desk is available seven days a week to review your
          brief, clarify payment milestones, and confirm crew availability.
        </p>
        <a
          href={buildWhatsAppHref(
            "Hello — I have a question about the Completion Guarantee & Client Charter."
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button className="bg-yellow-700 hover:bg-yellow-800 text-white h-12 px-8 text-base">
            <MessageCircle className="mr-2 h-4 w-4" />
            Message the Desk on WhatsApp ({WHATSAPP_DISPLAY})
          </Button>
        </a>
      </section>

      {/* TRUST-008 — governance strip: version pin + operator sign-off placeholder (R-12) */}
      <section className="border-t border-stone-200 bg-[#faf9f7]">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <p className="text-sm text-stone-700">
            {POLICY_VERSION} · Institutional Completion Charter · Operator sign-off:
            pending — Alveena
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Trust;
