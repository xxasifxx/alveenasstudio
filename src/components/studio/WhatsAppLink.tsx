import type { ReactNode } from 'react';
import { MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { trackWhatsAppClick, waHref, type Intent } from '@/lib/studio/contact';

type Props = {
  message: string;
  intent: Intent;
  placement: string;
  collection?: string;
  variant?: 'gold' | 'outline' | 'ink' | 'text';
  className?: string;
  children: ReactNode;
};

const VARIANTS = {
  gold: 'bg-ds-gold text-ds-ink hover:bg-ds-ivory',
  outline: 'border border-current hover:bg-ds-ivory/10',
  ink: 'bg-ds-ink text-ds-ivory hover:bg-ds-forest',
  text: 'underline underline-offset-4 decoration-ds-gold hover:text-ds-gold',
};

/** Opens WhatsApp with an editable message. Nothing is sent automatically. */
const WhatsAppLink = ({ message, intent, placement, collection, variant = 'gold', className, children }: Props) => (
  <a
    href={waHref(message)}
    target="_blank"
    rel="noopener noreferrer"
    data-intent={intent}
    data-placement={placement}
    onClick={() => trackWhatsAppClick({ intent, placement, collection })}
    className={cn(
      'inline-flex items-center gap-2 font-work text-sm font-medium tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-gold',
      variant !== 'text' && 'min-h-11 px-5 py-3',
      VARIANTS[variant],
      className,
    )}
  >
    {variant !== 'text' && <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />}
    {children}
  </a>
);

export default WhatsAppLink;
