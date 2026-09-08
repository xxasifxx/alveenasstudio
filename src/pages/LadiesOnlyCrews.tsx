import { Link } from "react-router-dom";
import { Heart, ShieldCheck, Lock, MessageCircle, Wind, FileLock, Users } from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import TrustStrip from "@/components/TrustStrip";
import TalentGrid from "@/components/talent/TalentGrid";
import { TALENT_ROSTER, STUDIO_WHATSAPP_NUMBER } from "@/data/talentRoster";
import { applyTalentFilters } from "@/lib/talentFilters";

const CODE_OF_PRACTICE = [
  {
    title: "Remote-first planning",
    body: "Briefs, run-sheets, and mood boards are exchanged over WhatsApp or email. No in-person meeting is ever required before a booking — a female desk officer handles the entire pre-production conversation.",
  },
  {
    title: "Female-only presence on set",
    body: "Every crew member physically present — shooters, assistants, lighting, sound — is a woman. Where venue staff are unavoidable, the client designates a family point-of-contact for the room.",
  },
  {
    title: "Rate parity at tier level",
    body: "Women's Wing crews are paid at the same tier-indexed day rates as mixed crews with equivalent accreditation. Parity is enforced by the guild desk, not left to negotiation.",
  },
  {
    title: "Named-crew guarantee",
    body: "The crew you are quoted is the crew that arrives. Substitutions require client consent in writing before the event date.",
  },
  {
    title: "Grievance channel",
    body: "Any concern about conduct, privacy, or delivery goes directly to the Women's Wing president-designate under the association's formal grievance procedure.",
  },
];

const PRIVACY_PROTOCOLS = [
  {
    icon: FileLock,
    title: "NDA by default",
    body: "Every Women's Wing booking is covered by a mutual non-disclosure agreement by default — media, guest identities, and venue details are all protected without the client having to ask.",
  },
  {
    icon: Lock,
    title: "Air-gapped media custody",
    body: "Cards are offloaded to encrypted, offline-first storage that stays in female crew custody for the entire post-production chain. Nothing touches a shared or public folder at any point.",
  },
  {
    icon: Wind,
    title: "Encrypted, access-controlled delivery",
    body: "Final galleries and films are delivered through access-controlled, expiring links. Cloud transfer happens only on explicit client instruction — the default is a closed custody loop.",
  },
  {
    icon: Users,
    title: "No-social clause available",
    body: "Clients may prohibit any use of their imagery in portfolios or social channels. The guild desk tags the production as restricted before the first frame is offloaded.",
  },
];

const WHATSAPP_INTAKE_TEXT = encodeURIComponent(
  "[WOMEN'S WING SAFE-BOOKING INQUIRY — STRICT PRIVACY PROTOCOL]\n\nHello — I'd like to enquire about an all-female crew.\n\n• City / date: (please state)\n• Occasion: (e.g. Mehndi, Nikkah, family portraits)\n• Privacy requirements: (NDA default; further notes welcome)\n\nI understand this conversation is handled by the female desk officer only.",
);

