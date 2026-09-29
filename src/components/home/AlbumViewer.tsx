import { LANG } from '@/i18n';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, X } from 'lucide-react';
import type { AlbumSpread } from '@/data/suppliers';
import { ROW_CLASS, framesPerSpread, sheetLayout, sheetSignature } from '@/lib/albumLayouts';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { createPortal } from 'react-dom';
import { useIsMobile } from '@/hooks/use-mobile';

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
 * The studio album. Opens inside the studio row as a book: warm paper, a soft
 * centre crease, page turns and pinch / double-tap zoom.
 */
const AlbumViewer: React.FC<AlbumViewerProps> = ({
  studioName,
  studioSlug,
  coverSrc,
  coverNote,
  spreads: rawSpreads,
  onClose,
}) => {
  const narrow = useIsMobile();
  const allImages = useMemo(() => rawSpreads.flatMap((s) => s.images), [rawSpreads]);
  const ratios = useRatios(allImages);
  /** Paper, gutter and binding character — this studio's own print house. */
  const sig = sheetSignature(studioSlug);
  const perSpread = narrow ? 1 : framesPerSpread(narrow);

  /** Build the book: finished sheets stay whole, loose frames fill a designed page. */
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
      const chunks: string[][] = [];
      for (let i = 0; i < s.images.length; i += perSpread) {
        chunks.push(s.images.slice(i, i + perSpread));
      }
      chunks.forEach((chunk, i) => {
        // Tallest frame first so it takes the anchor slot of each template.
        const ordered = [...chunk].sort((a, b) => (ratios[a] ?? 1.5) - (ratios[b] ?? 1.5));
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
  }, [rawSpreads, ratios, perSpread]);

  const [opened, setOpened] = useState(false);
  const [index, setIndex] = useState(0);
  const [turning, setTurning] = useState<'next' | 'prev' | null>(null);
  const [hint, setHint] = useState(true);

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
    const h = window.setTimeout(() => setHint(false), 4200);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(h);
    };
  }, []);

  // Keep the page in range if the frames-per-spread changes with the viewport.
  useEffect(() => {
    setIndex((i) => Math.min(i, Math.max(leaves.length - 1, 0)));
  }, [leaves.length]);

  // Phones: the album takes the whole screen, and the page behind stops scrolling.
  useEffect(() => {
    if (!narrow) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [narrow]);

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
  const layout =
    leaf.kind === 'frames'
      ? sheetLayout(studioSlug, index, leaf.images.length, narrow)
      : null;
  const pageRatio =
    leaf.kind === 'sheet'
      ? (ratios[leaf.src] ?? 1.5)
      : narrow
        ? (ratios[leaf.images[0]] ?? 1.5)
        : (layout?.ratio ?? 1.5);
  /** Full-bleed plates are meant to cross the crease; other pages must not. */
  const creaseOverImage =
    leaf.kind === 'sheet' || (layout?.slots.some((s) => s.includes('col-span-6')) ?? false);

  const edgeBtn =
    'absolute top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#8A6A2F]/50 bg-[#18110d]/80 text-[#C8A45C] backdrop-blur transition-colors hover:bg-[#8A6A2F] hover:text-background disabled:pointer-events-none disabled:opacity-0 sm:grid';

  const view = (
    <div
      className={`flex w-full flex-col bg-[#18110d] motion-safe:animate-fade-in ${
        narrow ? 'fixed inset-0 z-[100] h-dvh' : 'relative'
      }`}
      role={narrow ? 'dialog' : 'group'}
      aria-modal={narrow || undefined}
      aria-label={`${studioName} album`}
    >
      {/* One bar: where you are, and the one action */}
      <div className="flex items-center justify-between gap-3 border-b border-[#8A6A2F]/30 px-3 py-2.5 sm:px-6">
        <p className="min-w-0 truncate text-sm uppercase tracking-[0.12em] text-[#C8A45C]">
          {studioName} · {leaf.ceremony}
          <span className="ml-3 text-[#D9BD7E]" aria-live="polite">
            <span className="sr-only">Page </span>{index + 1}<span aria-hidden="true"> / </span><span className="sr-only"> of </span>{leaves.length}
          </span>
        </p>
        <div className="flex shrink-0 items-center gap-1">
          <a
            href={buildWhatsAppHref(
              `Hello — I've just looked through ${studioName}'s album. Could you check their dates for me?`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mr-1 hidden items-center gap-2 border border-[#8A6A2F] px-4 py-2 text-sm text-[#C8A45C] transition-colors hover:bg-[#8A6A2F] hover:text-background sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Check dates
          </a>
          {zoom > 1 && (
            <button
              onClick={resetZoom}
              aria-label="Fit spread"
              className="grid h-11 w-11 place-items-center text-[#E3C88A] hover:text-background"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close album"
            className="grid h-11 w-11 place-items-center text-[#E3C88A] hover:text-background"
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
        className={`relative flex touch-none select-none items-center justify-center overflow-hidden px-3 py-4 sm:px-16 sm:py-10 ${narrow ? 'min-h-0 flex-1' : ''}`}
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
          className={`relative mx-auto w-full min-w-0 transition-opacity duration-500 ${
            opened ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transition: zoom === 1 ? 'transform 260ms ease-out' : 'none',
            // Fit the whole page in the screen height by narrowing the book.
            maxWidth: narrow ? `min(100%, calc(${pageRatio} * (100dvh - 220px)))` : `min(1480px, calc(${pageRatio} * 68vh))`,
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
            className={`relative mx-auto flex w-full flex-col ${sig.margin} shadow-[0_50px_100px_-35px_rgba(0,0,0,0.95)] ${
              turning === 'next'
                ? 'motion-safe:animate-[page-next_500ms_ease-out]'
                : turning === 'prev'
                  ? 'motion-safe:animate-[page-prev_500ms_ease-out]'
                  : ''
            } motion-reduce:animate-fade-in`}
            style={{
              backgroundColor: sig.paper,
              // A finished sheet keeps its own proportions; a designed page takes
              // the proportion of its layout so the frames fill the paper.
              aspectRatio: pageRatio,
            }}
          >
            {leaf.kind === 'sheet' ? (
              <img
                src={leaf.src}
                alt={`${leaf.ceremony} — album spread`}
                draggable={false}
                className="mx-auto min-h-0 w-full min-w-0 flex-1 object-contain"
              />
            ) : (
              <div
                className={`grid min-h-0 w-full min-w-0 flex-1 grid-cols-6 ${ROW_CLASS[layout?.rows ?? 2]} ${sig.gutter}`}
              >
                {leaf.images.map((src, i) => (
                  <div
                    key={src}
                    className={`${layout?.slots[i] ?? 'col-span-3 row-span-1'} min-h-0 min-w-0 overflow-hidden ${sig.edge}`}
                  >
                    <img
                      src={src}
                      alt={`${leaf.ceremony} — frame ${i + 1}`}
                      loading="lazy"
                      draggable={false}
                      className={`h-full w-full ${narrow ? 'object-contain' : 'object-cover'}`}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Printed caption, on the paper */}
            <figcaption className="pointer-events-none shrink-0 pt-2 text-center sm:pt-3">
              <span className={sig.caption} style={{ color: sig.ink }}>
                {leaf.ceremony}
                {leaf.parts > 1 ? ` · ${leaf.part} of ${leaf.parts}` : ''}
                {leaf.note ? ` — ${leaf.note}` : ''}
              </span>
            </figcaption>

            {/* centre crease — a fold in the paper, never a line through a face */}
            {!narrow && (
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-y-0 left-1/2 w-12 -translate-x-1/2 bg-[linear-gradient(to_right,transparent,rgba(28,25,23,0.09),rgba(28,25,23,0.03),rgba(28,25,23,0.09),transparent)] ${
                  creaseOverImage ? 'opacity-40' : 'opacity-100'
                }`}
              />
            )}
          </div>
        </figure>

        {/* Page turns */}
        <button
          onClick={() => go('prev')}
          disabled={atStart || zoom > 1}
          aria-label="Previous spread"
          className={`${edgeBtn} left-1.5 sm:left-5`}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => go('next')}
          disabled={atEnd || zoom > 1}
          aria-label="Next spread"
          className={`${edgeBtn} right-1.5 sm:right-5`}
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* End of album, in place of a dead arrow */}
        {atEnd && zoom === 1 && (
          <span className="pointer-events-none absolute bottom-3 right-3 text-sm uppercase tracking-[0.12em] text-[#D9BD7E] sm:bottom-5 sm:right-6">
            {LANG === 'ur' ? 'البم ختم' : 'End of album'}
          </span>
        )}

        {/* Zoom affordance, briefly */}
        <span
          className={`pointer-events-none absolute bottom-3 left-3 text-sm uppercase tracking-[0.12em] text-[#D9BD7E] transition-opacity duration-700 max-sm:hidden sm:bottom-5 sm:left-6 ${
            hint && zoom === 1 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Double-tap to zoom
        </span>
      </div>

      {/* Phone page turns, clear of the paper */}
      <div className="flex items-center justify-between gap-3 border-t border-[#8A6A2F]/30 px-3 py-2 sm:hidden">
        <button
          onClick={() => go('prev')}
          disabled={atStart || zoom > 1}
          aria-label="Previous spread"
          className="grid h-12 w-16 place-items-center rounded-full border border-[#C8A45C] text-[#E3C88A] disabled:opacity-40"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="text-sm uppercase tracking-[0.12em] text-[#E3C88A]">
          {atEnd ? (LANG === 'ur' ? 'البم ختم' : 'End of album') : `${index + 1} / ${leaves.length}`}
        </span>
        <button
          onClick={() => go('next')}
          disabled={atEnd || zoom > 1}
          aria-label="Next spread"
          className="grid h-12 w-16 place-items-center rounded-full border border-[#C8A45C] text-[#E3C88A] disabled:opacity-40"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Binding note, one line */}
      <div className="flex items-center justify-between gap-3 border-t border-[#8A6A2F]/30 px-3 py-2.5 sm:px-6">
        <p className="truncate text-sm text-[#D9BD7E]">{coverNote}</p>
        <a
          href={buildWhatsAppHref(
            `Hello — I've just looked through ${studioName}'s album. Could you check their dates for me?`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 border border-[#8A6A2F] px-4 py-2 text-sm text-[#C8A45C] transition-colors hover:bg-[#8A6A2F] hover:text-background sm:hidden"
        >
          <MessageCircle className="h-3.5 w-3.5" /> Check dates
        </a>
      </div>
    </div>
  );
  return narrow ? createPortal(view, document.body) : view;
};

export default AlbumViewer;
