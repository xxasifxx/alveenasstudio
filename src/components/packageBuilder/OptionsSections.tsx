import type { PackageDef } from "@/lib/packageBuilder/catalog";
import type { Quote } from "@/lib/packageBuilder/pricing";
import { pkr } from "@/lib/packageBuilder/pricing";
import type { BuilderState } from "@/lib/packageBuilder/state";
import { Option, PriceTag, Stepper, Thumb } from "./controls";

/** Drawer bodies: the page owns the folding chrome, these render the rows.
 *  Every option row, price and sample plate is read from the package. */
interface Props {
  pkg: PackageDef;
  s: BuilderState;
  q: Quote;
  set: (fn: (s: BuilderState) => BuilderState) => void;
}

const stack = "grid";

const FILM_MAX = 7;

/** One row per day: off-camera lighting rides on the days the family
 *  sets, and days with a ticked moment that needs it arrive switched on. */
export function LightingBody({ pkg, s, q, set }: Props) {
  return (
    <>
      <div className={stack}>
        {q.days.map((d) => {
          const auto = d.day.rituals.some((r) => r.lights && s.ticks[r.key]);
          return (
            <Option
              key={d.day.key}
              type="checkbox"
              checked={d.lit}
              disabled={!d.covered}
              hint="Tick a moment on this day first."
              onChange={(v) => set((p) => ({ ...p, litDays: { ...p.litDays, [d.day.key]: v } }))}
              label={d.day.title}
              detail={auto ? "Lit automatically by a ticked moment on this day." : d.date ? undefined : "Date to confirm"}
              price={<PriceTag amount={pkg.rates.lighting} unit="per day" />}
            />
          );
        })}
      </div>
      <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[color:var(--pb-stone)]">{pkg.lightingNote}</p>
      <div>
        <Option
          type="checkbox"
          image={pkg.optionImages.popup}
          checked={s.popup}
          onChange={(v) => set((p) => ({ ...p, popup: v }))}
          label="Custom pop-up portrait session"
          detail="A small backdrop set up beside the stage for guest and family portraits. Final price depends on the set you choose."
          price={<PriceTag amount={pkg.rates.popupFrom} from />}
        />
      </div>
    </>
  );
}

/** Extra glass a shooter carries beyond the default zoom, priced flat. */
export function LensBody({ pkg, s, q, set }: Props) {
  const anyCovered = q.coveredCount > 0;
  return (
    <div className={stack}>
      {pkg.lenses.map((l) => (
        <Option
          key={l.key}
          type="checkbox"
          image={pkg.optionImages[l.key]}
          checked={!!s.lenses[l.key]}
          disabled={!anyCovered}
          hint="Tick a moment on any day first."
          onChange={(v) => set((p) => ({ ...p, lenses: { ...p.lenses, [l.key]: v } }))}
          label={l.label}
          detail={l.detail}
          price={<PriceTag amount={l.price} />}
        />
      ))}
    </div>
  );
}

export function DeliverablesBody({ pkg, s, set }: Props) {
  return (
    <div className={stack}>
      <div className="grid gap-4 border-b border-[color:var(--pb-rule)] py-3.5 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-start md:gap-8">
        <Thumb image={pkg.optionImages.highlight} />
        <div>
          <p className="text-base leading-snug text-[color:var(--pb-ink)]">Highlight films</p>
          <p className="mt-1 text-sm leading-relaxed text-[color:var(--pb-stone)]">
            Short edited films of the moments you want highlighted. Which moments each one cuts from is settled with the editor after booking.
          </p>
          <p className="mt-1">
            <PriceTag amount={pkg.rates.highlight} unit="per film" />
          </p>
        </div>
        <Stepper
          value={s.highlights}
          max={FILM_MAX}
          onChange={(n) => set((p) => ({ ...p, highlights: n }))}
          label="Highlight films"
        />
      </div>
      <Option
        type="checkbox"
        image={pkg.optionImages.priority}
        checked={s.priority}
        onChange={(v) => set((p) => ({ ...p, priority: v }))}
        label="Priority Delivery"
        detail="A teaser within 48 hours and the edited photographs within 7 days."
        price={<PriceTag amount={pkg.rates.priority} />}
      />
      <Option
        type="checkbox"
        image={pkg.optionImages.archival}
        checked={s.archival}
        onChange={(v) => set((p) => ({ ...p, archival: v }))}
        label="Full ceremony film"
        detail="A 45 to 60 minute multi-camera record of the ceremonies, kept whole for the family."
        price={<PriceTag amount={pkg.rates.archival} />}
      />
      <Option
        indent
        type="checkbox"
        image={pkg.optionImages.interview}
        checked={s.interview}
        disabled={!s.archival}
        hint="Add the full ceremony film first."
        onChange={(v) => set((p) => ({ ...p, interview: v }))}
        label="Sit-down interviews"
        detail="Short recorded conversations with the couple and parents."
        price={<PriceTag amount={pkg.rates.interview} />}
      />
      <Option
        indent
        type="checkbox"
        image={pkg.optionImages.multimic}
        checked={s.multimic}
        disabled={!s.archival}
        hint="Add the full ceremony film first."
        onChange={(v) => set((p) => ({ ...p, multimic: v }))}
        label="Multi-mic ceremony audio"
        detail="Lavalier microphones so the qubool hai and the du'as are heard clearly."
        price={<PriceTag amount={pkg.rates.multimic} />}
      />
    </div>
  );
}

/** Albums are quantities only: the layout focus is design work decided
 *  after booking, never a priced choice. */
export function AlbumsBody({ pkg, s, set }: Props) {
  return (
    <ul className="divide-y divide-[color:var(--pb-rule)] border-b border-[color:var(--pb-rule)]">
      {pkg.albums.map((a) => (
        <li key={a.key} className="grid gap-4 py-5 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-start md:gap-8">
          <Thumb image={a.image} />
          <div>
            <p className="text-base leading-snug text-[color:var(--pb-ink)]">{a.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-[color:var(--pb-stone)]">{a.detail}</p>
            <p className="mt-1">
              <PriceTag amount={a.price} unit="each" />
            </p>
          </div>
          <Stepper
            value={s.albums[a.key]}
            max={pkg.albumMax}
            onChange={(n) => set((p) => ({ ...p, albums: { ...p.albums, [a.key]: n } }))}
            label={a.label}
          />
        </li>
      ))}
    </ul>
  );
}

export function PrivacyBody({ pkg, s, set }: Props) {
  return (
    <div role="radiogroup" aria-labelledby="privacy-h" className={stack}>
      <Option
        type="radio"
        name="privacy"
        image={pkg.optionImages.nda}
        checked={s.privacy === "nda"}
        onChange={() => set((p) => ({ ...p, privacy: "nda" }))}
        label="In-house editing under NDA"
        detail="Every photograph and film is edited by our own team under a signed non-disclosure agreement."
        price={<PriceTag amount={0} />}
      />
      <Option
        type="radio"
        name="privacy"
        image={pkg.optionImages.custodian}
        checked={s.privacy === "custodian"}
        onChange={() => set((p) => ({ ...p, privacy: "custodian" }))}
        label="Female data custodian"
        detail="One female editor holds the files from card offload to final delivery."
        price={<PriceTag amount={pkg.rates.custodian} />}
      />
    </div>
  );
}
