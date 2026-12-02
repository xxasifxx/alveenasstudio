/**
 * Data-driven landing pages. Home is the broad showroom; every other entry is
 * a search-intent page composed from the same sections. `index: false` pages
 * render for visitors but are noindex and stay out of the sitemap until they
 * have real portfolio evidence.
 */
import type { Intent } from '@/lib/studio/contact';
import type { CollectionId } from './photos';
import type { Txt } from './txt';

export type Section =
  | { kind: 'collections'; ids: CollectionId[]; heading?: Txt }
  | { kind: 'alveena' }
  | { kind: 'commercial' }
  | { kind: 'post' }
  | { kind: 'text'; title: string; body: string[] }
  | { kind: 'faq'; items: { q: string; a: string }[] }
  | { kind: 'cta' };

/**
 * Each family is its own art-directed composition (see components/studio/families).
 * Pages share brand chrome, not layout.
 */
export type Layout = 'showroom' | 'editorial' | 'story' | 'alveena' | 'showcase' | 'transform';

export type Landing = {
  path: string;
  layout: Layout;
  /** Family-specific emphasis, e.g. which wedding day or commercial category leads. */
  focus?: string;
  /** Editorial family only: dusk palette instead of paper. */
  dark?: boolean;
  index: boolean;
  /** Short name used in nav, related links and WhatsApp references. */
  name: string;
  title: string;
  description: string;
  h1: Txt;
  sub: Txt;
  hero: string;
  heroAlt: string;
  /** Focal point so faces are not centre-cropped. */
  heroPos?: string;
  intent: Intent;
  wa: Txt;
  sections: Section[];
  related?: string[];
};

const WEDDING_FAQ = {
  kind: 'faq' as const,
  items: [
    { q: 'Do I need to fill in a form first?', a: 'No. Message us on WhatsApp with whatever you know so far. Dates, functions and numbers can come later.' },
    { q: 'Can the Family side be covered by women only?', a: 'Yes, we can discuss it. Alveena’s Studio is our female-led team for women-only and segregated events. Tell us how your functions are arranged and we will plan coverage around it.' },
    { q: 'How is the price set?', a: 'After we talk, we send a private written quotation for your days, crew and deliverables. We do not publish a price list.' },
  ],
};

const WED = 'Hi, I’d like to discuss wedding photography with Dignitas Studio.';

export const HOME: Landing = {
  path: '/',
  layout: 'showroom',
  index: true,
  name: 'Dignitas Studio',
  title: 'Dignitas Studio — Photography, film and post-production',
  description: 'Dignitas Studio photographs and films weddings, portraits and brands, and edits existing footage. Message us on WhatsApp to discuss a shoot.',
  h1: { en: 'Life, beautifully observed.', ur: 'زندگی کے لمحے، بڑی نفاست سے۔' },
  sub: { en: 'Photography, film and post-production.', ur: 'فوٹوگرافی، فلم اور پوسٹ پروڈکشن۔' },
  hero: 'hero',
  heroAlt: 'Bride in a deep red lehenga standing beneath a stone archway',
  heroPos: '70% 30%',
  intent: 'production',
  wa: {
    en: 'Hi, I’d like to discuss a shoot with Dignitas Studio.',
    ur: 'السلام علیکم، ڈگنیٹاس اسٹوڈیو سے ایک شوٹ کے بارے میں بات کرنی ہے۔',
  },
  sections: [
    { kind: 'collections', ids: ['bridal', 'couple', 'celebrations', 'ceremonies'] },
    { kind: 'alveena' },
    { kind: 'commercial' },
    { kind: 'post' },
    { kind: 'cta' },
  ],
};

