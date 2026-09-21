import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  MessageCircle,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DESK_DEPUTY, SLA_RESPONSE_WINDOW_HOURS } from "@/config/deskConfig";
import { buildWhatsAppHref, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

/**
 * §8 / Spec v3 §1.4 — Cancellation & Fair Refund Policy. A standalone,
 * shareable contract anchor: the desk sends this link on WhatsApp when
 * families and elders review quote terms before paying the deposit.
 *
 * TRUST-002: every formula and time window below is the §1.4 policy pin,
 * verbatim — only the presentation is new. Zero unbacked claims.
 *
 * TRUST-008: operator sign-off is a placeholder only — the operator has
 * NOT self-certified this page (ruling R-12). The orchestrator records
 * sign-off post hoc.
 */

const POLICY_VERSION = "Policy version 2026-09-12";

// §2.3 — the four refund windows of the §1.4 ladder, verbatim.
const REFUND_WINDOWS = [
  {
    badge: "100% Full Refund",
    badgeTone: "emerald" as const,
    timing: "≤ 48 Hours After Booking Payment",
    headline: "Immediate Full Grace Period",
    copy: "If your plans shift or you change your mind within 48 hours of paying your initial date reservation deposit, 100% of everything collected—including any early stipulated supplier fees—is returned immediately, no questions asked.",
    noteLabel: "Operational Note",
    note: "Full cash return via original payment method. Zero processing deductions.",
  },
  {
    badge: "50% Base Refund + 100% Excess",
    badgeTone: "amber" as const,
    timing: "From 48 Hours After Booking up to T-14 (14 Days Before Event)",
    headline: "Calendar Reservation & Early Commitments",
    copy: "Because suppliers do not spend out-of-pocket expenses until two weeks out, cancellations prior to T-14 refund 50% of the initial 25% base deposit, plus 100% of any additional funds collected above it. The retained 50% of base covers calendar blocking and network administrative setup. Any early supplier-stipulated nonrefundable fees agreed upon in writing (such as early-bird cinema gear leasing or early artist locks) are retained per stipulation.",
    noteLabel: "Operational Formula",
    note: "Refund = (50% of Initial 25% Deposit) + (100% of Payments Above 25%) − (Agreed Early Stipulated Fees).",
  },
  {
    badge: "Excess Above 70% Refunded",
    badgeTone: "amber" as const,
    timing: "Inside T-14 (Less Than 14 Days Before First Event)",
    headline: "Committed Shift Labor & Syndicate Leases",
    copy: "Two weeks prior to your celebration, your exact quote is locked and the 70% preparation pool clears committed shift crew, camera syndicate leases, and non-recoverable studio logistics. Cancellations inside 14 days refund any excess collected above the 70% pool. Any early stipulated fees sit inside this 70% pool and are nonrefundable per stipulation.",
    noteLabel: "Operational Formula",
    note: "Refund = 100% of Any Funds Collected Above 70% of the Quote in Force.",
  },
  {
    badge: "50% Value Preserved",
    badgeTone: "stone" as const,
    timing: "Reconciliation on Any Forfeited Balance",
    headline: "Credit Transferable to Family & Friends",
    copy: "Any forfeited remainder converts to transferable platform credit at 50% of face value, net of verified and receipted sunk costs (committed shift retainers, equipment lease deposits, studio labor, and stipulated fees). If documented sunk expenses consume the pool, no credit is issued. Platform credit is fully transferable and can be gifted or assigned to family members or friends for any future booking across the network.",
    noteLabel: "Operational Reality",
    note: "Ensures family money is not completely erased even during late-stage family emergencies or postponements.",
  },
];

const BADGE_TONES: Record<
  "emerald" | "amber" | "stone",
  string
> = {
  emerald: "bg-emerald-50 border-emerald-300 text-emerald-800",
  amber: "bg-amber-50 border-amber-300 text-amber-800",
  stone: "bg-stone-100 border-stone-300 text-stone-800",
};

// §2.5 — practical scenarios for family councils and elders, verbatim.
const SCENARIOS = [
  {
    question: "What if our hall dates shift, but we still want the same team?",
    resolution:
      "If you need to move your dates before T-14, the desk checks the lead artist's calendar immediately. If the new date is open, your entire deposit transfers to the new date at zero penalty. If the original studio is unavailable, your deposit transfers to an accredited equivalent studio from our collective.",
  },
  {
    question: "What if an emergency happens two months before the wedding?",
    resolution:
      "Because this is well before the T-14 threshold, you receive 50% of your initial 25% deposit back, plus 100% of any additional payments made. The remaining balance converts to 50% transferable platform credit for future family occasions, net of any agreed early-lock artist fees.",
  },
  {
    question: "Why is 50% of the initial deposit retained between 48 hours and T-14?",
    resolution:
      "When you book a verified studio, their calendar is blocked across our entire network and external inquiries are turned away. The retained 50% of the base deposit compensates the artist for the lost opportunity of reserving that specific date for your family.",
  },
  {
    question: "How does the desk mediate disputes or subjective preferences?",
    resolution:
      "The network desk acts as an objective arbiter. We differentiate between objective defects (missed key moments, corrupted files, unexcused lateness) and subjective aesthetic preferences (color grading nuances, song choices). Objective defects trigger immediate desk remedy; aesthetic adjustments are governed by standard capped revision rounds.",
  },
];

const Cancellation: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-900">
      <SEO
        title="Cancellation & Fair Refund Policy | Photo Studio Network"
        description="Wedding cancellation standards in Pakistan: 48-hour grace window, T-14 expense boundaries, transferable platform credits, and 100% studio default protection."
        canonical="/cancellation"
        keywords="wedding photography cancellation policy Pakistan, shaadi refund policy, photographer deposit refund, wedding date change policy Lahore Islamabad Sialkot"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Cancellation & Fair Refund Policy", path: "/cancellation" },
        ]}
      />

      {/* §2.1 Hero */}
      <section className="bg-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-400 mb-5">
            Policy &amp; Milestone Protection Standards
          </p>
          <h1 className="font-playfair text-4xl md:text-5xl leading-tight mb-6">
            Cancellation &amp; Fair Refund Policy
          </h1>
          <p className="text-white/75 text-lg max-w-3xl mb-4">
            A wedding celebration involves real commitments across lead artists,
            shift crews, and specialized equipment. Our refund policy reflects
            operational reality: suppliers spend zero out-of-pocket expenses
            until two weeks before your event. Everything before that threshold
            is handled with maximum flexibility.
          </p>
          <p className="text-white/60 text-sm max-w-3xl mb-8">
            The standards below govern every booking across the network, managed
            impartially by our booking desk. {POLICY_VERSION}.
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

      {/* §2.2 The Operational Reality: Why T-14 */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8 md:p-10 max-w-4xl">
          <span className="flex items-center justify-center h-11 w-11 rounded-full bg-white border border-yellow-200 mb-5">
            <Scale className="h-5 w-5 text-yellow-700" />
          </span>
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
            The Operational Reality
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-6">
            Why your financial threshold sits at T-14
          </h2>
          <div className="space-y-4 text-stone-700 leading-relaxed">
            <p>
              &ldquo;T-14&rdquo; means exactly fourteen days before your first
              scheduled event. In event media, studios and independent creators
              spend zero out-of-pocket capital on your booking until two weeks
              out.
            </p>
            <p>
              At T-14, shift workers (second cameras, lighting assistants,
              privacy crews) turn down other jobs and lock their calendars,
              equipment syndicate leases are paid, and production transport is
              funded. Before T-14, your funds are overwhelmingly preserved.
              Inside T-14, committed production expenses must be cleared.
            </p>
          </div>
        </div>
      </section>

      {/* §2.3 The Four Refund Windows — the §1.4 cancellation ladder */}
      <section className="bg-white border-y border-stone-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
            The Four Refund Windows
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-4">
            One ladder. The same for every booking.
          </h2>
          <p className="text-stone-600 max-w-3xl mb-12">
            The §1.4 cancellation ladder below is applied impartially by the
            desk — read it top to bottom in the order time actually moves.
          </p>

          <div className="relative max-w-4xl">
            <div
              className="absolute left-5 top-3 bottom-3 w-px bg-stone-200 hidden sm:block"
              aria-hidden="true"
            />
            <div className="space-y-8">
              {REFUND_WINDOWS.map((w, i) => (
                <div key={w.headline} className="relative sm:pl-16">
                  <span
                    className="hidden sm:flex absolute left-0 top-2 h-10 w-10 items-center justify-center rounded-full bg-stone-900 text-yellow-400 font-playfair text-lg"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <Card className="bg-[#faf9f7] border-stone-200 shadow-sm">
                    <CardContent className="p-7">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wide ${BADGE_TONES[w.badgeTone]}`}
                        >
                          {w.badge}
                        </span>
                        <span className="text-sm text-stone-500">{w.timing}</span>
                      </div>
                      <h3 className="font-playfair text-xl text-stone-900 mb-2">
                        {w.headline}
                      </h3>
                      <p className="text-stone-600 text-sm leading-relaxed mb-4">
                        {w.copy}
                      </p>
                      <div className="bg-white border border-stone-200 rounded-lg px-5 py-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-700 mb-1">
                          {w.noteLabel}
                        </p>
                        <p className="text-stone-700 text-sm leading-relaxed">
                          {w.note}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* §2.4 The Studio Default Exception */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 md:p-10 max-w-4xl">
          <span className="flex items-center justify-center h-11 w-11 rounded-full bg-white border border-emerald-200 mb-5">
            <BadgeCheck className="h-5 w-5 text-emerald-700" />
          </span>
          <p className="text-xs uppercase tracking-[0.25em] text-emerald-700 mb-3">
            The Studio Default Exception
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-6">
            When a studio fails, no nonrefundable clause applies to you.
          </h2>
          <div className="space-y-4 text-stone-700 leading-relaxed mb-6">
            <p>
              The nonrefundable and retention rules above protect studios when a
              client cancels. They never protect a delinquent studio. If a
              booked artist or studio fails to appear, arrives late, or breaches
              network production standards, the nonrefundable clause is void.
            </p>
            <p>
              In the event of a studio default, the network desk immediately
              dispatches an accredited senior lead from our active bench to
              cover your event without interruption. If no replacement meets
              your standards, you receive a 100% cash refund immediately.
            </p>
          </div>
          <Link
            to="/trust"
            className="inline-flex items-center text-emerald-800 hover:text-emerald-900 text-sm font-medium"
          >
            Read the Completion Guarantee &amp; Client Charter{" "}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* §2.5 Practical Scenarios for Family Councils & Elders */}
      <section className="bg-white border-y border-stone-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
            Practical Scenarios
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-4">
            Clarifications for family councils &amp; elders.
          </h2>
          <p className="text-stone-600 max-w-3xl mb-10">
            The four questions families ask most, answered the same way the desk
            answers them on the phone.
          </p>
          <Accordion type="single" collapsible className="max-w-4xl">
            {SCENARIOS.map((s, i) => (
              <AccordionItem key={s.question} value={`scenario-${i + 1}`} className="border-stone-200">
                <AccordionTrigger className="text-left text-stone-900 hover:no-underline">
                  <span className="font-playfair text-lg pr-4">{s.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-stone-600 text-sm leading-relaxed">
                  {s.resolution}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* §2.6 Desk Handoff & Closing Inquiries — WhatsApp quick-share inquiry card */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <Card className="bg-stone-900 text-white border-stone-800 shadow-sm max-w-3xl mx-auto">
          <CardContent className="p-8 md:p-10 text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-yellow-400 mb-3">
              Concierge Mediation
            </p>
            <h2 className="font-playfair text-2xl md:text-3xl mb-4">
              Need to discuss a date shift or have questions about your quote?
            </h2>
            <p className="text-white/70 text-sm leading-relaxed max-w-xl mx-auto mb-8">
              Our human booking desk is available seven days a week to review
              your dates, evaluate emergency adjustments, and clarify milestone
              terms.
            </p>
            <a
              href={buildWhatsAppHref(
                "Hello — I would like to discuss a date shift or my quote terms with the booking desk."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-yellow-700 hover:bg-yellow-800 text-white h-12 px-8 text-base">
                <MessageCircle className="mr-2 h-4 w-4" />
                Message the Desk on WhatsApp ({WHATSAPP_DISPLAY})
              </Button>
            </a>
          </CardContent>
        </Card>
      </section>

      {/* TRUST-008 — governance strip: version pin + operator sign-off placeholder (R-12) */}
      <section className="border-t border-stone-200 bg-[#faf9f7]">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <p className="text-xs text-stone-500">
            {POLICY_VERSION} · Standard Cancellation Ladder (§1.4) · Operator
            sign-off: pending — Alveena
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Cancellation;
