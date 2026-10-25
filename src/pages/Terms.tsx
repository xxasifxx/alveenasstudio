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
        <p className="text-sm uppercase tracking-[0.12em] text-bronze">Client agreement</p>
        <h1 className="mt-3 font-newsreader text-4xl leading-tight sm:text-5xl">Client Terms</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-background/90">
          These terms govern every booking made through Photo Studio Network. {POLICY_VERSION}.
        </p>
      </div>
    </header>

    <div className="mx-auto max-w-4xl px-6 pb-20">
      <Section title="Who you are contracting with">
        <p>
          Photo Studio Network operates as a Managed Marketplace Administrator and Authorized
          Collection Agent, and as the clearinghouse for every booking. The desk stands between you
          and the studio as the counterparty to each: it takes your payment, owes the studio its
          fee, and guarantees performance and settlement on both sides. We accredit the studios
          listed here and are not a listings board.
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
        <ol className="space-y-4">
          <li>
            <span className="font-medium text-ink">1. 25% at booking.</span> This is the
            Reservation &amp; Management Service Fee. The desk holds it in custody until the
            fourteen-day mark, when it becomes earned.
          </li>
          <li>
            <span className="font-medium text-ink">2. Top up to 70% fourteen days before the first event.</span>{" "}
            Your quote is fixed at this point. Reaching 70% is what keeps the date on the studio&rsquo;s
            calendar. Below 70%, the studio releases the date.
          </li>
          <li>
            <span className="font-medium text-ink">3. The remaining 30% before first call time.</span>{" "}
            The final 30% is due before first call time on the first shooting day — settlement is
            complete before any shooting begins.
          </li>
          <li>
            <span className="font-medium text-ink">4. Deliverables follow payment.</span> Raw files
            are released to you once 90% has cleared. Editing starts once 100% has cleared.
          </li>
          <li>
            <span className="font-medium text-ink">5. Desk services are billed separately.</span>{" "}
            Coordination or other services you request from the desk beyond the media booking are
            quoted and invoiced on their own.
          </li>
        </ol>
      </Section>

      <Section id="liaison" title="On the day">
        <p>
          Every booking has an on-site liaison from the desk. The liaison runs the timeline,
          directs arrivals, takes family requests and handles overtime and schedule changes, so
          you never manage the crew yourself. Camera cards are backed up on site by the liaison
          before the crew leaves.
        </p>
      </Section>

      <Section id="cancellation" title="Cancellation and refunds">
        <ul className="space-y-4">
          <li>
            <span className="font-medium text-ink">Within 48 hours of booking.</span> Cancel for any
            reason and the booking fee is refunded in full, by the method you paid with.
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
            writing. The total retained by the platform and the studio combined can never exceed 70%
            of the invoice before the 14-day mark.
          </li>
          <li>
            <span className="font-medium text-ink">Inside 14 days of the event.</span> The studio
            claims its itemised committed costs, such as crew deposits and equipment rental, and is
            paid for them. The rest of your balance becomes Family Credit, valid for 24 months and
            transferable to immediate family for another wedding or event, subject to studio
            availability.
          </li>
        </ul>
        <p>
          If the relationship with your studio breaks down before the 14-day mark, the desk moves
          your booking to an equivalent accredited studio with your payments intact. If a studio
          cancels on you, or fails to deliver to standard, we place a replacement crew at no extra
          cost or return your money. That obligation sits with the network.
        </p>
      </Section>

      <Section title="Delivery and revisions">
        <p>
          Delivery dates are agreed in writing at booking. Raw media is backed up by the desk on the
          night, so no studio can withhold your footage. If a studio misses the agreed delivery date,
          the desk&rsquo;s own editors finish the work to the same brief. Revisions cover objective
          faults and a fixed number of aesthetic rounds stated in your quote.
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
    </div>

    <SiteFooter />
  </div>
);

export default Terms;
