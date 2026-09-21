import React from 'react';
import { Link } from 'react-router-dom';
import { Aperture, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppHref,
  WHATSAPP_DISPLAY,
  CHROME_WHATSAPP_PREFILLS,
} from '@/lib/whatsapp';

const NETWORK_LINKS = [
  { to: '/talent', label: 'Accredited studios' },
  { to: '/work', label: 'Visual archive' },
  { to: '/match', label: 'Brief the desk' },
  { to: '/pricing', label: 'Pricing guide' },
  { to: '/join-guild', label: 'Join the guild' },
];

const POLICY_LINKS = [
  { to: '/trust', label: 'Completion guarantee & escrow' },
  { to: '/cancellation', label: 'Cancellation & refunds' },
  { to: '/privacy', label: 'Privacy & modesty charter' },
  { to: '/about', label: 'The collective' },
];

const CIRCUITS = [
  { to: '/lahore-wedding-photographer', label: 'Lahore' },
  { to: '/islamabad-wedding-photographer', label: 'Islamabad' },
  { to: '/rawalpindi-wedding-photographer', label: 'Rawalpindi' },
  { to: '/sialkot-wedding-photographer', label: 'Sialkot' },
];

const Column: React.FC<{ title: string; links: { to: string; label: string }[] }> = ({
  title,
  links,
}) => (
  <div>
    <h4 className="font-newsreader text-lg text-stone-100">{title}</h4>
    <ul className="mt-4 space-y-2.5">
      {links.map((l) => (
        <li key={l.to}>
          <Link to={l.to} className="text-sm hover:text-stone-100">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const SiteFooter: React.FC = () => (
  <footer className="bg-ink text-stone-400">
    <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-3">
      <div>
        <Link to="/" className="inline-flex items-center gap-2 text-stone-100">
          <Aperture className="h-5 w-5 text-primary" aria-hidden="true" />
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
          className="mt-5 inline-flex items-center gap-2 border border-stone-700 px-4 py-2.5 text-sm text-stone-200 hover:border-primary"
        >
          <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
          {WHATSAPP_DISPLAY}
        </a>
      </div>

      <Column title="The network" links={NETWORK_LINKS} />

      <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-1">
        <Column title="Standards" links={POLICY_LINKS} />
        <Column title="Cities" links={CIRCUITS} />
      </div>
    </div>

    <div className="border-t border-stone-800">
      <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col gap-2 text-center text-xs text-stone-500 md:flex-row md:justify-between md:text-left">
        <p>© {new Date().getFullYear()} Photo Studio Network · photo-studio.online</p>
        <p>Deposits held by the desk and released on delivery.</p>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
