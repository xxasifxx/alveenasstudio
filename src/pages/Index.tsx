import React from "react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import HeroShowroom from "@/components/home/HeroShowroom";
import StudioSuite from "@/components/home/StudioSuite";
import LedgerItem from "@/components/home/LedgerItem";
import IntakeBar from "@/components/home/IntakeBar";
import { featuredStudios } from "@/data/suppliers";

const LEDGER = [
  {
    title: "Equipment stability and reliable crews",
    claim: "Published rate floors keep gear maintained and teams skilled.",
    detail:
      "Every accredited studio works above a published floor for its city and craft. That floor funds camera maintenance, backup bodies, lighting and paid crew, so the team that arrives is the team that was quoted.",
    to: "/pricing",
    linkLabel: "See the rate card",
  },
  {
    title: "Two-stage deposit ladder",
    claim: "Lock the date early, settle the detail up to T-14.",
    detail:
      "An initial retainer holds the date. Coverage, crew size and upgrades stay adjustable until fourteen days before the event, when the final balance and schedule are confirmed.",
    to: "/trust",
    linkLabel: "Read the deposit terms",
  },
  {
    title: "Central escrow and master vault",
    claim: "Deposits sit with the desk; camera files are backed up within 24–48 hours.",
    detail:
      "Money is released to the studio against delivery milestones rather than handed over upfront. Raw cards are ingested to the central vault after wrap, so your footage is never stranded on one hard drive.",
    to: "/trust",
    linkLabel: "Read the completion guarantee",
  },
];

const Index: React.FC = () => {
  const studios = featuredStudios();

  return (
    <div className="min-h-screen bg-background text-ink font-barlow">
      <SEO
        title="Photo Studio Network | Accredited Wedding Studios Across Pakistan"
        description="Browse accredited Pakistani wedding studios, open their signature print albums, and book dates through a desk that holds deposits until delivery."
        canonical="/"
        keywords="wedding photographer Pakistan, accredited wedding studios, ladies only photographer Lahore, purdah wedding photography, photo studio network Sialkot, book wedding studio Islamabad"
        breadcrumbs={[{ name: "Home", path: "/" }]}
      />

      {/* 1 — Hero showroom entry */}
      <HeroShowroom />

      {/* 2 — Featured studio suites */}
      <section id="studios" className="pt-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            The showroom
          </p>
          <h2 className="mt-3 font-newsreader text-3xl md:text-5xl max-w-2xl">
            Three studios. Their own terms, their own albums.
          </h2>
        </div>
        <div className="mt-10">
          {studios.map((s) => (
            <StudioSuite key={s.slug} studio={s} />
          ))}
        </div>
      </section>

      {/* 3 — The commercial ledger */}
      <section className="bg-sand/40 border-y border-sand mt-16">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            The commercial ledger
          </p>
          <h2 className="mt-3 font-newsreader text-3xl md:text-5xl max-w-2xl">
            What the desk holds steady on your behalf.
          </h2>
          <div className="mt-10">
            {LEDGER.map((l, i) => (
              <LedgerItem key={l.title} index={i + 1} {...l} />
            ))}
          </div>
        </div>
      </section>

      {/* 4 — Intake and directory search */}
      <IntakeBar />

      <SiteFooter />
    </div>
  );
};

export default Index;
