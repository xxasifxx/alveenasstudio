import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Landing } from '@/content/studio/landings';
import { t } from '@/content/studio/txt';
import { cn } from '@/lib/utils';
import WhatsAppLink from '../WhatsAppLink';
import { CHROME as C } from '../chrome';
import { Img, Note, Plate, textOf, usePhotoViewer } from './kit';

const CATS = [
  { key: 'product', name: 'Products', to: '/product-photography', img: 'perfume', line: 'Packshots, still life and catalogue.' },
  { key: 'fashion', name: 'Fashion', to: '/fashion-photography', img: 'campaign', line: 'Lookbooks and campaign imagery.' },
  { key: 'food', name: 'Food & Hospitality', to: '/food-photography', img: 'dessert', line: 'Menus, rooms and the people who run them.' },
  { key: 'corporate', name: 'Corporate & events', to: '/corporate-event-photography', img: 'hotel', line: 'Launches, conferences and headshots.' },
];
const USES = [['Catalogue', 'Clean, consistent, many SKUs'], ['Menu', 'Overhead and close, true colour'], ['Lookbook', 'Movement and fabric'], ['Social', 'Vertical crops, a series'], ['Campaign', 'One strong frame']];

/** Commercial work as a modern showroom: gallery-first, sans type, a bento grid and an index. */
const Showcase = ({ page }: { page: Landing }) => {
  const { open, node } = usePhotoViewer(page);
  const wa = t(page.wa);
  const text = textOf(page)[0];
  const tiles = ['jewel', 'products', 'perfume', 'fashion', 'food', 'campaign', 'dessert', 'hotel'].filter((x) => x !== page.hero);

  return (
    <div className="bg-ds-bone text-ds-ink">
      <section className="mx-auto max-w-[1440px] px-5 pb-10 pt-24 md:px-10 md:pt-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="max-w-[14ch] font-work text-[44px] font-light leading-[0.95] tracking-[-0.035em] md:text-[88px]">{t(page.h1)}</h1>
          <div className="max-w-xs">
            <p className="font-work text-base leading-relaxed text-ds-stone">{t(page.sub)}</p>
            <WhatsAppLink message={wa} intent={page.intent} placement="hero" variant="ink" className="mt-6">Send us the brief</WhatsAppLink>
          </div>
        </div>
        {/* Bento: one wide lead, two stacked, then a strip of three. */}
        <div className="mt-10 grid grid-cols-2 gap-2 md:grid-cols-12 md:grid-rows-[300px_300px]">
          <div className="relative col-span-2 aspect-[16/10] md:col-span-8 md:row-span-2 md:aspect-auto">
            <Img id={page.hero} sizes="(min-width: 768px) 66vw, 100vw" eager pos={page.heroPos} />
            <span className="absolute left-3 top-3 bg-ds-bone px-2 py-1 font-work text-[10px] uppercase tracking-[0.2em]">Lead image</span>
          </div>
          {tiles.slice(0, 2).map((id) => (
            <Plate key={id} id={id} open={open} sizes="(min-width: 768px) 33vw, 50vw" className="aspect-square md:col-span-4 md:aspect-auto md:h-full" />
          ))}
        </div>
        <Note className="mt-3 text-ds-stone" />
      </section>

      {/* Index of disciplines: typographic list with thumbnails. */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24" aria-labelledby="disc">
        <h2 id="disc" className="font-work text-xs uppercase tracking-[0.24em] text-ds-stone">Disciplines</h2>
        <ul className="mt-6 border-t border-ds-ink/20">
          {CATS.map((c, i) => (
            <li key={c.key} className="border-b border-ds-ink/20">
              <Link to={c.to} className={cn('group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 md:grid-cols-[4rem_1fr_1fr_9rem] md:py-6', page.focus === c.key && 'text-ds-forest')}>
                <span className="font-work text-sm tabular-nums text-ds-stone">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-work text-2xl font-light tracking-tight md:text-4xl">{c.name}</span>
                <span className="hidden font-work text-sm text-ds-stone md:block">{c.line}</span>
                <span className="flex items-center justify-end gap-3">
                  <span className="hidden h-16 w-24 overflow-hidden md:block"><Img id={c.img} sizes="96px" alt="" /></span>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Second grid, different proportions: tall, square, wide. */}
      <section className="mx-auto grid max-w-[1440px] gap-2 px-5 md:grid-cols-[1fr_1fr_2fr] md:px-10">
        <Plate id={tiles[2]} open={open} sizes="(min-width: 768px) 25vw, 100vw" className="aspect-[3/4]" />
        <Plate id={tiles[3]} open={open} sizes="(min-width: 768px) 25vw, 100vw" className="aspect-[3/4] md:mt-24" />
        <Plate id={tiles[4]} open={open} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] md:aspect-auto md:h-full" />
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 className="font-work text-3xl font-light tracking-tight md:col-span-4 md:text-4xl">{text?.title ?? 'Tell us where the pictures will go'}</h2>
          <div className="md:col-span-8">
            {text && <p className="max-w-2xl font-work text-lg leading-relaxed text-ds-ink/80">{text.body.join(' ')}</p>}
            <dl className="mt-10 grid grid-cols-2 border-l border-t border-ds-ink/20 md:grid-cols-5">
              {USES.map(([k, v]) => (
                <div key={k} className="border-b border-r border-ds-ink/20 p-4">
                  <dt className="font-work text-sm font-medium">{k}</dt>
                  <dd className="mt-1 font-work text-xs text-ds-stone">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-ds-ink px-5 py-16 text-ds-ivory md:px-10 md:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="font-work text-4xl font-light tracking-tight md:text-6xl">What are you launching?</h2>
          <div className="flex flex-wrap items-center gap-4">
            <WhatsAppLink message={wa} intent={page.intent} placement="closing">Send us the brief</WhatsAppLink>
            <WhatsAppLink message={C.post} intent="post" placement="closing" variant="outline">{C.ctaPost}</WhatsAppLink>
          </div>
        </div>
      </section>
      {node}
    </div>
  );
};

export default Showcase;
