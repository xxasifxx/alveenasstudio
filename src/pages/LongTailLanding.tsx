import React from 'react';
import { useLocation, Navigate, Link } from 'react-router-dom';
import {
  Archive,
  ArrowRight,
  CalendarCheck,
  Check,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import TalentCard from '@/components/TalentCard';
import { Button } from '@/components/ui/button';
import {
  findLongTailLanding,
  getClientType,
  getCity,
  CITIES,
  INTENT_MODIFIERS,
} from '@/lib/keywordGraph';
import { EVENTS } from '@/lib/packageOptions';
import { activeSuppliers } from '@/data/suppliers';
import { WORK_ITEMS, featuredWork, type WorkCategory } from '@/data/work';
import { buildWhatsAppHref } from '@/lib/whatsapp';

// ============================================================
// §3.3 The Three Structural Guarantees — modular trust anchor.
// Fixed copy; renders identically on every programmatic page.
// ============================================================
const STRUCTURAL_GUARANTEES = [
  {
    icon: CalendarCheck,
    title: 'Lead Artist Calendar Lock',
    body: 'Solo studios frequently swap themselves out when larger bookings arise. Our collective guarantees the lead artist you reserve is on your stage.',
  },
  {
    icon: Archive,
    title: 'Secure Media Vault',
    body: "The biggest shaadi worry isn't the shoot—it's waiting months while an editor ghosts you. Raw cards hit our network vault within 48h of wrap.",
  },
  {
    icon: ShieldCheck,
    title: 'Protected Milestone Payments',
    body: 'Simple, predictable billing: 25% at booking (held in desk custody), top up to 70% of the exact quote by T-14, the final 30% due before first call time. Raw files release at 90%, editing starts at 100%. Funds release to the studio only as milestones pass.',
  },
];

// ============================================================
// §3.2 Rule-based visual hydration — event id → work.ts category.
// Events without a mapped category fall back to the network's
// featured master reel.
// ============================================================
const EVENT_WORK_CATEGORY: Record<string, WorkCategory> = {
  mehndi: 'mehndi',
  dholki: 'mehndi',
  'wedding-full': 'wedding',
  barat: 'wedding',
  walima: 'wedding',
  nikkah: 'wedding',
  engagement: 'wedding',
  'family-portraits': 'portraits',
  maternity: 'family',
  'newborn-aqiqah': 'family',
  birthday: 'family',
  anniversary: 'family',
};

const LongTailLanding: React.FC = () => {
  const { pathname } = useLocation();
  const descriptor = findLongTailLanding(pathname);

  if (!descriptor) {
    // Unknown slug → let the catch-all NotFound render.
    return <Navigate to="/404" replace />;
  }

  const ct = getClientType(descriptor.clientTypeId)!;
  const city = descriptor.cityId ? getCity(descriptor.cityId) : undefined;
  const modifier = descriptor.modifierId
    ? INTENT_MODIFIERS.find((m) => m.id === descriptor.modifierId)
    : undefined;
  const ladiesOnly = modifier?.id === 'ladies-only';

  // Event display label (strip SKU disambiguators, same law as keywordGraph).
  const event = descriptor.eventId
    ? EVENTS.find((e) => e.id === descriptor.eventId)
    : undefined;
  const evDisplay = event
    ? event.label
        .replace(/\s*\((?:only|full|standalone|multi-day)\)\s*/gi, ' ')
        .replace(/\s{2,}/g, ' ')
        .trim()
    : ct.shortLabel;

  // §1.2 Deep-linked conversion on-ramp — every CTA carries the full
  // page context into the Matcher so Stage 1 arrives half-compiled.
  // (`city` is consumed by /match; occasion/womenOnly/modifier are
  // forward-compatible context params.)
  const matchParams = new URLSearchParams();
  if (city) matchParams.set('city', city.label);
  if (event) matchParams.set('occasion', event.id);
  matchParams.set('womenOnly', modifier?.womenOnly ? 'true' : 'false');
  if (modifier) matchParams.set('modifier', modifier.id);
  const matchHref = `/match?${matchParams.toString()}`;

  // §3.1 CTA 2 — context-carrying WhatsApp prefill.
  const whatsappHref = buildWhatsAppHref(
    `Hello — I'm looking for ${modifier ? `${modifier.phrasing} ` : ''}${evDisplay} coverage in ${city ? city.label : 'Pakistan'}.`,
  );

  const suppliers = activeSuppliers();

  // §3.2 Algorithmic visual resolution: category → city-priority → pad.
  const workCat = descriptor.eventId ? EVENT_WORK_CATEGORY[descriptor.eventId] : undefined;
  const pool = workCat ? WORK_ITEMS.filter((w) => w.category === workCat) : featuredWork();
  const cityFrames = city ? pool.filter((w) => w.city === city.label) : [];
  const hydratedFrames = (
    city ? [...cityFrames, ...pool.filter((w) => w.city !== city.label)] : pool
  ).slice(0, 3);
  const usedNetworkFallback = city ? cityFrames.length < 3 : false;

  // §3.4 Local talent bench — dynamic supplier filter.
  let bench = city ? suppliers.filter((s) => s.citiesServed.includes(city.label)) : suppliers;
  if (ladiesOnly) bench = bench.filter((s) => s.womenOnlyCrew);
  const benchCards = bench.slice(0, 3);
  const mobilize = benchCards.length === 0;

  // §3.5 Cross-hub navigation — switch city, retain event intent.
  const otherCities = city ? Object.values(CITIES).filter((c) => c.id !== city.id) : [];
  const hubHref = (targetId: string) =>
    descriptor.cityId
      ? descriptor.slug.replace(`-${descriptor.cityId}`, `-${targetId}`)
      : descriptor.slug;

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: ct.shortLabel, path: ct.path },
    { name: descriptor.h1, path: descriptor.slug },
  ];

  // §4.2 Automated JSON-LD — Service + Production Underwriting catalog.
  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: descriptor.h1,
    serviceType: 'Wedding & Event Media Production',
    provider: {
      '@type': 'Organization',
      name: 'Photo Studio Network',
      url: 'https://photo-studio.online',
    },
    areaServed: city
      ? { '@type': 'City', name: city.label }
      : ['Lahore', 'Islamabad', 'Rawalpindi', 'Sialkot', 'Gujranwala'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Production Underwriting Standards',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Lead Artist Calendar Lock' } },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Secure Raw Media Vault Custody' },
        },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Protected Milestone Payments' } },
      ],
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f7] text-stone-900">
      <SEO
        title={descriptor.title}
        description={descriptor.description}
        canonical={descriptor.slug}
        keywords={descriptor.keywords.join(', ')}
        breadcrumbs={breadcrumbs}
        jsonLd={serviceLd}
      />

      {/* §3.1 Hero — intent-specific with archetype fluency strip */}
      <section className="border-b border-stone-200 bg-white px-6 pb-16 pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
            <Link to={ct.path} className="hover:text-yellow-800">
              {ct.shortLabel}
            </Link>
            {city && <> · {city.label} Hub</>}
          </p>
          <h1 className="font-playfair text-4xl leading-tight text-stone-900 md:text-5xl">
            {descriptor.h1}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-stone-600">
            Book accredited lead filmmakers and photography studios across{' '}
            {city ? city.label : 'Pakistan'}. Guaranteed lead calendar locks, centralized
            secure data custody, and protected milestone payments on every date.
          </p>
          {modifier && (
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-stone-700">
              <ShieldCheck className="mr-1.5 inline h-4 w-4 text-yellow-700" aria-hidden="true" />
              {modifier.reassurance}
            </p>
          )}

          {/* Operational callout — production archetypes, never venue guesswork */}
          {city && (
            <div className="mx-auto mt-8 max-w-3xl rounded-xl border border-stone-200 bg-[#faf9f7] p-6 text-left">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
                Production Realities · {city.districtLabel}
              </p>
              <ul className="mt-4 space-y-2.5">
                {city.productionArchetypes.map((a) => (
                  <li key={a} className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-yellow-700 text-white hover:bg-yellow-800">
              <Link to={matchHref}>
                Brief the Desk for {city ? city.label : 'Your Date'}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
            >
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                Consult Desk on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* §3.2 Dynamic visual proof — zero-maintenance asset query */}
      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
          Visual Caliber
        </p>
        <h2 className="mt-3 text-center font-playfair text-3xl font-bold text-stone-900 md:text-4xl">
          {city ? `Frames Crafted Across the ${city.label} Circuit` : 'Frames from the Network Circuit'}
        </h2>

        {ladiesOnly ? (
          <div className="mx-auto mt-10 max-w-2xl rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
            <p className="flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-rose-800">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Discretion and consent
            </p>
            <p className="mt-3 text-sm leading-relaxed text-rose-900">
              Frames from ladies-only productions are never exhibited publicly — by protocol, not
              preference. This page deliberately shows no event imagery. Crew composition, adab
              coordination and exhibition policy are disclosed privately through the desk.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {hydratedFrames.map((w) => {
                const studio = suppliers.find((s) => s.slug === w.supplierSlug);
                return (
                  <figure
                    key={w.id}
                    className="group overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:shadow-md"
                  >
                    <img
                      src={w.src}
                      alt={w.title}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                    <figcaption className="p-4">
                      <p className="text-sm leading-relaxed text-stone-700">{w.title}</p>
                      {studio && (
                        <Link
                          to={`/talent/${studio.slug}`}
                          className="mt-2 inline-block text-sm font-medium text-yellow-800 underline decoration-yellow-600 decoration-2 underline-offset-4 hover:text-yellow-900"
                        >
                          {studio.name}
                        </Link>
                      )}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
            {usedNetworkFallback && city && (
              <p className="mt-6 text-center text-sm leading-relaxed text-stone-700">
                Frames produced by accredited Photo Studio Network studios active across the{' '}
                {city.label} circuit.
              </p>
            )}
          </>
        )}
      </section>

      {/* §3.3 The Three Structural Guarantees */}
      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-center font-playfair text-3xl font-bold text-stone-900 md:text-4xl">
            The Three Structural Guarantees
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STRUCTURAL_GUARANTEES.map((g, i) => (
              <div
                key={g.title}
                className="rounded-xl border border-stone-200 bg-[#faf9f7] p-6 shadow-sm"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-yellow-50 text-yellow-700">
                  <g.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-playfair text-xl text-stone-900">
                  {i + 1}. {g.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{g.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §3.4 Local talent bench — dynamic supplier filter */}
      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
          {city ? city.regionalHub : 'Photo Studio Network'}
        </p>
        <h2 className="mt-3 text-center font-playfair text-3xl font-bold text-stone-900 md:text-4xl">
          {city
            ? ladiesOnly
              ? `Privacy-Observing Crews Covering ${city.label}`
              : `Accredited Members Covering ${city.label}`
            : 'Accredited Network Members'}
        </h2>
        {mobilize ? (
          <div className="mx-auto mt-10 max-w-2xl rounded-xl border border-stone-200 bg-white p-8 text-center shadow-sm">
            <p className="text-base leading-relaxed text-stone-700">
              Our senior collective mobilizes complete lead crews and equipment packages to{' '}
              {city ? city.label : 'your city'} with zero out-of-town friction. Brief the desk
              directly for availability.
            </p>
            <div className="mt-6">
              <Button asChild className="bg-yellow-700 text-white hover:bg-yellow-800">
                <Link to={matchHref}>
                  Brief the Desk
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {benchCards.map((m) => (
                <TalentCard key={m.slug} supplier={m} />
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button
                asChild
                variant="outline"
                className="border-stone-300 text-stone-700 hover:bg-stone-100"
              >
                <Link to={city ? `/talent?city=${encodeURIComponent(city.label)}` : '/talent'}>
                  Browse the full directory
                </Link>
              </Button>
            </div>
          </>
        )}
      </section>

      {/* §3.5 Cross-hub navigation strip */}
      {city && otherCities.length > 0 && (
        <section className="border-t border-stone-200 bg-white">
          <div className="mx-auto w-full max-w-4xl px-6 py-12 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
              Explore Other Circuits
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {otherCities.map((c) => (
                <Link
                  key={c.id}
                  to={hubHref(c.id)}
                  className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-700 transition hover:border-yellow-700 hover:text-yellow-800"
                >
                  {c.label} {evDisplay}
                  <ArrowRight className="ml-1 inline h-3 w-3" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* §3.6 Bottom conversion strip */}
      <section className="mt-auto bg-stone-900 px-6 py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-500">
          Begin Your Brief
        </p>
        <h2 className="mt-3 font-playfair text-3xl font-bold text-white md:text-4xl">
          Plan your {evDisplay} in {city ? city.label : 'Pakistan'}.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-stone-700">
          Submit your dates and requirements. Our senior desk checks collective calendar
          availability and equipment packages within 2 hours—with zero fee to brief.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="bg-yellow-700 text-white hover:bg-yellow-800">
            <Link to={matchHref}>
              Check {city ? city.label : 'Your Date'} Availability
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
              Message the Desk on WhatsApp
            </a>
          </Button>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default LongTailLanding;
