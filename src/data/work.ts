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
  wedding: 'The Wedding Arc (Baraat & Walima)',
  mehndi: 'Mehndi, Sangeet & Dholki',
  portraits: 'Bridal & Heritage Portraits',
  family: 'Multi-Generational & Intimate Moments',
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
  { id: 'w01', src: '/generated/mahtaab-studio-bride-portrait.jpg', title: 'Heirloom Bridal Portrait in Antique Zardozi', supplierSlug: 'alveena', city: 'Sialkot', category: 'portraits', craft: 'portrait-family', featured: true },
  { id: 'w02', src: '/generated/bandar-light-couple-outdoor.jpg', title: 'The Walima Couple: Contemporary Grace & Twilight Tones', supplierSlug: 'alveena', city: 'Rawalpindi', category: 'wedding', featured: true },
  { id: 'w03', src: '/generated/alveena-nikah-prayer.jpg', title: 'Solemn Nikah Vows & The Signature', supplierSlug: 'alveena', city: 'Islamabad', category: 'wedding', featured: true },
  { id: 'w04', src: '/generated/meraas-film-house-couple-stage.jpg', title: 'Grand Reception Ballroom Under Golden Chandeliers', supplierSlug: 'alveena', city: 'Lahore', category: 'wedding', featured: true },
  { id: 'w05', src: '/generated/alveena-mehndi-hands.jpg', title: 'Intimate Henna Details & Genda Phool Accents', supplierSlug: 'alveena', city: 'Sialkot', category: 'mehndi', featured: true },
  { id: 'w06', src: '/generated/anjuman-cinema-baraat-entry.jpg', title: 'The Baraat Arrival: Grand Entrance & Dhol Rhythms', supplierSlug: 'alveena', city: 'Lahore', category: 'wedding', featured: true },
  { id: 'w07', src: '/generated/meraas-film-house-groom-portrait.jpg', title: "Groom's Royal Sherwani, Turban & Ceremonial Dagger", supplierSlug: 'alveena', city: 'Sialkot', category: 'wedding' },
  { id: 'w08', src: '/generated/mahtaab-studio-jewellery-detail.jpg', title: 'Traditional Polki & Emerald Bridal Jewellery', supplierSlug: 'alveena', city: 'Lahore', category: 'portraits' },
  { id: 'w09', src: '/generated/darbar-films-haveli-courtyard.jpg', title: 'Courtyard Golden Hour Session in Historic Haveli', supplierSlug: 'alveena', city: 'Lahore', category: 'portraits' },
  { id: 'w10', src: '/generated/alveena-mehndi-hands.jpg', title: 'Vibrant Mehndi Bride in Mustard Silk & Gotapatti', supplierSlug: 'alveena', city: 'Lahore', category: 'mehndi' },
  { id: 'w11', src: '/generated/darbar-films-bride-portrait.jpg', title: 'The Candid Exchange: Laughter on the Stage', supplierSlug: 'alveena', city: 'Lahore', category: 'wedding' },
  { id: 'w12', src: '/generated/chinar-light-couple-outdoor.jpg', title: 'Twilight Terrace Portraits Overlooking the Margallas', supplierSlug: 'alveena', city: 'Islamabad', category: 'portraits' },
  { id: 'w13', src: '/generated/bandar-light-couple-night.jpg', title: "A Quiet Moment: Father's Blessing Before the Rukhsati", supplierSlug: 'alveena', city: 'Islamabad', category: 'family' },
  { id: 'w14', src: '/generated/saraab-pictures-baraat-entry.jpg', title: 'The Luminous Sparkler Send-off Under Night Skies', supplierSlug: 'alveena', city: 'Lahore', category: 'wedding' },
  { id: 'w15', src: '/generated/nishan-weddings-kids-run.jpg', title: 'Sangeet Night: The Floor in Motion', supplierSlug: 'alveena', city: 'Sialkot', category: 'mehndi' },
  { id: 'w16', src: '/generated/alveena-three-generations.jpg', title: "Three Generations: Dadi's Blessing & The Family Legacy", supplierSlug: 'alveena', city: 'Sialkot', category: 'family', featured: true },
  { id: 'w17', src: '/generated/alveena-family-group.jpg', title: 'Maternal Hug: Unstaged Emotion Behind the Partitions', supplierSlug: 'alveena', city: 'Sialkot', category: 'family' },
  { id: 'w18', src: '/generated/qamar-studio-family-group.jpg', title: 'The Extended Family Formal Portrait', supplierSlug: 'alveena', city: 'Rawalpindi', category: 'family' },
];

export const featuredWork = (): WorkItem[] => WORK_ITEMS.filter((w) => w.featured);
