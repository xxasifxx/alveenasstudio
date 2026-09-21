import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { NETWORK_CITIES } from '@/data/suppliers';
import { buildWhatsAppHref, CHROME_WHATSAPP_PREFILLS } from '@/lib/whatsapp';

/** Beat 1 — full-bleed entry to the showroom. */
const HeroShowroom: React.FC = () => {
  const navigate = useNavigate();
  const [city, setCity] = useState('');

  return (
    <section className="relative min-h-[92vh] flex items-end">
      <img
        src="/lovable-uploads/bride-red-bridal-closeup.jpg"
        alt="Bride in a handcrafted red lehenga, photographed by an accredited studio"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/45 to-ink/10" />

      <div className="relative w-full max-w-6xl mx-auto px-6 pb-16 pt-36">
        <p className="text-[11px] uppercase tracking-[0.35em] text-background/70">
          Photo Studio Network · Accredited Studios
        </p>
        <h1 className="mt-5 font-newsreader text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-background max-w-4xl">
          Pakistan&rsquo;s independent wedding studios. Backed by central
          production guarantees.
        </h1>
        <p className="mt-5 text-lg text-background/80 max-w-2xl">
          Find accredited studios, inspect their signature print albums, and book
          dates through the desk.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/match"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 text-sm"
          >
            Brief the desk <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#studios"
            className="inline-flex items-center gap-2 border border-background/50 px-7 py-3.5 text-sm text-background hover:border-background"
          >
            Explore featured studios ↓
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <select
            aria-label="Find studios by city"
            value={city}
            onChange={(e) => {
              const v = e.target.value;
              setCity(v);
              if (v) navigate(`/talent?city=${encodeURIComponent(v)}`);
            }}
            className="h-11 border border-background/40 bg-ink/40 px-3 text-sm text-background focus:border-background focus:outline-none"
          >
            <option value="">Studios in your area…</option>
            {NETWORK_CITIES.map((c) => (
              <option key={c} value={c} className="text-ink">
                {c}
              </option>
            ))}
          </select>
          <a
            href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.NAVBAR_MOBILE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-background/80 hover:text-background"
          >
            <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroShowroom;
