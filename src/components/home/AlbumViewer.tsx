import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import type { AlbumSpread } from '@/data/suppliers';
import { buildWhatsAppHref } from '@/lib/whatsapp';

interface AlbumViewerProps {
  studioName: string;
  coverSrc: string;
  coverNote: string;
  spreads: AlbumSpread[];
  onClose: () => void;
  /** On wide screens, sit inside the studio row instead of covering the page. */
  inline?: boolean;
}

/** Collage grid for one spread, chosen by how many frames there are. */
const SpreadCollage: React.FC<{ spread: AlbumSpread }> = ({ spread }) => {
  const n = spread.images.length;
  // Pre-composed collage sheets must never be cropped — show them whole.
  const sheets = spread.images.every((src) => src.endsWith('.png'));

  if (sheets) {
    return (
      <div className={`grid w-full gap-[3px] ${n === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
        {spread.images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${spread.ceremony} — page ${i + 1}`}
            loading="lazy"
            className="max-h-[64vh] w-full object-contain"
          />
        ))}
      </div>
    );
  }




  if (n === 1) {
    return (
      <img
        src={spread.images[0]}
        alt={spread.ceremony}
        loading="lazy"
        className="h-full w-full object-contain"
      />
    );
  }

  if (n === 2) {
    return (
      <div className="grid h-full grid-cols-2 gap-[3px]">
        {spread.images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${spread.ceremony} — page ${i + 1}`}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        ))}
      </div>
    );
  }

  if (n <= 3) {

    return (
      <div className="grid h-full grid-cols-2 gap-[3px]">
        <img
          src={spread.images[0]}
          alt={`${spread.ceremony} — frame 1`}
          loading="lazy"
          className="row-span-2 h-full w-full object-cover"
        />
        {spread.images.slice(1, 3).map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${spread.ceremony} — frame ${i + 2}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ))}
      </div>
    );
  }

  const rest = spread.images.slice(1, 4);

  return (
    <div className="grid h-full grid-cols-3 grid-rows-3 gap-[3px]">
      <img
        src={spread.images[0]}
        alt={`${spread.ceremony} — frame 1`}
        loading="lazy"
        className="col-span-2 row-span-3 h-full w-full object-cover"
      />
      {rest.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${spread.ceremony} — frame ${i + 2}`}
          loading="lazy"
          className={`h-full w-full object-cover ${
            rest.length === 2 ? 'row-span-1 last:row-span-2' : ''
          }`}
        />
      ))}
    </div>
  );
};

/**
 * A physical album. The cover flips open, then each two-page spread carries a
 * single ceremony as a collage. Reduced-motion users get a cross-fade.
 */
const AlbumViewer: React.FC<AlbumViewerProps> = ({
  studioName,
  coverSrc,
  coverNote,
  spreads: rawSpreads,
  onClose,
  inline = false,
}) => {
  // Pre-composed collage sheets are already whole pages — give each its own turn.
  const spreads = React.useMemo(
    () =>
      rawSpreads.flatMap((s) =>
        s.images.length > 1 && s.images.every((i) => i.endsWith('.png'))
          ? s.images.map((img) => ({ ...s, images: [img] }))
          : [s],
      ),
    [rawSpreads],
  );

  const [opened, setOpened] = useState(false);
  const [index, setIndex] = useState(0);

  const next = useCallback(
    () => setIndex((i) => Math.min(i + 1, spreads.length - 1)),
    [spreads.length],
  );
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);


  useEffect(() => {
    const t = window.setTimeout(() => setOpened(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    if (!inline) document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [next, prev, onClose, inline]);

  const spread = spreads[index];

  return (
    <div
      className={
        inline
          ? 'fixed inset-0 z-[120] bg-[#18110d] flex flex-col motion-safe:animate-fade-in md:relative md:inset-auto md:z-auto md:min-h-[70vh] md:w-full'
          : 'fixed inset-0 z-[120] bg-[#18110d] flex flex-col motion-safe:animate-fade-in'
      }
      role="dialog"
      aria-modal={!inline}
      aria-label={`${studioName} album`}
    >
      <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-[#8A6A2F]/30">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#C8A45C]">
          {studioName} · {coverNote}
        </p>
        <button
          onClick={onClose}
          aria-label="Close album"
          className="p-2 text-[#C8A45C] hover:text-background"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Stage */}
      <div className="relative flex-1 overflow-hidden">
        {/* Cover flipping open */}
        <div
          className="absolute inset-0 flex items-center justify-center p-6"
          style={{ perspective: '1600px' }}
          aria-hidden={opened}
        >
          <div
            className="h-full max-h-[66vh] aspect-[3/4] origin-left transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-reduce:transition-opacity"
            style={{
              transform: opened ? 'rotateY(-165deg)' : 'rotateY(0deg)',
              transformStyle: 'preserve-3d',
              opacity: opened ? 0 : 1,
            }}
          >
            <img
              src={coverSrc}
              alt={`${studioName} album cover`}
              className="h-full w-full object-cover shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]"
            />
          </div>
        </div>

        {/* Open spread — two pages, one ceremony */}
        <div
          className={`absolute inset-0 flex items-center justify-center p-4 sm:p-8 transition-opacity duration-500 ${
            opened ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <figure className="w-full max-w-5xl">
            <div
              key={`${spread.ceremony}-${index}`}
              className="relative bg-[#f6f2ea] p-2 sm:p-3 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)] motion-safe:animate-fade-in"
            >
              <div
                className={
                  spread.images.every((s) => s.endsWith('.png'))
                    ? 'flex max-h-[64vh] items-center justify-center overflow-hidden'
                    : 'h-[46vh] sm:h-[52vh]'
                }
              >
                <SpreadCollage spread={spread} />
              </div>

              {/* Centre gutter */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-2 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/25 to-transparent"
              />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-baseline justify-center gap-3">
              <span className="font-newsreader text-2xl text-background">
                {spread.ceremony}
              </span>
              {spread.note && (
                <span className="text-sm text-[#C8A45C]">{spread.note}</span>
              )}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Control bar */}
      <div className="border-t border-[#8A6A2F]/30 px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous spread"
            className="p-2 text-[#C8A45C] hover:text-background disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex flex-wrap items-center gap-1">
            {spreads.map((s, i) => (
              <button
                key={`${s.ceremony}-${i}`}
                onClick={() => setIndex(i)}
                aria-current={i === index}
                className={`px-3 py-1.5 text-xs tracking-wide transition-colors ${
                  i === index
                    ? 'bg-[#C8A45C] text-[#18110d]'
                    : 'text-[#C8A45C]/70 hover:text-[#C8A45C]'
                }`}
              >
                {spreads.filter((x) => x.ceremony === s.ceremony).length > 1
                  ? `${s.ceremony} ${spreads.slice(0, i + 1).filter((x) => x.ceremony === s.ceremony).length}`
                  : s.ceremony}
              </button>
            ))}

          </div>
          <button
            onClick={next}
            disabled={index === spreads.length - 1}
            aria-label="Next spread"
            className="p-2 text-[#C8A45C] hover:text-background disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <a
          href={buildWhatsAppHref(
            `Hello — I've just looked through ${studioName}'s album. Could you check their dates for me?`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-[#8A6A2F] px-5 py-2.5 text-sm text-[#C8A45C] hover:bg-[#8A6A2F] hover:text-background transition-colors"
        >
          <MessageCircle className="h-4 w-4" /> Check dates on WhatsApp
        </a>
      </div>
    </div>
  );
};

export default AlbumViewer;
