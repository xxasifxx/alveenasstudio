import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Aperture, MessageCircle } from 'lucide-react';
import { buildWhatsAppHref, WHATSAPP_DISPLAY, CHROME_WHATSAPP_PREFILLS } from '@/lib/whatsapp';
import { LANG, copy, otherLangHref } from '@/i18n';
import PreviewNotice from '@/components/PreviewNotice';

// Routes with a full-bleed photo hero — the navbar starts transparent over them
// and turns solid once scrolled. Everywhere else it is solid from the top.
const HERO_ROUTES = ['/', '/join-guild'];

const T = copy({
  en: {
    links: [
      { to: '/talent', label: 'Network' },
      { to: '/join-guild', label: 'Join the network' },
    ],
    cta: 'Brief the Desk →',
    open: 'Open menu',
    close: 'Close menu',
    switchLabel: 'اردو',
    switchAria: 'اردو میں پڑھیں',
  },
  ur: {
    links: [
      { to: '/talent', label: 'نیٹ ورک' },
      { to: '/join-guild', label: 'نیٹ ورک میں شامل ہوں' },
    ],
    cta: 'ڈیسک کو تفصیل بھیجیں ←',
    open: 'مینو کھولیں',
    close: 'مینو بند کریں',
    switchLabel: 'English',
    switchAria: 'Read in English',
  },
});
const NAV_LINKS = T.links;

/** Full navigation to the twin address; the router basename changes with it. */
const LangSwitch = ({ className }: { className: string }) => (
  <a
    href={otherLangHref()}
    hrefLang={LANG === 'ur' ? 'en' : 'ur'}
    lang={LANG === 'ur' ? 'en' : 'ur'}
    aria-label={T.switchAria}
    className={className}
  >
    {T.switchLabel}
  </a>
);

const ScrollAwareNavbar = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const hasHero =
    HERO_ROUTES.includes(location.pathname) ||
    location.pathname.endsWith('-wedding-photographer');
  const solid = isScrolled || !hasHero || isMobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const textColor = solid ? 'text-ink' : 'text-background';

  return (
    <nav
      aria-label="Main"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-background/95 backdrop-blur-md border-b border-sand py-3'
          : 'bg-ink/80 backdrop-blur-sm py-4'
      }`}
    >
      <PreviewNotice />
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Wordmark */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <Aperture
              aria-hidden="true"
              className="h-5 w-5 text-bronze-on-ink transition-transform duration-500 group-hover:rotate-45"
              strokeWidth={1.75}
            />
            <span lang="en" className={`font-newsreader text-xl tracking-wide whitespace-nowrap ${textColor}`}>
              Dignitas
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm transition-colors hover:text-primary ${textColor}`}
              >
                {link.label}
              </Link>
            ))}
            <LangSwitch className={`text-sm border border-current/30 px-3 py-1.5 hover:text-primary ${textColor}`} />
            <Link
              to="/match"
              className="bg-primary text-primary-foreground px-5 py-2.5 text-sm"
            >
              {T.cta}
            </Link>
          </div>

          {/* Mobile: language switch stays visible beside the menu button */}
          <div className="md:hidden flex items-center gap-2">
          <LangSwitch className={`text-sm px-2 py-1.5 ${textColor}`} />
          <button
            className={`md:hidden p-2 ${textColor}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? T.close : T.open}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          </div>
        </div>

        {/* Mobile panel — client and studio links, nothing more */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 border border-sand bg-background p-5">
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 text-ink hover:text-primary border-b border-sand"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <Link
              to="/match"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-5 block bg-primary text-primary-foreground px-5 py-3.5 text-center text-sm"
            >
              {T.cta}
            </Link>

            <a
              href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.NAVBAR_MOBILE)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 border border-sand px-5 py-3 text-sm text-ink hover:border-primary"
            >
              <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default ScrollAwareNavbar;
