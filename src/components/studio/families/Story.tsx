import { Link } from 'react-router-dom';
import type { Landing } from '@/content/studio/landings';
import { t } from '@/content/studio/txt';
import { cn } from '@/lib/utils';
import WhatsAppLink from '../WhatsAppLink';
import { CHROME as C } from '../chrome';
import { Img, Note, Plate, faqOf, textOf, usePhotoViewer } from './kit';

/** Each wedding day pairs one documentary frame with two portraits. */
const CHAPTERS = [
  { key: 'mehndi', title: 'Mayun and mehndi', line: 'Turmeric, dholki songs and the floor filling up. Mostly documentary; we stay out of the way.', doc: 'celebrations-02', portraits: ['bridal-02', 'ceremonies-04'] },
  { key: 'baraat', title: 'Baraat', line: 'The arrival is loud and fast. One crew moves with the groom, another waits at the stage.', doc: 'celebrations-03', portraits: ['couple-01', 'bridal-04'] },
  { key: 'nikah', title: 'Nikah and rukhsati', line: 'Quiet, close and short. We ask before we move, and keep to the edges of the room.', doc: 'ceremonies-07', portraits: ['ceremonies-10', 'ceremonies-05'] },
  { key: 'walima', title: 'Walima', line: 'Families, greetings and the portraits everyone asks for afterwards.', doc: 'celebrations-06', portraits: ['couple-03', 'ceremonies-08'] },
];

/** Wedding coverage as a cinematic event story: letterboxed hero, chapters by day. */
const Story = ({ page }: { page: Landing }) => {
  const { open, node } = usePhotoViewer(page);
  const wa = t(page.wa);
  const lead = CHAPTERS.find((c) => c.key === page.focus);
  const chapters = lead ? [lead, ...CHAPTERS.filter((c) => c !== lead)] : CHAPTERS;
  const text = textOf(page)[0];
  const faq = faqOf(page);

  return (
    <div className="bg-ds-ink text-ds-ivory">
      <section className="pt-16 md:pt-20">
        <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/9] lg:aspect-[2.39/1]">
          <Img id={page.hero} sizes="100vw" eager pos={page.heroPos ?? '50% 45%'} />
          <p className="absolute bottom-4 left-5 font-work text-[11px] uppercase tracking-[0.3em] text-ds-ivory/90 md:left-10">
            {lead ? `Chapter — ${lead.title}` : 'A wedding, told in days'}
          </p>
        </div>
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-12 md:grid-cols-12 md:px-10 md:py-16">
          <h1 className="font-display text-[48px] leading-[0.95] md:col-span-7 md:text-[80px] xl:text-[96px]">{t(page.h1)}</h1>
          <div className="flex flex-col justify-end gap-6 md:col-span-4 md:col-start-9">
            <p className="font-work text-lg leading-relaxed text-ds-ivory/80">{t(page.sub)} Tell us your functions and dates; we plan crew for each day.</p>
            <div className="flex flex-wrap items-center gap-5">
              <WhatsAppLink message={wa} intent={page.intent} placement="hero">Send us your dates</WhatsAppLink>
              <a href="#days" className="font-work text-sm underline decoration-ds-gold underline-offset-4">The days</a>
            </div>
          </div>
        </div>
      </section>

      <div id="days" className="scroll-mt-20">
        {chapters.map((c, i) => (
          <section key={c.key} className="border-t border-ds-ivory/10 py-16 md:py-24" aria-labelledby={`ch-${c.key}`}>
            <div className="mx-auto max-w-[1440px] px-5 md:px-10">
              <div className="grid gap-4 md:grid-cols-12">
                <p className="font-display text-6xl italic text-ds-gold md:col-span-2 md:text-7xl">{String(i + 1).padStart(2, '0')}</p>
                <div className="md:col-span-6">
                  <h2 id={`ch-${c.key}`} className="font-display text-4xl md:text-5xl">{c.title}</h2>
                  <p className="mt-4 max-w-lg font-work leading-relaxed text-ds-ivory/75">{c.line}</p>
                </div>
              </div>
              <div className={cn('mt-10 grid gap-1.5 md:grid-cols-12', i % 2 && 'md:[direction:rtl]')}>
                <figure className="md:col-span-8 [direction:ltr]">
                  <Plate id={c.doc} open={open} sizes="(min-width: 768px) 66vw, 100vw" className="aspect-[3/2]" />
                  <figcaption className="mt-2 font-work text-[11px] uppercase tracking-[0.24em] text-ds-ivory/60">Documentary</figcaption>
                </figure>
                <div className="grid grid-cols-2 gap-1.5 md:col-span-4 md:grid-cols-1 [direction:ltr]">
                  {c.portraits.map((p, k) => (
                    <figure key={p} className={cn(k === 1 && 'hidden md:block')}>
                      <Plate id={p} open={open} sizes="(min-width: 768px) 33vw, 50vw" className="aspect-[4/5] md:aspect-[16/10]" pos="50% 25%" />
                      {k === 0 && <figcaption className="mt-2 font-work text-[11px] uppercase tracking-[0.24em] text-ds-ivory/60">Portrait</figcaption>}
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {text && (
        <section className="bg-ds-paper px-5 py-20 text-ds-ink md:px-10 md:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-12">
            <h2 className="font-display text-4xl leading-tight md:col-span-4 md:text-5xl">{text.title}</h2>
            <div className="space-y-5 font-work text-lg leading-relaxed text-ds-ink/85 md:col-span-6 md:col-start-6">
              {text.body.map((b) => <p key={b}>{b}</p>)}
              <p className="border-l-2 border-ds-gold pl-5 text-base">
                Family side women-only? <Link to="/alveenas-studio" className="underline decoration-ds-gold underline-offset-4">Alveena’s Studio</Link>, our female-led team, covers it within the same booking.
              </p>
            </div>
          </div>
        </section>
      )}

      {faq.length > 0 && (
        <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 md:grid-cols-12 md:px-10">
          <h2 className="font-display text-3xl md:col-span-4">{C.faq}</h2>
          <dl className="divide-y divide-ds-ivory/15 md:col-span-7 md:col-start-6">
            {faq.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-display text-2xl">{f.q}</dt>
                <dd className="mt-2 font-work leading-relaxed text-ds-ivory/75">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="relative overflow-hidden">
        <div className="aspect-[4/5] sm:aspect-[21/9]"><Img id="celebrations-10" sizes="100vw" /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-ds-ink via-ds-ink/40 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-10 md:px-10 md:pb-16">
          <h2 className="font-display text-5xl leading-none md:text-7xl">How many days is yours?</h2>
          <WhatsAppLink message={wa} intent={page.intent} placement="closing" className="mt-8">Tell us on WhatsApp</WhatsAppLink>
        </div>
      </section>
      <Note className="mx-auto max-w-[1440px] px-5 py-6 text-ds-ivory/60 md:px-10" />
      {node}
    </div>
  );
};

export default Story;
