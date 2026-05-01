import React from 'react';
import { useLocation, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Camera, MapPin, ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import EnhancedContactSection from '@/components/EnhancedContactSection';
import ClientTypeRail from '@/components/ClientTypeRail';
import {
  findLongTailLanding,
  getClientType,
  getCity,
  INTENT_MODIFIERS,
  type ClientTypeId,
} from '@/lib/keywordGraph';
import { EVENTS } from '@/lib/packageOptions';

/**
 * Per-pillar mapping from the package-options EVENT id to the schema enum
 * value used by EnhancedContactSection's `eventType` / `sessionType` /
 * `propertyType` / `shootType` / `eventKind` field. If a mapping is missing
 * we just omit the prefill — the rest of the form still works.
 */
const EVENT_TO_SCHEMA: Record<ClientTypeId, { fieldName: string; map: Record<string, string> }> = {
  wedding: {
    fieldName: 'eventType',
    map: {
      'wedding-full': 'full-wedding',
      'mehndi': 'mehndi',
      'barat': 'barat',
      'walima': 'walima',
      'nikkah': 'nikkah',
      'engagement': 'engagement',
      'dholki': 'dholki',
    },
  },
  family: {
    fieldName: 'sessionType',
    map: {
      'family-portraits': 'family-portraits',
      'couple-shoot': 'couple-shoot',
      'anniversary': 'anniversary',
      'birthday': 'birthday',
      'maternity': 'maternity',
      'newborn-aqiqah': 'newborn-aqiqah',
      'aqiqah': 'newborn-aqiqah',
    },
  },
  property: {
    fieldName: 'propertyType',
    map: {
      'real-estate': 'real-estate',
      'airbnb-hospitality': 'airbnb',
      'restaurant-cafe': 'restaurant-cafe',
      'food-photography': 'restaurant-cafe',
    },
  },
  brand: {
    fieldName: 'shootType',
    map: {
      'product-ecom': 'product-ecom',
      'fashion-lookbook': 'fashion-lookbook',
      'corporate-headshots': 'corporate-headshots',
      'social-content': 'social-content',
      'commercial-video': 'commercial-video',
    },
  },
  event: {
    fieldName: 'eventKind',
    map: {
      'corporate-event': 'corporate-event',
      'conference-stage': 'conference-stage',
      'product-launch': 'product-launch',
      'school-graduation': 'school-graduation',
      'sports-event': 'sports-event',
      'ngo-documentary': 'ngo-documentary',
      'political-rally': 'political-rally',
      'concert-performance': 'concert-performance',
    },
  },
};

const MODIFIER_TO_FLAGS: Record<string, Record<string, unknown>> = {
  'ladies-only': { ladiesOnly: true },
  'drone': { droneOk: true },
};

const LongTailLanding: React.FC = () => {
  const { pathname } = useLocation();
  const descriptor = findLongTailLanding(pathname);

  if (!descriptor) {
    // Unknown long-tail slug → fall through to NotFound at App level by
    // returning a 404-ish page. Using <Navigate> would loop, so we render null
    // here and rely on the catch-all <NotFound/> never being hit (the route
    // only mounts this for paths the registry claims to know).
    return <Navigate to="/404" replace />;
  }

  const ct = getClientType(descriptor.clientTypeId)!;
  const city = descriptor.cityId ? getCity(descriptor.cityId) : undefined;
  const event = descriptor.eventId ? EVENTS.find((e) => e.id === descriptor.eventId) : undefined;
  const modifier = descriptor.modifierId
    ? INTENT_MODIFIERS.find((m) => m.id === descriptor.modifierId)
    : undefined;

  // Build prefill values for the contact form so submissions are meaningful.
  const initialValues: Record<string, unknown> = {};
  if (city) initialValues.cityId = city.id;
  if (event && descriptor.clientTypeId) {
    const mapping = EVENT_TO_SCHEMA[descriptor.clientTypeId];
    const mapped = mapping?.map[event.id];
    if (mapped && mapping) initialValues[mapping.fieldName] = mapped;
  }
  if (modifier && MODIFIER_TO_FLAGS[modifier.id]) {
    Object.assign(initialValues, MODIFIER_TO_FLAGS[modifier.id]);
  }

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
    areaServed: city ? city.label : ['Lahore', 'Islamabad', 'Rawalpindi'],
    provider: {
      '@type': 'LocalBusiness',
      name: 'Photo Studio',
      url: 'https://photo-studio.online',
      areaServed: 'PK',
    },
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <SEO
        title={`${descriptor.title}`}
        description={descriptor.description}
        canonical={descriptor.slug}
        keywords={descriptor.keywords.join(', ')}
        breadcrumbs={breadcrumbs}
        jsonLd={serviceLd}
      />

      {/* Hero */}
      <section className="relative py-20 px-4 md:px-8 bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,_rgba(234,179,8,0.18),_transparent_60%)]" />
        <div className="max-w-5xl mx-auto relative text-center">
          <p className="text-yellow-400/80 text-xs uppercase tracking-widest font-playfair mb-3">
            <Link to={ct.path} className="hover:text-yellow-300">{ct.shortLabel}</Link>
            {city && <> · {city.label}</>}
          </p>
          <motion.h1
            className="text-4xl md:text-6xl font-ballet gold-text-gradient mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {descriptor.h1}
          </motion.h1>
          <p className="text-lg md:text-xl text-gray-300 font-playfair italic max-w-3xl mx-auto mb-8">
            {descriptor.description}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-semibold hover:from-yellow-400 hover:to-yellow-500 transition"
            >
              <Camera className="h-4 w-4" /> Request a quote
            </a>
            <Link
              to={ct.path}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-yellow-400/40 text-yellow-300 hover:bg-yellow-400/10 transition"
            >
              <MapPin className="h-4 w-4" /> Browse all {ct.shortLabel.toLowerCase()}
            </Link>
          </div>
        </div>
      </section>

      {/* Context block */}
      {(event || city) && (
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center">
            {event && (
              <p className="text-gray-300 leading-relaxed mb-4">
                <span className="text-yellow-300 font-medium">{event.label}.</span> {event.description}
              </p>
            )}
            {city && city.neighbourhoods.length > 0 && (
              <p className="text-gray-400 text-sm">
                Serving {city.label} including {city.neighbourhoods.slice(0, 4).join(', ')} and beyond.
              </p>
            )}
            {modifier && (
              <p className="text-gray-400 text-sm mt-3 italic">
                {modifier.phrasing} coverage tailored to your brief.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Cross-link sibling cities */}
      {event && (
        <section className="py-8 px-4 md:px-8 border-y border-yellow-400/10 bg-black/40">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-yellow-400/70 text-xs uppercase tracking-widest mb-3">Same service, other cities</p>
            <div className="flex flex-wrap justify-center gap-2">
              {['lahore', 'islamabad', 'rawalpindi']
                .filter((cid) => cid !== descriptor.cityId)
                .map((cid) => (
                  <Link
                    key={cid}
                    to={descriptor.slug.replace(`-${descriptor.cityId}`, `-${cid}`)}
                    className="px-3 py-1.5 rounded-full border border-yellow-400/30 text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-300 transition text-xs capitalize"
                  >
                    {cid} <ArrowRight className="inline h-3 w-3 ml-1" />
                  </Link>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* Tuned, prefilled contact form */}
      <div id="contact">
        <EnhancedContactSection
          clientType={descriptor.clientTypeId}
          audience={descriptor.slug}
          initialValues={initialValues}
        />
      </div>

      <ClientTypeRail excludeId={descriptor.clientTypeId} />
      <SiteFooter />
    </div>
  );
};

export default LongTailLanding;