import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { copy } from '@/i18n';

const T = copy({
  en: {
    line: 'Every accredited studio, searchable by city, ceremony and crew.',
    link: 'Open the directory',
  },
  ur: {
    line: 'ہر منظور شدہ سٹوڈیو، شہر، تقریب اور ٹیم کے حساب سے تلاش کریں۔',
    link: 'ڈائریکٹری کھولیں',
  },
});

/**
 * One quiet line into the directory. No counts, no fixed city list — the
 * directory itself does the filtering and never looks thin doing it.
 */
const DirectoryStrip: React.FC = () => (
  <section className="border-y border-sand bg-sand/40">
    <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-10 gap-y-3 px-6 py-8">
      <p className="font-newsreader text-xl leading-snug text-ink sm:text-2xl">
        {T.line}
      </p>
      <Link
        to="/talent"
        className="inline-flex items-center gap-1.5 text-sm text-bronze hover:underline"
      >
        {T.link} <ArrowRight className="h-4 w-4 rtl-flip" />
      </Link>
    </div>
  </section>
);

export default DirectoryStrip;
