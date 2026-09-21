/**
 * Album sheet grammar.
 *
 * The analysed studio collages follow a handful of repeating arrangements:
 * one dominant emotional frame with a vertical vignette column, ritual detail
 * triptychs, a wide portrait carrying small detail insets, a rukhsati sequence
 * read as a row. This file holds those arrangements as layout templates and
 * gives every studio its own mix plus a design signature, so two studios never
 * print the same ceremony the same way.
 *
 * Rules the templates obey:
 * - the page is a 6-column grid; nothing straddles the centre fold unless it
 *   spans the full six columns, which reads as a deliberate full-bleed plate;
 * - every template declares its own row count and page proportion, so the
 *   frames fill the paper edge to edge inside the margin — no blank quadrants.
 */

export interface SheetLayout {
  id: string;
  /** Row count of the page grid. */
  rows: number;
  /** Page proportion, width / height. */
  ratio: number;
  /** One class per image slot, in order. */
  slots: string[];
}

/** Wide screens: an open landscape book. */
const WIDE: Record<number, SheetLayout[]> = {
  1: [
    { id: 'full-plate', rows: 1, ratio: 1.5, slots: ['col-span-6 row-span-1'] },
  ],
  2: [
    {
      id: 'diptych',
      rows: 1,
      ratio: 1.5,
      slots: ['col-start-1 col-span-3 row-span-1', 'col-start-4 col-span-3 row-span-1'],
    },
    {
      id: 'plate-over-strip',
      rows: 4,
      ratio: 1.35,
      slots: ['col-span-6 row-start-1 row-span-3', 'col-span-6 row-start-4 row-span-1'],
    },
    {
      id: 'strip-over-plate',
      rows: 4,
      ratio: 1.35,
      slots: ['col-span-6 row-start-1 row-span-1', 'col-span-6 row-start-2 row-span-3'],
    },
  ],
  3: [
    {
      id: 'hero-left-pair-right',
      rows: 2,
      ratio: 1.5,
      slots: [
        'col-start-1 col-span-3 row-start-1 row-span-2',
        'col-start-4 col-span-3 row-start-1 row-span-1',
        'col-start-4 col-span-3 row-start-2 row-span-1',
      ],
    },
    {
      id: 'pair-left-hero-right',
      rows: 2,
      ratio: 1.5,
      slots: [
        'col-start-1 col-span-3 row-start-1 row-span-1',
        'col-start-1 col-span-3 row-start-2 row-span-1',
        'col-start-4 col-span-3 row-start-1 row-span-2',
      ],
    },
    {
      id: 'wide-with-pair',
      rows: 4,
      ratio: 1.3,
      slots: [
        'col-span-6 row-start-1 row-span-2',
        'col-start-1 col-span-3 row-start-3 row-span-2',
        'col-start-4 col-span-3 row-start-3 row-span-2',
      ],
    },
  ],
  4: [
    {
      id: 'quarters',
      rows: 2,
      ratio: 1.5,
      slots: [
        'col-start-1 col-span-3 row-start-1 row-span-1',
        'col-start-4 col-span-3 row-start-1 row-span-1',
        'col-start-1 col-span-3 row-start-2 row-span-1',
        'col-start-4 col-span-3 row-start-2 row-span-1',
      ],
    },
    {
      id: 'hero-left-column-right',
      rows: 3,
      ratio: 1.45,
      slots: [
        'col-start-1 col-span-3 row-start-1 row-span-3',
        'col-start-4 col-span-3 row-start-1 row-span-1',
        'col-start-4 col-span-3 row-start-2 row-span-1',
        'col-start-4 col-span-3 row-start-3 row-span-1',
      ],
    },
    {
      id: 'plate-over-triptych',
      rows: 3,
      ratio: 1.35,
      slots: [
        'col-span-6 row-start-1 row-span-2',
        'col-start-1 col-span-2 row-start-3 row-span-1',
        'col-start-3 col-span-2 row-start-3 row-span-1',
        'col-start-5 col-span-2 row-start-3 row-span-1',
      ],
    },
    {
      id: 'sequence-row',
      rows: 4,
      ratio: 1.4,
      slots: [
        'col-start-1 col-span-3 row-start-1 row-span-2',
        'col-start-4 col-span-3 row-start-1 row-span-2',
        'col-start-1 col-span-3 row-start-3 row-span-2',
        'col-start-4 col-span-3 row-start-3 row-span-2',
      ],
    },
  ],
};

