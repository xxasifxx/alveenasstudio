import { useEffect, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { COLLECTIONS, SINGLE, photoSrc, photoSrcSet, type CollectionId, type Photo } from '@/content/studio/photos';
import { t, type Txt } from '@/content/studio/txt';
import { referenceMessage } from '@/lib/studio/contact';
import { ALL_PAGES } from '@/content/studio/landings';
import Ribbon from './Ribbon';
import WhatsAppLink from './WhatsAppLink';
import { CHROME as C } from './chrome';

const SPEEDS = [14, 20, 11, 17];
const eyebrow = 'font-work text-xs uppercase tracking-[0.22em]';

export const Collections = ({ ids, heading, page, waBase }: { ids: CollectionId[]; heading?: Txt; page: string; waBase: string }) => {
  const [params, setParams] = useSearchParams();
  const photoId = params.get('photo');
  const found = useMemo(() => {
    for (const id of ids) {
      const p = COLLECTIONS[id].photos.find((x) => x.id === photoId);
      if (p) return { p, c: COLLECTIONS[id] };
    }
    return null;
  }, [ids, photoId]);

  const open = (p: Photo) => {
    const next = new URLSearchParams(params);
    next.set('photo', p.id);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const close = () => {
    const next = new URLSearchParams(params);
    next.delete('photo');
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <section id="collections" className="scroll-mt-20 bg-ds-ivory px-5 py-16 md:px-10 md:py-24" aria-labelledby="collections-h">
      <div className="mx-auto max-w-[1440px]">
        <h2 id="collections-h" className={`${eyebrow} text-ds-forest`}>{heading ? t(heading) : C.selected}</h2>
        <div className="mt-3 h-px w-16 bg-ds-gold" />
        <div className="mt-10 space-y-10 md:space-y-8">
          {ids.map((id, i) => (
            <Ribbon key={id} collection={COLLECTIONS[id]} speed={SPEEDS[i % SPEEDS.length]} onOpen={open} />
          ))}
        </div>
        <p className="mt-8 font-work text-xs text-ds-stone">{C.illustrative}</p>
      </div>
      <Dialog open={Boolean(found)} onOpenChange={(o) => !o && close()}>
        {found && (
          <DialogContent className="max-h-[94vh] max-w-5xl overflow-y-auto rounded-none border-ds-gold/30 bg-ds-paper p-0">
            <img
              src={photoSrc(found.p.id, 960)}
              srcSet={photoSrcSet(found.p.id)}
              sizes="(min-width: 1024px) 1000px, 100vw"
              alt={found.p.alt}
              className="max-h-[70vh] w-full bg-ds-ink object-contain"
            />
            <div className="flex flex-col gap-4 p-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className={`${eyebrow} text-ds-forest`}>{t(found.c.label)}</p>
                <DialogTitle className="mt-2 font-display text-2xl font-normal text-ds-ink">{found.p.alt}</DialogTitle>
                <DialogDescription className="mt-2 font-work text-xs text-ds-stone">{C.illustrative}</DialogDescription>
              </div>
              <WhatsAppLink
                message={referenceMessage(waBase, `${t(found.c.label)} — ${found.p.alt}`, `${page === '/' ? '/' : page}?photo=${found.p.id}`)}
                intent="production"
                placement="lightbox"
                collection={found.c.id}
                className="shrink-0"
              >
                {C.discuss}
              </WhatsAppLink>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export const AlveenaBand = () => (
  <section className="grid bg-ds-forest text-ds-ivory md:grid-cols-2" aria-labelledby="alveena-h">
    <div className="flex flex-col justify-center px-5 py-16 md:px-16 md:py-24">
      <p className={`${eyebrow} text-ds-gold`}>{C.alveenaLabel}</p>
      <h2 id="alveena-h" className="mt-4 font-display text-5xl leading-none md:text-6xl">{C.alveenaTitle}</h2>
      <p className="mt-6 max-w-md font-work text-base leading-relaxed text-ds-ivory/85">{C.alveenaBody}</p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <WhatsAppLink message={C.alveenaWa} intent="production" placement="alveena-band" collection="alveenas-studio">
          {C.alveenaCta}
        </WhatsAppLink>
        <Link to="/alveenas-studio" className="font-work text-sm underline decoration-ds-gold underline-offset-4">{C.alveenaMore}</Link>
      </div>
    </div>
    <div className="relative min-h-[420px] md:min-h-[620px]">
      <img
        src={photoSrc(SINGLE.alveena.id, 960)}
        srcSet={photoSrcSet(SINGLE.alveena.id)}
        sizes="(min-width: 768px) 50vw, 100vw"
        alt={SINGLE.alveena.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
      />
    </div>
  </section>
);

export const CommercialBand = () => {
  const tiles = [SINGLE.products, SINGLE.fashion, SINGLE.food];
  const paths = ['/product-photography', '/fashion-photography', '/food-photography'];
  return (
    <section className="bg-ds-paper px-5 py-16 md:px-10 md:py-24" aria-labelledby="commercial-h">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[28%_1fr] lg:gap-14">
        <div className="self-center">
          <h2 id="commercial-h" className="font-display text-4xl leading-tight text-ds-ink md:text-5xl">{C.commercialTitle}</h2>
          <p className="mt-5 font-work text-base leading-relaxed text-ds-stone">{C.commercialBody}</p>
          <WhatsAppLink message={C.commercialWa} intent="production" placement="commercial" variant="ink" className="mt-8">
            {C.commercialCta}
          </WhatsAppLink>
        </div>
        <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
          {tiles.map((img, i) => (
            <li key={img.id}>
              <Link to={paths[i]} className="group relative block aspect-[4/5] overflow-hidden sm:aspect-[2/3]">
                <img
                  src={photoSrc(img.id, 480)}
                  srcSet={photoSrcSet(img.id)}
                  sizes="(min-width: 640px) 30vw, 100vw"
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ds-ink/80 to-transparent px-5 pb-5 pt-16 font-display text-2xl text-ds-ivory">
                  {C.tiles[i]}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export const PostBand = () => (
  <section className="bg-ds-ink px-5 py-16 text-ds-ivory md:px-10 md:py-24" aria-labelledby="post-h">
    <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-2">
      <div>
        <p className={`${eyebrow} text-ds-gold`}>{C.postLabel}</p>
        <h2 id="post-h" className="mt-4 font-display text-5xl leading-none md:text-6xl">{C.postTitle}</h2>
        <p className="mt-6 max-w-md font-work leading-relaxed text-ds-ivory/80">{C.postBody}</p>
        <ul className="mt-8 divide-y divide-ds-ivory/15 border-y border-ds-ivory/15 font-display text-2xl">
          {C.postItems.map((s) => <li key={s} className="py-3">{s}</li>)}
        </ul>
        <WhatsAppLink message={C.post} intent="post" placement="post-band" className="mt-8">{C.postCta}</WhatsAppLink>
      </div>
      <figure>
        <div className="grid grid-cols-2 gap-1.5">
          {[C.postBefore, C.postAfter].map((label, i) => (
            <div key={label} className="relative aspect-[2/3] overflow-hidden">
              <img
                src={photoSrc('bridal-07', 480)}
                srcSet={photoSrcSet('bridal-07')}
                sizes="(min-width: 1024px) 25vw, 50vw"
                alt=""
                loading="lazy"
                className={`h-full w-full object-cover object-[50%_25%] ${i === 0 ? 'brightness-110 contrast-75 saturate-50' : ''}`}
              />
              <span className="absolute left-3 top-3 bg-ds-ink/75 px-2 py-1 font-work text-xs uppercase tracking-[0.18em]">{label}</span>
            </div>
          ))}
        </div>
        <figcaption className="mt-3 font-work text-xs text-ds-ivory/60">{C.postNote}</figcaption>
      </figure>
    </div>
  </section>
);

export const TextBlock = ({ title, body }: { title: string; body: string[] }) => (
  <section className="bg-ds-paper px-5 py-16 md:px-10 md:py-20">
    <div className="mx-auto grid max-w-[1440px] gap-6 md:grid-cols-[28%_1fr] md:gap-14">
      <h2 className="font-display text-3xl leading-tight text-ds-ink md:text-4xl">{title}</h2>
      <div className="max-w-2xl space-y-4 font-work text-lg leading-relaxed text-ds-ink/85">
        {body.map((b) => <p key={b}>{b}</p>)}
      </div>
    </div>
  </section>
);

export const Faq = ({ items }: { items: { q: string; a: string }[] }) => (
  <section className="bg-ds-ivory px-5 py-16 md:px-10 md:py-20" aria-labelledby="faq-h">
    <div className="mx-auto grid max-w-[1440px] gap-6 md:grid-cols-[28%_1fr] md:gap-14">
      <h2 id="faq-h" className="font-display text-3xl text-ds-ink md:text-4xl">{C.faq}</h2>
      <dl className="max-w-2xl divide-y divide-ds-ink/15 border-y border-ds-ink/15">
        {items.map((f) => (
          <div key={f.q} className="py-5">
            <dt className="font-display text-2xl text-ds-ink">{f.q}</dt>
            <dd className="mt-2 font-work leading-relaxed text-ds-ink/80">{f.a}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export const FinalCta = ({ shootMessage }: { shootMessage: string }) => (
  <section className="bg-ds-ivory px-5 py-20 text-center md:py-32" aria-labelledby="cta-h">
    <h2 id="cta-h" className="font-display text-5xl leading-none text-ds-ink md:text-7xl">{C.ctaTitle}</h2>
    <p className="mx-auto mt-5 max-w-md font-work text-ds-stone">{C.ctaBody}</p>
    <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
      <WhatsAppLink message={shootMessage} intent="production" placement="final-cta" variant="ink">{C.ctaShoot}</WhatsAppLink>
      <WhatsAppLink message={C.post} intent="post" placement="final-cta" variant="outline" className="text-ds-ink">{C.ctaPost}</WhatsAppLink>
      <WhatsAppLink message={C.general} intent="general" placement="final-cta" variant="text" className="text-ds-ink">{C.ctaGeneral}</WhatsAppLink>
    </div>
  </section>
);

export const Related = ({ paths }: { paths: string[] }) => {
  const pages = paths.map((p) => ALL_PAGES.find((l) => l.path === p)).filter(Boolean);
  if (!pages.length) return null;
  return (
    <nav aria-label={C.related} className="border-t border-ds-ink/10 bg-ds-ivory px-5 py-10 md:px-10">
      <ul className="mx-auto flex max-w-[1440px] flex-wrap gap-x-8 gap-y-3 font-work text-sm text-ds-ink">
        <li className={`${eyebrow} text-ds-forest`}>{C.related}</li>
        {pages.map((l) => (
          <li key={l!.path}><Link to={l!.path} className="underline decoration-ds-gold underline-offset-4">{l!.name}</Link></li>
        ))}
      </ul>
    </nav>
  );
};

/** Scrolls to #hash after navigation, e.g. the Portfolio link. */
export const useHashScroll = () => {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    el?.scrollIntoView({ block: 'start' });
  }, [hash, pathname]);
};
