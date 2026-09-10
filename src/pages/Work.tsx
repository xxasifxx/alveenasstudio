import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera } from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import { WORK_ITEMS, WORK_CATEGORY_LABELS, type WorkCategory } from '@/data/work';
import { getSupplierBySlug, activeSuppliers } from '@/data/suppliers';
import InstagramEmbed from '@/components/InstagramEmbed';

type Filter = 'all' | WorkCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All work' },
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
        title="Work & Credits — Photo Studio Network"
        description="Credited photography and film from the Photo Studio Network: weddings, mehndi, portraits and family sessions across Sialkot, Lahore, Islamabad and Rawalpindi."
        canonical="/work"
        keywords="wedding photography portfolio Pakistan, mehndi photography, bridal portraits Sialkot, family portraits Lahore"
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Work', path: '/work' }]}
      />

      {/* Photo hero */}
      <section className="relative min-h-[62vh] flex items-end">
        <img
          src="/lovable-uploads/wedding-venue-chandeliers.jpg"
          alt="Reception venue dressed with chandeliers, photographed by the Photo Studio Network"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/30" />
        <div className="relative max-w-6xl mx-auto px-6 pb-14 pt-32 w-full">
          <p className="text-xs uppercase tracking-[0.25em] text-yellow-300 mb-4">
            The network, at work
          </p>
          <h1 className="font-playfair text-4xl md:text-6xl text-white leading-tight max-w-2xl">
            Every frame credited to the photographer who made it.
          </h1>
          <p className="text-white/85 mt-4 max-w-xl text-lg">
            Weddings, mehndi nights, portraits and quiet family moments — from the
            verified members of the Photo Studio Network.
          </p>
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

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {items.map((w) => {
            const supplier = getSupplierBySlug(w.supplierSlug);
            return (
              <figure key={w.id} className="group relative overflow-hidden rounded-lg bg-stone-200">
                <img
                  src={w.src}
                  alt={`${w.title} — ${supplier?.name ?? 'network photographer'}, ${w.city}`}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-10 translate-y-1 opacity-95 transition-transform duration-300 group-hover:translate-y-0">
                  <p className="text-white font-medium">{w.title}</p>
                  <p className="text-white/75 text-sm mt-0.5">
                    {w.city} ·{' '}
                    {supplier ? (
                      <Link to={`/talent/${supplier.slug}`} className="underline underline-offset-2 hover:text-yellow-300">
                        {supplier.name}
                      </Link>
                    ) : (
                      'Network photographer'
                    )}
                  </p>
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
              Films &amp; reels
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl text-stone-900 max-w-2xl">
              Moving frames, straight from the members.
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {reels.map(({ supplier, ...reel }) => (
                <figure key={reel.permalink} className="m-0">
                  <InstagramEmbed
                    permalink={reel.permalink}
                    label={`View this reel by ${supplier.name} on Instagram`}
                  />
                  <figcaption className="mt-3 text-sm text-stone-600">
                    {reel.caption ?? 'Reel'} ·{' '}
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
                        className="ml-2 text-stone-500 underline underline-offset-2 hover:text-yellow-800"
                      >
                        @{supplier.instagramHandle}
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
        <Camera className="h-6 w-6 mx-auto text-yellow-700 mb-4" />
        <h2 className="font-playfair text-3xl md:text-4xl mb-4">
          Your occasion could be next.
        </h2>
        <p className="text-stone-600 mb-8">
          Tell the desk what you&rsquo;re planning and get matched with a verified
          photographer — same-day reply, deposit held until delivery.
        </p>
        <Link to="/match">
          <Button className="bg-yellow-700 hover:bg-yellow-800 text-white h-12 px-8 text-base">
            Get matched <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Work;
