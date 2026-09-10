/**
 * Quote registry — anonymized client words, site-wide.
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

export const getQuoteById = (id: string): QuoteRegistryEntry | undefined =>
  QUOTE_REGISTRY.find((q) => q.id === id);

export const getQuotesForSupplier = (slug: string): QuoteRegistryEntry[] =>
  QUOTE_REGISTRY.filter((q) => q.supplierSlug === slug);
