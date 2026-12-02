import crestAsset from '@/assets/dignitas-crest.png.asset.json';

/** The Dignitas crest beside the words Dignitas Studio. */
export const STUDIO_NAME = 'Dignitas Studio';

const StudioMark = ({ size = 'h-9 w-9', className = '' }: { size?: string; className?: string }) => (
  <span className={`flex items-center gap-3 ${className}`}>
    <img src={crestAsset.url} alt="" aria-hidden="true" width={256} height={256} className={`${size} shrink-0`} />
    <span lang="en" className="font-display text-xl tracking-[0.08em] whitespace-nowrap">{STUDIO_NAME}</span>
  </span>
);

export default StudioMark;
