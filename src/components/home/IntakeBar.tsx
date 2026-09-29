import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { copy } from '@/i18n';

const T = copy({
  en: {
    h2: 'Send us the date. We\u2019ll come back with studios who are free.',
    sub: 'No charge for the search, and no obligation to book.',
    cta: 'Brief the desk',
    wa: 'Or message us on WhatsApp',
  },
  ur: {
    h2: 'ہمیں تاریخ بتائیں، ہم آپ کو ان سٹوڈیوز کے نام بتائیں گے جو اس دن فارغ ہیں۔',
    sub: 'تلاش کا کوئی چارج نہیں، اور بک کرنا ضروری نہیں۔',
    cta: 'اپنی تاریخ بتائیں',
    wa: 'یا واٹس ایپ پر میسج کریں',
  },
});

/** Closing beat — one line, one brief, one WhatsApp. No second form. */
const IntakeBar: React.FC = () => (
  <section className="bg-ink">
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="max-w-3xl font-newsreader text-3xl leading-tight text-background md:text-5xl">
        {T.h2}
      </h2>
      <p className="mt-4 max-w-xl text-background/90">
        {T.sub}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link
          to="/match"
          className="inline-flex items-center gap-2 bg-bronze px-7 py-3.5 text-sm text-background hover:bg-background hover:text-ink transition-colors"
        >
          {T.cta} <ArrowRight className="h-4 w-4 rtl-flip" />
        </Link>
        <a
          href={buildWhatsAppHref("Hello — I'd like to brief the desk about my wedding.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-background/80 hover:text-background"
        >
          <MessageCircle className="h-4 w-4" /> {T.wa}
        </a>
      </div>
    </div>
  </section>
);

export default IntakeBar;
