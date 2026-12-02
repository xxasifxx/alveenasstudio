import { useState } from 'react';
import type { Landing } from '@/content/studio/landings';
import { t } from '@/content/studio/txt';
import { cn } from '@/lib/utils';
import WhatsAppLink from '../WhatsAppLink';
import { CHROME as C } from '../chrome';
import { Img, faqOf, textOf } from './kit';

/** Illustrative grades applied in the browser to a generated frame. Not client work. */
const GRADES = [
  ['As shot', 'brightness-110 contrast-75 saturate-50'],
  ['Warm', 'sepia-[.25] saturate-125'],
  ['Neutral', ''],
  ['Film', 'contrast-125 saturate-75 hue-rotate-[-8deg]'],
] as const;
const FRAMES = ['couple-06', 'celebrations-03', 'ceremonies-07', 'couple-01', 'celebrations-04', 'bridal-05'];
const SERVICES = [
  ['retouching', 'Retouching', 'Skin, fabric and jewellery cleaned up, kept true to the person.'],
  ['wedding', 'Film editing', 'Hours of footage cut to a highlight film and a full-length edit.'],
  ['video', 'Colour grading', 'One consistent look across cameras, halls and lighting.'],
  ['existing', 'Your existing content', 'Shot by someone else? Send it. We say honestly what can be done.'],
];

/** Drag or use arrow keys to compare. The "before" is a simulated flat file. */
const Compare = ({ id, pos }: { id: string; pos?: string }) => {
  const [v, setV] = useState(50);
  return (
    <figure>
      <div className="relative aspect-[4/5] select-none overflow-hidden md:aspect-[3/4]">
        <Img id={id} sizes="(min-width: 1024px) 45vw, 100vw" eager pos={pos} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
          <Img id={id} sizes="(min-width: 1024px) 45vw, 100vw" pos={pos} alt="" className="brightness-110 contrast-75 saturate-50" />
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-px bg-ds-gold" style={{ left: `${v}%` }} aria-hidden="true" />
        <span className="absolute left-3 top-3 bg-ds-graphite/80 px-2 py-1 font-work text-[10px] uppercase tracking-[0.2em] text-ds-ivory">{C.postBefore}</span>
        <span className="absolute right-3 top-3 bg-ds-graphite/80 px-2 py-1 font-work text-[10px] uppercase tracking-[0.2em] text-ds-ivory">{C.postAfter}</span>
        <input
          type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))}
          aria-label="Compare ungraded and graded"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-3 font-work text-xs text-ds-ivory/60">Drag to compare. {C.postNote}</figcaption>
    </figure>
  );
};

