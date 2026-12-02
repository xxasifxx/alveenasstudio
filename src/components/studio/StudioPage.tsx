import SEO from '@/components/SEO';
import { photoSrc, photoSrcSet } from '@/content/studio/photos';
import { t } from '@/content/studio/txt';
import type { Landing } from '@/content/studio/landings';
import { SITE_ORIGIN } from '@/lib/studio/contact';
import WhatsAppLink from './WhatsAppLink';
import StudioFooter from './StudioFooter';
import { CHROME as C } from './chrome';
import Editorial from './families/Editorial';
import Story from './families/Story';
import Alveena from './families/Alveena';
import Showcase from './families/Showcase';
import Transform from './families/Transform';
import { AlveenaBand, Collections, CommercialBand, Faq, FinalCta, PostBand, Related, TextBlock, useHashScroll } from './Sections';

const StudioPage = ({ page }: { page: Landing }) => {
  useHashScroll();
  const wa = t(page.wa);
  const faq = page.sections.find((s) => s.kind === 'faq');
  const jsonLd = [
    page.path === '/'
      ? { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Dignitas Studio', url: `${SITE_ORIGIN}/`, image: `${SITE_ORIGIN}/og-image.jpg` }
      : { '@context': 'https://schema.org', '@type': 'Service', name: page.name, provider: { '@type': 'ProfessionalService', name: 'Dignitas Studio', url: `${SITE_ORIGIN}/` } },
    ...(faq && faq.kind === 'faq'
      ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
      : []),
  ];

  return (
    <div className="bg-ds-ivory">
      <SEO
        title={page.title}
        description={page.description}
        canonical={page.path}
        noindex={!page.index}
        ogImage={`${SITE_ORIGIN}${photoSrc(page.hero, 1920)}`}
        jsonLd={jsonLd}
        breadcrumbs={page.path === '/' ? undefined : [{ name: 'Dignitas Studio', path: '/' }, { name: page.name, path: page.path }]}
      />
      {page.layout === 'editorial' && <Editorial page={page} />}
      {page.layout === 'story' && <Story page={page} />}
      {page.layout === 'alveena' && <Alveena page={page} />}
      {page.layout === 'showcase' && <Showcase page={page} />}
      {page.layout === 'transform' && <Transform page={page} />}
      {page.layout === 'showroom' && (<>
      <section className="relative flex min-h-[560px] items-end overflow-hidden bg-ds-ink text-ds-ivory md:h-[64vh] md:min-h-[600px]">
        <img
          src={photoSrc(page.hero, 960)}
          srcSet={photoSrcSet(page.hero, true)}
          sizes="100vw"
          alt={page.heroAlt}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: page.heroPos ?? '50% 35%' }}
        />
        {/* Reads the headline without dimming the photograph: a left and bottom fade only. */}
        <div className="absolute inset-0 bg-gradient-to-t from-ds-ink/80 via-ds-ink/10 to-transparent md:bg-gradient-to-r md:from-ds-ink/75 md:via-ds-ink/20 md:to-transparent rtl:md:bg-gradient-to-l" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-14 pt-28 md:px-10 md:pb-20">
          <h1 className="max-w-[15ch] font-display text-[44px] font-normal leading-[0.98] md:text-[76px] xl:text-[86px]">{t(page.h1)}</h1>
          <p className="mt-5 max-w-md font-work text-base text-ds-ivory/85 md:text-lg">{t(page.sub)}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppLink message={wa} intent={page.intent} placement="hero">{C.whatsapp}</WhatsAppLink>
            {page.sections.some((s) => s.kind === 'collections') && (
              <a href="#collections" className="inline-flex min-h-11 items-center border border-ds-ivory/60 px-5 py-3 font-work text-sm hover:border-ds-gold hover:text-ds-gold">
                {C.viewCollections}
              </a>
            )}
          </div>
        </div>
      </section>
      {page.sections.map((s, i) => {
        switch (s.kind) {
          case 'collections': return <Collections key={i} ids={s.ids} heading={s.heading} page={page.path} waBase={wa} />;
          case 'alveena': return <AlveenaBand key={i} />;
          case 'commercial': return <CommercialBand key={i} />;
          case 'post': return <PostBand key={i} />;
          case 'text': return <TextBlock key={i} title={s.title} body={s.body} />;
          case 'faq': return <Faq key={i} items={s.items} />;
          case 'cta': return <FinalCta key={i} shootMessage={wa} />;
        }
      })}
      </>)}
      {page.related && <Related paths={page.related} />}
      <StudioFooter />
    </div>
  );
};

export default StudioPage;
