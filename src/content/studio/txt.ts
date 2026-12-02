import { LANG } from '@/i18n';

/** Plain English, or English with a written Urdu twin. */
export type Txt = string | { en: string; ur: string };
export const t = (x: Txt): string => (typeof x === 'string' ? x : LANG === 'ur' ? x.ur : x.en);
