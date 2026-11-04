import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppHref,
  WHATSAPP_DISPLAY,
  CHROME_WHATSAPP_PREFILLS,
} from '@/lib/whatsapp';
import { copy } from '@/i18n';
import BrandLockup from '@/components/BrandLockup';
import { DIGNITAS_EVENTS_URL } from '@/lib/consortium';

const T = copy({
  en: {
    network: [
      { to: '/talent', label: 'Find a studio' },
      { to: '/match', label: 'Brief the desk' },
      { to: '/pricing', label: 'Prices' },
      { to: '/trust', label: 'What we cover' },
      { to: '/join-guild', label: 'Join the network' },
    ],
    policies: [
      { to: '/terms', label: 'Client terms' },
      { to: '/vendor-terms', label: 'Studio terms' },
      { to: '/privacy', label: 'Privacy' },
    ],
    networkTitle: 'The network',
    policiesTitle: 'Policies',
    blurb:
      'Accredited wedding studios across Pakistan, booked through one desk that holds the deposit until the work is delivered.',
    foot: 'Deposits held by the desk and released on delivery.',
    bridgeLine:
      'Venue, decor, food and guest arrangements can run through Dignitas Events when you want more than photography.',
    bridgeCta: 'Tell the desk about my event',
  },
  ur: {
    network: [
      { to: '/talent', label: 'سٹوڈیو ڈھونڈیں' },
      { to: '/match', label: 'اپنی تاریخ بتائیں' },
      { to: '/pricing', label: 'ریٹس' },
      { to: '/trust', label: 'ہم کس چیز کی ذمہ داری لیتے ہیں' },
      { to: '/join-guild', label: 'نیٹ ورک میں شامل ہوں' },
    ],
    policies: [
      { to: '/terms', label: 'کلائنٹ کی شرائط' },
      { to: '/vendor-terms', label: 'سٹوڈیو کی شرائط' },
      { to: '/privacy', label: 'پرائیویسی' },
    ],
    networkTitle: 'نیٹ ورک',
    policiesTitle: 'پالیسیاں',
    blurb:
      'پورے پاکستان کے منظور شدہ ویڈنگ سٹوڈیو، ایک ڈیسک کے ذریعے بک ہوتے ہیں۔ ایڈوانس ڈیسک کے پاس رہتا ہے جب تک کام ڈیلیور نہ ہو جائے۔',
    foot: 'ایڈوانس ڈیسک کے پاس رہتا ہے اور ڈیلیوری پر سٹوڈیو کو جاتا ہے۔',
    bridgeLine:
      'فوٹوگرافی سے آگے ہال، ڈیکور، کھانا اور مہمانوں کا بندوبست Dignitas Events سنبھال سکتی ہے۔',
    bridgeCta: 'ڈیسک کو اپنی تقریب بتائیں',
  },
});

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
        <Link to="/" className="inline-flex text-ink-foreground">
          <BrandLockup chip="h-9 w-9" name="text-lg" sub="text-[10px]" />
        </Link>
        <p className="mt-4 text-sm leading-relaxed">
          {T.blurb}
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

        {/* §10: one quiet Dignitas Events line + WhatsApp action — never a promo block */}
        <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-foreground/75">{T.bridgeLine}</p>
        <a
          href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.FOOTER_DIGNITAS)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-sm text-bronze-on-ink hover:underline"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {T.bridgeCta}
        </a>
        <a
          href={DIGNITAS_EVENTS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 flex items-center gap-1.5 text-sm text-bronze-on-ink hover:underline"
        >
          dignitas-events.com
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <Column title={T.networkTitle} links={T.network} />

      <Column title={T.policiesTitle} links={T.policies} />
    </div>

    <div className="border-t border-ink-foreground/20">
      <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col gap-2 text-center text-sm text-ink-foreground/90 md:flex-row md:justify-between md:text-start">
        <p>© {new Date().getFullYear()} Dignitas Media Group · photo-studio.online</p>
        <p>{T.foot}</p>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
