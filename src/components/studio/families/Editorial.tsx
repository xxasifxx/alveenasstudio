import { Link } from 'react-router-dom';
import type { Landing } from '@/content/studio/landings';
import { COLLECTIONS } from '@/content/studio/photos';
import { t } from '@/content/studio/txt';
import { cn } from '@/lib/utils';
import WhatsAppLink from '../WhatsAppLink';
import { Drift, Img, Note, Plate, faqOf, textOf, usePhotoViewer } from './kit';

/**
 * Portrait sessions as a fashion editorial: tall plates, numbered spreads,
 * a pull quote and a slow moving gallery. Paper by default, dusk when `dark`.
 */
const Editorial = ({ page }: { page: Landing }) => {
  const { open, node } = usePhotoViewer(page);
  const dark = Boolean(page.dark);
  const wa = t(page.wa);
  const pool = page.dark ? COLLECTIONS.couple.photos : COLLECTIONS.bridal.photos;
  const portraits = pool.filter((p) => p.orient === 'p').map((p) => p.id);
  const lands = pool.filter((p) => p.orient === 'l').map((p) => p.id);
  const [lead, second, ...rest] = [page.hero, ...portraits.filter((x) => x !== page.hero), ...lands];
  const text = textOf(page)[0];
  const ink = dark ? 'text-ds-ivory' : 'text-ds-ink';
  const soft = dark ? 'text-ds-ivory/70' : 'text-ds-stone';
  const kicker = page.dark ? 'Portrait sessions — for two' : 'Portrait sessions — the bride';

  return (
    <div className={cn(dark ? 'bg-ds-ink' : 'bg-ds-paper', ink)}>
      {/* Asymmetric editorial hero: type left, two staggered plates right. */}
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-16 pt-24 md:grid-cols-12 md:gap-6 md:px-10 md:pb-24 md:pt-32">
        <div className="flex flex-col justify-end md:col-span-5 md:pb-10">
          <p className={cn('font-work text-[11px] uppercase tracking-[0.32em]', soft)}>{kicker}</p>
          <h1 className="mt-6 font-display text-[56px] font-light italic leading-[0.9] md:text-[96px] xl:text-[116px]">{t(page.h1)}</h1>
          <p className={cn('mt-6 max-w-sm font-display text-xl leading-snug md:text-2xl', soft)}>{t(page.sub)}</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <WhatsAppLink message={wa} intent={page.intent} placement="hero" variant={dark ? 'gold' : 'ink'}>Plan a session on WhatsApp</WhatsAppLink>
            <a href="#plates" className={cn('font-work text-sm underline decoration-ds-gold underline-offset-4')}>See the plates</a>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-2 md:col-span-7">
          <div className="col-span-3 aspect-[3/4]"><Img id={lead} sizes="(min-width: 768px) 34vw, 60vw" eager pos={page.heroPos ?? '50% 25%'} /></div>
          <div className="col-span-2 mt-16 aspect-[2/3] md:mt-40"><Img id={second} sizes="(min-width: 768px) 22vw, 40vw" pos="50% 25%" /></div>
        </div>
      </section>

      {/* Numbered spread: three plates of deliberately unequal height. */}
      <section id="plates" className="scroll-mt-20 px-5 pb-20 md:px-10 md:pb-32" aria-label="Plates">
        <div className="mx-auto grid max-w-[1440px] items-end gap-3 md:grid-cols-12">
          {rest.slice(0, 3).map((id, i) => (
            <figure key={id} className={cn(i === 0 && 'md:col-span-4', i === 1 && 'md:col-span-5 md:-mb-16', i === 2 && 'md:col-span-3')}>
              <Plate id={id} open={open} sizes="(min-width: 768px) 36vw, 100vw" className={cn(i === 1 ? 'aspect-[4/5]' : i === 0 ? 'aspect-[3/4]' : 'aspect-[2/3]')} pos="50% 25%" />
              <figcaption className={cn('mt-3 flex gap-3 font-work text-xs', soft)}>
                <span className="font-display text-base italic text-ds-gold">{['I', 'II', 'III'][i]}</span>
                {t(pool.find((p) => p.id === id)?.alt ?? '')}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Pull quote carries the session explanation. */}
      {text && (
        <section className="px-5 py-20 md:px-10 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-work text-[11px] uppercase tracking-[0.32em] text-ds-gold">{text.title}</p>
            <blockquote className="mt-8 font-display text-3xl font-light leading-tight md:text-5xl">“{text.body[0]}”</blockquote>
            {text.body.slice(1).map((b) => <p key={b} className={cn('mx-auto mt-8 max-w-xl font-work leading-relaxed', soft)}>{b}</p>)}
          </div>
        </section>
      )}

      {/* Curated moving gallery of tall portraits. */}
      <section className="pb-16 md:pb-24" aria-label="Moving gallery">
        <div className="px-5 md:px-10">
          <Drift ids={pool.map((p) => p.id)} open={open} heightClass={page.dark ? 'h-[320px] md:h-[440px] aspect-[4/3]' : 'h-[420px] md:h-[560px] aspect-[2/3]'} speed={16} label={`${page.name} gallery`} dark={dark} />
          <Note className={cn('mt-2', soft)} />
        </div>
      </section>

      {faqOf(page).length > 0 && (
        <section className="mx-auto max-w-3xl px-5 py-16 md:py-24">
          {faqOf(page).map((f) => (
            <details key={f.q} className={cn('border-b py-5', dark ? 'border-ds-ivory/15' : 'border-ds-ink/15')}>
              <summary className="cursor-pointer font-display text-2xl">{f.q}</summary>
              <p className={cn('mt-3 font-work leading-relaxed', soft)}>{f.a}</p>
            </details>
          ))}
        </section>
      )}

      {/* Closing: a single image and one invitation, no card. */}
      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-24 md:grid-cols-2 md:px-10 md:pb-32">
        <div className="aspect-[4/5] md:order-2"><Img id={portraits[portraits.length - 1]} sizes="(min-width: 768px) 45vw, 100vw" pos="50% 25%" /></div>
        <div>
          <h2 className="font-display text-5xl font-light italic leading-none md:text-7xl">{page.dark ? 'Choose the light. We will find the place.' : 'Keep an hour for yourself.'}</h2>
          <p className={cn('mt-6 max-w-md font-work leading-relaxed', soft)}>Message us with the date and where you are getting ready. Nothing else is needed to start.</p>
          <WhatsAppLink message={wa} intent={page.intent} placement="closing" variant={dark ? 'gold' : 'ink'} className="mt-8">Message the studio</WhatsAppLink>
          {!page.dark && <p className={cn('mt-6 font-work text-sm', soft)}>Prefer women behind the camera? <Link to="/alveenas-studio" className="underline decoration-ds-gold underline-offset-4">Alveena’s Studio</Link> can take the session.</p>}
        </div>
      </section>
      {node}
    </div>
  );
};

export default Editorial;
