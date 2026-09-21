import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { NETWORK_CITIES, featuredStudios } from '@/data/suppliers';
import { buildWhatsAppHref } from '@/lib/whatsapp';

const EVENT_TYPES = [
  'Full wedding',
  'Mehndi',
  'Baraat',
  'Walima',
  'Nikah',
  'Engagement',
  'Family portraits',
  'Something else',
];

/** Two doors out of the homepage: the directory, or a WhatsApp brief. */
const IntakeBar: React.FC = () => {
  const studios = featuredStudios();
  const [city, setCity] = useState('');
  const [eventType, setEventType] = useState('');
  const [studio, setStudio] = useState('');

  const message = [
    "Hello — I'd like to brief the desk.",
    city && `City: ${city}`,
    eventType && `Event: ${eventType}`,
    studio && `Studio of interest: ${studio}`,
  ]
    .filter(Boolean)
    .join('\n');

  const field =
    'h-12 w-full border border-sand bg-background px-3 text-sm text-ink focus:border-primary focus:outline-none';

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
        Start here
      </p>
      <h2 className="mt-3 font-newsreader text-3xl md:text-5xl text-ink max-w-2xl">
        Search the studios, or send the desk a line.
      </h2>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div className="border-t border-sand pt-6">
          <h3 className="font-newsreader text-2xl text-ink">Browse the directory</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Filter accredited studios by city, craft and women-only crew.
          </p>
          <Link
            to="/talent"
            className="mt-5 inline-flex items-center gap-2 border border-ink px-6 py-3 text-sm text-ink hover:bg-ink hover:text-background transition-colors"
          >
            Open the directory <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="border-t border-sand pt-6">
          <h3 className="font-newsreader text-2xl text-ink">Send a brief</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Three answers and the desk replies on WhatsApp.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <select
              aria-label="City"
              className={field}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              <option value="">City</option>
              {NETWORK_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              aria-label="Event type"
              className={field}
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
            >
              <option value="">Event</option>
              {EVENT_TYPES.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
            <select
              aria-label="Studio"
              className={field}
              value={studio}
              onChange={(e) => setStudio(e.target.value)}
            >
              <option value="">Studio (optional)</option>
              {studios.map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <a
            href={buildWhatsAppHref(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm"
          >
            <MessageCircle className="h-4 w-4" /> Send on WhatsApp
          </a>
          <p className="mt-3 text-xs text-muted-foreground">
            Prefer a full brief?{' '}
            <Link to="/match" className="text-primary hover:underline">
              Brief the desk here
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

export default IntakeBar;