/** Post-production: the transformation of existing material leads, not a shoot. */
const Transform = ({ page }: { page: Landing }) => {
  const wa = t(page.wa);
  const text = textOf(page)[0];
  const faq = faqOf(page);
  const film = page.focus === 'wedding';
  const grade = page.focus === 'video';

  const Grades = (
    <section className="border-t border-ds-ivory/10 px-5 py-16 md:px-10 md:py-24" aria-labelledby="grades">
      <div className="mx-auto max-w-[1440px]">
        <h2 id="grades" className="font-display text-4xl md:text-5xl">One frame, four grades.</h2>
        <div className="mt-10 grid grid-cols-2 gap-1.5 md:grid-cols-4">
          {GRADES.map(([name, cls]) => (
            <figure key={name}>
              <div className="aspect-[4/3] overflow-hidden"><Img id="celebrations-04" sizes="(min-width: 768px) 25vw, 50vw" alt="" className={cls} /></div>
              <figcaption className="mt-2 font-work text-[11px] uppercase tracking-[0.22em] text-ds-ivory/70">{name}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 font-work text-xs text-ds-ivory/60">{C.postNote}</p>
      </div>
    </section>
  );

  const Timeline = (
    <section className="border-t border-ds-ivory/10 px-5 py-16 md:px-10 md:py-24" aria-labelledby="cut">
      <div className="mx-auto max-w-[1440px]">
        <h2 id="cut" className="font-display text-4xl md:text-5xl">From six hours to six minutes.</h2>
        <ol className="mt-10 flex gap-1 overflow-x-auto pb-2 [scrollbar-width:thin]">
          {FRAMES.map((id, i) => (
            <li key={id} className="w-56 shrink-0 md:w-auto md:flex-1">
              <div className="aspect-video overflow-hidden"><Img id={id} sizes="240px" /></div>
              <p className="mt-2 font-work text-[11px] tabular-nums text-ds-ivory/60">{`0${i}:${String((i * 23) % 60).padStart(2, '0')}:00`}</p>
            </li>
          ))}
        </ol>
        <div className="mt-2 h-1 bg-ds-ivory/10"><div className="h-full w-2/3 bg-ds-gold" /></div>
        <p className="mt-4 font-work text-xs text-ds-ivory/60">Illustrative timeline built from generated stills.</p>
      </div>
    </section>
  );

  return (
    <div className="bg-ds-graphite text-ds-ivory">
      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-16 pt-24 md:px-10 lg:grid-cols-12 lg:pt-28">
        <div className="lg:col-span-6">
          <p className="font-work text-[11px] uppercase tracking-[0.32em] text-ds-gold">Post-production · for footage you already have</p>
          <h1 className="mt-6 font-display text-[52px] leading-[0.95] md:text-[84px]">{t(page.h1)}</h1>
          <p className="mt-6 max-w-md font-work text-lg leading-relaxed text-ds-ivory/75">{t(page.sub)}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <WhatsAppLink message={wa} intent="post" placement="hero">Send us your footage</WhatsAppLink>
            <WhatsAppLink message={C.general} intent="general" placement="hero" variant="text">Ask a question first</WhatsAppLink>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <Compare id={page.focus === 'photo' ? 'bridal-04' : 'bridal-07'} pos="50% 25%" />
        </div>
      </section>

      {film ? Timeline : Grades}

      <section className="border-t border-ds-ivory/10 px-5 py-16 md:px-10 md:py-24">
        <ul className="mx-auto max-w-[1440px]">
          {SERVICES.map(([k, name, line]) => (
            <li key={k} className={cn('grid gap-2 border-b border-ds-ivory/10 py-6 md:grid-cols-12 md:items-baseline', page.focus === k && 'text-ds-gold')}>
              <span className="font-display text-4xl md:col-span-6 md:text-6xl">{name}</span>
              <span className="font-work text-ds-ivory/70 md:col-span-5 md:col-start-8">{line}</span>
            </li>
          ))}
        </ul>
      </section>

      {!film && !grade ? null : film ? Grades : Timeline}

      <section className="bg-ds-paper px-5 py-20 text-ds-ink md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="font-display text-4xl md:text-5xl">{text?.title ?? 'Bring what you have'}</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              ['Message us first', 'Say what you have and roughly how much. Nothing is uploaded yet.'],
              ['Agree how files travel', 'We suggest the safest way to share large files before anything is sent.'],
              ['Receive the edit', 'You get a private quotation, then the finished files.'],
            ].map(([h, b], i) => (
              <li key={h} className="border-t border-ds-ink/20 pt-5">
                <span className="font-work text-sm tabular-nums text-ds-stone">0{i + 1}</span>
                <p className="mt-2 font-display text-2xl">{h}</p>
                <p className="mt-2 font-work leading-relaxed text-ds-stone">{b}</p>
              </li>
            ))}
          </ol>
          {faq.length > 0 && (
            <dl className="mt-16 max-w-3xl divide-y divide-ds-ink/15 border-y border-ds-ink/15">
              {faq.map((f) => (
                <div key={f.q} className="py-5">
                  <dt className="font-display text-2xl">{f.q}</dt>
                  <dd className="mt-2 font-work leading-relaxed text-ds-ink/80">{f.a}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className="px-5 py-20 text-center md:py-28">
        <h2 className="font-display text-5xl leading-none md:text-7xl">Footage on a hard drive somewhere?</h2>
        <WhatsAppLink message={wa} intent="post" placement="closing" className="mt-10">Tell us what’s on it</WhatsAppLink>
      </section>
    </div>
  );
};

export default Transform;
