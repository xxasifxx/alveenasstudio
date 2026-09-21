import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, X } from 'lucide-react';
import type { AlbumSpread } from '@/data/suppliers';
import { buildWhatsAppHref } from '@/lib/whatsapp';

interface AlbumViewerProps {
  studioName: string;
  coverSrc: string;
  coverNote: string;
  spreads: AlbumSpread[];
  onClose: () => void;
  /** Kept for call-site compatibility; the album always sits inside the studio row. */
  inline?: boolean;
}

/** A physical spread: a left page and a right page. */
interface Leaf {
  ceremony: string;
  note?: string;
  left: string;
  right?: string;
  part?: number;
  parts?: number;
}

/** One printed page: half the spread, image sized to the paper. */
const Page: React.FC<{
  src?: string;
  alt: string;
  side: 'left' | 'right';
  full?: boolean;
}> = ({ src, alt, side, full }) => (
  <div
    className={`relative bg-[#f7f3ec] ${full ? 'w-full px-3' : 'w-1/2'} ${
      full
        ? ''
        : side === 'left'
          ? 'pl-2 pr-1 sm:pl-5 sm:pr-2.5'
          : 'pl-1 pr-2 sm:pl-2.5 sm:pr-5'
    } py-3 sm:py-5`}
  >

    {src ? (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        draggable={false}
        className="mx-auto h-auto max-h-[62vh] w-full object-contain"
      />
    ) : null}
    {/* gutter shading */}
    {!full && (
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-y-0 w-6 sm:w-10 ${
          side === 'left'
            ? 'right-0 bg-gradient-to-r from-transparent to-black/20'
            : 'left-0 bg-gradient-to-l from-transparent to-black/20'
        }`}
      />
    )}

  </div>

);

/**
 * The studio album. Opens inside the studio row as one wide landscape spread,
 * two pages at a time, with paper page-turns and pinch / double-tap zoom.
 */
const AlbumViewer: React.FC<AlbumViewerProps> = ({
  studioName,
  coverSrc,
  coverNote,
  spreads: rawSpreads,
  onClose,
}) => {
  // Phones read one page at a time; wider screens get the full two-page spread.
  const [phone, setPhone] = useState(
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false,
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const on = () => setPhone(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  /** Pair every ceremony's frames into left/right pages of wide spreads. */
  const leaves = useMemo<Leaf[]>(() => {
    const out: Leaf[] = [];
    const step = phone ? 1 : 2;
    rawSpreads.forEach((s) => {
      const pairs: string[][] = [];
      for (let i = 0; i < s.images.length; i += step) pairs.push(s.images.slice(i, i + step));
      pairs.forEach((p, i) =>
        out.push({
          ceremony: s.ceremony,
          note: s.note,
          left: p[0],
          right: p[1],
          part: i + 1,
          parts: pairs.length,
        }),
      );
    });
    return out;
  }, [rawSpreads, phone]);


  const [opened, setOpened] = useState(false);
  const [index, setIndex] = useState(0);
  const [turning, setTurning] = useState<'next' | 'prev' | null>(null);

  // zoom / pan
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ dist: number; zoom: number; x: number; y: number } | null>(null);
  const swipe = useRef<{ x: number; y: number; t: number } | null>(null);

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const go = useCallback(
    (dir: 'next' | 'prev') => {
      setIndex((i) => {
        const target = dir === 'next' ? i + 1 : i - 1;
        if (target < 0 || target > leaves.length - 1) return i;
        setTurning(dir);
        window.setTimeout(() => setTurning(null), 520);
        resetZoom();
        return target;
      });
    },
    [leaves.length, resetZoom],
  );

  useEffect(() => {
    const t = window.setTimeout(() => setOpened(true), 140);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go('next');
      if (e.key === 'ArrowLeft') go('prev');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, onClose]);

  // ---- pointer gestures: pinch zoom, pan, swipe ----
  const onPointerDown = (e: React.PointerEvent) => {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1 && zoom === 1) {
      swipe.current = { x: e.clientX, y: e.clientY, t: Date.now() };
    }
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      gesture.current = {
        dist: Math.hypot(a.x - b.x, a.y - b.y),
        zoom,
        x: pan.x,
        y: pan.y,
      };
      swipe.current = null;
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    const prev = pointers.current.get(e.pointerId)!;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2 && gesture.current) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const next = Math.min(3, Math.max(1, (gesture.current.zoom * dist) / gesture.current.dist));
      setZoom(next);
      if (next === 1) setPan({ x: 0, y: 0 });
      return;
    }

    if (pointers.current.size === 1 && zoom > 1) {
      setPan((p) => ({ x: p.x + (e.clientX - prev.x), y: p.y + (e.clientY - prev.y) }));
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) gesture.current = null;

    const s = swipe.current;
    if (s && zoom === 1) {
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4 && Date.now() - s.t < 700) {
        go(dx < 0 ? 'next' : 'prev');
      }
    }
    swipe.current = null;
  };

  const onDoubleClick = (e: React.MouseEvent) => {
    if (zoom > 1) return resetZoom();
    const box = stageRef.current?.getBoundingClientRect();
    if (!box) return setZoom(2.2);
    const cx = e.clientX - (box.left + box.width / 2);
    const cy = e.clientY - (box.top + box.height / 2);
    setZoom(2.2);
    setPan({ x: -cx * 1.2, y: -cy * 1.2 });
  };

  const onWheel = (e: React.WheelEvent) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    const next = Math.min(3, Math.max(1, zoom - e.deltaY * 0.004));
    setZoom(next);
    if (next === 1) setPan({ x: 0, y: 0 });
  };

  const leaf = leaves[index];
  const atStart = index === 0;
  const atEnd = index === leaves.length - 1;

  return (
    <div
      className="relative flex w-full flex-col bg-[#18110d] motion-safe:animate-fade-in"
      role="group"
      aria-label={`${studioName} album`}
    >
      {/* Compact bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#8A6A2F]/30 px-4 py-2.5 sm:px-6">
        <p className="truncate text-[11px] uppercase tracking-[0.28em] text-[#C8A45C]">
          {studioName} · {leaf.ceremony}
          {leaf.parts && leaf.parts > 1 ? ` ${leaf.part}/${leaf.parts}` : ''}
          <span className="ml-3 text-[#C8A45C]/50">
            {index + 1} / {leaves.length}
          </span>
        </p>
        <div className="flex items-center gap-1">
          {zoom > 1 && (
            <button
              onClick={resetZoom}
              aria-label="Fit spread"
              className="p-2 text-[#C8A45C] hover:text-background"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close album"
            className="p-2 text-[#C8A45C] hover:text-background"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Stage — one wide landscape spread, fitted to the screen */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={onDoubleClick}
        onWheel={onWheel}
        className="relative flex touch-none select-none items-center justify-center overflow-hidden px-6 py-6 sm:px-14 sm:py-10"
        style={{ perspective: '2200px' }}


      >
        {/* Cover, opening into the first spread */}
        <div
          aria-hidden={opened}
          className={`absolute inset-0 flex items-center justify-center p-6 transition-opacity duration-300 ${
            opened ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
          style={{ perspective: '1800px' }}
        >
          <img
            src={coverSrc}
            alt={`${studioName} album cover`}
            className="h-[52vh] w-auto origin-left object-cover shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85)] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)]"
            style={{ transform: opened ? 'rotateY(-150deg)' : 'rotateY(0deg)' }}
          />
        </div>

        <figure
          className={`relative w-full max-w-[1500px] transition-opacity duration-500 ${
            opened ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transition: zoom === 1 ? 'transform 260ms ease-out' : 'none',
          }}
        >
          <div
            key={index}
            className={`mx-auto flex items-center bg-[#f7f3ec] shadow-[0_50px_100px_-35px_rgba(0,0,0,0.95)] ${
              turning === 'next'
                ? 'motion-safe:animate-[page-next_500ms_ease-out]'
                : turning === 'prev'
                  ? 'motion-safe:animate-[page-prev_500ms_ease-out]'
                  : ''
            } motion-reduce:animate-fade-in`}
            style={{ maxWidth: '100%' }}

          >
            <Page
              src={leaf.left}
              alt={`${leaf.ceremony} — page`}
              side="left"
              full={phone}
            />
            {!phone && (
              <Page src={leaf.right} alt={`${leaf.ceremony} — right page`} side="right" />
            )}

          </div>

          <figcaption className="pointer-events-none mt-3 text-center">
            <span className="font-newsreader text-sm italic text-[#C8A45C]/70">
              {leaf.ceremony}
              {leaf.note ? ` — ${leaf.note}` : ''}
            </span>
          </figcaption>

        </figure>

        {/* Edge page turns */}
        <button
          onClick={() => go('prev')}
          disabled={atStart || zoom > 1}
          aria-label="Previous spread"
          className="absolute inset-y-0 left-0 grid w-8 place-items-center text-[#C8A45C] transition-colors hover:bg-black/30 disabled:opacity-25 sm:w-14"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={() => go('next')}
          disabled={atEnd || zoom > 1}
          aria-label="Next spread"
          className="absolute inset-y-0 right-0 grid w-8 place-items-center text-[#C8A45C] transition-colors hover:bg-black/30 disabled:opacity-25 sm:w-14"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Foot — one action */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#8A6A2F]/30 px-4 py-3 sm:px-6">
        <p className="text-xs text-[#C8A45C]/60">{coverNote}</p>
        <a
          href={buildWhatsAppHref(
            `Hello — I've just looked through ${studioName}'s album. Could you check their dates for me?`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-[#8A6A2F] px-5 py-2.5 text-sm text-[#C8A45C] transition-colors hover:bg-[#8A6A2F] hover:text-background"
        >
          <MessageCircle className="h-4 w-4" /> Check dates on WhatsApp
        </a>
      </div>
    </div>
  );
};

export default AlbumViewer;
