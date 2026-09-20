import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Aperture, MessageCircle, ShieldCheck, Clock } from 'lucide-react';
import { buildWhatsAppHref, WHATSAPP_DISPLAY, CHROME_WHATSAPP_PREFILLS } from '@/lib/whatsapp';
import { SLA_RESPONSE_WINDOW_HOURS } from '@/config/deskConfig';

// Routes with a full-bleed photo hero — the navbar starts transparent over them
// and turns solid light once scrolled. Everywhere else it is solid from the top.
const HERO_ROUTES = ['/', '/work', '/join-guild'];

const NAV_LINKS = [
  { to: '/talent', label: 'Accredited Studios' },
  { to: '/work', label: 'Visual Archive' },
  { to: '/join-guild', label: 'Guild Portal' },
  { to: '/trust', label: 'Trust & Escrow' },
];

const MOBILE_LINKS = [
  { to: '/talent', label: 'Accredited Studios & Filmmakers' },
  { to: '/work', label: 'The Visual Archive' },
  { to: '/join-guild', label: 'Join the Guild (Creators & Studios)' },
];

const MOBILE_GUARANTEE_LINKS = [
  { to: '/trust', label: 'The Completion Guarantee & Escrow' },
  { to: '/privacy', label: 'Purdah & Modesty Charter (G7/R-11)' },
  { to: '/cancellation', label: 'Fair Cancellation Ladder (§1.4)' },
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

  const textColor = solid ? 'text-stone-800' : 'text-white';
  const hoverColor = solid ? 'hover:text-stone-950' : 'hover:text-yellow-400';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-[#faf9f7]/95 backdrop-blur-md border-b border-stone-200 py-3 shadow-sm'
          : 'bg-gradient-to-b from-black/50 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          {/* Wordmark */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <Aperture
              className={`h-6 w-6 text-yellow-700 group-hover:rotate-45 transition-transform duration-500 ${
                solid ? '' : 'drop-shadow'
              }`}
              strokeWidth={1.75}
            />
            <span
              className={`font-playfair text-lg sm:text-xl font-semibold tracking-wide ${textColor}`}
            >
              Photo Studio <span className="text-yellow-700">Network</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${textColor} ${hoverColor}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/match"
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-stone-950 px-5 py-2.5 rounded-full hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 text-sm font-semibold shadow-sm"
            >
              Brief the Desk →
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className={`md:hidden p-2 ${textColor}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile drawer — full concierge surface, not a desktop mirror (§2.2) */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 bg-[#faf9f7] rounded-xl border border-stone-200 p-5 shadow-lg">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-yellow-700">
              Photo Studio Network
            </p>

            <div className="mt-3 flex flex-col">
              {MOBILE_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 px-2 text-stone-800 hover:text-yellow-700 font-medium border-b border-stone-100"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Production Guarantees — high-priority policy access */}
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
              Production Guarantees
            </p>
            <div className="mt-1 flex flex-col">
              {MOBILE_GUARANTEE_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 py-2.5 px-2 text-sm text-stone-600 hover:text-yellow-700 border-b border-stone-100"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-yellow-700 shrink-0" aria-hidden="true" />
                  {link.label}
                </Link>
              ))}
            </div>

            <Link
              to="/match"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-5 bg-gradient-to-r from-yellow-500 to-yellow-600 text-stone-950 px-5 py-3.5 rounded-full text-center font-semibold"
            >
              Start Production Brief →
            </Link>

            {/* One-tap human concierge */}
            <a
              href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.NAVBAR_MOBILE)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-800 hover:border-yellow-600 hover:text-yellow-800"
            >
              <MessageCircle className="h-4 w-4 text-yellow-700" aria-hidden="true" />
              Chat with Human Desk on WhatsApp
            </a>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-[11px] text-stone-500">
              <Clock className="h-3 w-3" aria-hidden="true" />
              Guaranteed reply within {SLA_RESPONSE_WINDOW_HOURS}h during business hours ·{' '}
              {WHATSAPP_DISPLAY}
            </p>
          </div>
        )}
      </div>
    </nav>
  );
};

export default ScrollAwareNavbar;
