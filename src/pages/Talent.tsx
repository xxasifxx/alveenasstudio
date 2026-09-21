import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MessageCircle, ShieldCheck, MapPin, ArrowRight, Camera, Users } from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import {
  activeSuppliers,
  BADGE_LABELS,
  CRAFT_LABELS,
  CRAFT_OPTIONS,
  NETWORK_CITIES,
  type Supplier,
} from '@/data/suppliers';
import { buildWhatsAppHref } from '@/lib/whatsapp';

const SELECT_CLASS =
  'w-full h-11 rounded-md border border-stone-300 bg-white px-3 text-stone-900 focus:border-yellow-700 focus:outline-none focus:ring-1 focus:ring-yellow-700';

function BadgeChip({ supplier }: { supplier: Supplier }) {
  const isVerified = supplier.badge === 'network-verified';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        isVerified
          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
          : 'border-amber-200 bg-amber-50 text-amber-800'
      }`}
    >
      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
      {BADGE_LABELS[supplier.badge]}
    </span>
  );
}

function SupplierCard({ supplier }: { supplier: Supplier }) {
  const cover = supplier.gallery[0];
  const extraCrafts = Math.max(0, supplier.crafts.length - 3);

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:shadow-md">
      <Link
        to={`/talent/${supplier.slug}`}
        className="block overflow-hidden"
        aria-label={`Explore ${supplier.name}'s portfolio`}
      >
        {cover ? (
          <img
            src={cover}
            alt={`${supplier.name} — ${supplier.headline}`}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex aspect-[4/5] w-full items-center justify-center bg-stone-100">
            <Camera className="h-10 w-10 text-stone-300" aria-hidden="true" />
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <BadgeChip supplier={supplier} />

        <h3 className="mt-3 font-playfair text-xl font-semibold text-stone-900">
          <Link to={`/talent/${supplier.slug}`} className="hover:text-yellow-800">
            {supplier.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{supplier.headline}</p>

        <p className="mt-3 flex items-start gap-1.5 text-xs text-stone-500">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-yellow-700" aria-hidden="true" />
          Hub: {supplier.homeCity} · Mobilizes to {supplier.citiesServed.join(', ')}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {supplier.crafts.slice(0, 3).map((craft) => (
            <span
              key={craft}
              className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs text-stone-600"
            >
              {CRAFT_LABELS[craft]}
            </span>
          ))}
          {extraCrafts > 0 && (
            <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs text-stone-500">
              +{extraCrafts} more
            </span>
          )}
          {supplier.womenOnlyCrew && (
            <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs text-rose-700">
              Female Camera Operators · Privacy Discretion
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-4 pt-5 text-sm">
          <Link
            to={`/talent/${supplier.slug}`}
            className="font-medium text-stone-900 underline decoration-yellow-600 decoration-2 underline-offset-4 hover:text-yellow-800"
          >
            Explore Portfolio
          </Link>
          <Link
            to={`/match?supplier=${supplier.slug}`}
            className="font-medium text-stone-500 hover:text-yellow-800"
          >
            Request for Your Dates
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Talent() {
  const [searchParams, setSearchParams] = useSearchParams();

  const city = searchParams.get('city') ?? '';
  const craft = searchParams.get('craft') ?? '';
  const womenOnly = searchParams.get('women-only') === '1';
  const verifiedOnly = searchParams.get('verified') === '1';

  const all = useMemo(() => activeSuppliers(), []);

  const filtered = useMemo(
    () =>
      all.filter((s) => {
        if (city && !s.citiesServed.includes(city)) return false;
        if (craft && !s.crafts.includes(craft as Supplier['crafts'][number])) return false;
        if (womenOnly && !s.womenOnlyCrew) return false;
        if (verifiedOnly && s.badge !== 'network-verified') return false;
        return true;
      }),
    [all, city, craft, womenOnly, verifiedOnly],
  );

  const hasFilters = Boolean(city || craft || womenOnly || verifiedOnly);

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  };

  const toggleParam = (key: string) => {
    const next = new URLSearchParams(searchParams);
    if (next.get(key) === '1') next.delete(key);
    else next.set(key, '1');
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => setSearchParams({}, { replace: true });

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Photo Studio Network — The Accredited Collective',
      numberOfItems: all.length,
      itemListElement: all.map((supplier, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `https://photo-studio.online/talent/${supplier.slug}`,
        name: supplier.name,
      })),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f7]">
      <SEO
        title="Accredited Photographers & Filmmakers | Photo Studio Network"
        description="Browse accredited wedding studios, cinema filmmakers & female privacy photographers across Pakistan. Dates locked, deposits held in protected milestone payments."
        canonical="/talent"
        keywords="wedding photographer directory Pakistan, Lahore shaadi photographers, privacy female wedding photographer, Sialkot wedding filmmakers, accredited photography studios Pakistan"
        jsonLd={jsonLd}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'The Accredited Collective', path: '/talent' },
        ]}
      />

      {/* Header */}
      <section className="border-b border-stone-200 bg-[#faf9f7]">
        <div className="container mx-auto px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-700">
              The Accredited Collective
            </p>
            <h1 className="mt-4 font-playfair text-4xl font-bold text-stone-900 sm:text-5xl">
              Pakistan's accredited wedding studios & master filmmakers.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-stone-600">
              Every studio and lead artist is accredited by the desk for technical redundancy,
              set adab, and authentic storytelling. Browse verified portfolios, or let the senior
              desk match the ideal team to your dates and city within 2 hours.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button asChild className="bg-yellow-700 text-white hover:bg-yellow-800">
                <Link to="/match">
                  Match My Occasion
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-stone-300 text-stone-700 hover:bg-stone-100">
                <a
                  href={buildWhatsAppHref(
                    "Hello — I'm browsing the accredited collective and would like to ask about availability.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                  Consult Desk on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters + directory */}
      <section className="flex-1 bg-[#faf9f7]">
        <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-stone-200 bg-white p-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="filter-city" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-500">
                  Primary City
                </label>
                <select
                  id="filter-city"
                  value={city}
                  onChange={(e) => setParam('city', e.target.value)}
                  className={SELECT_CLASS}
                >
                  <option value="">All cities</option>
                  {NETWORK_CITIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-craft" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-500">
                  Specialization
                </label>
                <select
                  id="filter-craft"
                  value={craft}
                  onChange={(e) => setParam('craft', e.target.value)}
                  className={SELECT_CLASS}
                >
                  <option value="">All specializations</option>
                  {CRAFT_OPTIONS.map((c) => (
                    <option key={c} value={c}>{CRAFT_LABELS[c]}</option>
                  ))}
                </select>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-500">
                  Modesty &amp; Privacy
                </span>
                <button
                  type="button"
                  aria-pressed={womenOnly}
                  onClick={() => toggleParam('women-only')}
                  className={`w-full rounded-md border px-4 py-2.5 text-sm font-medium transition ${
                    womenOnly
                      ? 'border-yellow-700 bg-yellow-700 text-white'
                      : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  Female Floor Shooters (Privacy)
                </button>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-500">
                  Accreditation
                </span>
                <button
                  type="button"
                  aria-pressed={verifiedOnly}
                  onClick={() => toggleParam('verified')}
                  className={`w-full rounded-md border px-4 py-2.5 text-sm font-medium transition ${
                    verifiedOnly
                      ? 'border-yellow-700 bg-yellow-700 text-white'
                      : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  Network-Verified Only
                </button>
              </div>
            </div>

            <p className="mt-4 border-t border-stone-100 pt-3 text-xs leading-relaxed text-stone-500">
              Privacy filter displays studios with accredited female camera operators for
              ladies-only functions. Every booking follows strict Advance Stage Coordination
              (Adab) on the day, and nothing is published to social media without the family's
              written sign-off.
            </p>
          </div>

          {/* Count line */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-stone-600">
              Displaying{' '}
              <span className="font-semibold text-stone-900">
                {filtered.length} of {all.length}
              </span>{' '}
              accredited {all.length === 1 ? 'studio' : 'studios & artists'}
              {hasFilters && ' matching your criteria'}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-medium text-stone-500 underline underline-offset-4 hover:text-yellow-800"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Grid or empty state */}
          {filtered.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((supplier) => (
                <SupplierCard key={supplier.slug} supplier={supplier} />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-lg border border-stone-200 bg-white px-6 py-14 text-center">
              <Users className="mx-auto h-8 w-8 text-stone-300" aria-hidden="true" />
              <h2 className="mt-4 font-playfair text-2xl font-semibold text-stone-900">
                No studios match this specific combination yet
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone-600">
                Our collective expands selectively across Punjab and the capital. If your
                specific city and specialization combination isn't listed, submit a brief —
                our senior desk coordinates regional travel and equipment packages directly.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Button asChild className="bg-yellow-700 text-white hover:bg-yellow-800">
                  <Link to="/match">
                    Submit Brief to the Desk
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button onClick={clearFilters} variant="outline" className="border-stone-300 text-stone-700 hover:bg-stone-100">
                  View All Studios
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Supplier recruitment strip */}
      <section className="border-t border-stone-200 bg-white">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-sm text-stone-600">
            Run an independent studio or shoot lead cinema? The collective provides gear access,
            instant ingest payouts, and production scale.
          </p>
          <Button asChild variant="outline" className="border-yellow-700 text-yellow-800 hover:bg-yellow-50">
            <Link to="/join-guild">
              Explore Guild Accreditation
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
