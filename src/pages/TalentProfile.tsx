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
  Check,
  Users,
  Instagram,
  Facebook,
  Youtube,
  Music2,
} from 'lucide-react';
import {
  PLATFORM_LABELS,
  socialPresenceFor,
  type SocialPlatform,
} from '@/data/socialProfiles';

const PLATFORM_ICONS: Record<SocialPlatform, typeof Instagram> = {
  instagram: Instagram,
  facebook: Facebook,
  tiktok: Music2,
  youtube: Youtube,
  whatsapp: MessageCircle,
};
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import {
  activeSuppliers,
  BADGE_LABELS,
  CRAFT_LABELS,
  getSupplierBySlug,
  membershipLine,
  namedCreditLine,
  type Supplier,
  type VerificationBadge,
} from '@/data/suppliers';
import { getQuoteById, getQuotesForSupplier, type QuoteRegistryEntry } from '@/data/quoteRegistry';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import InstagramEmbed from '@/components/InstagramEmbed';

function BadgeChip({ badge }: { badge: VerificationBadge }) {
  const isVerified = badge === 'network-verified';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-sm font-medium ${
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
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
            Studio Profile Not Found
          </p>
          <h1 className="mt-3 font-playfair text-2xl font-bold text-stone-900">
            This studio profile has moved or completed its rotation.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            The artist you are looking for may have updated their profile or is currently fully
            booked for the season. Explore our active accredited studios or brief the desk for a
            custom match.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button asChild className="bg-yellow-700 text-white hover:bg-yellow-800">
              <Link to="/match">
                Brief the Desk for Availability
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-stone-300 text-stone-700 hover:bg-stone-100">
              <Link to="/talent">
                <ChevronLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                Return to Talent Roster
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const others = activeSuppliers().filter((s) => s.slug !== supplier.slug);
  const presence = socialPresenceFor(supplier.slug);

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
        description={`Book ${supplier.name} in ${supplier.homeCity}. Verified calendar lock, secure data vault, and 3-step protected milestone payments. Inquiries replied within 2 hours.`}
        canonical={`/talent/${supplier.slug}`}
        keywords={`${supplier.name}, wedding photographer ${supplier.homeCity}, ${supplier.crafts.map((c) => CRAFT_LABELS[c]).join(', ')}, book ${supplier.name} shaadi, Photo Studio Network`}
        jsonLd={jsonLd}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Directory', path: '/talent' },
          { name: supplier.name, path: `/talent/${supplier.slug}` },
        ]}
      />

      {/* Association office banner */}
      {supplier.memberships?.length ? (
        <div className="border-b border-amber-200 bg-amber-50">
          <div className="container mx-auto px-4 py-2.5 sm:px-6 lg:px-8">
            <p className="text-center text-sm font-medium leading-relaxed text-amber-800 sm:text-sm">
              Trade association: {supplier.memberships.map(membershipLine).join(' · ')}
            </p>
          </div>
        </div>
      ) : null}

      {/* Header */}
      <section className="border-b border-stone-200 bg-[#faf9f7]">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <Link
            to="/talent"
            className="inline-flex items-center gap-1 text-sm font-semibold text-stone-700 hover:text-yellow-800"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Accredited Studios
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
                  <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-sm font-medium text-rose-700">
                    Female Floor Shooters &amp; Privacy Protocol
                  </span>
                )}
              </div>

              <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                <div>
                  <dt className="flex items-start gap-2.5 text-sm uppercase tracking-wider text-stone-600">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                    Production Base
                  </dt>
                  <dd className="mt-0.5 pl-[26px] text-sm text-stone-700">
                    {supplier.homeCity} · Regional Circuit: {supplier.citiesServed.join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-start gap-2.5 text-sm uppercase tracking-wider text-stone-600">
                    <Camera className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                    Specializations
                  </dt>
                  <dd className="mt-0.5 pl-[26px] text-sm text-stone-700">
                    {supplier.crafts.map((c) => CRAFT_LABELS[c]).join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-start gap-2.5 text-sm uppercase tracking-wider text-stone-600">
                    <Languages className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                    Set Languages
                  </dt>
                  <dd className="mt-0.5 pl-[26px] text-sm text-stone-700">{supplier.languages.join(' · ')}</dd>
                </div>
                {(supplier.memberships?.length || supplier.alsoShootsFor?.length) ? (
                  <div>
                    <dt className="flex items-start gap-2.5 text-sm uppercase tracking-wider text-stone-600">
                      <Users className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                      Affiliations
                    </dt>
                    <dd className="mt-0.5 space-y-0.5 pl-[26px] text-sm text-stone-700">
                      {supplier.memberships?.map((m) => (
                        <p key={m.organization}>{membershipLine(m)}</p>
                      ))}
                      {supplier.alsoShootsFor?.map((c) => (
                        <p key={c.studio}>
                          {c.slug ? (
                            <>
                              Also shoots for{' '}
                              <Link
                                to={`/talent/${c.slug}`}
                                className="text-yellow-800 underline underline-offset-2 hover:text-yellow-900"
                              >
                                {c.studio}
                              </Link>
                            </>
                          ) : (
                            namedCreditLine(c)
                          )}
                          {c.credit ? ` — ${c.credit}` : ''}
                        </p>
                      ))}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>

            {/* Studio Engagement Card */}
            <aside className="lg:col-span-2">
              <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
                  Direct Studio Reservation
                </p>
                <h2 className="mt-2 font-playfair text-xl font-semibold text-stone-900">
                  Reserve {supplier.name.split(' ')[0]} for Your Dates
                </h2>
                <p className="mt-2 text-lg font-semibold text-stone-900">{rateLine}</p>
                <p className="mt-0.5 text-sm uppercase tracking-wider text-stone-700">
                  Transparent City Day-Rate Floors · Exact Quote at T-14
                </p>

                <p className="mt-4 text-sm leading-relaxed text-stone-600">
                  Dates are held exclusively on {supplier.name.split(' ')[0]}'s calendar — never
                  double-booked or swapped. The booking desk verifies date availability, gear
                  packages, and travel logistics within 2 hours.
                </p>

                <div className="mt-5 flex flex-col gap-3">
                  <Button asChild className="bg-yellow-700 text-white hover:bg-yellow-800">
                    <Link to={`/match?supplier=${supplier.slug}`}>
                      Check Availability &amp; Request Quote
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
                        `Hello — I'd like to check date availability for ${supplier.name}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                      Message the Desk About {supplier.name.split(' ')[0]}
                    </a>
                  </Button>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-stone-100 pt-4">
                  <li className="flex items-start gap-2 text-sm leading-relaxed text-stone-600">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                    <span>
                      <span className="font-medium text-stone-800">Calendar Lock:</span> the lead
                      artist you book is the artist on your stage.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm leading-relaxed text-stone-600">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                    <span>
                      <span className="font-medium text-stone-800">Secure Media Vault:</span> raw
                      files backed up centrally within 48h of wrap.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm leading-relaxed text-stone-600">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                    <span>
                      <span className="font-medium text-stone-800">Protected Milestone Payments:</span>{' '}
                      25% date lock, 70% by T-14, balance before the first shoot day.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-sm leading-relaxed text-stone-600">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                    <span>
                      <span className="font-medium text-stone-800">Zero Social Media Exhibition:</span>{' '}
                      nothing published without written sign-off.
                    </span>
                  </li>
                </ul>

                <p className="mt-5 border-t border-stone-100 pt-4 text-sm leading-relaxed text-stone-700">
                  Briefing the desk costs nothing. Studio payouts are released only after the raw
                  media reaches the vault and you approve the final edit.{' '}
                  <Link
                    to="/trust"
                    className="font-medium text-yellow-800 underline underline-offset-2 hover:text-yellow-900"
                  >
                    Read the full protections
                  </Link>
                  .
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
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
                  Visual Portfolio
                </p>
                <h2 className="mt-1 font-playfair text-2xl font-bold text-stone-900">
                  Selected Stills &amp; Heirloom Moments
                </h2>
              </div>
              <Link
                to="/talent"
                className="text-sm font-medium text-stone-700 underline underline-offset-4 hover:text-yellow-800"
              >
                Browse more studios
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

      {/* Where the studio posts — shape differs studio to studio */}
      {presence && (
        <section className="border-t border-stone-200 bg-white">
          <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
              Where they post
            </p>
            <h2 className="mt-1 font-playfair text-2xl font-bold text-stone-900">
              {presence.summary}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {presence.accounts.map((account) => {
                const Icon = PLATFORM_ICONS[account.platform];
                return (
                  <a
                    key={`${account.platform}-${account.handle}`}
                    href={account.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="group flex gap-3 rounded-lg border border-stone-200 bg-[#faf9f7] p-4 transition hover:border-yellow-700/40 hover:bg-white"
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-yellow-800" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-sm font-semibold text-stone-900">
                          {PLATFORM_LABELS[account.platform]}
                        </span>
                        {account.audience && (
                          <span className="text-sm text-stone-700">{account.audience} following</span>
                        )}
                        {account.primary && (
                          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-sm font-medium uppercase tracking-wide text-emerald-800">
                            Answers fastest
                          </span>
                        )}
                      </div>
                      <p className="truncate text-sm text-stone-600 group-hover:text-yellow-800">
                        {account.platform === 'whatsapp' ? account.handle : `@${account.handle}`}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-stone-700">{account.posts}</p>
                    </div>
                  </a>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-stone-700">
              Illustrative example — handles and follower counts are placeholders for this preview.
            </p>
          </div>
        </section>
      )}

      {/* Reels — Instagram embeds, credited to the member */}
      {(supplier.reels?.length ?? 0) > 0 && (
        <section className="border-t border-stone-200 bg-[#faf9f7]">
          <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
                  Motion &amp; Cinema
                </p>
                <h2 className="mt-1 font-playfair text-2xl font-bold text-stone-900">
                  Cinematic Films &amp; Event Reels
                </h2>
              </div>
              {supplier.instagramHandle && (
                <a
                  href={`https://www.instagram.com/${supplier.instagramHandle}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-stone-700 underline underline-offset-4 hover:text-yellow-800"
                >
                  View Studio Profile @{supplier.instagramHandle} ↗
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
                    <p className="mt-2 text-sm text-stone-700">{reel.caption}</p>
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
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
              About {supplier.name.split(' ')[0]}
            </p>
            <h2 className="mt-1 font-playfair text-2xl font-bold text-stone-900">
              Craft, Background &amp; Approach
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-700">{supplier.bio}</p>
          </div>
        </div>
      </section>

      {/* Client words */}
      {quotes.length > 0 && (
        <section className="border-t border-stone-200 bg-[#faf9f7]">
          <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
              Client words
            </p>
            <h2 className="mt-1 text-center font-playfair text-2xl font-bold text-stone-900">
              What families say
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
                  <figcaption className="mt-4 border-t border-stone-100 pt-3 text-sm text-stone-700">
                    <span className="font-medium text-stone-700">{q.attribution}</span> · {q.occasion}
                    {q.illustrative && (
                      <span className="mt-2 block text-sm uppercase tracking-[0.18em] text-stone-700">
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

      {/* §5 — the human collaborator question: answered by the desk, never a bot */}
      <section className="border-t border-stone-200 bg-white">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
              Worked well with
            </p>
            <h2 className="mt-1 font-playfair text-2xl font-bold text-stone-900">
              Ask the desk who this studio has worked well with.
      </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-700">
              Collaborators are confirmed by the desk from the booking record — not scraped from
              social tags. Tell the desk your date and it will name the crews, event teams and
              planners this studio delivers well alongside.
            </p>
            <a
              href={buildWhatsAppHref(
                `Hello — I'm looking at ${supplier.name}. Who have they worked well with?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-yellow-700 px-5 py-3 text-sm font-medium text-white hover:bg-yellow-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask the desk
            </a>
          </div>
        </div>
      </section>

      {/* Other members */}
      {others.length > 0 && (
        <section className="border-t border-stone-200 bg-white">
          <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-yellow-700">
                  Complementary Studios &amp; Filmmakers
                </p>
                <h2 className="mt-1 font-playfair text-2xl font-bold text-stone-900">
                  Explore Studios Across the Network
                </h2>
              </div>
              <Link
                to="/talent"
                className="text-sm font-medium text-stone-700 underline underline-offset-4 hover:text-yellow-800"
              >
                View Complete Roster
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
