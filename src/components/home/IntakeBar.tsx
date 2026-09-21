import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppHref } from '@/lib/whatsapp';

/** Closing beat — one line, one brief, one WhatsApp. No second form. */
const IntakeBar: React.FC = () => (
  <section className="bg-ink">
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="max-w-3xl font-newsreader text-3xl leading-tight text-background md:text-5xl">
        Send us the date. We&rsquo;ll come back with studios who are free.
      </h2>
      <p className="mt-4 max-w-xl text-background/70">
        No charge for the search, and no obligation to book.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link
          to="/match"
          className="inline-flex items-center gap-2 bg-bronze px-7 py-3.5 text-sm text-background hover:bg-background hover:text-ink transition-colors"
        >
          Brief the desk <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href={buildWhatsAppHref("Hello — I'd like to brief the desk about my wedding.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-background/80 hover:text-background"
        >
          <MessageCircle className="h-4 w-4" /> Or message us on WhatsApp
        </a>
      </div>
    </div>
  </section>
);

export default IntakeBar;
