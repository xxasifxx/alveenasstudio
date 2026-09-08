import React from "react";
import { Link } from "react-router-dom";
import { Camera, Heart, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "./SEO";
import PackageBuilder, { type PackageSelection } from "./PackageBuilder";
import EnhancedContactSection from "./EnhancedContactSection";
import ClientTypeRail from "./ClientTypeRail";
import SiteFooter from "./SiteFooter";
import TrustStrip from "./TrustStrip";
import TalentGrid from "@/components/talent/TalentGrid";
import { TALENT_ROSTER } from "@/data/talentRoster";
import { applyTalentFilters } from "@/lib/talentFilters";
import type { ClientTypeId } from "@/lib/keywordGraph";
import type { IntentModifierId } from "@/lib/keywordGraph";

export interface CityFAQ {
  q: string;
  a: string;
}

export interface CityLandingPageProps {
  /** Path canonical, e.g. "/lahore-wedding-photographer" */
  path: string;
  /** SEO title (≤60 chars) */
  title: string;
  /** Meta description (≤160 chars) */
  description: string;
  keywords: string;
  city: string;
  /** Service noun: "Wedding", "Family", "Real Estate" */
  service: string;
  /** Heading on the page (can include line break) */
  h1: string;
  intro: string;
  /** "Why families choose us" bullets */
  benefits: { title: string; body: string }[];
  /** Notable venues / neighborhoods covered */
  venues: { name: string; note: string }[];
  /** @deprecated Static tiers — replaced by interactive PackageBuilder. Still accepted for compatibility. */
  packages?: { name: string; price: string; features: string[]; highlight?: boolean }[];
  /** Testimonials (use real client quotes — placeholder for now) */
  testimonials: { name: string; quote: string; venue: string }[];
  faqs: CityFAQ[];
  /** Latitude/longitude for the city (for LocalBusiness JSON-LD) */
  geo: { lat: string; lng: string };
  /** Service offering type for schema */
  serviceType?: "WeddingPhotography" | "FamilyPortraits" | "RealEstatePhotography";
  /** Optional URL intent modifier (e.g. 'luxury', 'drone') — biases tier/add-ons. */
  modifierId?: IntentModifierId;
}

const WHATSAPP = "923275324081";

const SERVICE_MAP: Record<
  string,
  { audience: string; clientType: ClientTypeId; preferredEventId: string }
> = {
  // Each city landing has a single dominant intent — preselect it so the
  // builder opens at tier instead of the persona event chooser.
  Wedding: { audience: "wedding", clientType: "wedding", preferredEventId: "wedding-full" },
  Family: { audience: "family", clientType: "family", preferredEventId: "family-portraits" },
  "Real Estate": { audience: "property", clientType: "property", preferredEventId: "real-estate" },
};

const CityLandingPage: React.FC<CityLandingPageProps> = ({
  path,
  title,
  description,
  keywords,
  city,
  service,
  h1,
  intro,
  benefits,
  venues,
  testimonials,
  faqs,
  geo,
  modifierId,
}) => {
  const { audience, clientType, preferredEventId } =
    SERVICE_MAP[service] ?? SERVICE_MAP.Wedding;
  // City prop is a label like "Lahore" — map back to the registry id.
  const cityId = city.toLowerCase() as "lahore" | "islamabad" | "rawalpindi";
  const localCreators = applyTalentFilters(TALENT_ROSTER, { city: cityId });
  const [selectedPackage, setSelectedPackage] = React.useState<PackageSelection | undefined>();

  const handlePackageSelect = (pkg: PackageSelection) => {
    setSelectedPackage(pkg);
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 250);
  };

  const scrollToBuilder = () => {
    document.getElementById("packages")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const whatsappMsg = encodeURIComponent(
    `Assalam o Alaikum! I would like to enquire about ${service.toLowerCase()} photography in ${city}.`,
  );

  const localBusinessLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `https://photo-studio.online${path}#business`,
    name: `Photo Studio — ${service} Photographer ${city}`,
    image: "https://photo-studio.online/og-image.jpg",
    url: `https://photo-studio.online${path}`,
    telephone: "+92-346-034-6072",
    priceRange: "PKR 85,000 - PKR 500,000+",
    address: {
      "@type": "PostalAddress",
      addressLocality: city,
      addressCountry: "PK",
    },
    geo: { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng },
    areaServed: { "@type": "City", name: city },
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <SEO
        title={title}
        description={description}
        canonical={path}
        keywords={keywords}
        jsonLd={[localBusinessLd, faqLd]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: `${service} Photography`, path },
          { name: city, path },
        ]}
      />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white pt-24">
        {/* Compact hero — gets the visitor to the builder fast */}
        <section className="px-4 md:px-8 pb-10 max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-yellow-400/80 text-sm uppercase tracking-widest font-playfair mb-4">
            <MapPin className="h-4 w-4" />
            <span>{city} · Pakistan</span>
          </div>
          <h1 className="font-ballet text-4xl md:text-6xl gold-text-gradient mb-5 leading-tight">
            {h1}
          </h1>
          <p className="text-base md:text-lg text-gray-300 max-w-3xl font-playfair leading-relaxed mb-6">
            {intro}
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              size="lg"
              onClick={scrollToBuilder}
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-semibold"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Compile a Production Brief
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => window.open(`https://wa.me/${WHATSAPP}?text=${whatsappMsg}`, "_blank", "noopener")}
              className="border-yellow-400 text-yellow-400 hover:bg-yellow-400/10"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Or chat on WhatsApp
            </Button>
          </div>
        </section>

        {/* Governance guarantees — institutional trust signals */}
        <TrustStrip />

        {/* Accredited local talent — governed network delivery */}
        <section className="px-4 md:px-8 py-14 max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-yellow-400/80 text-xs uppercase tracking-widest font-playfair mb-2">
              The Accredited Talent Network
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl text-white mb-3">
              Accredited crews covering {city}
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm">
              Every crew below is audited to the PCP Standard and booked through the guild desk —
              deposits held under central governance, released on verified delivery.
            </p>
          </div>
          <TalentGrid profiles={localCreators} emptyStateContext={city} />
          <div className="mt-8 text-center">
            <Link
              to={`/talent?city=${cityId}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-yellow-400/40 text-yellow-300 hover:bg-yellow-400/10 transition text-sm font-semibold"
            >
              <Users className="h-4 w-4" /> See all accredited crews in {city}
            </Link>
          </div>
        </section>

        {/* Interactive Package Builder — primary conversion surface */}
        <section id="packages" className="px-4 md:px-8 py-12 bg-gradient-to-b from-background to-background/95">
          <div className="max-w-6xl mx-auto">
            <PackageBuilder
              audience={audience}
              context={{
                clientType,
                cityId,
                eventId: preferredEventId,
                modifierId,
                sourcePath: path,
              }}
              onPackageSelect={handlePackageSelect}
            />
          </div>
        </section>

        {/* Tuned contact form — persona pre-set for this page */}
        <div id="contact">
          <EnhancedContactSection
            audience={audience}
            clientType={clientType}
            packageSelection={selectedPackage}
          />
        </div>

        {/* Venues / Coverage areas */}
        <section className="px-4 md:px-8 py-16 max-w-6xl mx-auto">
          <h2 className="font-playfair text-3xl md:text-4xl text-yellow-400 mb-3 text-center">
            Venues & neighbourhoods we cover in {city}
          </h2>
          <p className="text-center text-gray-400 mb-10 max-w-2xl mx-auto">
            From heritage estates to modern banquet halls, we know the lighting, logistics and traditions of every venue in {city}.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {venues.map((v) => (
              <div key={v.name} className="border border-yellow-400/15 rounded-lg p-4 bg-white/[0.02]">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="h-4 w-4 text-yellow-400" />
                  <h3 className="font-playfair text-white text-lg">{v.name}</h3>
                </div>
                <p className="text-sm text-gray-400">{v.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why families choose us */}
        <section className="px-4 md:px-8 py-16 bg-black/40 border-y border-yellow-400/10">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-playfair text-3xl md:text-4xl text-yellow-400 mb-10 text-center">
              Why {city} families choose Photo Studio
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {benefits.map((b) => (
                <div
                  key={b.title}
                  className="bg-gradient-to-br from-yellow-400/5 to-yellow-600/5 border border-yellow-400/20 rounded-xl p-6"
                >
                  <Sparkles className="h-6 w-6 text-yellow-400 mb-3" />
                  <h3 className="font-playfair text-xl text-white mb-2">{b.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{b.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="px-4 md:px-8 py-16 max-w-6xl mx-auto">
          <h2 className="font-playfair text-3xl md:text-4xl text-yellow-400 mb-10 text-center">
            Loved by families across {city}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="border border-yellow-400/15 rounded-xl p-6 bg-white/[0.02]"
              >
                <Heart className="h-5 w-5 text-yellow-400 mb-3" />
                <p className="text-gray-300 italic mb-4 leading-relaxed">"{t.quote}"</p>
                <footer className="text-sm">
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-gray-500">{t.venue}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 md:px-8 py-16 bg-black/40 border-t border-yellow-400/10">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-playfair text-3xl md:text-4xl text-yellow-400 mb-10 text-center">
              Frequently asked questions
            </h2>
            <div className="space-y-6">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="border border-yellow-400/15 rounded-lg p-5 bg-white/[0.02] group"
                >
                  <summary className="font-playfair text-lg text-white cursor-pointer">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-gray-300 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 md:px-8 py-20 text-center">
          <h2 className="font-ballet text-5xl gold-text-gradient mb-4">
            Ready when you are
          </h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto font-playfair">
            Tell us about your event in {city}. We'll respond within a few hours with availability and a tailored quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => window.open(`https://wa.me/${WHATSAPP}?text=${whatsappMsg}`, "_blank", "noopener")}
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-semibold"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Start a WhatsApp chat
            </Button>
            <Link to="/">
              <Button size="lg" variant="outline" className="border-yellow-400 text-yellow-400 hover:bg-yellow-400/10">
                <Camera className="mr-2 h-5 w-5" />
                Explore the studio
              </Button>
            </Link>
          </div>
        </section>

        {/* Cross-link other pillars */}
        <ClientTypeRail excludeId={clientType} />

        <SiteFooter />
      </div>
    </>
  );
};

export default CityLandingPage;