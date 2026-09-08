import React from 'react';
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Camera, ArrowRight, MapPin, Users } from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import EnhancedContactSection from '@/components/EnhancedContactSection';
import ClientTypeRail from '@/components/ClientTypeRail';
import PackageBuilder, { type PackageSelection } from '@/components/PackageBuilder';
import TrustStrip from '@/components/TrustStrip';
import TalentGrid from '@/components/talent/TalentGrid';
import { TALENT_ROSTER } from '@/data/talentRoster';
import {
  CITIES,
  getClientType,
  getEventsForClientType,
  type ClientTypeId,
} from '@/lib/keywordGraph';

interface PillarHubProps {
  clientTypeId: ClientTypeId;
  /** Optional FAQ entries for cheap long-tail wins (renders + JSON-LD). */
  faqs?: { question: string; answer: string }[];
}

const PillarHub: React.FC<PillarHubProps> = ({ clientTypeId, faqs = [] }) => {
  const ct = getClientType(clientTypeId);
  if (!ct) return null;
  const events = getEventsForClientType(clientTypeId);
  const location = useLocation();

  const [selectedPackage, setSelectedPackage] = React.useState<PackageSelection | undefined>();
  const handlePackageSelect = (pkg: PackageSelection) => {
    setSelectedPackage(pkg);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 250);
  };

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: ct.shortLabel, path: ct.path },
  ];

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: ct.schemaService,
    name: ct.label,
    description: ct.tagline,
    areaServed: ['Lahore', 'Islamabad', 'Rawalpindi', 'Pakistan'],
    provider: {
      '@type': 'LocalBusiness',
      name: 'Photo Studio',
      url: 'https://photo-studio.online',
      areaServed: 'PK',
    },
  };

  const faqLd = faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }
    : null;

  const cityLinks = CITIES.flatMap((c) => {
    const path = c.paths[clientTypeId];
    return path ? [{ city: c.label, path }] : [];
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <SEO
        title={`${ct.label} | Photo Studio · Lahore, Islamabad & Rawalpindi`}
        description={`${ct.tagline} Photography studio serving Pakistan's Golden Triangle.`}
        canonical={ct.path}
        keywords={ct.keywords.join(', ')}
        breadcrumbs={breadcrumbs}
        jsonLd={faqLd ? [serviceLd, faqLd] : serviceLd}
      />

      {/* Hero */}
      <section className="relative py-20 px-4 md:px-8 bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,_rgba(234,179,8,0.18),_transparent_60%)]" />
        <div className="max-w-5xl mx-auto relative text-center">
          <p className="text-yellow-400/80 text-xs uppercase tracking-widest font-playfair mb-3">
            Pakistan's Golden Triangle
          </p>
          <motion.h1
            className="text-4xl md:text-6xl font-ballet gold-text-gradient mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {ct.label}
          </motion.h1>
          <p className="text-lg md:text-xl text-gray-300 font-playfair italic max-w-3xl mx-auto mb-8">
            {ct.tagline}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#packages"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-semibold hover:from-yellow-400 hover:to-yellow-500 transition"
            >
              <Camera className="h-4 w-4" /> Build your package
            </a>
            {cityLinks.length > 0 && (
              <a
                href="#cities"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-yellow-400/40 text-yellow-300 hover:bg-yellow-400/10 transition"
              >
                <MapPin className="h-4 w-4" /> Browse by city
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Governance guarantees — institutional trust signals */}
      <TrustStrip />

      {/* Accredited crews behind this service */}
      <section className="px-4 md:px-8 py-14 max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-yellow-400/80 text-xs uppercase tracking-widest font-playfair mb-2">
            Governed network delivery
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl text-white mb-3">
            Accredited crews behind this service
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {ct.label} work is delivered by PCP Standard accredited crews — audited gear,
            dual-media recording, and delivery benchmarks, booked through the guild desk.
          </p>
        </div>
        <TalentGrid profiles={TALENT_ROSTER} />
        <div className="text-center mt-8">
          <Link
            to="/talent"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-yellow-400/40 text-yellow-300 hover:bg-yellow-400/10 transition"
          >
            <Users className="h-4 w-4" /> Open the talent directory
          </Link>
        </div>
      </section>

      {/* Interactive Package Builder — primary conversion surface */}
      <section id="packages" className="py-12 px-4 md:px-8 bg-gradient-to-b from-background to-background/95">
        <div className="max-w-6xl mx-auto">
          <PackageBuilder
            context={{ clientType: clientTypeId, sourcePath: location.pathname }}
            onPackageSelect={handlePackageSelect}
          />
        </div>
      </section>

      {/* Tuned contact form */}
      <div id="contact">
        <EnhancedContactSection
          clientType={clientTypeId}
          audience={ct.id}
          packageSelection={selectedPackage}
        />
      </div>

      {/* Sub-events */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-playfair text-3xl md:text-4xl text-white mb-3">
              What we cover
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Every shoot is built from the same matrix of services — pick the one that fits your
              moment. We'll tailor coverage and pricing to it.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {events.map((e) => (
              <article
                key={e.id}
                className="rounded-lg border border-yellow-400/20 bg-gray-900/60 p-5 hover:border-yellow-400/60 transition"
              >
                <h3 className="text-white font-playfair text-lg mb-1">{e.label}</h3>
                <p className="text-gray-400 text-sm">{e.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* City links */}
      {cityLinks.length > 0 && (
        <section id="cities" className="py-12 px-4 md:px-8 bg-black/60 border-y border-yellow-400/10">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-yellow-400/80 text-xs uppercase tracking-widest font-playfair mb-2">
              Local coverage
            </p>
            <h2 className="font-playfair text-2xl md:text-3xl text-white mb-6">
              {ct.shortLabel} across the Golden Triangle
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {cityLinks.map((c) => (
                <Link
                  key={c.path}
                  to={c.path}
                  className="px-4 py-2 rounded-full border border-yellow-400/30 text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-300 transition text-sm"
                >
                  {ct.shortLabel} · {c.city} <ArrowRight className="inline h-3 w-3 ml-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="py-16 px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-playfair text-3xl text-white text-center mb-8">
              Frequently asked
            </h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <details
                  key={f.question}
                  className="group rounded-lg border border-yellow-400/20 bg-gray-900/60 p-5"
                >
                  <summary className="cursor-pointer text-white font-medium list-none flex items-center justify-between">
                    <span>{f.question}</span>
                    <span className="text-yellow-400 group-open:rotate-45 transition">+</span>
                  </summary>
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Cross-link to other pillars */}
      <ClientTypeRail excludeId={clientTypeId} />

      <SiteFooter />
    </div>
  );
};

export default PillarHub;
