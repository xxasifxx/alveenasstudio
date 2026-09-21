import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { buildWhatsAppHref, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

/**
 * Studio Terms — the supplier master agreement summary. B2B page: contractor
 * status, identity verification, conduct and delivery standards, payout
 * mechanics and the right of set-off. Plain language, no internal codes.
 */

const POLICY_VERSION = "Version 2026-09-21";

const Section: React.FC<{ id?: string; title: string; children: React.ReactNode }> = ({
  id,
  title,
  children,
}) => (
  <section id={id} className="scroll-mt-28 border-t border-sand py-10 first:border-t-0">
    <h2 className="font-newsreader text-2xl text-ink sm:text-3xl">{title}</h2>
    <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-stone-600">{children}</div>
  </section>
);

const VendorTerms: React.FC = () => (
  <div className="min-h-screen bg-[#faf9f7] text-ink">
    <SEO
      title="Studio Terms | Photo Studio Network"
      description="Master agreement for accredited studios: independent contractor status, identity verification, conduct and delivery standards, payout schedule and right of set-off."
      canonical="/vendor-terms"
      keywords="wedding photographer supplier agreement Pakistan, studio accreditation terms, photography vendor contract Pakistan"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Studio Terms", path: "/vendor-terms" },
      ]}
    />

    <header className="bg-ink text-background">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">Supplier agreement</p>
        <h1 className="mt-3 font-newsreader text-4xl leading-tight sm:text-5xl">Studio Terms</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-background/75">
          The master agreement every accredited studio and crew member works under. {POLICY_VERSION}.
        </p>
      </div>
    </header>

    <main className="mx-auto max-w-4xl px-6 pb-20">
      <Section title="Your status">
        <p>
          You work as an independent business contracted for each engagement. Nothing in this
          agreement creates employment, partnership or exclusivity. You carry your own tax
          registration and are responsible for your own crew, insurance and statutory obligations.
        </p>
        <p>
          Photo Studio Network acts as Managed Marketplace Administrator and Authorized Collection
          Agent. We contract with the client, collect all payment for the engagement and pay you
          against the milestones below. You do not invoice the client directly, and you do not take
          payment from the client on the day.
        </p>
      </Section>

      <Section title="Identity and accreditation">
        <ul className="list-disc space-y-2 pl-5">
          <li>CNIC verification for the studio principal and every crew member placed on a booking.</li>
          <li>Business registration or association membership evidence where it exists.</li>
          <li>Equipment declaration, including backup bodies, cards and lighting.</li>
          <li>Portfolio and technical review before your first accredited booking.</li>
          <li>Re-verification on request; accreditation can be suspended while a review is open.</li>
        </ul>
      </Section>

      <Section title="Conduct and service standards">
        <ul className="list-disc space-y-2 pl-5">
          <li>Reply to a desk assignment within the agreed response window.</li>
          <li>Arrive at the agreed call time with the declared equipment and named crew.</li>
          <li>No substitutions of the lead without written desk approval.</li>
          <li>
            Respect the family's privacy instructions, including female-crew requirements and
            screened areas, without argument on the day.
          </li>
          <li>Hand in raw media to the network vault after wrap, on the agreed schedule.</li>
          <li>Never publish or share client media. Publication rights sit with the client only.</li>
          <li>No direct solicitation of a network client for work outside the platform.</li>
        </ul>
      </Section>

      <Section id="payouts" title="Payouts">
        <p>
          Shooting fees are released after raw media is ingested into the vault. Post-production
          fees are released once the client approves the final edit. Payouts are made to the
          registered studio account only.
        </p>
      </Section>

      <Section id="set-off" title="Right of set-off">
        <p>
          Where the network has covered a cost that is your responsibility — replacement equipment,
          damage to leased or network-owned equipment, a replacement crew after a no-show, or a
          client refund caused by your failure to deliver — we may deduct that amount from any
          payout owed to you, on current or future bookings. We will tell you the amount and reason
          in writing before the deduction is made.
        </p>
      </Section>

      <Section title="Suspension and removal">
        <p>
          Missed call times, undeclared substitutions, media withheld from the vault, publication
          without consent, or attempts to take a client off-platform lead to suspension and, on
          repeat or serious breach, removal from the accredited roster.
        </p>
      </Section>

      <Section title="Applying or asking">
        <p>
          Studios apply through{" "}
          <Link to="/join-guild" className="text-bronze underline underline-offset-4">
            Join the guild
          </Link>
          , or ask the desk directly:{" "}
          <a
            href={buildWhatsAppHref("Hello — I have a question about the studio terms.")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-bronze underline underline-offset-4"
          >
            {WHATSAPP_DISPLAY}
          </a>
        </p>
      </Section>
    </main>

    <SiteFooter />
  </div>
);

export default VendorTerms;
