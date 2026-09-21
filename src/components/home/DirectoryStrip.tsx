import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * One quiet line into the directory. No counts, no fixed city list — the
 * directory itself does the filtering and never looks thin doing it.
 */
const DirectoryStrip: React.FC = () => (
  <section className="border-y border-sand bg-sand/40">
    <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-10 gap-y-3 px-6 py-8">
      <p className="font-newsreader text-xl leading-snug text-ink sm:text-2xl">
        Every accredited studio, searchable by city, ceremony and crew.
      </p>
      <Link
        to="/talent"
        className="inline-flex items-center gap-1.5 text-sm text-bronze hover:underline"
      >
        Open the directory <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </section>
);

export default DirectoryStrip;
