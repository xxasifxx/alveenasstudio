import React from 'react';
import { Link } from 'react-router-dom';
import { Aperture, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  buildWhatsAppHref,
  WHATSAPP_DISPLAY,
  CHROME_WHATSAPP_PREFILLS,
} from '@/lib/whatsapp';
import {
  SLA_RESPONSE_WINDOW_HOURS,
  DEPOSIT_TARGET_FLOOR_PERCENT,
  DEPOSIT_TARGET_CEILING_PERCENT,
} from '@/config/deskConfig';

/* §3.2 Column 2 — Creative Showcase & Intake */
const COLLECTIVE_LINKS = [
  { to: '/talent', label: 'Accredited Studios & Leads' },
  { to: '/work', label: 'The Visual Archive' },
  { to: '/match', label: 'The Production Desk Brief' },
  { to: '/join-guild', label: 'Join the Guild (Studios & Crew)' },
  { to: '/trust#proof', label: 'Client Experiences & Proof' },
];

/* §3.3 Column 3 — Safeguards, Escrow & Policies */
const PROTECTION_LINKS = [
  { to: '/trust', label: 'The Completion Guarantee' },
  { to: '/cancellation', label: 'Cancellation & Fair Refund Ladder' },
  { to: '/about', label: 'The Collective & Governance' },
  { to: '/privacy', label: 'Purdah & Modesty Charter (G7/R-11)' },
  { to: '/trust#vault', label: 'Anti-Hostage Raw Media Vault' },
  { to: '/join-guild#equipment', label: 'Equipment Syndicate Standards' },
];

/* §3.4 Column 4 — Regional Production Circuits */
const CIRCUITS = [
  { to: '/lahore-wedding-photographer', label: 'Lahore District' },
  { to: '/islamabad-wedding-photographer', label: 'Twin Cities (Islamabad/Rawalpindi)' },
  { to: '/talent?city=Sialkot', label: 'Sialkot Founding Hub' },
  { to: '/talent?city=Gujranwala', label: 'Gujranwala Circuit' },
];

const SiteFooter: React.FC = () => (
  <footer className="bg-stone-950 text-stone-400">
    <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
      {/* Col 1 — Institutional Identity & Trade Governance (§3.1) */}
      <div>
        <Link to="/" className="inline-flex items-center gap-2 text-stone-100">
          <Aperture className="h-5 w-5 text-yellow-600" aria-hidden="true" />
          <span className="font-playfair text-lg">
            Photo Studio <span className="text-yellow-600">Network</span>
          </span>
        </Link>
        <p className="mt-4 text-sm leading-relaxed">
          Pakistan&rsquo;s accredited wedding photography collective and production guarantor. All
          dates secured with guaranteed lead calendar locks, centralized anti-hostage data custody,
          and milestone escrow.
        </p>
        <p className="mt-3 text-sm leading-relaxed">
          Founded in collaboration with the Women&rsquo;s Wing of the All Sialkot Movie &amp;
          Photographer Association to champion modesty, set adab, and female media leadership.
        </p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-800 bg-emerald-950/60 px-3 py-1 text-xs font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          Active Desk SLA: {SLA_RESPONSE_WINDOW_HOURS}-Hour Reply
        </p>
      </div>

      {/* Col 2 — Creative Showcase & Intake (§3.2) */}
      <div>
        <h4 className="font-playfair text-base font-semibold text-stone-100">The Collective</h4>
        <ul className="mt-4 space-y-2.5">
          {COLLECTIVE_LINKS.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="text-sm hover:text-yellow-500">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Col 3 — Safeguards, Escrow & Policies (§3.3) */}
      <div>
        <h4 className="font-playfair text-base font-semibold text-stone-100">
          Standards &amp; Protection
        </h4>
        <ul className="mt-4 space-y-2.5">
          {PROTECTION_LINKS.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="text-sm hover:text-yellow-500">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Col 4 — Regional Circuits & Direct Concierge (§3.4) */}
      <div>
        <h4 className="font-playfair text-base font-semibold text-stone-100">
          Regional Production Desks
        </h4>
        <ul className="mt-4 space-y-2.5">
          {CIRCUITS.map((c) => (
            <li key={c.label}>
              <Link to={c.to} className="text-sm hover:text-yellow-500">
                {c.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-xl border border-stone-800 bg-stone-900/60 p-4">
          <h5 className="text-sm font-semibold text-stone-100">Human Booking Desk</h5>
          <p className="mt-2 text-sm leading-relaxed">
            Available 7 days a week for brief consultations, privacy NDAs, and date verification.
          </p>
          <a
            href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.FOOTER_CONCIERGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-yellow-700/60 bg-yellow-900/20 px-4 py-2 text-sm font-medium text-yellow-400 hover:bg-yellow-900/40"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Message Desk: {WHATSAPP_DISPLAY} →
          </a>
        </div>
      </div>
    </div>

    {/* Legal strip — escrow formula & custody pin (§3.5) */}
    <div className="border-t border-stone-800">
      <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col items-center gap-2 text-center md:flex-row md:justify-between md:text-left">
        <p className="text-xs text-stone-500">
          © {new Date().getFullYear()} Photo Studio Network · photo-studio.online
        </p>
        <p className="inline-flex items-center gap-1.5 text-xs text-stone-500">
          <ShieldCheck className="h-3.5 w-3.5 text-yellow-600 shrink-0" aria-hidden="true" />
          Client Escrow Standard: {DEPOSIT_TARGET_FLOOR_PERCENT}% Date Lock on Estimate ·{' '}
          {DEPOSIT_TARGET_CEILING_PERCENT}% Prep Lock at T-14 · Settled at Wrap
        </p>
        <p className="text-xs text-stone-500">
          Raw cards ingested to central vault within 24–48h of wrap.
        </p>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
