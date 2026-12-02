import type { Landing } from '@/content/studio/landings';
import { t } from '@/content/studio/txt';
import WhatsAppLink from '../WhatsAppLink';
import { Img, Note, Plate, faqOf, textOf, usePhotoViewer } from './kit';

const GALLERY = ['ceremonies-08', 'bridal-02', 'celebrations-01', 'ceremonies-10', 'ceremonies-03', 'bridal-05'];

/** Alveena's Studio: its own quiet, warm identity. Blush ground, clay type, an arched portrait. */
const Alveena = ({ page }: { page: Landing }) => {
  const { open, node } = usePhotoViewer(page);
  const wa = t(page.wa);
  const text = textOf(page)[0];
  const faq = faqOf(page);

  return (
    <div className="bg-ds-blush text-ds-ink">
      <section className="px-5 pb-16 pt-28 text-center md:px-10 md:pb-24 md:pt-36">
        <p className="font-work text-[11px] uppercase tracking-[0.32em] text-ds-clay">A specialist team of Dignitas Studio</p>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-[60px] leading-[0.92] text-ds-clay md:text-[112px]">{t(page.h1)}</h1>
        <p className="mx-auto mt-6 max-w-md font-display text-2xl leading-snug">{t(page.sub)}</p>
        <div className="mx-auto mt-14 flex max-w-5xl items-end justify-center gap-3 md:gap-6">
          <div className="hidden aspect-[3/4] w-48 md:block"><Img id="alveena-detail" sizes="200px" /></div>
          <div className="aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-t-[999px]"><Img id="alveena" sizes="(min-width: 768px) 420px, 90vw" eager pos="50% 20%" /></div>
          <div className="hidden aspect-[3/4] w-48 md:mb-20 md:block"><Img id="ceremonies-04" sizes="200px" pos="50% 30%" /></div>
        </div>
        <WhatsAppLink message={wa} intent={page.intent} placement="hero" variant="ink" className="mt-12">Talk to Alveena’s team</WhatsAppLink>
        <Note className="mt-4 text-ds-clay/80" />
      </section>

      {/* How one event splits into two sides: the core idea of the team. */}
      <section className="bg-ds-paper px-5 py-20 md:px-10 md:py-28" aria-labelledby="sides">
        <div className="mx-auto max-w-5xl">
          <h2 id="sides" className="text-center font-display text-4xl md:text-5xl">One event. Two sides, planned on their own.</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-[1fr_1px_1fr] md:gap-14">
            <div>
              <p className="font-work text-[11px] uppercase tracking-[0.28em] text-ds-clay">Family side</p>
              <p className="mt-3 font-display text-3xl">Alveena’s team</p>
              <p className="mt-4 font-work leading-relaxed text-ds-stone">Women photograph the women’s side: getting ready, the dholki, the mehndi floor, the bride with her family.</p>
            </div>
            <div className="hidden bg-ds-gold md:block" aria-hidden="true" />
            <div>
              <p className="font-work text-[11px] uppercase tracking-[0.28em] text-ds-clay">Gents side</p>
              <p className="mt-3 font-display text-3xl">A separate crew, if needed</p>
              <p className="mt-4 font-work leading-relaxed text-ds-stone">Covered by its own crew, with its own equipment, so neither side waits for the other.</p>
            </div>
          </div>
          <p className="mx-auto mt-14 max-w-xl text-center font-work text-sm text-ds-stone">One conversation and one quotation. Tell us how access works at your venue and we plan around it.</p>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10 md:py-28" aria-label="Gallery">
        <div className="mx-auto max-w-6xl columns-2 gap-3 md:columns-3 [&>*]:mb-3">
          {GALLERY.map((id, i) => (
            <Plate key={id} id={id} open={open} sizes="(min-width: 768px) 32vw, 50vw" className={i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/5]'} pos="50% 30%" />
          ))}
        </div>
      </section>

      {text && (
        <section className="mx-auto max-w-2xl px-5 pb-20 md:pb-28">
          <h2 className="font-display text-3xl text-ds-clay md:text-4xl">{text.title}</h2>
          <div className="mt-6 space-y-4 font-work text-lg leading-relaxed">{text.body.map((b) => <p key={b}>{b}</p>)}</div>
          {faq.map((f) => (
            <details key={f.q} className="mt-2 border-b border-ds-clay/25 py-5 first-of-type:mt-10">
              <summary className="cursor-pointer font-display text-2xl">{f.q}</summary>
              <p className="mt-3 font-work leading-relaxed text-ds-stone">{f.a}</p>
            </details>
          ))}
        </section>
      )}

      <section className="bg-ds-clay px-5 py-20 text-center text-ds-ivory md:py-28">
        <h2 className="mx-auto max-w-2xl font-display text-5xl leading-none md:text-6xl">Tell us how your functions are arranged.</h2>
        <WhatsAppLink message={wa} intent={page.intent} placement="closing" className="mt-10">Message Alveena’s Studio</WhatsAppLink>
      </section>
      {node}
    </div>
  );
};

export default Alveena;
