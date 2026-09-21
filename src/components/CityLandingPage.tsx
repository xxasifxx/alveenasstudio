import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Camera, MapPin, MessageCircle, Quote as QuoteIcon, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "./SEO";
import SiteFooter from "./SiteFooter";
import { activeSuppliers, BADGE_LABELS, type Supplier } from "@/data/suppliers";
import { getQuoteById, publishableQuotes, type QuoteRegistryEntry } from "@/data/quoteRegistry";
import { buildWhatsAppHref } from "@/lib/whatsapp";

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
  /** Heading on the page */
  h1: string;
  intro: string;
  /** Hero photo path under /generated/ */
  heroImage?: string;
  /** "Why families choose the network" bullets */
  benefits: { title: string; body: string }[];
  /** Notable venues / neighborhoods covered */
  venues: { name: string; note: string }[];
  /** Quote ids from the quote registry shown on this page. Falls back to the first registry quotes. */
  quoteIds?: string[];
  faqs: CityFAQ[];
  /** Latitude/longitude for the city (for LocalBusiness JSON-LD) */
  geo: { lat: string; lng: string };
}

const TRUST_MARKERS = [
  { icon: MessageCircle, label: "Same-day reply from a human desk" },
  { icon: ShieldCheck, label: "Deposit held by the network, released on delivery" },
  { icon: Camera, label: "Verified members only — no cold listings" },
];

