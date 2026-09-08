import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MessageCircle, Users, Landmark, BadgeCheck, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import TalentFilterChips from "@/components/talent/TalentFilterChips";
import TalentGrid from "@/components/talent/TalentGrid";
import {
  TALENT_ROSTER,
  STUDIO_WHATSAPP_NUMBER,
  CITY_LABELS,
  type ServiceCity,
} from "@/data/talentRoster";
import {
  parseTalentFilters,
  talentFiltersToSearchParams,
  applyTalentFilters,
  describeTalentFilters,
} from "@/lib/talentFilters";

const BOOKING_STEPS = [
  {
    icon: MessageCircle,
    title: "1 · Send your brief",
    body: "Message the guild desk on WhatsApp or request a crew directly from a listing. State your city, date, and discipline.",
  },
  {
    icon: Users,
    title: "2 · Guild match",
    body: "The desk proposes accredited crews whose tier, city coverage, and calendar match your production brief.",
  },
  {
    icon: Landmark,
    title: "3 · Governance-secured deposit",
    body: "Your booking deposit is held under central governance and released only on verified delivery.",
  },
  {
    icon: BadgeCheck,
    title: "4 · Audited delivery",
    body: "Work is delivered against the PCP Standard checklist — dual-media originals, colour-managed exports, agreed turnaround.",
  },
];

export default function Talent() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => parseTalentFilters(searchParams), [searchParams]);
  const filtered = useMemo(() => applyTalentFilters(TALENT_ROSTER, filters), [filters]);

  const handleApply = (next: Parameters<typeof TalentFilterChips>[0]["onApply"]) => {
    const params = talentFiltersToSearchParams(next);
    setSearchParams(params, { replace: true });
  };

  const whatsappHref = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello — I'd like help matching an accredited crew.\n\n• Discipline focus: ${describeTalentFilters(
      filters,
    )}\n• City / date: (please state)\n\n[Source: /talent]`,
  )}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "The Accredited Talent Network — Photo Studio",
      url: "https://photo-studio.online/talent",
      description:
        "Public directory of PCP Standard accredited photographers and videographers in Sialkot, Lahore, Islamabad, and Rawalpindi.",
      areaServed: (["sialkot", "lahore", "islamabad", "rawalpindi"] as ServiceCity[]).map(
        (city) => ({ "@type": "City", name: CITY_LABELS[city] }),
      ),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Accredited Talent Roster",
      numberOfItems: filtered.length,
      itemListElement: filtered.map((profile, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://photo-studio.online/talent/${profile.slug}`,
        name: profile.name,
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title="Accredited Talent Directory — PCP Standard Crews | Photo Studio"
        description="Browse PCP Standard accredited photographers and videographers in Sialkot, Lahore, Islamabad, and Rawalpindi. Filter by city, tier, and discipline. Deposits held under central governance."
        canonical="/talent"
        keywords="accredited photographers Sialkot, PCP Standard, videographer directory Pakistan, ladies-only wedding crew, certified drone operator"
        jsonLd={jsonLd}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Talent Directory", path: "/talent" },
        ]}
      />

      {/* Hero */}
      <section className="border-b border-yellow-400/10 bg-black">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-400">
              The Accredited Talent Network
            </p>
            <h1 className="mt-4 font-playfair text-4xl font-bold text-white sm:text-5xl">
              Accredited crews, verified before they ever reach a client
            </h1>
            <p className="mt-6 text-base leading-relaxed text-gray-400">
              Every listing below has passed the PCP Standard audit — camera redundancy, colour
              workflow, and delivery benchmarks. Filter by city, tier, or discipline; every view is
              linkable and shareable.
            </p>
          </div>
        </div>
      </section>

      {/* Filters + roster */}
      <section className="bg-black">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-yellow-400/15 bg-white/[0.02] p-5">
            <TalentFilterChips filters={filters} onApply={handleApply} />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              Showing{" "}
              <span className="font-semibold text-white">
                {filtered.length} of {TALENT_ROSTER.length}
              </span>{" "}
              accredited {TALENT_ROSTER.length === 1 ? "crew" : "crews"} ·{" "}
              {describeTalentFilters(filters)}
            </p>
            <Button asChild variant="outline" className="border-yellow-400/40 text-yellow-300 hover:bg-yellow-400/10">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                Ask the guild desk to match a crew
              </a>
            </Button>
          </div>

          <TalentGrid
            profiles={filtered}
            emptyStateContext={describeTalentFilters(filters)}
            className="mt-8"
          />
        </div>
      </section>

      {/* Booking process */}
      <section className="border-t border-yellow-400/10 bg-white/[0.02]">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
              How Booking Works
            </p>
            <h2 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">
              Four steps, every time
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BOOKING_STEPS.map((step) => (
              <div
                key={step.title}
                className="rounded-lg border border-yellow-400/15 bg-black p-6"
              >
                <step.icon className="h-6 w-6 text-yellow-400" aria-hidden="true" />
                <h3 className="mt-4 text-sm font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-400">{step.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-lg border border-yellow-400/25 bg-yellow-400/[0.04] p-6 sm:flex-row">
            <p className="text-sm text-gray-300">
              Are you a working photographer or videographer? The guild reviews applications against
              the same standard it enforces.
            </p>
            <Button asChild className="bg-yellow-400 text-black hover:bg-yellow-300">
              <Link to="/join-guild">
                Apply to the guild
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
