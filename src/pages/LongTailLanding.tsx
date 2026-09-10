import React from 'react';
import { useLocation, Navigate, Link } from 'react-router-dom';
import { ArrowRight, Camera, MapPin, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import {
  findLongTailLanding,
  getClientType,
  getCity,
  CITIES,
  INTENT_MODIFIERS,
} from '@/lib/keywordGraph';
import { activeSuppliers, BADGE_LABELS } from '@/data/suppliers';
import { buildWhatsAppHref } from '@/lib/whatsapp';

const HOW_IT_WORKS = [
  {
    icon: Send,
    title: 'Send one brief',
    body: 'Tell the desk your date, venue and what matters most. Two minutes — no chasing studios for callbacks.',
  },
  {
    icon: MessageCircle,
    title: 'Get matched the same day',
    body: 'The desk replies with verified members who fit your event, city and budget band. Rates advised on enquiry.',
  },
  {
    icon: ShieldCheck,
    title: 'Booked with confidence',
    body: 'Your deposit is held by the network and released only on delivery. No handshake risk with a stranger.',
  },
];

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

  const members = activeSuppliers().filter(
    (s) => !city || s.citiesServed.includes(city.label),
  );

  const matchHref = `/match${city ? `?city=${encodeURIComponent(city.label)}` : ''}`;
  const whatsappHref = buildWhatsAppHref(
    `Hello — I'd like to ask about ${ct.shortLabel.toLowerCase()} photography${city ? ` in ${city.label}` : ''}.`,
  );

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: ct.shortLabel, path: ct.path },
    { name: descriptor.h1, path: descriptor.slug },
  ];

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: ct.schemaService,
    name: descriptor.h1,
    description: descriptor.description,
    areaServed: city ? city.label : ['Lahore', 'Islamabad', 'Rawalpindi', 'Sialkot'],
    provider: {
      '@type': 'LocalBusiness',
      name: 'Photo Studio Network',
      url: 'https://photo-studio.online',
      telephone: '+923275324081',
      areaServed: 'PK',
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

      {/* Hero — light, intent-specific */}
      <section className="border-b border-stone-200 bg-white px-6 pb-16 pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-yellow-700">
            <Link to={ct.path} className="hover:text-yellow-800">
              {ct.shortLabel}
            </Link>
            {city && <> · {city.label}</>}
          </p>
          <h1 className="font-playfair text-4xl leading-tight text-stone-900 md:text-5xl">
            {descriptor.h1}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-stone-600">
            {descriptor.description}
          </p>
          {city && city.neighbourhoods.length > 0 && (
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-stone-500">
              <MapPin className="h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
              Serving {city.label} including {city.neighbourhoods.slice(0, 4).join(', ')} and beyond.
            </p>
          )}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-yellow-700 text-white hover:bg-yellow-800">
              <Link to={matchHref}>
                Get matched{city ? ` in ${city.label}` : ''}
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
                Chat with the desk
              </a>
            </Button>
          </div>
          {modifier?.id === 'ladies-only' && (
            <p className="mx-auto mt-6 max-w-xl text-xs leading-relaxed text-stone-500">
              Women-only coverage is handled by the network's ladies-only crews. Nothing is shared
              publicly — it simply tells the desk what kind of crew you're comfortable with.
            </p>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <h2 className="text-center font-playfair text-3xl font-bold text-stone-900 md:text-4xl">
          How the network works
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((s, i) => (
            <div
              key={s.title}
              className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-yellow-50 text-yellow-700">
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-playfair text-xl text-stone-900">
                {i + 1}. {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* From-rates — verified members */}
      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-center font-playfair text-3xl font-bold text-stone-900 md:text-4xl">
            {city ? `Members covering ${city.label}` : 'Network members'}
          </h2>
          <p className="mx-auto mb-10 mt-3 max-w-2xl text-center text-sm leading-relaxed text-stone-600">
            Every member is checked by the desk before listing. Rates are set per member and advised
            on enquiry — matched to your coverage and budget band.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((m) => (
              <Link
                key={m.slug}
                to={`/talent/${m.slug}`}
                className="group rounded-lg border border-stone-200 bg-[#faf9f7] p-5 transition hover:shadow-md"
              >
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
                <h3 className="mt-3 font-playfair text-xl font-semibold text-stone-900">
                  {m.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{m.headline}</p>
                <p className="mt-3 text-sm font-medium text-stone-900">
                  {m.fromRatePKR
                    ? `From PKR ${m.fromRatePKR.toLocaleString('en-PK')}`
                    : 'Rate advised on enquiry'}
                </p>
                <p className="mt-2 text-sm text-yellow-800 underline decoration-yellow-600 decoration-2 underline-offset-4 group-hover:text-yellow-900">
                  View profile
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button
              asChild
              variant="outline"
              className="border-stone-300 text-stone-700 hover:bg-stone-100"
            >
              <Link to={city ? `/talent?city=${encodeURIComponent(city.label)}` : '/talent'}>
                <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
                Browse the full directory
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Same service, other cities */}
      {descriptor.cityId && (
        <section className="mx-auto w-full max-w-4xl px-6 py-12 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-700">
            Same service, other cities
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {CITIES.filter((c) => c.id !== descriptor.cityId).map((c) => (
              <Link
                key={c.id}
                to={descriptor.slug.replace(`-${descriptor.cityId}`, `-${c.id}`)}
                className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs capitalize text-stone-700 transition hover:border-yellow-700 hover:text-yellow-800"
              >
                {c.label}
                <ArrowRight className="ml-1 inline h-3 w-3" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="mt-auto bg-stone-900 px-6 py-16 text-center">
        <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl">
          {city ? `Tell the desk about your day in ${city.label}` : 'Tell the desk what you need'}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-stone-300">
          One brief, one reply — the same day. Deposits held by the network, released only on
          delivery.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="bg-yellow-700 text-white hover:bg-yellow-800">
            <Link to={matchHref}>
              Get matched{city ? ` in ${city.label}` : ''}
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
  );
};

export default LongTailLanding;
