import React from 'react';
import { Link } from 'react-router-dom';
import { Aperture, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppHref,
  WHATSAPP_DISPLAY,
  CHROME_WHATSAPP_PREFILLS,
} from '@/lib/whatsapp';

const NETWORK_LINKS = [
  { to: '/talent', label: 'Find a studio' },
  { to: '/match', label: 'Brief the desk' },
  { to: '/pricing', label: 'Prices' },
  { to: '/trust', label: 'What we cover' },
  { to: '/join-guild', label: 'For studios' },
];

const POLICY_LINKS = [
  { to: '/terms', label: 'Client terms' },
  { to: '/vendor-terms', label: 'Studio terms' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/about', label: 'About us' },
];

const Column: React.FC<{ title: string; links: { to: string; label: string }[] }> = ({
  title,
  links,
}) => (
  <div>
    <h2 className="font-newsreader text-lg text-ink-foreground">{title}</h2>
    <ul className="mt-4 space-y-2.5">
      {links.map((l) => (
        <li key={l.to}>
          <Link to={l.to} className="text-sm hover:text-ink-foreground">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const SiteFooter: React.FC = () => (
  <footer aria-label="Site" className="bg-ink text-ink-foreground/90">
    <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-3">
      <div>
        <Link to="/" className="inline-flex items-center gap-2 text-ink-foreground">
          <Aperture className="h-5 w-5 text-bronze-on-ink" aria-hidden="true" />
          <span className="font-newsreader text-lg">Photo Studio Network</span>
        </Link>
        <p className="mt-4 text-sm leading-relaxed">
          Accredited wedding studios across Pakistan, booked through one desk that
          holds the deposit until the work is delivered.
        </p>
        <a
          href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.FOOTER_CONCIERGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 border border-ink-foreground/40 px-4 py-2.5 text-sm text-ink-foreground hover:border-bronze-on-ink"
        >
          <MessageCircle className="h-4 w-4 text-bronze-on-ink" aria-hidden="true" />
          {WHATSAPP_DISPLAY}
        </a>
      </div>

      <Column title="The network" links={NETWORK_LINKS} />

      <Column title="Policies" links={POLICY_LINKS} />
    </div>

    <div className="border-t border-ink-foreground/20">
      <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col gap-2 text-center text-sm text-ink-foreground/90 md:flex-row md:justify-between md:text-left">
        <p>© {new Date().getFullYear()} Photo Studio Network · photo-studio.online</p>
        <p>Deposits held by the desk and released on delivery.</p>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
