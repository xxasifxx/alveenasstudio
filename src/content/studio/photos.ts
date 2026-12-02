/**
 * Every photo here is AI-generated creative inspiration made for this site.
 * None of it is client work, and the UI says so wherever it appears.
 * Files live in public/studio as WebP at 480 and 960 px (hero also 1920).
 */
import type { Txt } from './txt';

export type Photo = { id: string; orient: 'p' | 'l'; alt: string };
export const photoSrc = (id: string, w: 480 | 960 | 1920) => `/studio/${id}-${w}.webp`;
export const photoSrcSet = (id: string, hero = false) =>
  hero
    ? `${photoSrc(id, 960)} 960w, ${photoSrc(id, 1920)} 1920w`
    : `${photoSrc(id, 480)} 480w, ${photoSrc(id, 960)} 960w`;

const p = (id: string, alt: string): Photo => ({ id, orient: 'p', alt });
const l = (id: string, alt: string): Photo => ({ id, orient: 'l', alt });

export type CollectionId = 'bridal' | 'couple' | 'celebrations' | 'ceremonies';

export type Collection = { id: CollectionId; label: Txt; photos: Photo[] };

export const COLLECTIONS: Record<CollectionId, Collection> = {
  bridal: {
    id: 'bridal',
    label: { en: 'Bridal portraiture', ur: 'دلہن کی تصاویر' },
    photos: [
      p('bridal-01', 'Bride in red and gold, seated portrait in soft window light'),
      p('bridal-04', 'Bride looking over her shoulder beneath a carved arch'),
      l('bridal-05', 'Close detail of bridal jewellery and embroidery'),
      p('bridal-02', 'Hennaed hands held together over a dupatta'),
      p('bridal-07', 'Standing bridal portrait in a courtyard'),
      p('bridal-03', 'Studio bridal portrait against a plain backdrop'),
      l('bridal-10', 'Gold jewellery laid out on fabric'),
      p('bridal-08', 'Bride in natural light near a doorway'),
      p('bridal-06', 'Quiet studio portrait with a draped veil'),
      p('bridal-09', 'Bride framed by lamplight'),
    ],
  },
  couple: {
    id: 'couple',
    label: { en: 'Couple portraits', ur: 'کپل پورٹریٹس' },
    photos: [
      l('couple-06', 'Couple walking together through an outdoor garden'),
      p('couple-01', 'Couple at night lit by warm string lights'),
      l('couple-09', 'Couple standing in a mountain landscape'),
      l('couple-02', 'Couple seated on a decorated stage'),
      p('couple-03', 'Night portrait of a couple close together'),
      l('couple-04', 'Couple outdoors in late afternoon light'),
      l('couple-07', 'Couple in an open field at golden hour'),
      p('couple-10', 'Couple framed against an evening sky'),
      l('couple-08', 'Couple among trees on a hillside'),
      l('couple-05', 'Couple on stage greeting guests'),
    ],
  },
  celebrations: {
    id: 'celebrations',
    label: { en: 'Celebrations', ur: 'تقریبات' },
    photos: [
      l('celebrations-03', 'Baraat entrance with dhol and family'),
      l('celebrations-02', 'Mehndi floor with dancing guests'),
      l('celebrations-04', 'Qawwali performers at an evening function'),
      l('celebrations-01', 'Women singing at a dholki'),
      l('celebrations-06', 'Walima hall set for guests'),
      l('celebrations-09', 'Children running through a celebration'),
      l('celebrations-05', 'Aerial view of a lit wedding venue'),
      l('celebrations-08', 'Groom arriving with his baraat'),
      l('celebrations-07', 'Musicians performing for family'),
      l('celebrations-10', 'Wedding venue from above at dusk'),
    ],
  },
  ceremonies: {
    id: 'ceremonies',
    label: { en: 'Intimate ceremonies', ur: 'نکاح اور گھریلو رسمیں' },
    photos: [
      l('ceremonies-07', 'Nikah papers being signed at a low table'),
      p('ceremonies-03', 'Family in prayer during a nikah'),
      l('ceremonies-02', 'Mayun ceremony with yellow cloth and turmeric'),
      p('ceremonies-05', 'Rukhsati, the bride leaving with her family'),
      p('ceremonies-04', 'Three generations of women together'),
      l('ceremonies-01', 'Family group portrait at home'),
      p('ceremonies-10', 'Hands raised in dua at a nikah'),
      l('ceremonies-06', 'Extended family gathered for a portrait'),
      p('ceremonies-08', 'Grandmother, mother and daughter'),
      l('ceremonies-09', 'Family seated together after the ceremony'),
    ],
  },
};

export const SINGLE = {
  hero: { id: 'hero', alt: 'Bride in a deep red lehenga standing beneath a stone archway' },
  products: { id: 'products', alt: 'Leather goods styled on a stone plinth' },
  fashion: { id: 'fashion', alt: 'Model in an ivory embroidered kurta in a sandstone courtyard' },
  food: { id: 'food', alt: 'Karahi and naan on a dark restaurant table' },
  alveena: { id: 'alveena', alt: 'Portrait of a woman photographer holding a camera' },
  perfume: { id: 'perfume', alt: 'Amber perfume bottle on travertine in hard sunlight' },
  jewel: { id: 'jewel', alt: 'Kundan necklace worn against a deep teal backdrop' },
  hotel: { id: 'hotel', alt: 'Hotel lounge with brass lamps and green velvet chairs in morning light' },
  dessert: { id: 'dessert', alt: 'Kheer in a brass bowl with pistachio and rose, from above' },
  campaign: { id: 'campaign', alt: 'Menswear model in a charcoal sherwani walking through hard shadows' },
  alveenaDetail: { id: 'alveena-detail', alt: 'Hennaed hands, photographed close' },
} as const;
