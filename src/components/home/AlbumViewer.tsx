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

/**
 * Full-width sample album. The cover flips open in 3D, then spreads slide
 * horizontally. Reduced-motion users get a plain cross-fade instead.
 */
const AlbumViewer: React.FC<AlbumViewerProps> = ({
  studioName,
  coverSrc,
  coverNote,
  spreads,
  onClose,
  inline = false,
}) => {
  const [opened, setOpened] = useState(false);
  const [index, setIndex] = useState(0);

  const next = useCallback(
    () => setIndex((i) => Math.min(i + 1, spreads.length - 1)),
    [spreads.length],
  );
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  useEffect(() => {
    const t = window.setTimeout(() => setOpened(true), 60);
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

  return (
    <div
      className={
        inline
          ? 'fixed inset-0 z-[60] bg-ink/95 flex flex-col motion-safe:animate-fade-in md:relative md:inset-auto md:z-auto md:min-h-[78vh] md:w-full'
          : 'fixed inset-0 z-[60] bg-ink/95 flex flex-col motion-safe:animate-fade-in'
      }
      role="dialog"
      aria-modal={!inline}
      aria-label={`${studioName} sample album`}
    >
      <div className="flex items-center justify-between px-5 sm:px-8 py-4 text-background/80">
        <p className="text-[11px] uppercase tracking-[0.3em]">
          {studioName} · {coverNote}
        </p>
        <button
          onClick={onClose}
          aria-label="Close album"
          className="p-2 text-background/70 hover:text-background"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Stage */}
      <div className="relative flex-1 overflow-hidden">
        {/* Cover flipping open */}
        <div
          className="absolute inset-0 flex items-center justify-center p-6"
          style={{ perspective: '1400px' }}
          aria-hidden={opened}
        >
          <div
            className="h-full max-h-[70vh] aspect-[3/4] origin-left transition-transform duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-reduce:transition-opacity"
            style={{
              transform: opened ? 'rotateY(-180deg)' : 'rotateY(0deg)',
              transformStyle: 'preserve-3d',
              opacity: opened ? 0 : 1,
            }}
          >
            <img
              src={coverSrc}
              alt={`${studioName} album cover`}
              className="h-full w-full object-cover shadow-2xl"
            />
          </div>
        </div>

        {/* Spreads */}
        <div
          className={`absolute inset-0 flex items-center justify-center p-4 sm:p-8 transition-opacity duration-500 ${
            opened ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <figure className="w-full max-w-6xl">
            <img
              key={spreads[index].src}
              src={spreads[index].src}
              alt={spreads[index].caption}
              className="mx-auto max-h-[64vh] w-auto object-contain shadow-2xl motion-safe:animate-fade-in"
            />
            <figcaption className="mt-4 text-center text-sm text-background/70">
              {spreads[index].caption}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Control bar */}
      <div className="border-t border-background/15 px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous spread"
            className="p-2 text-background/70 hover:text-background disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-1.5">
            {spreads.map((s, i) => (
              <button
                key={s.src}
                onClick={() => setIndex(i)}
                aria-label={`Spread ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-7 bg-background' : 'w-3 bg-background/35'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            disabled={index === spreads.length - 1}
            aria-label="Next spread"
            className="p-2 text-background/70 hover:text-background disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <a
          href={buildWhatsAppHref(
            `Hello — I've just looked through ${studioName}'s sample album. Could you check their dates for me?`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-background/30 px-5 py-2.5 text-sm text-background hover:border-background"
        >
          <MessageCircle className="h-4 w-4" /> Check dates on WhatsApp
        </a>
      </div>
    </div>
  );
};

export default AlbumViewer;
