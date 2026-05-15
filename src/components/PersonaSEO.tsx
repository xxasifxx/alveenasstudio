import React from 'react';
import SEO from '@/components/SEO';
import { getPersonaSEO } from '@/lib/personaSEO';

interface PersonaSEOProps {
  /** Path-only route key, e.g. "/premium-families". Must exist in PERSONA_SEO. */
  route: string;
}

/**
 * Shared head template for persona / WBS routes. Pulls a single entry
 * from the PERSONA_SEO registry and renders consistent meta + a Service
 * JSON-LD block. Add a new entry to src/lib/personaSEO.ts to onboard
 * a new persona route — no per-page boilerplate required.
 */
const PersonaSEO: React.FC<PersonaSEOProps> = ({ route }) => {
  const entry = getPersonaSEO(route);
  if (!entry) {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.warn(`[PersonaSEO] No entry for route "${route}" — falling back to no head meta.`);
    }
    return null;
  }

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: entry.serviceType ?? 'PhotographyService',
    name: entry.serviceName ?? entry.title,
    description: entry.description,
    areaServed: ['Lahore', 'Islamabad', 'Rawalpindi'],
    provider: {
      '@type': 'LocalBusiness',
      name: 'Photo Studio',
      url: 'https://photo-studio.online',
      areaServed: 'PK',
    },
  };

  return (
    <SEO
      title={entry.title}
      description={entry.description}
      canonical={entry.route}
      keywords={entry.keywords}
      breadcrumbs={entry.breadcrumbs ?? [{ name: 'Home', path: '/' }, { name: entry.serviceName ?? entry.title, path: entry.route }]}
      jsonLd={serviceLd}
    />
  );
};

export default PersonaSEO;