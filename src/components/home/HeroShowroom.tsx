import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/** Beat 1 — one line, one action. Everything else lives further down. */
const HeroShowroom: React.FC = () => (
  <section className="relative min-h-[82vh] flex items-end">
    <img
      src="/lovable-uploads/bride-red-bridal-closeup.jpg"
      alt="Bride photographed by an accredited studio"
      className="absolute inset-0 h-full w-full object-cover object-[60%_20%]"
    />
    {/* Heavy ink foot so the type never sits on skin or jewellery */}
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/10" />
    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-ink/45 md:h-2/5" />

    <div className="relative w-full max-w-6xl mx-auto px-6 pb-14 pt-28">
      <p className="text-[10px] uppercase tracking-[0.35em] text-bronze">
        Accredited studios · Punjab
      </p>
      <h1 className="mt-3 font-newsreader text-[2.35rem] leading-[1.06] text-background sm:text-5xl lg:text-6xl max-w-3xl">
        Book a wedding studio the guild stands behind.
      </h1>
      <p className="mt-3 max-w-xl text-background/85">
        Tell us the date and the desk comes back with studios who are free.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link
          to="/match"
          className="inline-flex items-center gap-2 bg-bronze px-7 py-3.5 text-sm text-background hover:bg-background hover:text-ink transition-colors"
        >
          Brief the desk <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/talent"
          className="text-sm text-background/80 underline underline-offset-4 hover:text-background"
        >
          Or browse the directory
        </Link>
      </div>
    </div>
  </section>
);

export default HeroShowroom;
