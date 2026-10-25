import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BadgeCheck, MessageCircle } from 'lucide-react';
import type { Supplier } from '@/data/suppliers';
import { BADGE_LABELS, affiliationSummary } from '@/data/suppliers';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import AlbumViewer from './AlbumViewer';
import { copy } from '@/i18n';

const T = copy({
  en: {
    featured: 'Featured',
    covers: 'Covers',
    femaleCrew: 'Female crew',
    yes: 'Yes',
    onRequest: 'On request',
    languages: 'Languages',
    profile: 'Full profile',
    setBy: 'Set by the studio',
    terms: 'Booking terms',
    from: (n: string) => `From PKR ${n}`,
    onEnquiry: 'Rate advised on enquiry',
    deposit: 'Deposit held by the desk until delivery.',
    checkDates: 'Check dates',
    openAlbum: 'Open the album',
    director: (name: string) => `${name}, lead director`,
    cover: (name: string) => `${name} album cover`,
  },
  ur: {
    featured: 'نمایاں',
    covers: 'شہر',
    femaleCrew: 'خواتین کی ٹیم',
    yes: 'ہاں',
    onRequest: 'درخواست پر',
    languages: 'زبانیں',
    profile: 'پوری پروفائل',
    setBy: 'سٹوڈیو کی خصوصیات',
    terms: 'بکنگ کی شرائط',
    from: (n: string) => `Rs ${n} سے شروع`,
    onEnquiry: 'ریٹ پوچھنے پر بتایا جائے گا',
    deposit: 'ایڈوانس ڈیلیوری تک ڈیسک کے پاس رہتا ہے۔',
    checkDates: 'تاریخیں چیک کریں',
    openAlbum: 'البم کھولیں',
    director: (name: string) => `${name}، لیڈ ڈائریکٹر`,
    cover: (name: string) => `${name} کے البم کا کور`,
  },
});

interface StudioSuiteProps {
  studio: Supplier;
  position: number;
  /** Controlled: only one studio album may be open at a time. */
  albumOpen?: boolean;
  onAlbumOpenChange?: (open: boolean) => void;
}

/**
 * One featured studio, owning a full-width band.
 * Wide screens: facts · terms · album. Opening the album collapses the first
 * two columns and runs the album across the whole band.
 */
