import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Aperture } from 'lucide-react';
import { buildWhatsAppHref, WHATSAPP_DISPLAY } from '@/lib/whatsapp';

// Routes with a full-bleed photo hero — the navbar starts transparent over them
// and turns solid light once scrolled. Everywhere else it is solid from the top.
const HERO_ROUTES = ['/', '/work', '/join-guild'];

const NAV_LINKS = [
  { to: '/talent', label: 'Network' },
  { to: '/work', label: 'Work' },
  { to: '/join-guild', label: 'Join Guild' },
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
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className={`md:hidden p-2 ${textColor}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 bg-[#faf9f7] rounded-xl border border-stone-200 p-4 shadow-lg">
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 px-2 text-stone-800 hover:text-yellow-700 font-medium border-b border-stone-100 last:border-0"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/match"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-stone-950 px-5 py-3.5 rounded-full text-center font-semibold"
              >
                Book Now
              </Link>
              <a
                href={buildWhatsAppHref('Hello — I have a question about the Photo Studio Network.')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-center text-sm text-stone-500 hover:text-yellow-700 py-2"
              >
                WhatsApp the desk · {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default ScrollAwareNavbar;
