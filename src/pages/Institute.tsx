import { Link } from "react-router-dom";
import {
  GraduationCap,
  Palette,
  Copy,
  Timer,
  ArrowRight,
  Heart,
  Aperture,
  Move,
  Lightbulb,
  UserPlus,
} from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import StandardTiers from "@/components/StandardTiers";
import TrustStrip from "@/components/TrustStrip";

const INSPECTION_AREAS = [
  {
    icon: Palette,
    title: "Color-Calibrated Workflows",
    body: "Calibrated monitors, 10-bit log capture, and reference-grade grading chains. If your colour drifts between the card and the client's screen, the audit fails.",
  },
  {
    icon: Copy,
    title: "Raw Dual-Backup Protocols",
    body: "Dual-card redundant recording on every body, checksummed offloads, and redundant storage before a single card is formatted. One copy is not coverage.",
  },
  {
    icon: Timer,
    title: "Delivery Turnaround Benchmarks",
    body: "Every production class carries an agreed delivery SLA — sneak peeks, gallery, and final masters — and delivery performance is tracked across bookings.",
  },
];

const MASTERCLASSES = [
  {
    icon: Aperture,
    title: "10-bit Log Color Management",
    blurb:
      "Exposing for log, building a LUT pipeline, and handing off graded files that survive client screens and print.",
  },
  {
    icon: Move,
    title: "Gimbal Ergonomics & Movement Discipline",
    blurb:
      "Operator fatigue management, walk-cycle discipline, and movement grammar for wedding and commercial single-take work.",
  },
  {
    icon: Lightbulb,
    title: "Commercial Lighting Geometry",
    blurb:
      "Product and interior lighting from first principles — feathering, negative fill, and controlling speculars on reflective stock.",
  },
];

export default function Institute() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "The Institute — The Accredited Talent Network",
    url: "https://photo-studio.online/institute",
    description:
      "The PCP Standard accreditation framework, the Sialkot Apprenticeship Program under the Punjab Apprenticeship Act 2021, and the guild masterclass directory.",
    location: { "@type": "Place", name: "Sialkot, Punjab, Pakistan" },
  };

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title="The Institute — PCP Standard, Apprenticeship & Masterclasses | Photo Studio"
        description="The standard-setting arm of the Accredited Talent Network: the PCP accreditation framework, the Sialkot Apprenticeship Program under the Punjab Apprenticeship Act 2021, and guild masterclasses."
        canonical="/institute"
        keywords="PCP Standard, photography apprenticeship Sialkot, Punjab Apprenticeship Act 2021, photography certification Pakistan, videography training, color management masterclass"
        jsonLd={jsonLd}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "The Institute", path: "/institute" },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-yellow-400/10 bg-black">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(250,204,21,0.08),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="relative container mx-auto px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              The Institute
            </p>
            <h1 className="mt-6 font-playfair text-4xl font-bold leading-tight text-white sm:text-5xl">
              Where the standard is written, taught, and enforced
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
              The Institute is the standard-setting arm of the network. It defines the PCP Standard,
              audits every crew that applies, runs the Sialkot Apprenticeship Program, and keeps the
              masterclass calendar for working professionals.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild className="bg-yellow-400 text-black hover:bg-yellow-300">
                <Link to="/join-guild">
                  <UserPlus className="mr-2 h-4 w-4" aria-hidden="true" />
                  Apply to the guild
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-yellow-400/40 text-yellow-300 hover:bg-yellow-400/10"
              >
                <Link to="/pcp-certification">The PCP certification</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* What accreditation inspects */}
      <section className="bg-black">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
              The Audit
            </p>
            <h2 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">
              What accreditation actually inspects
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Not portfolio taste — verifiable workflow. These three areas decide whether a crew can
              carry client work under the network's name.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INSPECTION_AREAS.map((area) => (
              <div
                key={area.title}
                className="rounded-lg border border-yellow-400/15 bg-white/[0.02] p-6"
              >
                <area.icon className="h-6 w-6 text-yellow-400" aria-hidden="true" />
                <h3 className="mt-4 font-playfair text-xl font-semibold text-white">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{area.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tier ladder */}
      <StandardTiers />

      {/* Apprenticeship + Women's Wing partnership */}
      <section className="border-y border-yellow-400/10 bg-white/[0.02]">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-yellow-400/20 bg-black p-8">
              <GraduationCap className="h-7 w-7 text-yellow-400" aria-hidden="true" />
              <h2 className="mt-5 font-playfair text-2xl font-bold text-white">
                The Sialkot Apprenticeship Program
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                A paid, structured training placement registered under the{" "}
                <strong className="text-gray-200">Punjab Apprenticeship Act 2021</strong>.
                Apprentices earn while training under certified crews, with a defined progression
                toward the Tier 3 certification audit.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Paid placement — no unpaid labour under the program",
                  "Supervised client work; never solely responsible for delivery",
                  "Documented progression to the certified-professional audit",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-gray-400">
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-yellow-400"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-rose-400/25 bg-rose-400/[0.04] p-8">
              <Heart className="h-7 w-7 text-rose-300" aria-hidden="true" />
              <h2 className="mt-5 font-playfair text-2xl font-bold text-white">
                Women's Wing Partnership
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                The Institute and the Women's Wing co-run the ladies-only training track: women
                apprentices train on all-female sets from day one, and the safe-booking protocol is
                taught as core curriculum — not an afterthought.
              </p>
              <Link
                to="/ladies-only-crews"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-rose-300 hover:text-rose-200"
              >
                See the safe-booking protocol
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Masterclass directory */}
      <section className="bg-black">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
              Masterclass Directory
            </p>
            <h2 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">
              Continuing craft, taught to the standard
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Session dates are announced through the guild desk. Accredited members get first
              access; remaining seats open to the public.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MASTERCLASSES.map((cls) => (
              <div
                key={cls.title}
                className="rounded-lg border border-yellow-400/15 bg-white/[0.02] p-6"
              >
                <cls.icon className="h-6 w-6 text-yellow-400" aria-hidden="true" />
                <h3 className="mt-4 font-playfair text-lg font-semibold text-white">{cls.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{cls.blurb}</p>
                <p className="mt-4 text-xs text-gray-500">
                  Dates via the guild desk — enquire for the next session.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intake CTA */}
      <section className="border-t border-yellow-400/20 bg-yellow-400/[0.03]">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-playfair text-3xl font-bold text-white">
              Think you meet the standard?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Applications pass through the camera audit — bring your primary and backup bodies,
              your lens set, and your portfolio. Complete submissions are reviewed within 5 business
              days.
            </p>
            <Button asChild className="mt-8 bg-yellow-400 text-black hover:bg-yellow-300">
              <Link to="/join-guild">
                <UserPlus className="mr-2 h-4 w-4" aria-hidden="true" />
                Start your guild application
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
