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
 * Slots are classes on a 6-column, 4-row page grid.
 */

export interface SheetLayout {
  id: string;
  /** One class per image slot, in order. */
  slots: string[];
}

/** Layout templates grouped by how many frames the spread carries. */
const TEMPLATES: Record<number, SheetLayout[]> = {
  1: [
    { id: 'full-bleed', slots: ['col-span-6 row-span-4'] },
    { id: 'centred-plate', slots: ['col-span-4 col-start-2 row-span-4'] },
  ],
  2: [
    { id: 'hero-vignette', slots: ['col-span-4 row-span-4', 'col-span-2 row-span-4'] },
    { id: 'diptych', slots: ['col-span-3 row-span-4', 'col-span-3 row-span-4'] },
    { id: 'wide-over-detail', slots: ['col-span-6 row-span-3', 'col-span-3 col-start-4 row-span-1'] },
    { id: 'plate-and-inset', slots: ['col-span-5 row-span-4', 'col-span-2 col-start-5 row-span-2 row-start-3 self-end'] },
  ],
  3: [
    { id: 'hero-column', slots: ['col-span-4 row-span-4', 'col-span-2 row-span-2', 'col-span-2 row-span-2'] },
    { id: 'triptych', slots: ['col-span-2 row-span-4', 'col-span-2 row-span-4', 'col-span-2 row-span-4'] },
    { id: 'offset-stack', slots: ['col-span-4 row-span-3', 'col-span-2 row-span-3', 'col-span-4 col-start-3 row-span-1'] },
    { id: 'wide-with-pair', slots: ['col-span-6 row-span-2', 'col-span-3 row-span-2', 'col-span-3 row-span-2'] },
    { id: 'sequence-row', slots: ['col-span-2 row-span-3 self-end', 'col-span-2 row-span-4', 'col-span-2 row-span-3'] },
  ],
  4: [
    { id: 'anchor-grid', slots: ['col-span-4 row-span-3', 'col-span-2 row-span-2', 'col-span-2 row-span-1', 'col-span-4 row-span-1'] },
    { id: 'filmstrip', slots: ['col-span-6 row-span-3', 'col-span-2 row-span-1', 'col-span-2 row-span-1', 'col-span-2 row-span-1'] },
    { id: 'quarters-offset', slots: ['col-span-3 row-span-3', 'col-span-3 row-span-2', 'col-span-2 row-span-1', 'col-span-4 row-span-2'] },
    { id: 'portrait-pair-corner', slots: ['col-span-2 row-span-4', 'col-span-2 row-span-4', 'col-span-2 row-span-2', 'col-span-2 row-span-2'] },
  ],
};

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
): SheetLayout => {
  const n = Math.min(Math.max(frameCount, 1), 4);
  const set = TEMPLATES[n];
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
  /** Caption styling under the sheet. */
  caption: string;
}

const SIGNATURES: SheetSignature[] = [
  {
    paper: '#f7f3ec',
    margin: 'p-3 sm:p-5',
    gutter: 'gap-3 sm:gap-5',
    edge: '',
    caption: 'font-newsreader text-sm italic',
  },
  {
    paper: '#fbf9f4',
    margin: 'p-5 sm:p-9',
    gutter: 'gap-2 sm:gap-3',
    edge: 'ring-1 ring-black/10',
    caption: 'font-newsreader text-[13px] tracking-[0.18em] uppercase',
  },
  {
    paper: '#efe9dd',
    margin: 'p-2 sm:p-3',
    gutter: 'gap-1 sm:gap-1.5',
    edge: '',
    caption: 'text-[11px] uppercase tracking-[0.3em]',
  },
  {
    paper: '#1b1714',
    margin: 'p-4 sm:p-7',
    gutter: 'gap-3 sm:gap-4',
    edge: 'ring-1 ring-white/10',
    caption: 'font-newsreader text-sm',
  },
  {
    paper: '#f4efe6',
    margin: 'p-4 sm:p-6',
    gutter: 'gap-4 sm:gap-7',
    edge: 'rounded-sm',
    caption: 'font-newsreader text-[15px] italic',
  },
  {
    paper: '#fdfcfa',
    margin: 'p-6 sm:p-10',
    gutter: 'gap-3 sm:gap-4',
    edge: 'ring-1 ring-black/5',
    caption: 'text-xs tracking-[0.22em] uppercase',
  },
];

export const sheetSignature = (studioSlug: string): SheetSignature =>
  SIGNATURES[hash(`sig:${studioSlug}`) % SIGNATURES.length];
