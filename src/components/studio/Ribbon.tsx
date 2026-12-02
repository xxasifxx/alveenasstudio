import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { photoSrc, photoSrcSet, type Collection, type Photo } from '@/content/studio/photos';
import { t } from '@/content/studio/txt';
import { CHROME as C } from './chrome';

type Props = {
  collection: Collection;
  /** Pixels per second. Rows use different speeds so they drift apart. */
  speed: number;
  onOpen: (p: Photo) => void;
};

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * One horizontal filmstrip. Drifts slowly and loops; stops off-screen, on
 * hover, focus, touch or any manual scroll, and never under reduced motion.
 * Native horizontal scroll stays available, so swipe and trackpad just work.
 */
const Ribbon = ({ collection, speed, onOpen }: Props) => {
  const strip = useRef<HTMLDivElement>(null);
  const hold = useRef(false);
  const visible = useRef(false);
  const pos = useRef(0);
  const resumeAt = useRef(0);
  const [stopped, setStopped] = useState(reducedMotion);
  const stoppedRef = useRef(stopped);
  stoppedRef.current = stopped;

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      const idle = now > resumeAt.current;
      if (visible.current && !hold.current && !stoppedRef.current && idle) {
        if (pos.current === -1) pos.current = el.scrollLeft;
        pos.current += speed * dt;
        const half = el.scrollWidth / 2;
        if (half > 0 && pos.current >= half) pos.current -= half;
        el.scrollLeft = pos.current;
      } else {
        pos.current = -1; // resync from wherever the visitor left it
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const nudge = () => (resumeAt.current = performance.now() + 4000);
    el.addEventListener('wheel', nudge, { passive: true });
    el.addEventListener('touchstart', nudge, { passive: true });
    el.addEventListener('pointerdown', nudge);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener('wheel', nudge);
      el.removeEventListener('touchstart', nudge);
      el.removeEventListener('pointerdown', nudge);
    };
  }, [speed]);

  const step = (dir: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    resumeAt.current = performance.now() + 6000;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: reducedMotion() ? 'auto' : 'smooth' });
  };

  const label = t(collection.label);
  const ctl = 'flex h-10 w-10 items-center justify-center border border-ds-ink/25 text-ds-ink hover:border-ds-gold hover:text-ds-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-gold';

  const tile = (p: Photo, i: number, copy: boolean) => (
    <button
      key={`${copy ? 'b' : 'a'}-${p.id}`}
      type="button"
      tabIndex={copy ? -1 : 0}
      aria-hidden={copy || undefined}
      onClick={() => onOpen(p)}
      onFocus={() => (hold.current = true)}
      onBlur={() => (hold.current = false)}
      className={`group relative h-[240px] shrink-0 overflow-hidden bg-ds-stone/20 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ds-gold md:h-[300px] xl:h-[340px] ${
        p.orient === 'p' ? 'aspect-[2/3]' : 'aspect-[3/2]'
      }`}
    >
      <img
        src={photoSrc(p.id, 480)}
        srcSet={photoSrcSet(p.id)}
        sizes="(min-width: 768px) 520px, 360px"
        alt={copy ? '' : p.alt}
        loading="lazy"
        decoding="async"
        width={p.orient === 'p' ? 480 : 720}
        height={p.orient === 'p' ? 720 : 480}
        className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] ${p.orient === 'p' ? 'object-[50%_25%]' : ''}`}
      />
      <span className="sr-only">{`${C.discuss}: ${p.alt}`}</span>
    </button>
  );

  return (
    <section
      id={collection.id}
      aria-label={label}
      className="grid scroll-mt-24 gap-3 md:grid-cols-[18%_1fr] md:gap-6"
      onMouseEnter={() => (hold.current = true)}
      onMouseLeave={() => (hold.current = false)}
    >
      <div className="flex items-center justify-between md:flex-col md:items-start md:justify-center md:border-r md:border-ds-gold/40 md:pr-6">
        <h3 className="font-display text-2xl leading-tight text-ds-ink md:text-3xl">{label}</h3>
        <div className="flex gap-2 md:mt-5">
          <button type="button" className={ctl} onClick={() => step(-1)} aria-label={`${C.prev}: ${label}`}>
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
          </button>
          <button type="button" className={ctl} onClick={() => step(1)} aria-label={`${C.next}: ${label}`}>
            <ChevronRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            className={ctl}
            onClick={() => setStopped((s) => !s)}
            aria-pressed={stopped}
            aria-label={`${stopped ? C.play : C.pause}: ${label}`}
          >
            {stopped ? <Play className="h-4 w-4" strokeWidth={1.5} /> : <Pause className="h-4 w-4" strokeWidth={1.5} />}
          </button>
        </div>
      </div>
      <div
        ref={strip}
        dir="ltr"
        data-testid={`ribbon-${collection.id}`}
        className="flex min-w-0 gap-1.5 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [mask-image:linear-gradient(to_right,black_94%,transparent)] [&::-webkit-scrollbar]:hidden"
      >
        {collection.photos.map((p, i) => tile(p, i, false))}
        {collection.photos.map((p, i) => tile(p, i, true))}
      </div>
    </section>
  );
};

export default Ribbon;
