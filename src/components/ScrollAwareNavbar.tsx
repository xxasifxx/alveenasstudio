import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Aperture, MessageCircle } from 'lucide-react';
import { buildWhatsAppHref, WHATSAPP_DISPLAY, CHROME_WHATSAPP_PREFILLS } from '@/lib/whatsapp';

// Routes with a full-bleed photo hero — the navbar starts transparent over them
// and turns solid once scrolled. Everywhere else it is solid from the top.
const HERO_ROUTES = ['/', '/join-guild'];

const NAV_LINKS = [
  { to: '/talent', label: 'Find a studio' },
  { to: '/join-guild', label: 'For studios' },
];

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-background/95 backdrop-blur-md border-b border-sand py-3'
          : 'bg-ink/80 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Wordmark */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <Aperture
              aria-hidden="true"
              className="h-5 w-5 text-bronze-on-ink transition-transform duration-500 group-hover:rotate-45"
              strokeWidth={1.75}
            />
            <span className={`font-newsreader text-xl tracking-wide ${textColor}`}>
              Photo Studio Network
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
            <Link
              to="/match"
              className="bg-primary text-primary-foreground px-5 py-2.5 text-sm"
            >
              Brief the Desk →
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className={`md:hidden p-2 ${textColor}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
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
              Brief the Desk →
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
