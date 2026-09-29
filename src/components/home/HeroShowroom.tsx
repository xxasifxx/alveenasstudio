import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { copy } from '@/i18n';

const T = copy({
  en: {
    alt: 'Bride photographed by an accredited studio',
    eyebrow: 'Accredited studios',
    h1: 'Book a wedding studio the network stands behind.',
    cta: 'Brief the desk',
    browse: 'Or browse the directory',
  },
  ur: {
    alt: 'منظور شدہ سٹوڈیو کی کھینچی ہوئی دلہن کی تصویر',
    eyebrow: 'منظور شدہ سٹوڈیو',
    h1: 'ایسا ویڈنگ سٹوڈیو بک کریں جس کی ذمہ داری نیٹ ورک لیتا ہے۔',
    cta: 'اپنی تاریخ بتائیں',
    browse: 'یا ڈائریکٹری دیکھیں',
  },
});

/** Beat 1 — one line, one action. Everything else lives further down. */
const HeroShowroom: React.FC = () => (
  <section className="relative min-h-[72vh] md:min-h-[80vh] flex items-end">
    <img
      src="/generated/mahtaab-studio-bride-portrait.jpg"
      alt={T.alt}
      className="absolute inset-0 h-full w-full object-cover object-[60%_20%]"
    />
    {/* Heavy ink foot so the type never sits on skin or jewellery */}
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/10" />
    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-ink/45 md:h-2/5" />

    <div className="relative w-full max-w-6xl mx-auto px-6 pb-10 pt-24 md:pb-14">
      <p className="text-sm uppercase tracking-[0.12em] text-bronze">
        {T.eyebrow}
      </p>

      <h1 className="mt-2 max-w-2xl font-newsreader text-[1.85rem] leading-[1.08] text-background sm:text-4xl lg:text-6xl">
        {T.h1}
      </h1>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link
          to="/match"
          className="inline-flex items-center gap-2 bg-bronze px-7 py-3.5 text-sm text-background hover:bg-background hover:text-ink transition-colors"
        >
          {T.cta} <ArrowRight className="h-4 w-4 rtl-flip" />
        </Link>
        <Link
          to="/talent"
          className="text-sm text-background/80 underline underline-offset-4 hover:text-background"
        >
          {T.browse}
        </Link>
      </div>
    </div>
  </section>
);

export default HeroShowroom;
