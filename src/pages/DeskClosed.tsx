import { useLocation } from 'react-router-dom';
import SEO from '@/components/SEO';
import WhatsAppLink from '@/components/studio/WhatsAppLink';

/**
 * The staff costing builder is not served publicly. The engine stays in
 * src/lib/quoteBuilder.ts; this page returns until staff sign-in exists.
 * Old shared quote links land here, and the visitor can send the link to us.
 */
const DeskClosed = () => {
  const { search } = useLocation();
  const msg = search
    ? `Hi, I was sent a Dignitas Studio quote link and would like to discuss it.\nhttps://photo-studio.online/package-builder${search}`
    : 'Hi, I’d like a quotation from Dignitas Studio.';
  return (
    <div className="flex min-h-[80vh] items-center bg-ds-ivory px-5 pb-20 pt-32 md:px-10">
      <SEO title="Quotations | Dignitas Studio" description="Quotations are prepared privately after we talk." noindex />
      <div className="mx-auto max-w-xl">
        <h1 className="font-display text-5xl leading-none text-ds-ink">Quotations are prepared privately</h1>
        <p className="mt-5 font-work text-lg leading-relaxed text-ds-ink/80">
          We send a written quotation after we talk. If someone shared a quote link with you, send it to us and we will go through it.
        </p>
        <WhatsAppLink message={msg} intent="general" placement="desk-closed" variant="ink" className="mt-8">
          Message us on WhatsApp
        </WhatsAppLink>
      </div>
    </div>
  );
};

export default DeskClosed;
