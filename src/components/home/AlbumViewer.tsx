import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, X } from 'lucide-react';
import type { AlbumSpread } from '@/data/suppliers';
import { sheetLayout, sheetSignature } from '@/lib/albumLayouts';
import { buildWhatsAppHref } from '@/lib/whatsapp';

interface AlbumViewerProps {
  studioName: string;
  /** Drives this studio's layout mix and printing signature. */
  studioSlug: string;
  coverSrc: string;
  coverNote: string;
  spreads: AlbumSpread[];
  onClose: () => void;
  /** Kept for call-site compatibility; the album always sits inside the studio row. */
  inline?: boolean;
}

/**
 * One open spread of the book.
 * `sheet` — a finished collage, printed across the whole open sheet.
 * `frames` — loose photographs the viewer arranges into a designed spread.
 */
type Leaf =
  | { kind: 'sheet'; ceremony: string; note?: string; src: string; part: number; parts: number }
  | {
      kind: 'frames';
      ceremony: string;
      note?: string;
      images: string[];
      part: number;
      parts: number;
    };


/** Measure images once so tall frames take the anchor slot and wide frames the stepped ones. */
const useRatios = (srcs: string[]) => {
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const key = srcs.join('|');
  useEffect(() => {
    let live = true;
    srcs.forEach((src) => {
      const img = new Image();
      img.onload = () => {
        if (!live || !img.naturalHeight) return;
        setRatios((r) =>
          r[src] ? r : { ...r, [src]: img.naturalWidth / img.naturalHeight },
        );
      };
      img.src = src;
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return ratios;
};

/**
 * The studio album. Opens inside the studio row as a landscape book:
 * warm paper, a centre fold, page turns and pinch / double-tap zoom.
 */
const AlbumViewer: React.FC<AlbumViewerProps> = ({
  studioName,
  studioSlug,
  coverSrc,
  coverNote,
  spreads: rawSpreads,
  onClose,
}) => {
  const allImages = useMemo(() => rawSpreads.flatMap((s) => s.images), [rawSpreads]);
  const ratios = useRatios(allImages);
  /** Paper, gutter and binding character — this studio's own print house. */
  const sig = sheetSignature(studioSlug);


  /** Build the book: finished sheets stay whole, loose frames become one spread per ceremony. */
  const leaves = useMemo<Leaf[]>(() => {
    const out: Leaf[] = [];
    rawSpreads.forEach((s) => {
      if (s.kind === 'sheet') {
        s.images.forEach((src, i) =>
          out.push({
            kind: 'sheet',
            ceremony: s.ceremony,
            note: s.note,
            src,
            part: i + 1,
            parts: s.images.length,
          }),
        );
        return;
      }
      // Loose photographs: up to four to a spread, tallest frame anchoring it.
      const chunks: string[][] = [];
      for (let i = 0; i < s.images.length; i += 4) chunks.push(s.images.slice(i, i + 4));
      chunks.forEach((chunk, i) => {
        const ordered = [...chunk].sort(
          (a, b) => (ratios[a] ?? 1.5) - (ratios[b] ?? 1.5),
        );
        out.push({
          kind: 'frames',
          ceremony: s.ceremony,
          note: s.note,
          images: ordered,
          part: i + 1,
          parts: chunks.length,
        });
      });
    });
    return out;
  }, [rawSpreads, ratios]);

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
      gesture.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), zoom, x: pan.x, y: pan.y };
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
      const next = Math.min(4, Math.max(1, (gesture.current.zoom * dist) / gesture.current.dist));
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
    if (!box) return setZoom(2.4);
    const cx = e.clientX - (box.left + box.width / 2);
    const cy = e.clientY - (box.top + box.height / 2);
    setZoom(2.4);
    setPan({ x: -cx * 1.3, y: -cy * 1.3 });
  };

  const onWheel = (e: React.WheelEvent) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    const next = Math.min(4, Math.max(1, zoom - e.deltaY * 0.004));
    setZoom(next);
    if (next === 1) setPan({ x: 0, y: 0 });
  };

  const leaf = leaves[index];
  if (!leaf) return null;
  const atStart = index === 0;
  const atEnd = index === leaves.length - 1;
  const slots =
    leaf.kind === 'frames' ? sheetLayout(studioSlug, index, leaf.images.length).slots : null;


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
          {leaf.parts > 1 ? ` ${leaf.part}/${leaf.parts}` : ''}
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

      {/* Stage — the open book, fitted to the space it has */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={onDoubleClick}
        onWheel={onWheel}
        className="relative flex touch-none select-none items-center justify-center overflow-hidden px-8 py-6 sm:px-16 sm:py-10"
        style={{ perspective: '2200px' }}
      >
        {/* Cover, opening into the first spread */}
        <div
          aria-hidden={opened}
          className={`absolute inset-0 z-20 flex items-center justify-center p-6 transition-opacity duration-300 ${
            opened ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
          style={{ perspective: '1800px' }}
        >
          <img
            src={coverSrc}
            alt={`${studioName} album cover`}
            className="h-[46vh] w-auto origin-left object-cover shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85)] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)]"
            style={{ transform: opened ? 'rotateY(-150deg)' : 'rotateY(0deg)' }}
          />
        </div>

        <figure
          className={`relative w-full max-w-[1480px] transition-opacity duration-500 ${
            opened ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transition: zoom === 1 ? 'transform 260ms ease-out' : 'none',
          }}
        >
          {/* page edges stacked behind the open sheet */}
          <div
            aria-hidden
            className="absolute inset-x-3 -bottom-1.5 top-2 bg-[#e6ddcd] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]"
          />
          <div aria-hidden className="absolute inset-x-1.5 -bottom-0.5 top-1 bg-[#efe7d9]" />

          <div
            key={index}
            className={`relative mx-auto max-h-[72vh] w-full ${sig.margin} shadow-[0_50px_100px_-35px_rgba(0,0,0,0.95)] ${
              turning === 'next'
                ? 'motion-safe:animate-[page-next_500ms_ease-out]'
                : turning === 'prev'
                  ? 'motion-safe:animate-[page-prev_500ms_ease-out]'
                  : ''
            } motion-reduce:animate-fade-in`}
            style={{
              backgroundColor: sig.paper,
              // A finished sheet is the spread, so the paper takes its shape.
              // Loose frames are printed on a standard open 12×16 book: 3:2.
              aspectRatio:
                leaf.kind === 'sheet' ? (ratios[leaf.src] ?? 3) : 1.5,
            }}
          >
            {leaf.kind === 'sheet' ? (
              <img
                src={leaf.src}
                alt={`${leaf.ceremony} — album spread`}
                draggable={false}
                className="mx-auto h-full w-full object-contain"
              />
            ) : (
              <div className={`grid h-full w-full grid-cols-6 grid-rows-4 ${sig.gutter}`}>
                {leaf.images.map((src, i) => (
                  <div
                    key={src}
                    className={`${slots?.[i] ?? 'col-span-3 row-span-2'} overflow-hidden ${sig.edge}`}
                  >
                    <img
                      src={src}
                      alt={`${leaf.ceremony} — frame ${i + 1}`}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}


            {/* centre fold */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-[linear-gradient(to_right,transparent,rgba(28,25,23,0.16),rgba(28,25,23,0.05),rgba(28,25,23,0.16),transparent)]"
            />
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
          className="absolute inset-y-0 left-0 z-10 grid w-8 place-items-center text-[#C8A45C] transition-colors hover:bg-black/30 disabled:opacity-25 sm:w-14"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={() => go('next')}
          disabled={atEnd || zoom > 1}
          aria-label="Next spread"
          className="absolute inset-y-0 right-0 z-10 grid w-8 place-items-center text-[#C8A45C] transition-colors hover:bg-black/30 disabled:opacity-25 sm:w-14"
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
