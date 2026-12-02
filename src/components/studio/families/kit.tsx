import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { COLLECTIONS, SINGLE, photoSrc, photoSrcSet } from '@/content/studio/photos';
import type { Landing } from '@/content/studio/landings';
import { referenceMessage } from '@/lib/studio/contact';
import { t } from '@/content/studio/txt';
import { cn } from '@/lib/utils';
import WhatsAppLink from '../WhatsAppLink';
import { CHROME as C } from '../chrome';

/** Every photo the site has, by id, with its alt text and collection label. */
const ALL = (() => {
  const m = new Map<string, { alt: string; label: string; collection: string }>();
  for (const c of Object.values(COLLECTIONS)) for (const p of c.photos) m.set(p.id, { alt: p.alt, label: t(c.label), collection: c.id });
  for (const [k, v] of Object.entries(SINGLE)) if (!m.has(v.id)) m.set(v.id, { alt: v.alt, label: k, collection: k });
  return m;
})();
/** Assets that also exist at 1920px. */
const BIG = new Set(['hero', 'bridal-04', 'campaign', 'celebrations-03', 'ceremonies-04', 'couple-02', 'couple-06', 'dessert', 'hotel', 'jewel', 'perfume', 'products']);
export const altOf = (id: string) => ALL.get(id)?.alt ?? '';

type ImgProps = { id: string; sizes: string; className?: string; pos?: string; eager?: boolean; big?: boolean; alt?: string };
/** Responsive WebP. `big` adds the 1920 width (only hero assets have it). */
export const Img = ({ id, sizes, className, pos, eager, big, alt }: ImgProps) => (
  <img
    src={photoSrc(id, 960)}
    srcSet={photoSrcSet(id, big ?? BIG.has(id))}
    sizes={sizes}
    alt={alt ?? altOf(id)}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
    className={cn('h-full w-full object-cover', className)}
    style={pos ? { objectPosition: pos } : undefined}
  />
);

/** A photo tile that opens the shared lightbox. */
export const Plate = ({ id, open, className, children, pos, sizes }: { id: string; open: (id: string) => void; className?: string; children?: ReactNode; pos?: string; sizes: string }) => (
  <button type="button" onClick={() => open(id)} className={cn('group relative block w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-gold', className)} aria-label={`${altOf(id)}. Open`}>
    <Img id={id} sizes={sizes} pos={pos} className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.025]" />
    {children}
  </button>
);

/** Lightbox driven by ?photo=, so every photo has a stable public link. */
export const usePhotoViewer = (page: Landing) => {
  const [params, setParams] = useSearchParams();
  const id = params.get('photo');
  const info = id ? ALL.get(id) : undefined;
  const set = (v: string | null) => {
    const next = new URLSearchParams(params);
    if (v) next.set('photo', v); else next.delete('photo');
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const wa = t(page.wa);
  const node = (
    <Dialog open={Boolean(info)} onOpenChange={(o) => !o && set(null)}>
      {info && id && (
        <DialogContent className="max-h-[94vh] max-w-5xl overflow-y-auto rounded-none border-ds-gold/30 bg-ds-paper p-0">
          <img src={photoSrc(id, 960)} srcSet={photoSrcSet(id)} sizes="(min-width: 1024px) 1000px, 100vw" alt={info.alt} className="max-h-[70vh] w-full bg-ds-ink object-contain" />
          <div className="flex flex-col gap-4 p-6 md:flex-row md:items-end md:justify-between">
            <div>
              <DialogTitle className="font-display text-2xl font-normal text-ds-ink">{info.alt}</DialogTitle>
              <DialogDescription className="mt-2 font-work text-xs text-ds-stone">{C.illustrative}</DialogDescription>
            </div>
            <WhatsAppLink message={referenceMessage(wa, `${page.name} — ${info.alt}`, `${page.path}?photo=${id}`)} intent={page.intent} placement="lightbox" collection={info.collection} variant="ink" className="shrink-0">
              {C.discuss}
            </WhatsAppLink>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
  return { open: (v: string) => set(v), node };
};

/**
 * A slow, looping strip of photos. Pauses on hover, focus and off-screen,
 * never runs under reduced motion, and keeps native swipe scrolling.
 */
export const Drift = ({ ids, open, heightClass, speed = 18, label, dark }: { ids: string[]; open: (id: string) => void; heightClass: string; speed?: number; label: string; dark?: boolean }) => {
  const el = useRef<HTMLDivElement>(null);
  const hold = useRef(false);
  const seen = useRef(false);
  const [paused, setPaused] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const pRef = useRef(paused);
  pRef.current = paused;
  useEffect(() => {
    const s = el.current;
    if (!s) return;
    const io = new IntersectionObserver(([e]) => (seen.current = e.isIntersecting));
    io.observe(s);
    let raf = 0, last = performance.now(), x = -1, wait = 0;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      if (seen.current && !hold.current && !pRef.current && now > wait) {
        if (x < 0) x = s.scrollLeft;
        x += speed * dt;
        if (x >= s.scrollWidth / 2) x -= s.scrollWidth / 2;
        s.scrollLeft = x;
      } else x = -1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const nudge = () => (wait = performance.now() + 4000);
    s.addEventListener('touchstart', nudge, { passive: true });
    s.addEventListener('wheel', nudge, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [speed]);
  const loop = useMemo(() => [...ids, ...ids], [ids]);
  return (
    <div className="relative">
      <div
        ref={el}
        role="region"
        aria-label={label}
        tabIndex={0}
        onMouseEnter={() => (hold.current = true)}
        onMouseLeave={() => (hold.current = false)}
        onFocus={() => (hold.current = true)}
        onBlur={() => (hold.current = false)}
        className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-gold [&::-webkit-scrollbar]:hidden"
      >
        {loop.map((id, i) => (
          <div key={`${id}-${i}`} className={cn('shrink-0', heightClass)} aria-hidden={i >= ids.length || undefined}>
            <Plate id={id} open={open} sizes="40vw" className="h-full" />
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className={cn('mt-3 inline-flex min-h-11 items-center gap-2 font-work text-xs uppercase tracking-[0.18em]', dark ? 'text-ds-ivory/70' : 'text-ds-ink/60')}
      >
        {paused ? <Play className="h-3.5 w-3.5" strokeWidth={1.5} /> : <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />}
        {paused ? C.play : C.pause}
      </button>
    </div>
  );
};

export const textOf = (page: Landing) => page.sections.filter((s) => s.kind === 'text') as { kind: 'text'; title: string; body: string[] }[];
export const faqOf = (page: Landing) => {
  const f = page.sections.find((s) => s.kind === 'faq');
  return f && f.kind === 'faq' ? f.items : [];
};

export const Note = ({ className }: { className?: string }) => <p className={cn('font-work text-xs', className)}>{C.illustrative}</p>;