export const LANDINGS: Landing[] = [
  {
    path: '/wedding-photography',
    layout: 'story',
    index: true,
    name: 'Wedding photography',
    title: 'Wedding photography and film | Dignitas Studio',
    description: 'Wedding photography and film for mehndi, baraat, nikah and walima. Planned day by day, with women-only coverage available on request.',
    h1: 'Wedding photography and film',
    sub: 'Every function, planned day by day.',
    hero: 'celebrations-03',
    heroAlt: 'Baraat entrance with dhol and family',
    intent: 'production',
    wa: WED,
    sections: [
      { kind: 'collections', ids: ['ceremonies', 'celebrations', 'bridal', 'couple'] },
      { kind: 'text', title: 'How a wedding is planned', body: [
        'A Pakistani wedding is several events. We plan each day on its own: who is there, which side needs which crew, and what you want to keep.',
        'Tell us the functions you have. We suggest the crew and deliverables for each, then send a private quotation.',
      ] },
      { kind: 'alveena' },
      WEDDING_FAQ,
      { kind: 'cta' },
    ],
    related: ['/bridal-portraiture', '/couple-shoots', '/alveenas-studio', '/wedding-film-editing'],
  },
  {
    path: '/bridal-portraiture',
    layout: 'editorial',
    index: true,
    name: 'Bridal portraiture',
    title: 'Bridal portraiture | Dignitas Studio',
    description: 'Bridal portraits in natural and studio light, with detail work on jewellery, henna and embroidery. Female-led sessions available.',
    h1: 'Bridal portraiture',
    sub: 'Unhurried portraits, with time for the details.',
    hero: 'bridal-04',
    heroAlt: 'Bride looking over her shoulder beneath a carved arch',
    heroPos: '50% 25%',
    intent: 'production',
    wa: 'Hi, I’d like to discuss a bridal portrait session with Dignitas Studio.',
    sections: [
      { kind: 'collections', ids: ['bridal'] },
      { kind: 'text', title: 'What a bridal session covers', body: [
        'We set aside time before or between functions for portraits alone: the outfit, the jewellery, the henna and the face that goes with them.',
        'If you would rather be photographed by women, Alveena’s Studio can take the session.',
      ] },
      { kind: 'alveena' },
      { kind: 'cta' },
    ],
    related: ['/wedding-photography', '/couple-shoots', '/photo-retouching'],
  },
  {
    path: '/couple-shoots',
    layout: 'editorial', dark: true,
    index: true,
    name: 'Couple shoots',
    title: 'Couple shoots | Dignitas Studio',
    description: 'Couple portraits on the wedding day or as a separate session, at a venue or outdoors.',
    h1: 'Couple shoots',
    sub: 'Portraits of the two of you, on the day or apart from it.',
    hero: 'couple-06',
    heroAlt: 'Couple walking together through an outdoor garden',
    intent: 'production',
    wa: 'Hi, I’d like to discuss a couple shoot with Dignitas Studio.',
    sections: [
      { kind: 'collections', ids: ['couple'] },
      { kind: 'text', title: 'On the day or on its own', body: [
        'Some couples take twenty minutes away from the stage. Others plan a separate session somewhere that matters to them.',
        'Tell us which you have in mind. A session away from the venue is planned and quoted on its own.',
      ] },
      { kind: 'cta' },
    ],
    related: ['/wedding-photography', '/bridal-portraiture'],
  },
  {
    path: '/alveenas-studio',
    layout: 'alveena',
    index: true,
    name: 'Alveena’s Studio',
    title: 'Alveena’s Studio — female-led wedding photography | Dignitas Studio',
    description: 'Alveena’s Studio is the female-led team within Dignitas Studio, for women-only and segregated weddings and events.',
    h1: 'Alveena’s Studio',
    sub: 'Female-led production for women-only and segregated events.',
    hero: 'ceremonies-04',
    heroAlt: 'Three generations of women together',
    heroPos: '50% 30%',
    intent: 'production',
    wa: 'Hi, I’d like to discuss female-led coverage from Alveena’s Studio at Dignitas Studio.',
    sections: [
      { kind: 'text', title: 'A specialist team of Dignitas Studio', body: [
        'Many families keep the women’s side of a function private. Alveena’s Studio is the team we send there.',
        'You book Dignitas Studio as usual. On the day, Alveena’s team covers the Family side while another crew covers the Gents side, if you need one.',
        'Tell us how your functions are arranged and who should be photographed by whom. We will plan coverage and access around that.',
      ] },
      { kind: 'collections', ids: ['ceremonies', 'bridal'] },
      { kind: 'faq', items: [
        { q: 'Is it a separate booking?', a: 'No. Alveena’s Studio is part of Dignitas Studio. One conversation and one quotation cover the whole event.' },
        { q: 'Can one side be women-only and the other not?', a: 'Yes. Each side of each day is planned on its own.' },
        { q: 'Who edits the photos?', a: 'Ask us when we talk. We will tell you who handles your files and how they are shared.' },
      ] },
      { kind: 'cta' },
    ],
    related: ['/wedding-photography', '/bridal-portraiture'],
  },
  {
    path: '/commercial-photography',
    layout: 'showcase',
    index: true,
    name: 'Commercial photography',
    title: 'Commercial photography for brands | Dignitas Studio',
    description: 'Product, fashion and food photography for brands, shops and restaurants.',
    h1: 'Visuals for modern brands',
    sub: 'Product, fashion and food photography.',
    hero: 'campaign',
    heroAlt: 'Menswear model in a charcoal sherwani walking through hard shadows',
    intent: 'production',
    wa: 'Hi, I’d like to discuss commercial photography with Dignitas Studio.',
    sections: [
      { kind: 'commercial' },
      { kind: 'text', title: 'Tell us where the pictures will go', body: [
        'A catalogue, a menu, a lookbook and a social feed need different pictures. Tell us what you sell and where the images will be used.',
        'We plan the shoot from that, and send a private quotation.',
      ] },
      { kind: 'post' },
      { kind: 'cta' },
    ],
    related: ['/product-photography', '/fashion-photography', '/food-photography', '/photo-retouching'],
  },
  {
    path: '/post-production',
    layout: 'transform',
    index: true,
    name: 'Post-production',
    title: 'Post-production: editing, retouching and colour | Dignitas Studio',
    description: 'Film editing, colour grading and photo retouching, including work on footage and photos you already have.',
    h1: 'Beyond the camera',
    sub: 'Editing, retouching and colour, for our shoots or yours.',
    hero: 'couple-02',
    heroAlt: 'Couple seated on a decorated stage',
    intent: 'post',
    wa: 'Hi, I have existing footage and I’d like to discuss editing with Dignitas Studio.',
    sections: [
      { kind: 'post' },
      { kind: 'text', title: 'Bring what you have', body: [
        'You can send us photos or footage shot by someone else. Tell us roughly how much there is and what you want made from it.',
        'We will say what is possible, how the files should reach us, and send a private quotation.',
      ] },
      { kind: 'faq', items: [
        { q: 'Do you only edit your own shoots?', a: 'No. Existing photos and footage are welcome.' },
        { q: 'How do I send large files?', a: 'Message us first. We will agree the safest way to share them before anything is sent.' },
      ] },
      { kind: 'cta' },
    ],
    related: ['/wedding-film-editing', '/photo-retouching', '/video-editing-colour-grading'],
  },
  // ---- Placeholders: live for visitors, noindex until real evidence exists ----
  ...([
    ['/mehndi-photography', 'Mehndi photography', 'celebrations-02', 'Mehndi floor with dancing guests', ['celebrations', 'bridal']],
    ['/baraat-photography', 'Baraat photography', 'celebrations-08', 'Groom arriving with his baraat', ['celebrations', 'couple']],
    ['/nikah-photography', 'Nikah photography', 'ceremonies-07', 'Nikah papers being signed at a low table', ['ceremonies']],
    ['/walima-photography', 'Walima photography', 'celebrations-06', 'Walima hall set for guests', ['couple', 'celebrations']],
  ] as const).map(([path, name, hero, heroAlt, ids]): Landing => ({
    path,
    layout: 'story',
    focus: path.slice(1).split('-')[0],
    index: false,
    name,
    title: `${name} | Dignitas Studio`,
    description: `${name} by Dignitas Studio. Message us on WhatsApp to discuss your function.`,
    h1: name,
    sub: 'Planned around how your family runs the function.',
    hero,
    heroAlt,
    intent: 'production',
    wa: `Hi, I’d like to discuss ${name.toLowerCase()} with Dignitas Studio.`,
    sections: [{ kind: 'collections', ids: [...ids] }, { kind: 'alveena' }, WEDDING_FAQ, { kind: 'cta' }],
    related: ['/wedding-photography', '/alveenas-studio'],
  })),
  ...([
    ['/product-photography', 'Product photography', 'products', 'Leather goods styled on a stone plinth'],
    ['/fashion-photography', 'Fashion photography', 'campaign', 'Menswear model in a charcoal sherwani walking through hard shadows'],
    ['/food-photography', 'Food and hospitality photography', 'food', 'Karahi and naan on a dark restaurant table'],
    ['/corporate-event-photography', 'Corporate and event photography', 'hotel', 'Hotel lounge with brass lamps and green velvet chairs in morning light'],
  ] as const).map(([path, name, hero, heroAlt]): Landing => ({
    path,
    layout: 'showcase',
    focus: path.slice(1).split('-')[0],
    index: false,
    name,
    title: `${name} | Dignitas Studio`,
    description: `${name} by Dignitas Studio. Message us on WhatsApp to discuss your brief.`,
    h1: name,
    sub: 'Tell us what you sell and where the pictures will be used.',
    hero,
    heroAlt,
    intent: 'production',
    wa: `Hi, I’d like to discuss ${name.toLowerCase()} with Dignitas Studio.`,
    sections: [{ kind: 'commercial' }, { kind: 'post' }, { kind: 'cta' }],
    related: ['/commercial-photography', '/photo-retouching'],
  })),
  ...([
    ['/wedding-film-editing', 'Wedding film editing', 'I have wedding footage and I’d like to discuss a film edit'],
    ['/photo-retouching', 'Photo retouching', 'I have photos I’d like retouched'],
    ['/video-editing-colour-grading', 'Video editing and colour grading', 'I have footage that needs editing and colour grading'],
  ] as const).map(([path, name, ask]): Landing => ({
    path,
    layout: 'transform',
    focus: path.slice(1).split('-')[0],
    index: false,
    name,
    title: `${name} | Dignitas Studio`,
    description: `${name} by Dignitas Studio, including footage and photos you already have.`,
    h1: name,
    sub: 'For our shoots or footage you already have.',
    hero: 'couple-02',
    heroAlt: 'Couple seated on a decorated stage',
    intent: 'post',
    wa: `Hi, ${ask}. Can Dignitas Studio help?`,
    sections: [{ kind: 'post' }, { kind: 'cta' }],
    related: ['/post-production'],
  })),
];

export const ALL_PAGES = [HOME, ...LANDINGS];
export const landingByPath = (path: string) => ALL_PAGES.find((l) => l.path === path);
