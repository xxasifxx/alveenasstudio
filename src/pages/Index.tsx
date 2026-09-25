import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import HeroShowroom from "@/components/home/HeroShowroom";
import DirectoryStrip from "@/components/home/DirectoryStrip";
import StudioSuite from "@/components/home/StudioSuite";
import LedgerItem from "@/components/home/LedgerItem";
import IntakeBar from "@/components/home/IntakeBar";
import { spotlightStudios } from "@/data/suppliers";
import { lookupVisitorCity, nearbyCities } from "@/lib/visitorCity";


/** Plain-language reasons to book through the desk rather than a cheap ad. */
const PROTECTIONS = [
  {
    title: "Someone always turns up",
    claim: "If your photographer falls ill, another accredited crew takes the date.",
    detail:
      "Every accredited studio is part of the same roster. If a shooter cannot make your day, the desk sends a crew of the same standard at the agreed price. You are not left calling around the night before.",
    to: "/trust",
    linkLabel: "How cover works",
  },
  {
    title: "Spare cameras on hand",
    claim: "The network keeps backup bodies and lights ready for member crews.",
    detail:
      "Gear fails. Shared equipment is held centrally and can reach a hall the same day, so a dead camera or a blown light does not end your coverage.",
    to: "/trust",
    linkLabel: "What the network holds",
  },
  {
    title: "Your date for delivery, in writing",
    claim: "Photos and film land when promised, and we chase the edit.",
    detail:
      "Delivery dates go on the booking, not in a chat. If editing runs slow, the desk follows it up for you and the shared editing bench can take the work on.",
    to: "/trust",
    linkLabel: "Delivery terms",
  },
  {
    title: "The price you agreed",
    claim: "No new charges on the day, and no fee to get your own files.",
    detail:
      "Coverage, crew and deliverables are written down before you pay. Studios cannot add charges mid-event, and your raw files are yours without an extra invoice.",
    to: "/pricing",
    linkLabel: "See the rate card",
  },
  {
    title: "Female crews, strict privacy",
    claim: "Women-only teams for segregated halls, and nothing posted online.",
    detail:
      "Ask for a female crew and you get one. Nothing from your event is published anywhere unless your family asks us to.",
    to: "/ladies-only-crews",
    linkLabel: "Female crews",
  },
  {
    title: "Your deposit sits with us",
    claim: "Money moves to the studio as the work is delivered.",
    detail:
      "You pay the desk, not a stranger's account. Funds are released against delivery, which is why booking through us is safer than paying a studio up front.",
    to: "/trust",
    linkLabel: "Deposit terms",
  },
];

const Index: React.FC = () => {
  // Paint a spotlight straight away, then re-pick around the visitor's own city.
  const [studios, setStudios] = React.useState(() => spotlightStudios());
  const [openAlbum, setOpenAlbum] = React.useState<string | null>(null);

  React.useEffect(() => {
    let live = true;
    lookupVisitorCity().then((city) => {
      if (!live || !city) return;
      setStudios(spotlightStudios(nearbyCities(city)));
    });
    return () => {
      live = false;
    };
  }, []);



  return (
    <div className="min-h-screen bg-background text-ink font-barlow">
      <SEO
        title="Photo Studio Network | Accredited Wedding Studios Across Pakistan"
        description="Browse accredited Pakistani wedding studios, open their albums, and book dates through a desk that holds your deposit until delivery."
        canonical="/"
        keywords="wedding photographer Pakistan, accredited wedding studios, ladies only photographer Lahore, women only wedding photography, photo studio network Sialkot, book wedding studio Islamabad"
        breadcrumbs={[{ name: "Home", path: "/" }]}
      />

      <HeroShowroom />

      {/* Where the network comes from — one line, stated plainly */}
      <section className="border-b border-sand bg-ink">
        <p className="mx-auto max-w-6xl px-6 py-4 text-[13px] leading-relaxed text-background/90">
          Founded by{" "}
          <Link to="/talent/alveena" className="text-bronze-on-ink hover:underline">
            Alveena Asif
          </Link>
          , President of the Women&rsquo;s Wing of the All Sialkot Photography and Movie
          Association. Every studio listed here is accredited by the network.
        </p>
      </section>

      <DirectoryStrip />

      {/* Featured studios — an earned spotlight from the directory */}
      <section id="studios" className="pt-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm uppercase tracking-[0.12em] text-muted-foreground">
            Featured this month
          </p>
          <h2 className="mt-3 max-w-2xl font-newsreader text-[1.9rem] leading-[1.1] md:text-4xl">
            Studios the desk is putting forward right now.
          </h2>
          <p className="mt-3 max-w-xl text-[15px] text-muted-foreground">
            Chosen from the directory on delivery record and client feedback.
          </p>
        </div>
        <div className="mt-10">
          {studios.map((s, i) => (
            <StudioSuite
              key={s.slug}
              studio={s}
              position={i + 1}
              albumOpen={openAlbum === s.slug}
              onAlbumOpenChange={(open) => setOpenAlbum(open ? s.slug : null)}
            />
          ))}

        </div>
      </section>

      {/* Why book through the desk */}
      <section className="border-y border-sand bg-sand/40">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="max-w-2xl font-newsreader text-[1.9rem] leading-[1.1] md:text-4xl">
            What you get that a cheap advert cannot give you.
          </h2>
          <div className="mt-12">
            {PROTECTIONS.map((p, i) => (
              <LedgerItem key={p.title} index={i + 1} lead={i === 0} {...p} />
            ))}
          </div>
        </div>
      </section>


      <IntakeBar />

      <SiteFooter />
    </div>
  );
};

export default Index;
