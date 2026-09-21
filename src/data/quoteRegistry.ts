/**
 * Quote registry — client words, site-wide.
 *
 * consent gate (C-14, operator ruling): an entry renders NOWHERE until
 * `consentOnFile` is true AND `evidenceRef` points at the consent record
 * collected at the acceptance milestone. Entries without both fields are
 * intake structure only — they never reach a client surface.
 *
 * TO ADD A QUOTE: add one block. `supplierSlug` is optional — leave it off
 * for network-level quotes. Attribution is deliberately vague where families
 * asked for privacy.
 */

export interface QuoteRegistryEntry {
  id: string;
  quote: string;
  /** e.g. "Khan family — nikah, 2024" */
  attribution: string;
  occasion: string;
  supplierSlug?: string;
  image?: string;
  /** Consent rule: consent collected at the acceptance milestone. */
  consentOnFile?: boolean;
  /** Pointer to the consent/evidence record (required for publication). */
  evidenceRef?: string;
}

export const QUOTE_REGISTRY: QuoteRegistryEntry[] = [
  {
    id: 'khan-nikah-2024',
    quote:
      'Alveena captured our daughter\u2019s nikah with such cultural respect and artistic beauty. Every moment was preserved with dignity.',
    attribution: 'Khan family — nikah, 2024',
    occasion: 'Nikah coverage',
    supplierSlug: 'alveena',
    image: '/lovable-uploads/nikah-ceremony-prayer.jpg',
  },
  {
    id: 'ahmed-heritage-2023',
    quote:
      'Three generations together — Dadi\u2019s wisdom, our love, and our children\u2019s dreams. Alveena understood what this meant to us.',
    attribution: 'Ahmed family — heritage portraits, 2023',
    occasion: 'Family portraits',
    supplierSlug: 'alveena',
    image: '/lovable-uploads/three-generations-women.jpg',
  },
  {
    id: 'malik-mehndi-2024',
    quote:
      'Our ladies-only mehndi was honoured with complete privacy and beautiful documentation. She understands our values.',
    attribution: 'Malik family — mehndi, 2024',
    occasion: 'Ladies-only mehndi',
    supplierSlug: 'alveena',
    image: '/lovable-uploads/mehndi-bride-hands.jpg',
  },
  {
    id: 'syed-wedding-2023',
    quote:
      'From baraat entrance to walima, every tradition was respected. The photos are our family\u2019s treasure now.',
    attribution: 'Syed family — wedding, 2023',
    occasion: 'Wedding coverage',
    supplierSlug: 'alveena',
    image: '/lovable-uploads/baraat-family-entrance.jpg',
  },
  {
    id: 'qureshi-bridal-2024',
    quote:
      'Our daughter\u2019s bridal portraits are museum-quality. Timeless elegance.',
    attribution: 'Qureshi family — bridal portraits, 2024',
    occasion: 'Bridal portraits',
    supplierSlug: 'alveena',
    image: '/lovable-uploads/bride-traditional-jewelry.jpg',
  },
];

/**
 * Rendering accessors enforce the same consent gate as `publishableQuotes`:
 * an entry without consent + evidence on file never reaches a client surface,
 * no matter which accessor fetched it. The raw registry stays available for
 * desk-side intake work.
 */
export const getQuoteById = (id: string): QuoteRegistryEntry | undefined => {
  const q = QUOTE_REGISTRY.find((entry) => entry.id === id);
  return q && q.consentOnFile === true && !!q.evidenceRef?.trim() ? q : undefined;
};

export const getQuotesForSupplier = (slug: string): QuoteRegistryEntry[] =>
  QUOTE_REGISTRY.filter(
    (q) => q.supplierSlug === slug && q.consentOnFile === true && !!q.evidenceRef?.trim(),
  );

/**
 * Consent publication gate: only entries with consent on file AND an
 * evidence pointer may reach a client surface. Everything else stays
 * intake structure.
 */
export const publishableQuotes = (): QuoteRegistryEntry[] =>
  QUOTE_REGISTRY.filter((q) => q.consentOnFile === true && !!q.evidenceRef?.trim());