const StudioSuite: React.FC<StudioSuiteProps> = ({
  studio,
  position,
  albumOpen: controlledOpen,
  onAlbumOpenChange,
}) => {
  const [uncontrolled, setUncontrolled] = useState(false);
  const albumOpen = controlledOpen ?? uncontrolled;
  const setAlbumOpen = (v: boolean) => {
    setUncontrolled(v);
    onAlbumOpenChange?.(v);
  };

  const rowRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  const openBtnRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (albumOpen === wasOpen.current) return;
    wasOpen.current = albumOpen;
    // Closing returns focus to the studio that opened the album.
    if (!albumOpen) openBtnRef.current?.focus();
    const el = rowRef.current;
    if (!el || window.innerWidth < 768) return;
    // Bring the expanded row (or the restored cover) into view.
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [albumOpen]);

  const show = studio.showroom!;
  const portrait = show.directorPortrait ?? studio.gallery[0];
  const hasAlbum = Boolean(show.album);
  const dark = position % 2 === 1;

  return (
    <article className="relative isolate">

      {/* Alternating ground so the rows separate without borders */}
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 ${dark ? 'bg-ink' : 'bg-sand/50'}`}
        style={
          dark
            ? {
                backgroundImage:
                  'radial-gradient(120% 90% at 12% 0%, hsl(var(--bronze-accent) / 0.30), transparent 60%), radial-gradient(90% 80% at 100% 100%, hsl(var(--bronze-accent) / 0.16), transparent 65%)',
              }
            : undefined
        }
      />

      <div
        ref={rowRef}
        className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 py-12 md:py-20 scroll-mt-20"
      >
        <div className="relative bg-background shadow-[0_30px_70px_-40px_rgba(0,0,0,0.65)]">
          {/* Position marker */}
          <span className="absolute -top-3 start-6 z-30 bg-bronze px-3 py-1 text-sm uppercase tracking-[0.12em] text-background">
            {T.featured} · {String(position).padStart(2, '0')}
          </span>


          <div className="grid gap-0 lg:grid-cols-12">
            {/* Left — identity and key facts */}
            <div
              className={`p-7 lg:p-9 border-b lg:border-b-0 lg:border-e border-sand ${
                albumOpen ? 'hidden' : 'lg:col-span-4'
              }`}
            >

              <div className="flex items-center gap-4">
                {portrait ? (
                  <img
                    src={portrait}
                    alt={T.director(studio.name)}
                    loading="lazy"
                    className="h-14 w-14 rounded-full object-cover ring-1 ring-bronze/40"
                  />
                ) : (
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-ink font-newsreader text-xl text-background">
                    {studio.name.charAt(0)}
                  </span>
                )}
                <div>
                  <h3 className="font-newsreader text-3xl leading-[1.05] text-ink lg:text-[2.6rem]">
                    {studio.name}
                  </h3>
                  <p className="text-[13px] text-muted-foreground">{studio.homeCity}</p>
                </div>
              </div>

              <p className="mt-4 inline-flex items-center gap-1.5 text-sm uppercase tracking-[0.18em] text-bronze">
                <BadgeCheck className="h-3.5 w-3.5" />
                {BADGE_LABELS[studio.badge]}
              </p>

              {affiliationSummary(studio) && (
                <p className="mt-2 text-sm leading-snug text-muted-foreground">
                  {affiliationSummary(studio)}
                </p>
              )}

              <p dir="auto" className="mt-5 font-newsreader text-lg leading-snug text-ink/80">
                {show.styleNote}
              </p>

              <dl className="mt-7 divide-y divide-sand border-y border-sand text-[13px]">
                <div className="flex justify-between gap-4 py-2">
                  <dt className="text-muted-foreground">{T.covers}</dt>
                  <dd className="text-end text-ink/70">
                    {studio.citiesServed.join(' · ')}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2">
                  <dt className="text-muted-foreground">{T.femaleCrew}</dt>
                  <dd className="text-ink/70">{studio.womenOnlyCrew ? T.yes : T.onRequest}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2">
                  <dt className="text-muted-foreground">{T.languages}</dt>
                  <dd className="text-end text-ink/70">{studio.languages.join(', ')}</dd>
                </div>
              </dl>


              <Link
                to={`/talent/${studio.slug}`}
                className="mt-5 inline-flex items-center gap-1 text-sm text-bronze hover:underline"
              >
                {T.profile} <ArrowUpRight className="h-4 w-4 rtl-flip" />
              </Link>
            </div>

            {/* Middle — USPs, requirements, rate */}
            <div
              className={`p-7 lg:p-9 border-b lg:border-b-0 lg:border-e border-sand ${
                albumOpen ? 'hidden' : 'lg:col-span-4'
              }`}

            >
              {show.badges && show.badges.length > 0 && (
                <div className="-mt-1 mb-5 flex flex-wrap gap-2">
                  {show.badges.map((b) => (
                    <span
                      key={b}
                      className="border border-bronze/45 bg-bronze/10 px-2.5 py-1 text-sm uppercase tracking-[0.12em] text-bronze"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-sm uppercase tracking-[0.12em] text-muted-foreground">
                {T.setBy}
              </p>
              <ul className="mt-3 space-y-1.5">
                {show.usps.map((u) => (
                  <li key={u} dir="auto" className="text-sm leading-relaxed text-ink/85">
                    {u}
                  </li>
                ))}
              </ul>

              <p className="mt-7 text-sm uppercase tracking-[0.12em] text-muted-foreground">
                {T.terms}
              </p>
              <ul className="mt-3 space-y-1.5">
                {show.terms.map((t) => (
                  <li key={t} dir="auto" className="text-[13px] leading-relaxed text-muted-foreground">
                    {t}
                  </li>
                ))}
              </ul>

              <p className="mt-7 font-newsreader text-2xl text-ink">
                {studio.fromRatePKR
                  ? T.from(studio.fromRatePKR.toLocaleString('en-US'))
                  : T.onEnquiry}
              </p>
              <p className="text-sm text-muted-foreground">
                {T.deposit}
              </p>


              <a
                href={buildWhatsAppHref(
                  `Hello — I'd like to check ${studio.name}'s availability for my event.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm text-background hover:bg-bronze transition-colors"
              >
                <MessageCircle className="h-4 w-4" /> {T.checkDates}
              </a>
            </div>

            {/* Right — the album */}
            {hasAlbum && (
              <div
                className={`min-w-0 overflow-hidden ${albumOpen ? 'lg:col-span-12' : 'lg:col-span-4'}`}
              >
                {albumOpen ? (
                  <div dir="ltr">
                  <AlbumViewer
                    studioName={studio.name}
                    studioSlug={studio.slug}

                    coverSrc={show.album!.cover}
                    coverNote={show.album!.coverNote}
                    spreads={show.album!.spreads}
                    onClose={() => setAlbumOpen(false)}
                    inline
                  />
                  </div>
                ) : (
                  <button
                    ref={openBtnRef}
                    onClick={() => setAlbumOpen(true)}
                    className="group relative block h-full w-full overflow-hidden bg-ink p-7 text-start lg:p-9"
                  >
                    <img
                      src={show.album!.cover}
                      alt={T.cover(studio.name)}
                      loading="lazy"
                      className="mx-auto aspect-[3/4] w-full max-w-[300px] object-cover shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)] transition-transform duration-700 group-hover:-rotate-1 group-hover:scale-[1.02]"
                    />

                    <p className="mt-5 text-center font-newsreader text-lg text-background">
                      {T.openAlbum}
                    </p>
                    <p className="mt-1 text-center text-sm text-background/90">
                      {show.album!.spreads.map((s) => s.ceremony).join(' · ')}
                    </p>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default StudioSuite;