export default function LadiesOnlyCrews() {
  const femaleRoster = applyTalentFilters(TALENT_ROSTER, { allFemale: true });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Women's Wing — Ladies-Only Crews | The Accredited Talent Network",
    url: "https://photo-studio.online/ladies-only-crews",
    description:
      "All-female photography and videography crews under the Women's Wing safe-booking protocol: remote-first planning, NDA by default, and air-gapped media custody.",
    areaServed: ["Sialkot", "Lahore", "Islamabad", "Rawalpindi"],
  };

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title="Ladies-Only Crews — Women's Wing Safe Booking Protocol | Photo Studio"
        description="All-female photography and videography crews in Pakistan. Remote-first planning, NDA by default, air-gapped media custody, and rate parity enforced at tier level."
        canonical="/ladies-only-crews"
        keywords="ladies only photographer Pakistan, all female camera crew Lahore, women photographer Islamabad, pardah friendly photography, mehndi ladies only coverage, female videographer Sialkot"
        jsonLd={jsonLd}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Ladies-Only Crews", path: "/ladies-only-crews" },
        ]}
      />

      {/* Manifesto hero */}
      <section className="relative overflow-hidden border-b border-rose-400/20 bg-black">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,113,133,0.09),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="relative container mx-auto px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-400/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-rose-300">
              <Heart className="h-3.5 w-3.5" aria-hidden="true" />
              The Women's Wing
            </p>
            <h1 className="mt-6 font-playfair text-4xl font-bold leading-tight text-white sm:text-5xl">
              Dignity, Privacy, and Equal Professional Ease.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
              The Women's Wing exists so that a family never has to choose between beautiful
              coverage and their standards of pardah. All-female crews, planned remotely, delivered
              under a strict privacy protocol — at tier-indexed rates identical to any other
              accredited crew.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild className="bg-rose-400 text-black hover:bg-rose-300">
                <a
                  href={`https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${WHATSAPP_INTAKE_TEXT}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                  Enquire privately on WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-rose-400/40 text-rose-300 hover:bg-rose-400/10"
              >
                <Link to="/talent?allFemale=true">See the all-female roster</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Code of practice */}
      <section className="bg-black">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-300">
              Remote-First Code of Practice
            </p>
            <h2 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">
              How a safe booking actually runs
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Not a slogan — an operational protocol the guild desk enforces on every Women's Wing
              production, from first message to final delivery.
            </p>
          </div>
          <ol className="mx-auto mt-12 max-w-3xl space-y-4">
            {CODE_OF_PRACTICE.map((item, index) => (
              <li
                key={item.title}
                className="flex gap-4 rounded-lg border border-rose-400/15 bg-rose-400/[0.03] p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-rose-400/30 text-sm font-semibold text-rose-300">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pardah & privacy */}
      <section className="border-y border-rose-400/15 bg-white/[0.02]">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-300">
              Pardah &amp; Privacy
            </p>
            <h2 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">
              Your imagery never leaves a controlled custody chain
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PRIVACY_PROTOCOLS.map((protocol) => (
              <div
                key={protocol.title}
                className="rounded-lg border border-rose-400/15 bg-black p-6"
              >
                <protocol.icon className="h-6 w-6 text-rose-300" aria-hidden="true" />
                <h3 className="mt-4 font-playfair text-lg font-semibold text-white">
                  {protocol.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{protocol.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-filtered roster */}
      <section className="bg-black">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-300">
              The All-Female Roster
            </p>
            <h2 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">
              Accredited women you can book today
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Every crew below carries full PCP Standard accreditation and Women's Wing protocol
              clearance. Where the roster is thin, it says so — applications are under review.
            </p>
          </div>
          <TalentGrid
            profiles={femaleRoster}
            emptyStateContext="the Women's Wing"
            className="mt-10"
          />
          <div className="mt-8 text-center">
            <Button
              asChild
              variant="outline"
              className="border-rose-400/40 text-rose-300 hover:bg-rose-400/10"
            >
              <Link to="/talent?allFemale=true">Open the filtered directory view</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Intake CTA */}
      <section className="border-t border-rose-400/20 bg-rose-400/[0.04]">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <ShieldCheck className="mx-auto h-8 w-8 text-rose-300" aria-hidden="true" />
            <h2 className="mt-4 font-playfair text-3xl font-bold text-white">
              Begin the conversation privately
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Your enquiry is tagged with the strict privacy protocol and handled end-to-end by the
              female desk officer. Nothing about your event is shared beyond the crew that works it.
            </p>
            <div className="mt-8">
              <Button asChild className="bg-rose-400 text-black hover:bg-rose-300">
                <a
                  href={`https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${WHATSAPP_INTAKE_TEXT}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                  Start a tagged private enquiry
                </a>
              </Button>
            </div>
            <p className="mt-6 text-xs text-gray-500">
              A woman photographer or videographer?{" "}
              <Link to="/join-guild" className="text-rose-300 underline-offset-2 hover:underline">
                Apply to the Women's Wing through the guild
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
