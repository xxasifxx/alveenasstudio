import crestAsset from '@/assets/dignitas-crest.png.asset.json';
import { copy, LANG } from '@/i18n';

/**
 * The one brand lockup used by the navbar, footer, loader and error screen.
 * Mark = the founder-supplied Dignitas crest (gold on ink), kept small.
 * Name = Photo Studio Network; the subline states the parentage.
 */
export const BRAND_NAME = 'Photo Studio Network';

const T = copy({
  en: { sub: 'a Dignitas project' },
  ur: { sub: 'ڈگنیٹاس کا ایک پروجیکٹ' },
});

type Props = {
  /** Tailwind size classes for the crest chip. */
  chip?: string;
  /** Tailwind classes for the brand name. */
  name?: string;
  /** Tailwind classes for the parentage line. */
  sub?: string;
  /** Hide the parentage line (tight mobile bars). */
  showSub?: boolean;
  className?: string;
};

const BrandLockup = ({
  chip = 'h-8 w-8',
  name = 'text-lg',
  sub = 'text-[10px]',
  showSub = true,
  className = '',
}: Props) => (
  <span className={`flex items-center gap-2.5 ${className}`}>
    <img
      src={crestAsset.url}
      alt=""
      aria-hidden="true"
      width={256}
      height={256}
      className={`${chip} shrink-0 border border-bronze/40`}
    />
    <span className="flex flex-col leading-none">
      <span lang="en" className={`font-newsreader tracking-wide whitespace-nowrap ${name}`}>
        {BRAND_NAME}
      </span>
      {showSub && (
        <span
          lang={LANG === 'ur' ? 'ur' : 'en'}
          className={`mt-1.5 opacity-70 ${LANG === 'ur' ? '' : 'uppercase tracking-[0.14em]'} ${sub}`}
        >
          {T.sub}
        </span>
      )}
    </span>
  </span>
);

export default BrandLockup;
