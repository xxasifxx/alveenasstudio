import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { LANG, otherLangHref } from '@/i18n';
import { landingByPath } from '@/content/studio/landings';
import StudioMark from './StudioMark';
import WhatsAppLink from './WhatsAppLink';
import { CHROME as C } from './chrome';

const StudioHeader = () => {
  const { pathname } = useLocation();
  const page = landingByPath(pathname);
  const overHero = Boolean(page);
  // Light-ground families start with ink text and no fade.
  const light = page && (page.layout === 'alveena' || page.layout === 'showcase' || (page.layout === 'editorial' && !page.dark));
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const solid = !overHero || scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-ds-ink/95 text-ds-ivory backdrop-blur-sm' : light ? 'text-ds-ink' : 'bg-gradient-to-b from-ds-ink/70 to-transparent text-ds-ivory'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 md:h-20 md:px-10">
        <Link to="/" aria-label="Dignitas Studio, home" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-gold">
          <StudioMark size="h-8 w-8 md:h-9 md:w-9" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 font-work text-sm lg:flex">
          {C.nav.map(([label, to]) => (
            <Link key={to} to={to} className="whitespace-nowrap opacity-90 hover:text-ds-gold hover:opacity-100">
              {label}
            </Link>
          ))}
          <WhatsAppLink message={C.general} intent="general" placement="header" variant="text">
            {C.contact}
          </WhatsAppLink>
          <a href={otherLangHref()} lang={LANG === 'ur' ? 'en' : 'ur'} aria-label={C.langLabel} className="border-l border-ds-ivory/30 pl-6 opacity-80 hover:opacity-100">
            {C.lang}
          </a>
        </nav>
        <div className="flex items-center gap-4 lg:hidden">
          <a href={otherLangHref()} lang={LANG === 'ur' ? 'en' : 'ur'} aria-label={C.langLabel} className="font-work text-sm opacity-80">
            {C.lang}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="studio-menu"
            aria-label={open ? C.close : C.menu}
            className="flex h-11 w-11 items-center justify-center"
          >
            {open ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="studio-menu" aria-label="Main" className="border-t border-ds-ivory/15 px-5 pb-6 lg:hidden">
          <ul className="font-display text-2xl">
            {C.nav.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="block py-3">{label}</Link>
              </li>
            ))}
          </ul>
          <WhatsAppLink message={C.general} intent="general" placement="mobile-menu" className="mt-4">
            {C.contact}
          </WhatsAppLink>
        </nav>
      )}
    </header>
  );
};

export default StudioHeader;
