import { Link, useParams } from "react-router-dom";
import {
  ChevronLeft,
  MapPin,
  Languages,
  Camera,
  ExternalLink,
  MessageCircle,
  Crown,
  CalendarClock,
} from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import AccreditationBadge from "@/components/talent/AccreditationBadge";
import TalentGrid from "@/components/talent/TalentGrid";
import {
  TALENT_ROSTER,
  getTalentBySlug,
  CITY_LABELS,
  CATEGORY_LABELS,
  TIER_LABELS,
  buildPortfolioWhatsAppHref,
} from "@/data/talentRoster";

export default function TalentProfile() {
  const { slug } = useParams<{ slug: string }>();
  const profile = slug ? getTalentBySlug(slug) : undefined;

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black px-4">
        <div className="max-w-md rounded-lg border border-yellow-400/20 bg-white/[0.02] p-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
            Listing not found
          </p>
          <h1 className="mt-3 font-playfair text-2xl font-bold text-white">
            This roster listing doesn't exist
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-gray-400">
            The crew you're looking for may have been moved or renamed. Browse the full accredited
            directory instead.
          </p>
          <Button asChild className="mt-6 bg-yellow-400 text-black hover:bg-yellow-300">
            <Link to="/talent">
              <ChevronLeft className="mr-2 h-4 w-4" aria-hidden="true" />
              Back to the talent directory
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const others = TALENT_ROSTER.filter((entry) => entry.slug !== profile.slug);

  const rateLine = profile.startingDayRatePkr
    ? `From PKR ${profile.startingDayRatePkr.toLocaleString("en-PK")} / day`
    : "Pricing by consultation based on production scope.";
  const gearLine = profile.gearManifest?.length
    ? profile.gearManifest.join(" · ")
    : "Comprehensive equipment manifest verified under guild audit; available upon client brief.";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.name,
      url: `https://photo-studio.online/talent/${profile.slug}`,
      description: profile.bio,
      jobTitle: TIER_LABELS[profile.tier],
      knowsLanguage: profile.languages,
      ...(profile.canonAuthority
        ? { hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "PCP Standard Canon Custodian", recognizedBy: { "@type": "Organization", name: "All Sialkot Videography & Photography Association" } } }
        : { hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: TIER_LABELS[profile.tier], recognizedBy: { "@type": "Organization", name: "The Accredited Talent Network" } } }),
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title={`${profile.name} — ${TIER_LABELS[profile.tier]} | Accredited Talent Network`}
        description={`${profile.tagline} ${profile.bio}`.slice(0, 160)}
        canonical={`/talent/${profile.slug}`}
        keywords={`${profile.name}, ${profile.categories.map((c) => CATEGORY_LABELS[c]).join(", ")}, PCP Standard accredited`}
        jsonLd={jsonLd}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Talent Directory", path: "/talent" },
          { name: profile.name, path: `/talent/${profile.slug}` },
        ]}
      />

      {/* Canon authority banner */}
      {profile.canonAuthority ? (
        <div className="border-b border-yellow-400/30 bg-yellow-400/[0.06]">
          <div className="container mx-auto flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <Crown className="h-4 w-4 shrink-0 text-yellow-400" aria-hidden="true" />
            <p className="text-xs font-medium leading-relaxed text-yellow-200 sm:text-sm">
              {profile.canonAuthority}
            </p>
          </div>
        </div>
      ) : null}

      {/* Header */}
      <section className="border-b border-yellow-400/10 bg-black">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <Link
            to="/talent"
            className="inline-flex items-center gap-1 text-xs font-semibold text-gray-400 hover:text-yellow-300"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All accredited crews
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h1 className="font-playfair text-4xl font-bold text-white sm:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-gray-300">{profile.tagline}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <AccreditationBadge variant="tier" tier={profile.tier} />
                {profile.allFemale ? <AccreditationBadge variant="womens-wing" /> : null}
                {profile.capacityCapped ? <AccreditationBadge variant="capacity-capped" /> : null}
              </div>

              <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-gray-500">Serving</dt>
                    <dd className="mt-0.5 text-sm text-gray-200">
                      {profile.cities.map((city) => CITY_LABELS[city]).join(" · ")}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Languages className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-gray-500">Languages</dt>
                    <dd className="mt-0.5 text-sm text-gray-200">{profile.languages.join(" · ")}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-gray-500">Availability</dt>
                    <dd className="mt-0.5 text-sm text-gray-200">
                      {profile.capacityCapped
                        ? "Capacity-capped calendar — limited dates each season"
                        : "Calendar open across serviced cities"}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Camera className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-gray-500">Disciplines</dt>
                    <dd className="mt-0.5 text-sm text-gray-200">
                      {profile.categories.map((c) => CATEGORY_LABELS[c]).join(" · ")}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Enquiry panel */}
            <aside className="lg:col-span-2">
              <div className="rounded-lg border border-yellow-400/20 bg-white/[0.02] p-6">
                <h2 className="font-playfair text-xl font-semibold text-white">Request this crew</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{rateLine}</p>

                <div className="mt-5 flex flex-col gap-3">
                  {profile.enquiryUrl ? (
                    <Button asChild className="bg-yellow-400 text-black hover:bg-yellow-300">
                      <a href={profile.enquiryUrl} target="_blank" rel="noopener noreferrer">
                        Enquire via the Atelier
                        <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>
                  ) : (
                    <Button asChild className="bg-yellow-400 text-black hover:bg-yellow-300">
                      <a href={`https://wa.me/923275324081`} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                        Request this crew on WhatsApp
                      </a>
                    </Button>
                  )}
                  <Button
                    asChild
                    variant="outline"
                    className="border-yellow-400/40 text-yellow-300 hover:bg-yellow-400/10"
                  >
                    <a href={buildPortfolioWhatsAppHref(profile)} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                      Request full portfolio
                    </a>
                  </Button>
                </div>

                <p className="mt-5 border-t border-yellow-400/15 pt-4 text-xs leading-relaxed text-gray-500">
                  All bookings are desk-managed under the PCP Standard. Deposits are held under
                  central governance and released on verified delivery.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      {profile.portfolioImages.length ? (
        <section className="bg-black">
          <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-2xl font-bold text-white">Selected frames</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {profile.portfolioImages.map((src) => (
                <div key={src} className="overflow-hidden rounded-lg border border-yellow-400/10">
                  <img
                    src={src}
                    alt={`${profile.name} — selected portfolio frame`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* About + gear */}
      <section className="border-t border-yellow-400/10 bg-white/[0.02]">
        <div className="container mx-auto grid grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-white">About</h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-300">{profile.bio}</p>
            {profile.womenWingRole ? (
              <p className="mt-4 rounded-md border border-rose-400/25 bg-rose-400/[0.05] p-4 text-sm leading-relaxed text-rose-200">
                {profile.womenWingRole}
              </p>
            ) : null}
          </div>
          <div>
            <h2 className="font-playfair text-2xl font-bold text-white">Audited gear & rates</h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">{gearLine}</p>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">{rateLine}</p>
          </div>
        </div>
      </section>

      {/* Other crews */}
      <section className="border-t border-yellow-400/10 bg-black">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-playfair text-2xl font-bold text-white">Other accredited crews</h2>
          <TalentGrid profiles={others} className="mt-6" />
        </div>
      </section>
    </div>
  );
}
