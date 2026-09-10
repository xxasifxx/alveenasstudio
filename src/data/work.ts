/**
 * Credited work shown at /work.
 *
 * TO ADD WORK: add one block to WORK_ITEMS. `supplierSlug` must exist in
 * src/data/suppliers.ts. `featured: true` items lead the grid.
 */

import type { CraftId } from './suppliers';

export type WorkCategory =
  | 'wedding'
  | 'mehndi'
  | 'portraits'
  | 'family';

export const WORK_CATEGORY_LABELS: Record<WorkCategory, string> = {
  wedding: 'Weddings',
  mehndi: 'Mehndi & celebrations',
  portraits: 'Portraits',
  family: 'Family',
};

export interface WorkItem {
  id: string;
  src: string;
  title: string;
  /** Supplier credit — resolves via suppliers.ts. */
  supplierSlug: string;
  city: string;
  category: WorkCategory;
  /** Craft context for the caption (optional). */
  craft?: CraftId;
  featured?: boolean;
}

export const WORK_ITEMS: WorkItem[] = [
  { id: 'w01', src: '/lovable-uploads/bride-red-bridal-closeup.jpg', title: 'Bridal portrait', supplierSlug: 'alveena', city: 'Sialkot', category: 'portraits', craft: 'portrait-family', featured: true },
  { id: 'w02', src: '/lovable-uploads/wedding-couple-portrait.jpg', title: 'Wedding couple portrait', supplierSlug: 'alveena', city: 'Sialkot', category: 'wedding', featured: true },
  { id: 'w03', src: '/lovable-uploads/nikah-ceremony-prayer.jpg', title: 'Nikah ceremony', supplierSlug: 'alveena', city: 'Sialkot', category: 'wedding', featured: true },
  { id: 'w04', src: '/lovable-uploads/couple-chandeliers-backdrop.jpg', title: 'Reception, chandeliers', supplierSlug: 'alveena', city: 'Lahore', category: 'wedding', featured: true },
  { id: 'w05', src: '/lovable-uploads/mehndi-bride-hands.jpg', title: 'Mehndi details', supplierSlug: 'alveena', city: 'Sialkot', category: 'mehndi', featured: true },
  { id: 'w06', src: '/lovable-uploads/baraat-family-entrance.jpg', title: 'Baraat entrance', supplierSlug: 'alveena', city: 'Lahore', category: 'wedding', featured: true },
  { id: 'w07', src: '/lovable-uploads/groom-sherwani-turban.jpg', title: 'Groom, sherwani & turban', supplierSlug: 'alveena', city: 'Sialkot', category: 'portraits' },
  { id: 'w08', src: '/lovable-uploads/bride-traditional-jewelry.jpg', title: 'Bridal jewellery', supplierSlug: 'alveena', city: 'Sialkot', category: 'portraits' },
  { id: 'w09', src: '/lovable-uploads/bride-white-outfit-red-door.jpg', title: 'Walima portrait', supplierSlug: 'alveena', city: 'Islamabad', category: 'portraits' },
  { id: 'w10', src: '/lovable-uploads/bride-mehndi-closeup.jpg', title: 'Mehndi bride', supplierSlug: 'alveena', city: 'Lahore', category: 'mehndi' },
  { id: 'w11', src: '/lovable-uploads/couple-portrait-red-door.jpg', title: 'Couple portrait', supplierSlug: 'alveena', city: 'Islamabad', category: 'portraits' },
  { id: 'w12', src: '/lovable-uploads/couple-outdoor-portrait.jpg', title: 'Outdoor couple session', supplierSlug: 'alveena', city: 'Islamabad', category: 'portraits' },
  { id: 'w13', src: '/lovable-uploads/couple-romantic-moment.jpg', title: 'A quiet moment', supplierSlug: 'alveena', city: 'Sialkot', category: 'wedding' },
  { id: 'w14', src: '/lovable-uploads/couple-sparklers-entry.jpg', title: 'Sparkler entry', supplierSlug: 'alveena', city: 'Lahore', category: 'wedding' },
  { id: 'w15', src: '/lovable-uploads/wedding-celebration-dance.jpg', title: 'Mehndi dance floor', supplierSlug: 'alveena', city: 'Lahore', category: 'mehndi' },
  { id: 'w16', src: '/lovable-uploads/three-generations-women.jpg', title: 'Three generations', supplierSlug: 'alveena', city: 'Sialkot', category: 'family', featured: true },
  { id: 'w17', src: '/lovable-uploads/family-intimate-moment.jpg', title: 'Family moment', supplierSlug: 'alveena', city: 'Sialkot', category: 'family' },
  { id: 'w18', src: '/lovable-uploads/family-group-portrait.jpg', title: 'Family group portrait', supplierSlug: 'alveena', city: 'Lahore', category: 'family' },
];

export const featuredWork = (): WorkItem[] => WORK_ITEMS.filter((w) => w.featured);
