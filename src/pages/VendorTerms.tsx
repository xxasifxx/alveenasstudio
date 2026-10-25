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
        <p className="text-sm uppercase tracking-[0.12em] text-bronze">Supplier agreement</p>
        <h1 className="mt-3 font-newsreader text-4xl leading-tight sm:text-5xl">Studio Terms</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-background/90">
          The master agreement every accredited studio and crew member works under. {POLICY_VERSION}.
        </p>
      </div>
    </header>

    <div className="mx-auto max-w-4xl px-6 pb-20">
      <Section title="Your status">
        <p>
          You work as an independent business contracted for each engagement. Nothing here creates
          employment, partnership or exclusivity. You carry your own tax registration, crew and
          statutory obligations.
        </p>
        <p>
          Photo Studio Network acts as Managed Marketplace Administrator and Authorized Collection
          Agent, and as the clearinghouse for the booking: the desk is the counterparty to the client
          and to you. It collects from the client and pays you against the milestones below,
          whether or not the client has settled the final balance. You do not invoice the client or
          take payment on the day.
        </p>
      </Section>

      <Section id="tracks" title="Two tracks, chosen per booking">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <span className="font-medium text-ink">Full-Service, 75% to the studio.</span> You shoot
            and deliver the edit. Up to 45% at the fourteen-day mark, 20% after the day-shift backup,
            10% at the client&rsquo;s sign-off.
          </li>
          <li>
            <span className="font-medium text-ink">Production-Only, 60% to the studio.</span> You
            shoot and hand over the cards. Up to 40% at the fourteen-day mark and 20% after the
            backup. The desk handles editing and revisions.
          </li>
        </ul>
      </Section>

      <Section title="Ground coordination">
        <p>
          The desk&rsquo;s on-site liaison represents operations on location. The liaison checks kit
          lists, protects your schedule, speaks to the family and handles logistics. Refer overtime,
          client negotiation and schedule changes to the liaison.
        </p>
      </Section>

      <Section title="Verified roster">
        <ul className="list-disc space-y-2 pl-5">
          <li>CNIC verification for the studio principal and every crew member on a booking.</li>
          <li>The people on the call sheet are the people who arrive on set.</li>
          <li>
            In an emergency, tell the liaison at least 72 hours ahead. An approved substitute is
            arranged without holding your advance.
          </li>
          <li>Equipment declaration, including backup bodies, cards and lighting.</li>
          <li>
            A refundable verification bond at registration, credited back after your first
            delivered booking. The annual membership fee is credited back through bookings.
          </li>
        </ul>
      </Section>

      <Section id="payouts" title="Cards, backup and payout">
        <p>
          The liaison backs up your cards on site at wrap with checksum verification. The network
          then holds custody of the
          footage, and you get your files back within 48 hours. Day-shift pay is released after
          that first backup, within 48 hours of wrap. The window allows a basic quality check;
          pay is held while a check is open.
        </p>
        <p>
          Crew day rates, rentals and travel are paid directly by bank transfer from funds the desk
          holds for them. Crew do not take private cash tips, outside deals or side contracts on
          client sets.
        </p>
      </Section>

      <Section title="Performance and delivery">
        <p>
          Once you draw the fourteen-day advance, you are committed to the shoot. If a crew member
          drops out, you fill the slot or supply an approved equal replacement at your cost.
        </p>
        <p>
          On Full-Service, a missed delivery date costs the final 10% and nothing more. The desk&rsquo;s
          editors finish the work and your name stays clean with the client. The first miss is
          forgiven. After a second, your own bookings default to Production-Only. You can still
          take post-production work on any booking like any post firm, and delivering it on time
          restores Full-Service.
        </p>
      </Section>

      <Section id="set-off" title="Right of set-off">
        <p>
          Where the network has covered a cost that is your responsibility, such as replacement
          equipment or a replacement crew after a no-show, we may deduct it from any payout owed to
          you. We tell you the amount and reason in writing first.
        </p>
      </Section>

      <Section title="Privacy and conduct">
        <ul className="list-disc space-y-2 pl-5">
          <li>Respect the family&rsquo;s privacy instructions, including female-crew requirements.</li>
          <li>Never publish or share client media without written consent.</li>
          <li>No direct solicitation of a network client for off-platform work.</li>
          <li>Repeat or serious breach leads to suspension or removal from the roster.</li>
        </ul>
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
    </div>

    <SiteFooter />
  </div>
);

export default VendorTerms;