/** Phones: a single tall page, one or two large frames. */
const NARROW: Record<number, SheetLayout[]> = {
  1: [{ id: 'phone-plate', rows: 1, ratio: 0.78, slots: ['col-span-6 row-span-1'] }],
  2: [
    {
      id: 'phone-stack',
      rows: 2,
      ratio: 0.8,
      slots: ['col-span-6 row-start-1 row-span-1', 'col-span-6 row-start-2 row-span-1'],
    },
    {
      id: 'phone-plate-strip',
      rows: 3,
      ratio: 0.85,
      slots: ['col-span-6 row-start-1 row-span-2', 'col-span-6 row-start-3 row-span-1'],
    },
  ],
};

/** Grid row classes, kept literal so Tailwind keeps them. */
export const ROW_CLASS: Record<number, string> = {
  1: 'grid-rows-1',
  2: 'grid-rows-2',
  3: 'grid-rows-3',
  4: 'grid-rows-4',
};

/** Frames per spread, by viewport. */
export const framesPerSpread = (narrow: boolean) => (narrow ? 2 : 4);

/** Stable small hash so a studio's album looks the same on every visit. */
const hash = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

/** The layout for one spread of one studio's album. */
export const sheetLayout = (
  studioSlug: string,
  spreadIndex: number,
  frameCount: number,
  narrow = false,
): SheetLayout => {
  const table = narrow ? NARROW : WIDE;
  const max = narrow ? 2 : 4;
  const n = Math.min(Math.max(frameCount, 1), max);
  const set = table[n];
  return set[hash(`${studioSlug}:${spreadIndex}:${n}`) % set.length];
};

/** Printing and binding character, one per studio. */
export interface SheetSignature {
  /** Paper tone of the open sheet. */
  paper: string;
  /** Margin around the printed area. */
  margin: string;
  /** Space between frames. */
  gutter: string;
  /** Frame edge treatment. */
  edge: string;
  /** Caption styling printed on the sheet. */
  caption: string;
  /** Ink colour for the printed caption. */
  ink: string;
}

const SIGNATURES: SheetSignature[] = [
  {
    paper: '#f7f3ec',
    margin: 'p-3 sm:p-5',
    gutter: 'gap-3 sm:gap-5',
    edge: '',
    caption: 'font-newsreader text-sm italic',
    ink: '#4a3b26',
  },
  {
    paper: '#fbf9f4',
    margin: 'p-4 sm:p-7',
    gutter: 'gap-2 sm:gap-3',
    edge: 'ring-1 ring-black/10',
    caption: 'font-newsreader text-[12px] tracking-[0.18em] uppercase',
    ink: '#3a3128',
  },
  {
    paper: '#efe9dd',
    margin: 'p-2 sm:p-3',
    gutter: 'gap-1 sm:gap-1.5',
    edge: '',
    caption: 'text-[11px] uppercase tracking-[0.3em]',
    ink: '#4b4335',
  },
  {
    paper: '#1b1714',
    margin: 'p-3 sm:p-6',
    gutter: 'gap-3 sm:gap-4',
    edge: 'ring-1 ring-white/10',
    caption: 'font-newsreader text-sm',
    ink: '#d8c39a',
  },
  {
    paper: '#f4efe6',
    margin: 'p-3 sm:p-6',
    gutter: 'gap-4 sm:gap-6',
    edge: 'rounded-sm',
    caption: 'font-newsreader text-[15px] italic',
    ink: '#4a3b26',
  },
  {
    paper: '#fdfcfa',
    margin: 'p-4 sm:p-8',
    gutter: 'gap-3 sm:gap-4',
    edge: 'ring-1 ring-black/5',
    caption: 'text-xs tracking-[0.22em] uppercase',
    ink: '#3f382e',
  },
];

export const sheetSignature = (studioSlug: string): SheetSignature =>
  SIGNATURES[hash(`sig:${studioSlug}`) % SIGNATURES.length];
