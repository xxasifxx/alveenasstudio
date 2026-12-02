import WhatsAppLink from './WhatsAppLink';
import { CHROME as C } from './chrome';

/** Discreet persistent contact on phones only. */
const MobileWhatsApp = () => (
  <div className="fixed bottom-4 right-4 z-40 md:hidden">
    <WhatsAppLink message={C.general} intent="general" placement="mobile-sticky" className="shadow-lg">
      {C.whatsapp}
    </WhatsAppLink>
  </div>
);

export default MobileWhatsApp;
