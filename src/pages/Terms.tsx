import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { buildWhatsAppHref, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

/**
 * Client Terms — the single legal home for payment structure, cancellation
 * windows, platform role and limitation of liability. Plain language only:
 * no internal codes, no section references, no financial-trust wording.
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

const Terms: React.FC = () => (
  <div className="min-h-screen bg-[#faf9f7] text-ink">
    <SEO
      title="Client Terms | Photo Studio Network"
      description="Client terms for booking an accredited wedding studio in Pakistan: reservation and management fee, milestone payment schedule, cancellation windows and limitation of liability."
      canonical="/terms"
      keywords="wedding photography terms Pakistan, wedding booking cancellation policy, photographer deposit refund Pakistan"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Client Terms", path: "/terms" },
      ]}
    />

    <header className="bg-ink text-background">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">Client agreement</p>
        <h1 className="mt-3 font-newsreader text-4xl leading-tight sm:text-5xl">Client Terms</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-background/75">
          These terms govern every booking made through Photo Studio Network. {POLICY_VERSION}.
        </p>
      </div>
    </header>

    <main className="mx-auto max-w-4xl px-6 pb-20">
      <Section title="Who you are contracting with">
        <p>
          Photo Studio Network operates as a Managed Marketplace Administrator and Authorized
          Collection Agent. We accredit the studios listed here, coordinate your booking, collect
          all payments for the engagement, and control the release of studio payouts against
          delivery. We are not a passive directory or a listings board.
        </p>
        <p>
          The accredited studio performs the photography and film work as an independent business
          under our accreditation standards, set out in the{" "}
          <Link to="/vendor-terms" className="text-bronze underline underline-offset-4">
            Studio Terms
          </Link>
          .
        </p>
      </Section>

      <Section id="payments" title="How payment works">
        <p>Every booking follows the same steps.</p>
        <ol className="space-y-4">
          <li>
            <span className="font-medium text-ink">1. 25% at booking.</span> This is a Reservation
            &amp; Management Service Fee. It is earned by the platform when your date is locked, and
            it funds coordination, desk administration, accreditation checks and equipment cover. It
            is platform operating revenue and is not money held in financial trust on your behalf.
          </li>
          <li>
            <span className="font-medium text-ink">2. Top up to 70% fourteen days before the first event.</span>{" "}
            Your quote is fixed at this point. Collecting most of the balance before the event means
            crew, gear leases and transport are funded before anyone is called to work.
          </li>
          <li>
            <span className="font-medium text-ink">3. The remaining 30% on the first day of shooting.</span>{" "}
            It is due before the crew&rsquo;s first call time. Nothing is collected after the event.
          </li>
          <li>
            <span className="font-medium text-ink">4. Studio payout on delivery.</span> Payouts to
            the studio are held centrally until the raw media has been handed into our vault and you
            have approved the final edit. This is what we call Protected Milestone Payments.
          </li>
        </ol>
      </Section>

      <Section id="cancellation" title="Cancellation and refunds">
        <ul className="space-y-4">
          <li>
            <span className="font-medium text-ink">Within 48 hours of booking.</span> Cancel for any
            reason and the booking fee is refunded in full, by the method you paid with, with no
            deductions.
          </li>
          <li>
            <span className="font-medium text-ink">
              After 48 hours and before the 14-day mark.
            </span>{" "}
            The 25% Reservation &amp; Management Fee is 50% refundable. Anything collected above that
            fee is returned in full.
          </li>
          <li>
            <span className="font-medium text-ink">Studio components.</span> An individual studio may
            hold its own non-refundable components above that baseline where these were agreed in
            writing. In every case, the total retained by the platform and the studio combined can
            never exceed 70% of the total invoice value before the 14-day mark.
          </li>
          <li>
            <span className="font-medium text-ink">Inside 14 days of the event.</span> Balances are
            non-refundable, because crew, equipment and supplier commitments are already paid for.
            Where the studio has availability, the amount may instead be moved to credit against a
            new date.
          </li>
        </ul>
        <p>
          If a studio cancels on you, or fails to deliver to standard, we place an accredited
          replacement crew at no extra cost to you, or return your money. That obligation sits with
          the network, not with the individual studio.
        </p>
      </Section>

      <Section title="Delivery and revisions">
        <p>
          Delivery dates are agreed in writing at booking and recorded by the desk. Raw media is
          handed to our vault after each event, so no studio can withhold your footage over a
          dispute. Revisions cover objective faults — missed agreed moments, damaged files, colour
          and audio errors — and a fixed number of aesthetic revision rounds stated in your quote.
        </p>
      </Section>

      <Section title="Limitation of liability">
        <p>
          Our total liability to you for any claim connected to a booking is limited to the total
          fees collected for that specific booking. We are not liable for indirect or consequential
          loss, and we are not liable for events outside reasonable control, such as venue
          restrictions, power failure, civil disruption or government action, beyond arranging a
          replacement crew or refunding as set out above.
        </p>
      </Section>

      <Section title="Privacy of your media">
        <p>
          Storage, retention, access and publication consent are covered in the{" "}
          <Link to="/privacy" className="text-bronze underline underline-offset-4">
            Vault &amp; Privacy Policy
          </Link>
          . Nothing from your event is published anywhere without your written consent.
        </p>
      </Section>

      <Section title="Questions">
        <p>
          The desk answers term questions before you pay, in writing.{" "}
          <a
            href={buildWhatsAppHref("Hello — I have a question about the client terms.")}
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

export default Terms;
