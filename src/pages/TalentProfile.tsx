import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronLeft,
  MapPin,
  Languages,
  Camera,
  MessageCircle,
  ShieldCheck,
  Quote as QuoteIcon,
  ArrowRight,
} from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import {
  activeSuppliers,
  BADGE_LABELS,
  CRAFT_LABELS,
  getSupplierBySlug,
  type Supplier,
  type VerificationBadge,
} from '@/data/suppliers';
import { getQuoteById, getQuotesForSupplier, type QuoteRegistryEntry } from '@/data/quoteRegistry';
import { buildWhatsAppHref, WHATSAPP_DISPLAY } from '@/lib/whatsapp';
import InstagramEmbed from '@/components/InstagramEmbed';

function BadgeChip({ badge }: { badge: VerificationBadge }) {
  const isVerified = badge === 'network-verified';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        isVerified
          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
          : 'border-amber-200 bg-amber-50 text-amber-800'
      }`}
    >
      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
      {BADGE_LABELS[badge]}
    </span>
  );
}

export default function TalentProfile() {
  const { slug } = useParams<{ slug: string }>();
  const supplier: Supplier | undefined = slug ? getSupplierBySlug(slug) : undefined;

  if (!supplier) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf9f7] px-4">
        <div className="max-w-md rounded-lg border border-stone-200 bg-white p-8 text-center shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-700">
            Member not found
          </p>
          <h1 className="mt-3 font-playfair text-2xl font-bold text-stone-900">
            This profile doesn't exist
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            The member you're looking for may have moved or been renamed. Browse the full directory
            instead — or send your brief and the desk will match you.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button asChild className="bg-yellow-700 text-white hover:bg-yellow-800">
              <Link to="/talent">
                <ChevronLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                Back to the directory
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-stone-300 text-stone-700 hover:bg-stone-100">
              <Link to="/match">Get matched</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const others = activeSuppliers().filter((s) => s.slug !== supplier.slug);

  const quotes: QuoteRegistryEntry[] = supplier.quoteIds?.length
    ? supplier.quoteIds
        .map((id) => getQuoteById(id))
        .filter((q): q is QuoteRegistryEntry => Boolean(q))
    : getQuotesForSupplier(supplier.slug);

  const rateLine = supplier.fromRatePKR
    ? `From PKR ${supplier.fromRatePKR.toLocaleString('en-PK')}`
    : 'Rate advised on enquiry';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: supplier.name,
      url: `https://photo-studio.online/talent/${supplier.slug}`,
      description: supplier.bio,
      jobTitle: CRAFT_LABELS[supplier.crafts[0] ?? 'other'],
      knowsLanguage: supplier.languages,
      ...(supplier.badge === 'network-verified' && {
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Network-verified supplier',
          recognizedBy: { '@type': 'Organization', name: 'Photo Studio Network' },
        },
      }),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f7]">
      <SEO
        title={`${supplier.name} — ${supplier.headline} | Photo Studio Network`}
        description={`${supplier.headline} ${supplier.bio}`.slice(0, 160)}
        canonical={`/talent/${supplier.slug}`}
        keywords={`${supplier.name}, ${supplier.crafts.map((c) => CRAFT_LABELS[c]).join(', ')}, ${supplier.citiesServed.join(', ')}, verified photographer`}
        jsonLd={jsonLd}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Directory', path: '/talent' },
          { name: supplier.name, path: `/talent/${supplier.slug}` },
        ]}
      />

      {/* Association role banner */}
      {supplier.associationRole ? (
        <div className="border-b border-amber-200 bg-amber-50">
          <div className="container mx-auto px-4 py-2.5 sm:px-6 lg:px-8">
            <p className="text-center text-xs font-medium leading-relaxed text-amber-800 sm:text-sm">
              {supplier.associationRole}
            </p>
          </div>
        </div>
      ) : null}

      {/* Header */}
      <section className="border-b border-stone-200 bg-[#faf9f7]">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <Link
            to="/talent"
            className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 hover:text-yellow-800"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All members
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h1 className="font-playfair text-4xl font-bold text-stone-900 sm:text-5xl">
                {supplier.name}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-stone-700">{supplier.headline}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                <BadgeChip badge={supplier.badge} />
                {supplier.womenOnlyCrew && (
                  <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                    Women-only crew available
                  </span>
                )}
              </div>

              <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                <div>
                  <dt className="flex items-start gap-2.5 text-xs uppercase tracking-wider text-stone-600">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                    Working in
                  </dt>
                  <dd className="mt-0.5 pl-[26px] text-sm text-stone-700">
                    Based in {supplier.homeCity} · {supplier.citiesServed.join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-start gap-2.5 text-xs uppercase tracking-wider text-stone-600">
                    <Camera className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                    Crafts
                  </dt>
                  <dd className="mt-0.5 pl-[26px] text-sm text-stone-700">
                    {supplier.crafts.map((c) => CRAFT_LABELS[c]).join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-start gap-2.5 text-xs uppercase tracking-wider text-stone-600">
                    <Languages className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                    Languages
                  </dt>
                  <dd className="mt-0.5 pl-[26px] text-sm text-stone-700">{supplier.languages.join(' · ')}</dd>
                </div>
              </dl>
            </div>

            {/* Enquiry panel */}
            <aside className="lg:col-span-2">
              <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
                <h2 className="font-playfair text-xl font-semibold text-stone-900">
                  Request {supplier.name.split(' ')[0]}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {rateLine}. Tell the desk your date and city — you'll get a reply the same day.
                </p>

                <div className="mt-5 flex flex-col gap-3">
                  <Button asChild className="bg-yellow-700 text-white hover:bg-yellow-800">
                    <Link to={`/match?supplier=${supplier.slug}`}>
                      Request this supplier
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-stone-300 text-stone-700 hover:bg-stone-100"
                  >
                    <a
                      href={buildWhatsAppHref(
                        `Hello — I'd like to ask about booking ${supplier.name}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                      Ask the desk on WhatsApp
                    </a>
                  </Button>
                </div>

                <p className="mt-5 border-t border-stone-100 pt-4 text-xs leading-relaxed text-stone-500">
                  Your deposit is held by the network and released only on delivery. Line:{' '}
                  {WHATSAPP_DISPLAY}.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {supplier.gallery.length > 0 && (
        <section className="bg-[#faf9f7]">
          <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-playfair text-2xl font-bold text-stone-900">Selected work</h2>
              <Link
                to="/work"
                className="text-sm font-medium text-stone-500 underline underline-offset-4 hover:text-yellow-800"
              >
                Browse the full archive
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {supplier.gallery.map((src, i) => (
                <div key={src} className="overflow-hidden rounded-lg border border-stone-200 bg-white">
                  <img
                    src={src}
                    alt={`${supplier.name} — ${CRAFT_LABELS[supplier.crafts[0] ?? 'other'].toLowerCase()}, frame ${i + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-300 hover:scale-[1.02]"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reels — Instagram embeds, credited to the member */}
      {(supplier.reels?.length ?? 0) > 0 && (
        <section className="border-t border-stone-200 bg-[#faf9f7]">
          <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-playfair text-2xl font-bold text-stone-900">Films &amp; reels</h2>
              {supplier.instagramHandle && (
                <a
                  href={`https://www.instagram.com/${supplier.instagramHandle}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-stone-500 underline underline-offset-4 hover:text-yellow-800"
                >
                  @{supplier.instagramHandle} on Instagram
                </a>
              )}
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {supplier.reels!.map((reel) => (
                <div key={reel.permalink}>
                  <InstagramEmbed
                    permalink={reel.permalink}
                    label={`View this reel by ${supplier.name} on Instagram`}
                  />
                  {reel.caption && (
                    <p className="mt-2 text-xs text-stone-500">{reel.caption}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About */}
      <section className="border-t border-stone-200 bg-white">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-playfair text-2xl font-bold text-stone-900">About {supplier.name.split(' ')[0]}</h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-700">{supplier.bio}</p>
          </div>
        </div>
      </section>

      {/* Client words */}
      {quotes.length > 0 && (
        <section className="border-t border-stone-200 bg-[#faf9f7]">
          <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <h2 className="text-center font-playfair text-2xl font-bold text-stone-900">
              What families said
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {quotes.map((q) => (
                <figure
                  key={q.id}
                  className="flex flex-col rounded-lg border border-stone-200 bg-white p-6 shadow-sm"
                >
                  <QuoteIcon className="h-5 w-5 text-yellow-700" aria-hidden="true" />
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-stone-700">
                    “{q.quote}”
                  </blockquote>
                  <figcaption className="mt-4 border-t border-stone-100 pt-3 text-xs text-stone-500">
                    <span className="font-medium text-stone-700">{q.attribution}</span> · {q.occasion}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other members */}
      {others.length > 0 && (
        <section className="border-t border-stone-200 bg-white">
          <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-playfair text-2xl font-bold text-stone-900">Other members</h2>
              <Link
                to="/talent"
                className="text-sm font-medium text-stone-500 underline underline-offset-4 hover:text-yellow-800"
              >
                Full directory
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((s) => (
                <Link
                  key={s.slug}
                  to={`/talent/${s.slug}`}
                  className="rounded-lg border border-stone-200 p-5 transition hover:border-yellow-700 hover:shadow-sm"
                >
                  <BadgeChip badge={s.badge} />
                  <h3 className="mt-3 font-playfair text-lg font-semibold text-stone-900">{s.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{s.headline}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
}
