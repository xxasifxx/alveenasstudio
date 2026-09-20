import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera } from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import { WORK_ITEMS, WORK_CATEGORY_LABELS, type WorkCategory } from '@/data/work';
import { getSupplierBySlug, activeSuppliers } from '@/data/suppliers';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import InstagramEmbed from '@/components/InstagramEmbed';

type Filter = 'all' | WorkCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All Archive Frames' },
  ...(Object.keys(WORK_CATEGORY_LABELS) as WorkCategory[]).map((c) => ({
    id: c as Filter,
    label: WORK_CATEGORY_LABELS[c],
  })),
];

const Work: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const items = filter === 'all' ? WORK_ITEMS : WORK_ITEMS.filter((w) => w.category === filter);
  const reels = activeSuppliers().flatMap((s) =>
    (s.reels ?? []).map((r) => ({ ...r, supplier: s })),
  );

  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-900">
      <SEO
        title="The Visual Archive | Wedding Photography & Films Pakistan"
        description="Explore accredited wedding photography and cinematic films across Pakistan. Heirloom portraiture, vibrant sangeets, and family legacy backed by milestone escrow."
        canonical="/work"
        keywords="wedding photography archive Pakistan, luxury wedding cinema Lahore, bridal portraits Islamabad, Pakistani wedding heirloom photos, accredited wedding filmmakers"
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'The Visual Archive', path: '/work' }]}
      />

      {/* Photo hero */}
      <section className="relative min-h-[62vh] flex items-end">
        <img
          src="/lovable-uploads/wedding-venue-chandeliers.jpg"
          alt="Grand wedding ballroom bathed in warm chandelier light, captured with cinematic depth by an accredited Photo Studio Network member"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/30" />
        <div className="relative max-w-6xl mx-auto px-6 pb-14 pt-32 w-full">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-300 mb-4">
            The Visual Archive
          </p>
          <h1 className="font-playfair text-4xl md:text-6xl text-white leading-tight max-w-2xl">
            Moments crafted to outlive the season.
          </h1>
          <p className="text-white/85 mt-4 max-w-xl text-lg">
            Explore heirloom stills and cinematic films captured across Pakistan's great
            wedding circuits. Every frame is produced by our accredited studios and lead
            filmmakers — grounded in cultural adab, technical redundancy, and guaranteed
            milestone delivery.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {['Accredited Lead Auteurs', 'Protected Milestone Escrow', '100% Documented Consent (G7/R-11)'].map(
              (badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
                >
                  {badge}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
                filter === f.id
                  ? 'bg-yellow-700 border-yellow-700 text-white'
                  : 'bg-white border-stone-300 text-stone-700 hover:border-yellow-700 hover:text-yellow-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Discretion & Consent explainer (G7/R-11) */}
        <div className="mt-8 rounded-lg border border-rose-200 bg-rose-50 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-700">
            Our Non-Exhibition Guarantee
          </p>
          <h2 className="mt-2 font-playfair text-xl font-semibold text-stone-900">
            Why you won't see our private purdah celebrations in this public archive.
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-stone-600">
            Many of our collective's most moving celebrations — ladies-only dholkis, segregated
            mehndi halls, and intimate bridal preparations — are protected under strict purdah
            protocol. In accordance with our two-step evidenced consent standard (G7/R-11), zero
            frames from these events are ever published online or exhibited in public. What you
            see in this archive represents exclusively client-authorized moments released with
            full written family consent.
          </p>
          <Link
            to="/privacy"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-rose-800 underline underline-offset-4 hover:text-rose-900"
          >
            Review Our Modesty &amp; Purdah Charter
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {items.map((w) => {
            const supplier = getSupplierBySlug(w.supplierSlug);
            return (
              <figure key={w.id} className="group relative overflow-hidden rounded-lg bg-stone-200">
                <img
                  src={w.src}
                  alt={`${w.title} captured in ${w.city} by accredited studio ${supplier?.name ?? 'the Photo Studio Network'}`}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-10 translate-y-1 opacity-95 transition-transform duration-300 group-hover:translate-y-0">
                  <p className="text-white font-medium">{w.title}</p>
                  <p className="text-white/75 text-sm mt-0.5">
                    {w.city} · Lead Studio:{' '}
                    {supplier ? (
                      <Link to={`/talent/${supplier.slug}`} className="underline underline-offset-2 hover:text-yellow-300">
                        {supplier.name}
                      </Link>
                    ) : (
                      'Network photographer'
                    )}
                  </p>
                  <span className="mt-2 inline-block rounded-full border border-white/30 bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/90">
                    {WORK_CATEGORY_LABELS[w.category]}
                  </span>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {supplier && (
                      <Link
                        to={`/talent/${supplier.slug}`}
                        className="font-medium text-white underline underline-offset-2 hover:text-yellow-300"
                      >
                        View Studio Profile
                      </Link>
                    )}
                    <Link
                      to={`/match?style=${w.category}&supplier=${supplier?.slug ?? ''}`}
                      className="font-medium text-yellow-300 underline underline-offset-2 hover:text-yellow-200"
                    >
                      Inquire for This Aesthetic
                    </Link>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      {/* Films & reels — embedded from members' Instagram, credited */}
      {reels.length > 0 && (
        <section className="border-t border-stone-200 bg-white">
          <div className="max-w-6xl mx-auto px-6 py-14">
            <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-3">
              Motion &amp; Cinema
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl text-stone-900 max-w-2xl">
              Living movement, authentic sound, and cinematic pacing.
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone-600">
              From high-octane baraat arrivals with brass bands and dhol to the quiet, tearful
              emotion of the rukhsati — our lead directors document your celebration with
              cinematic lens craft, natural color grading, and modern rhythm.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {reels.map(({ supplier, ...reel }) => (
                <figure key={reel.permalink} className="m-0">
                  <InstagramEmbed
                    permalink={reel.permalink}
                    label={`Watch Film Reel by ${supplier.name} on Instagram ↗`}
                  />
                  <figcaption className="mt-3 text-sm text-stone-600">
                    {reel.caption ?? 'Reel'} — Master cinema cut by{' '}
                    <Link
                      to={`/talent/${supplier.slug}`}
                      className="font-medium text-stone-800 underline underline-offset-2 hover:text-yellow-800"
                    >
                      {supplier.name}
                    </Link>
                    {supplier.instagramHandle && (
                      <a
                        href={`https://www.instagram.com/${supplier.instagramHandle}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-stone-500 underline underline-offset-2 hover:text-yellow-800"
                      >
                        {' '}(@{supplier.instagramHandle})
                      </a>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-yellow-700 mb-4">
          Begin Your Curation
        </p>
        <Camera className="h-6 w-6 mx-auto text-yellow-700 mb-4" />
        <h2 className="font-playfair text-3xl md:text-4xl mb-4">
          Every family deserves an heirloom that endures.
        </h2>
        <p className="text-stone-600 mb-8">
          Share your dates, venue, and visual preferences with our senior production desk. We
          match verified lead filmmakers and dedicated female crews within 2 hours — with zero
          booking fee to brief and complete milestone escrow protection.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link to="/match">
            <Button className="bg-yellow-700 hover:bg-yellow-800 text-white h-12 px-8 text-base">
              Match My Aesthetic &amp; Dates <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Button
            asChild
            variant="outline"
            className="border-stone-300 text-stone-700 hover:bg-stone-100 h-12 px-8 text-base"
          >
            <a
              href={buildWhatsAppHref(
                "Hello — I'm exploring the visual archive and would like to check studio availability.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consult Desk on WhatsApp
            </a>
          </Button>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Work;
