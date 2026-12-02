import { Link } from 'react-router-dom';
import { WHATSAPP_DISPLAY } from '@/lib/contactNumber';
import StudioMark from './StudioMark';
import WhatsAppLink from './WhatsAppLink';
import { CHROME as C } from './chrome';
import ImageryNotice from './ImageryNotice';

const StudioFooter = () => (
  <footer className="bg-ds-ink px-5 pb-24 pt-14 text-ds-ivory md:px-10 md:pb-14">
    <div className="mx-auto flex max-w-[1440px] flex-col gap-10 md:flex-row md:items-start md:justify-between">
      <div className="max-w-sm">
        <StudioMark />
        <p className="mt-4 font-work text-sm text-ds-ivory/70">{C.illustrative}</p>
        <ImageryNotice />
      </div>
      <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-3 font-work text-sm">
        {C.nav.map(([label, to]) => (
          <Link key={to} to={to} className="hover:text-ds-gold">{label}</Link>
        ))}
        <Link to="/terms" className="hover:text-ds-gold">{C.footerTerms}</Link>
        <Link to="/privacy" className="hover:text-ds-gold">{C.footerPrivacy}</Link>
      </nav>
      <div className="font-work text-sm">
        <WhatsAppLink message={C.general} intent="general" placement="footer" variant="text">
          <span dir="ltr">WhatsApp {WHATSAPP_DISPLAY}</span>
        </WhatsAppLink>
      </div>
    </div>
  </footer>
);

export default StudioFooter;
