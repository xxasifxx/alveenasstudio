import { WHATSAPP_NUMBER } from '@/lib/contactNumber';

/** The three first-class ways to start a conversation. */
export type Intent = 'production' | 'post' | 'general';

export const SITE_ORIGIN = 'https://photo-studio.online';

export const waHref = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export type WhatsAppClick = {
  intent: Intent;
  placement: string;
  collection?: string;
};

/**
 * Records an outbound WhatsApp click — a click, never an inquiry.
 * No tracker is added: the event is dispatched on window and pushed to an
 * existing dataLayer only if the site already has one (consent is that
 * tool's job). Campaign tags come from the visitor's own URL.
 */
export function trackWhatsAppClick(d: WhatsAppClick) {
  if (typeof window === 'undefined') return;
  const q = new URLSearchParams(window.location.search);
  const detail = {
    event: 'whatsapp_click',
    ...d,
    landingPage: window.location.pathname,
    campaign: q.get('utm_campaign') ?? undefined,
    source: q.get('utm_source') ?? undefined,
    medium: q.get('utm_medium') ?? undefined,
  };
  window.dispatchEvent(new CustomEvent('dignitas:whatsapp_click', { detail }));
  const dl = (window as unknown as { dataLayer?: unknown[] }).dataLayer;
  if (Array.isArray(dl)) dl.push(detail);
}

/** Short, editable message naming a collection or photo and its public link. */
export function referenceMessage(base: string, title: string, path: string) {
  return `${base}\n\nReference: ${title}\n${SITE_ORIGIN}${path}`;
}
