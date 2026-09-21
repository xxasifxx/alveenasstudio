import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BadgeCheck, MessageCircle } from 'lucide-react';
import type { Supplier } from '@/data/suppliers';
import { BADGE_LABELS } from '@/data/suppliers';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import AlbumViewer from './AlbumViewer';

/** One featured studio, owning a full-width row: identity · terms · album. */
const StudioSuite: React.FC<{ studio: Supplier }> = ({ studio }) => {
  const [albumOpen, setAlbumOpen] = useState(false);
  const show = studio.showroom!;
  const portrait = show.directorPortrait ?? studio.gallery[0];
  const shelfImage = show.album?.cover ?? studio.gallery[0];

  return (
    <article className="border-t border-sand py-12 md:py-16">
      <div
        className={`mx-auto px-6 grid gap-10 md:grid-cols-12 transition-all duration-500 ${
          albumOpen ? 'max-w-none md:px-10' : 'max-w-6xl'
        }`}
      >
        {/* Identity */}
        <div className={`md:col-span-4 ${albumOpen ? 'md:hidden' : ''}`}>
          <h3 className="font-newsreader text-3xl text-ink">{studio.name}</h3>
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-primary">
            <BadgeCheck className="h-3.5 w-3.5" />
            {BADGE_LABELS[studio.badge]}
          </p>
          <div className="mt-5 flex items-center gap-4">
            {portrait && (
              <img
                src={portrait}
                alt={`${studio.name}, lead director`}
                loading="lazy"
                className="h-16 w-16 object-cover rounded-full"
              />
            )}
            <div>
              <p className="text-sm text-ink">Lead director</p>
              <p className="text-sm text-muted-foreground">{studio.homeCity}</p>
            </div>
          </div>
          <p className="mt-5 text-ink/80 leading-relaxed">{show.styleNote}</p>
          <Link
            to={`/talent/${studio.slug}`}
            className="mt-5 inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            View studio profile <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Terms set by the studio */}
        <div className={`md:col-span-4 ${albumOpen ? 'md:hidden' : ''}`}>
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Set by the studio
          </p>
          <ul className="mt-4 space-y-2">
            {show.usps.map((u) => (
              <li key={u} className="text-sm text-ink/85 leading-relaxed">
                {u}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Booking terms
          </p>
          <ul className="mt-4 space-y-2">
            {show.terms.map((t) => (
              <li key={t} className="text-sm text-muted-foreground leading-relaxed">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink">
            {studio.fromRatePKR
              ? `From PKR ${studio.fromRatePKR.toLocaleString()} · deposit held by the desk`
              : 'Rate advised on enquiry · deposit held by the desk'}
          </p>
          <a
            href={buildWhatsAppHref(
              `Hello — I'd like to check ${studio.name}'s availability for my event.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm"
          >
            <MessageCircle className="h-4 w-4" /> Check dates on WhatsApp
          </a>
        </div>

        {/* Album shelf */}
        <div className={albumOpen ? 'md:col-span-12' : 'md:col-span-4'}>
          {albumOpen && show.album ? (
            <AlbumViewer
              studioName={studio.name}
              coverSrc={show.album.cover}
              coverNote={show.album.coverNote}
              spreads={show.album.spreads}
              onClose={() => setAlbumOpen(false)}
              inline
            />
          ) : show.album ? (
            <button
              onClick={() => setAlbumOpen(true)}
              className="group block w-full text-left"
            >
              <div className="overflow-hidden bg-sand">
                <img
                  src={show.album.cover}
                  alt={`${studio.name} album cover`}
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-sm text-primary">
                Tap to open sample album <ArrowUpRight className="inline h-4 w-4" />
              </p>
              <p className="text-xs text-muted-foreground">{show.album.coverNote}</p>
            </button>
          ) : (
            <div>
              {shelfImage ? (
                <img
                  src={shelfImage}
                  alt={`Work by ${studio.name}`}
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover"
                />
              ) : (
                <div className="w-full aspect-[3/4] bg-sand" />
              )}
              <p className="mt-3 text-xs text-muted-foreground">
                Album not photographed yet. Ask the desk to send spreads on WhatsApp.
              </p>
            </div>
          )}
        </div>
      </div>

      {albumOpen && show.album && (
        <AlbumViewer
          studioName={studio.name}
          coverSrc={show.album.cover}
          coverNote={show.album.coverNote}
          spreads={show.album.spreads}
          onClose={() => setAlbumOpen(false)}
        />
      )}
    </article>
  );
};

export default StudioSuite;