const CityLandingPage: React.FC<CityLandingPageProps> = ({
  path,
  title,
  description,
  keywords,
  city,
  service,
  h1,
  intro,
  heroImage,
  benefits,
  venues,
  quoteIds,
  faqs,
  geo,
}) => {
  const localMembers: Supplier[] = activeSuppliers().filter((s) =>
    s.citiesServed.includes(city),
  );

  const quotes: QuoteRegistryEntry[] = quoteIds?.length
    ? quoteIds.map((id) => getQuoteById(id)).filter((q): q is QuoteRegistryEntry => Boolean(q))
    : publishableQuotes().slice(0, 3);

  const whatsappHref = buildWhatsAppHref(
    `Hello — I'd like to ask about ${service.toLowerCase()} photography in ${city}.`,
  );

  const localBusinessLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `https://photo-studio.online${path}#business`,
    name: `Photo Studio Network — ${service} Photographer ${city}`,
    image: "https://photo-studio.online/og-image.jpg",
    url: `https://photo-studio.online${path}`,
    telephone: "+923275324081",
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

      <div className="flex min-h-screen flex-col bg-[#faf9f7] text-stone-900">
        {/* Photo hero */}
        <section className="relative flex min-h-[62vh] items-end">
          <img
            src={heroImage ?? "/generated/meraas-film-house-walima-hall.jpg"}
            alt={`${service} photography in ${city}, Photo Studio Network`}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/30" />
          <div className="relative mx-auto w-full max-w-6xl px-6 pb-14 pt-32">
            <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-yellow-300">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {city} · Pakistan
            </p>
            <h1 className="max-w-2xl font-playfair text-4xl leading-tight text-white md:text-6xl">
              {h1}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/85">{intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-yellow-700 text-white hover:bg-yellow-800"
              >
                <Link to={`/match?city=${encodeURIComponent(city)}`}>
                  Get matched in {city}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                  Chat with the desk
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Trust markers */}
        <section className="border-b border-stone-200 bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-2 px-6 py-6 text-center text-sm text-stone-600 sm:grid-cols-3">
            {TRUST_MARKERS.map((m) => (
              <div key={m.label} className="flex items-center justify-center gap-2 p-2">
                <m.icon className="h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                {m.label}
              </div>
            ))}
          </div>
        </section>

        {/* Local members */}
        <section className="mx-auto w-full max-w-6xl px-6 py-14">
          <div className="mb-8 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-700">
              The network in {city}
            </p>
            <h2 className="font-playfair text-3xl font-bold text-stone-900 md:text-4xl">
              Verified members covering {city}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-stone-600">
              Every member is checked by the desk before listing. Bookings run through the network —
              your deposit is held centrally and released only on delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {localMembers.map((m) => (
              <Link
                key={m.slug}
                to={`/talent/${m.slug}`}
                className="group overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:shadow-md"
              >
                {m.gallery[0] && (
                  <img
                    src={m.gallery[0]}
                    alt={`${m.name} — ${m.headline}`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                )}
                <div className="p-5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                      m.badge === 'network-verified'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-amber-200 bg-amber-50 text-amber-800'
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {BADGE_LABELS[m.badge]}
                  </span>
                  <h3 className="mt-3 font-playfair text-xl font-semibold text-stone-900">{m.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{m.headline}</p>
                  <p className="mt-3 text-sm font-medium text-stone-900 underline decoration-yellow-600 decoration-2 underline-offset-4 group-hover:text-yellow-800">
                    View profile
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button asChild variant="outline" className="border-stone-300 text-stone-700 hover:bg-stone-100">
              <Link to={`/talent?city=${encodeURIComponent(city)}`}>
                <MapPin className="mr-2 h-4 w-4" aria-hidden="true" />
                See all members covering {city}
              </Link>
            </Button>
          </div>
        </section>

        {/* Venues / coverage areas */}
        <section className="border-y border-stone-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="text-center font-playfair text-3xl font-bold text-stone-900 md:text-4xl">
              Venues & neighbourhoods we cover in {city}
            </h2>
            <p className="mx-auto mb-10 mt-3 max-w-2xl text-center text-stone-600">
              From heritage estates to modern banquet halls — the network knows the lighting, the
              logistics and the traditions of every venue in {city}.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {venues.map((v) => (
                <div key={v.name} className="rounded-lg border border-stone-200 bg-[#faf9f7] p-4">
                  <div className="mb-1 flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                    <h3 className="font-playfair text-lg text-stone-900">{v.name}</h3>
                  </div>
                  <p className="text-sm text-stone-600">{v.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why families choose the network */}
        <section className="mx-auto w-full max-w-6xl px-6 py-16">
          <h2 className="text-center font-playfair text-3xl font-bold text-stone-900 md:text-4xl">
            Why {city} families book through the network
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
                <h3 className="font-playfair text-xl text-stone-900">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quotes — Consent rule: renders only when consent + evidence are on file */}
        {quotes.length > 0 && (
          <section className="border-y border-stone-200 bg-white">
            <div className="mx-auto max-w-6xl px-6 py-16">
              <h2 className="text-center font-playfair text-3xl font-bold text-stone-900 md:text-4xl">
                What families said
              </h2>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {quotes.map((q) => (
                  <figure key={q.id} className="flex flex-col rounded-lg border border-stone-200 bg-[#faf9f7] p-6">
                    <QuoteIcon className="h-5 w-5 text-yellow-700" aria-hidden="true" />
                    <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-stone-700">
                      “{q.quote}”
                    </blockquote>
                    <figcaption className="mt-4 border-t border-stone-100 pt-3 text-xs text-stone-500">
                      <span className="font-medium text-stone-700">{q.attribution}</span> · {q.occasion}
                      {q.illustrative && (
                        <span className="mt-2 block text-[11px] uppercase tracking-[0.18em] text-stone-400">
                          Illustrative example
                        </span>
                      )}
                    </figcaption>

                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-10 text-center font-playfair text-3xl font-bold text-stone-900 md:text-4xl">
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-lg border border-stone-200 bg-white p-5">
                  <summary className="cursor-pointer font-playfair text-lg font-semibold text-stone-900">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mt-auto bg-stone-900 px-6 py-20 text-center">
          <h2 className="font-playfair text-4xl font-bold text-white md:text-5xl">
            Tell the desk about your day in {city}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-stone-300">
            One brief, one reply — the same day. Book through the network and your deposit is held
            centrally, released only on delivery.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-yellow-700 text-white hover:bg-yellow-800">
              <Link to={`/match?city=${encodeURIComponent(city)}`}>
                Get matched in {city}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-stone-600 bg-transparent text-stone-200 hover:bg-stone-800 hover:text-white"
            >
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                WhatsApp the desk
              </a>
            </Button>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
};

export default CityLandingPage;
