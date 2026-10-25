import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, MessageCircle, RefreshCcw, ShieldCheck } from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

/**
 * TRUST-007 copy audit: every promise on this page traces to Spec v3
 * ("Spec v3 - Photo Studio Network.md") — §1 (1.3 takeover, 1.4 cancellation,
 * Banking), §3.2 escrow machine, §4.3 trust surfaces, §5 boundaries, §6 G7/G9 —
 * as amended by operator payment law (GOVERNANCE C-16): the received-side
 * ladder is 25 / (25 + stipulated nonrefundable fees) / 70 by T-14 / 90 / 100.
 * Zero unbacked claims.
 *
 * TRUST-005 rework: premium-channel naming is stripped from this client-facing
 * page (operator ruling — the channel is invisible client-side by design).
 *
 * TRUST-008: operator sign-off is a placeholder only — the operator has
 * NOT self-certified this page (ruling R-12). The orchestrator records
 * sign-off post hoc.
 */

const POLICY_VERSION = "Policy version 2026-09-12";

// §4.3: the 4 guarantees published on the trust surface.
const GUARANTEES = [
  {
    icon: BadgeCheck,
    title: "No-show replacement",
    body: "If a confirmed crew member fails to appear, the desk replaces them so the event proceeds.",
  },
  {
    icon: ShieldCheck,
    title: "Milestone refund governance",
    body: "Refunds follow the published cancellation windows below — the same law for every booking, governed at each escrow milestone.",
  },
  {
    icon: MessageCircle,
    title: "Desk-mediated acceptance",
    body: "Acceptance is mediated by the desk: objective defects and subjective taste are differentiated, revision rounds are capped, and payout releases are binding.",
  },
  {
    icon: RefreshCcw,
    title: "Delivery-SLA takeover",
    body: "If delivery exceeds the SLA, backup suppliers take over the work so it still completes. Continuity is guaranteed — see the takeover guarantee below.",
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

// TRUST-004 — client escrow ladder, received-side machine (operator law C-16):
// 25 / (25 + stipulated nonrefundable fees) / 70 by T-14 / 90 / 100.
const LADDER = [
  {
    state: "RESERVED",
    milestone: "Reservation",
    collection: "25%",
    basis: "The estimate confirms a specific crew for a specific date.",
  },
  {
    state: "SECURED",
    milestone: "After staff, equipment & transportation selection",
    collection: "25% + nonrefundable fee",
    basis: "An updated quote is issued; a supplier may stipulate a nonrefundable fee to lock their commitment.",
  },
  {
    state: "FUNDED_70",
    milestone: "T-14 before first event",
    collection: "Top-up to 70% cumulative",
    basis: "70% of the updated quote is due by T-14. Stipulated fees count inside this pool.",
  },
  {
    state: "PRODUCTION_PAID",
    milestone: "After last production day",
    collection: "+20% (to 90%)",
    basis: "Gates edit/color/print pipeline start.",
  },
  {
    state: "ACCEPTED",
    milestone: "On acceptance",
    collection: "+10% (to 100%)",
    basis: "At 100 you are at 100% invoice — client sign-off on digital media + heirloom prints.",
  },
];

const Trust: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-900">
      <SEO
        title="Trust & Guarantees | Photo Studio Network"
        description="The published terms of the Photo Studio Network: cancellation law, the client escrow ladder, the delivery-SLA takeover guarantee and our consent policy. Policy version 2026-09-12."
        canonical="/trust"
        keywords="photo studio network trust, cancellation policy, escrow deposit photography Pakistan, booking guarantees"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Trust & Guarantees", path: "/trust" }]}
      />

      {/* Hero */}
      <section className="bg-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-400 mb-5">
            Trust &amp; policy
          </p>
          <h1 className="font-playfair text-4xl md:text-5xl leading-tight mb-6">
            The rules we hold our own money to.
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mb-4">
            These terms govern every booking: how your money is held, when it is
            refunded, what happens if a supplier stalls, and what consent means here.
          </p>
          <p className="text-white/60 text-sm max-w-2xl mb-8">
            Payment of the 25% reservation deposit constitutes acceptance of the published terms
            on this page, versioned by date. {POLICY_VERSION}.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-yellow-400" />
              Published SLA: 2h response within business hours on matcher submissions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="h-4 w-4 text-yellow-400" />
              A designated deputy keeps the SLA alive when the founder is unreachable
            </span>
          </div>
        </div>
      </section>

      {/* The four guarantees */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">The guarantees</p>
        <h2 className="font-playfair text-3xl md:text-4xl mb-10">The four guarantees.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GUARANTEES.map((g) => (
            <Card key={g.title} className="bg-white border-stone-200 shadow-sm">
              <CardContent className="p-8">
                <span className="flex items-center justify-center h-11 w-11 rounded-full bg-yellow-50 border border-yellow-200 mb-4">
                  <g.icon className="h-5 w-5 text-yellow-700" />
                </span>
                <h3 className="font-playfair text-xl mb-2">{g.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{g.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="text-stone-600 text-sm max-w-3xl mt-8">
          <strong>Shared equipment response.</strong> Gear fails on real wedding days. The network
          keeps shared backup bodies, lenses and lights staged, so a failed camera or light never
          stops a shoot — the desk dispatches a replacement from the shared pool the same day.
        </p>
      </section>

      {/* TRUST-002 — Cancellation law */}
      <section className="bg-white border-y border-stone-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
            Cancellation law
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-4">
            Refunds follow the windows below.
          </h2>
          <p className="text-stone-600 max-w-3xl mb-3">
            &ldquo;T-14&rdquo; means fourteen days before your first scheduled event — the point
            where shift workers, equipment leases, and studio labor become non-refundable
            commitments.
          </p>
          <p className="text-stone-600 max-w-3xl mb-10">
            The law below is the same for every booking. The desk is the sole arbiter of disputes:
            objective defects and subjective taste are differentiated, revision rounds are capped,
            and payout releases are binding.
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
                Any forfeited remainder converts to <strong>transferable</strong> platform credit
                at 50% of face value, net of receipted sunk costs (shift retainers, gear deposits,
                studio labor, stipulated fees). If sunk costs consume the pool, no credit is issued.
                Credit is fully transferable to family or friends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST-003 — Takeover guarantee: continuity, never payouts (B3: continuity-never-remuneration) */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
          The delivery-SLA takeover guarantee
        </p>
        <h2 className="font-playfair text-3xl md:text-4xl mb-4">
          If a supplier stalls, the work still completes.
        </h2>
        <div className="max-w-3xl space-y-4 text-stone-600 leading-relaxed">
          <p>
            If delivery exceeds the SLA, backup suppliers take over the work — billed to the slow
            supplier, paid from the held final 10%, and executing against the guild-held data
            backup. Continuity is guaranteed: the work completes even if the original supplier
            stalls.
          </p>
          <p>
            The mechanism already exists inside the escrow: the guild holds redundant backups of
            your data — a physical drive delivered to the studio plus a cloud copy of criticals and
            selects, verified before any final milestone releases — and the held final 10% funds
            the bench. Guild-held data plus the held final 10% <em>is</em> the takeover mechanism.
          </p>
        </div>
      </section>

      {/* TRUST-004 — client escrow ladder, received-side (C-16): 25 / 25+fee / 70 / 90 / 100 */}
      <section className="bg-white border-y border-stone-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
            The client escrow ladder
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-4">
            Your money climbs five rungs — never a lump sum.
          </h2>
          <p className="text-stone-600 max-w-3xl mb-3">
            100% of your payment flows through the network into a dedicated segregated account —
            never mixed with personal or studio operating capital. The ladder releases against
            evidence at each gate, and the desk&rsquo;s own fee is taken once, at T-14 of the first
            scheduled event, within the spread between your quote and the supply-side booking.
          </p>
          <p className="text-stone-600 max-w-3xl mb-10">
            When a supplier stipulates a fee to lock their commitment, that fee is part of your
            invoice — it counts inside the 70% pool, not on top of it. It is nonrefundable once
            stipulated, because it secures the supplier&rsquo;s own costs.
          </p>
          <Card className="bg-white border-stone-200 shadow-sm max-w-5xl">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">Escrow state</TableHead>
                    <TableHead>Milestone</TableHead>
                    <TableHead>Collected</TableHead>
                    <TableHead className="pr-6">Gate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {LADDER.map((r) => (
                    <TableRow key={r.state}>
                      <TableCell className="pl-6 font-medium text-stone-900">{r.state}</TableCell>
                      <TableCell>{r.milestone}</TableCell>
                      <TableCell className="font-medium">{r.collection}</TableCell>
                      <TableCell className="pr-6 text-stone-600">{r.basis}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <p className="text-stone-600 text-sm max-w-3xl mt-6">
            <strong>Missed T-14:</strong> there is a ~72h grace window with direct outreach from
            Alveena. If non-payment continues, the crew hold is released and unrecoverable
            commitments are liquidated per the cancellation law above.
          </p>
          {/* §7/§I — the exact legal role sits beside the principal/counterparty explanation. */}
          <p className="text-stone-600 text-sm max-w-3xl mt-6">
            <strong>Who holds your money.</strong> Photo Studio Network acts as the{" "}
            <strong>Managed Marketplace Administrator and Authorized Collection Agent</strong> —
            the desk, not the studio, is the counterparty to your booking. It collects your funds,
            owes the studio its releases, and guarantees performance and settlement on both sides.
            Client funds, supplier releases and the membership protection pot are held and
            accounted separately; your payment never becomes studio operating capital.
          </p>
        </div>
      </section>

      {/* §7 required topic — the Heritage Vault: one promise, used everywhere.
          Permanent storage — the same promise the homepage makes. */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-stone-200">
        <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
          The Heritage Vault
        </p>
        <h2 className="font-playfair text-3xl md:text-4xl mb-4">
          Your film does not expire with a link.
        </h2>
        <div className="max-w-3xl space-y-4 text-stone-600 leading-relaxed">
          <p>
            Your event film and photographs are vaulted permanently — they outlive any temporary
            transfer link, and they remain in the archive after delivery. Old family tapes and DVDs
            can be digitized into the same archive.
          </p>
          <p>
            The vault is the delivery-continuity backup described above: a physical drive held by
            the guild plus a cloud copy of criticals and selects, verified before final milestone
            releases. Holding your media there is custody, not a publication right — nothing in the
            vault publishes without the consent record described below.
          </p>
        </div>
      </section>

      {/* TRUST-005 — private desk intake: exists, conversational. Premium-channel naming
          stripped per operator ruling — the channel is invisible client-side by design;
          no premium pricing/matching mechanics revealed (B4 seam intact, G6). */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">Private intake</p>
        <h2 className="font-playfair text-3xl md:text-4xl mb-4">
          A separate door to the same catalog.
        </h2>
        <div className="max-w-3xl space-y-4 text-stone-600 leading-relaxed">
          <p>
            Some bookings are made through a private, conversational intake with the desk over
            WhatsApp — gathered directly with you, event by event.
          </p>
          <p>
            Terms are bespoke per event and quoted by the desk — nothing is published in advance.
          </p>
        </div>
      </section>

      {/* TRUST-006 — Privacy & consent: declared + evidence (R-11, G7) */}
      <section className="bg-white border-y border-stone-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
            Privacy &amp; consent
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl mb-4">
            Nothing publishes without declared consent and evidence.
          </h2>
          <div className="max-w-3xl space-y-4 text-stone-600 leading-relaxed">
            <p>
              Consent here is a two-step model. First, consent is <strong>declared</strong> — a
              family or supplier says yes. Second, the declaration is <strong>evidenced</strong> —
              the desk checks it against the record before anything goes public. A verbal nod alone
              never publishes.
            </p>
            <p>
              In practice: every published testimonial, image, and supplier entry maps to a consent
              record, and every gallery image traces to a per-event grant. Suppliers retain rights
              to their own work; the network curates solely from granted sets.
            </p>
            <p>
              The guild-held backups tied to the escrow gates are for delivery continuity — they do
              <strong> not</strong> confer any publication rights. Testimonials are collected only
              at the acceptance milestone, when a project has fully resolved.
            </p>
            <p>
              <strong>Women-only handling.</strong> Some occasions call for an all-women crew, and
              the request is honored at the portion level — the ladies' mehndi, for example — never
              as a blanket event setting. A women-only request goes only to suppliers who field
              women-only teams; nothing else about your booking changes. The desk confirms the
              roster with you before booking, and coverage from women-only portions is delivered to
              your family alone — nothing is shared publicly.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="font-playfair text-2xl md:text-3xl mb-6">
          Questions about a term on this page? Ask the desk directly.
        </h2>
        <Link to="/match">
          <Button className="bg-yellow-700 hover:bg-yellow-800 text-white h-12 px-8 text-base">
            Start with the desk <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </section>

      {/* TRUST-008 — operator sign-off gate: placeholder only, NOT self-certified (R-12) */}
      <section className="border-t border-stone-200 bg-[#faf9f7]">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <p className="text-xs text-stone-500">
            {POLICY_VERSION} · Operator sign-off: pending — Alveena
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Trust;
