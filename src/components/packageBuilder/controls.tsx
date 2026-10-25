import { useState, type ReactNode } from "react";
import { ChevronDown, Minus, Plus } from "lucide-react";
import type { OptionImage } from "@/lib/packageBuilder/catalog";
import { pkr } from "@/lib/packageBuilder/pricing";

/**
 * Category fold. The whole header is the toggle and carries the live
 * subtotal; the body enters with opacity plus a small translate, never a
 * height animation.
 */
export function Drawer({
  id,
  title,
  intro,
  summary,
  subtotal,
  open,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  summary?: string;
  subtotal: number;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-h`} className="border-t border-[color:var(--pb-rule)] first:border-t-0">
      <h2 id={`${id}-h`}>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-p`}
          className="flex w-full items-center justify-between gap-4 py-6 text-start"
        >
          <span className="min-w-0">
            <span className="block font-newsreader text-2xl leading-tight text-[color:var(--pb-ink)] sm:text-[1.75rem]">{title}</span>
            {summary && <span className="mt-1 block text-sm leading-relaxed text-[color:var(--pb-stone)]">{summary}</span>}
          </span>
          <span className="flex flex-none items-center gap-3">
            {subtotal > 0 && <span className="pb-num whitespace-nowrap text-base text-[color:var(--pb-ink)]">{pkr(subtotal)}</span>}
            <ChevronDown
              className={`h-5 w-5 flex-none text-[color:var(--pb-stone)] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
              strokeWidth={1.5}
              aria-hidden
            />
          </span>
        </button>
      </h2>
      {open && (
        <div id={`${id}-p`} role="region" aria-labelledby={`${id}-h`} className="pb-fold-body pb-10">
          {intro && <p className="mb-6 max-w-[65ch] text-base leading-relaxed text-[color:var(--pb-stone)]">{intro}</p>}
          {children}
        </div>
      )}
    </section>
  );
}

export function PriceTag({ amount, unit, from }: { amount: number; unit?: string; from?: boolean }) {
  return (
    <span className="pb-num whitespace-nowrap text-base text-[color:var(--pb-ink)]">
      {amount === 0 ? "Included" : `${from ? "From " : "+ "}${pkr(amount)}`}
      {unit && amount > 0 && <span className="text-[color:var(--pb-stone)]"> {unit}</span>}
    </span>
  );
}

/**
 * Sample-style plate: the tone paints instantly, the image fades in over it.
 * Decorative by design: the row label carries the meaning, so alt stays empty.
 */
export function Thumb({ image, className = "" }: { image: OptionImage; className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const src = `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(image.prompt)}&image_size=square_hd`;
  return (
    <span
      aria-hidden
      className={`relative block h-16 w-16 flex-none overflow-hidden rounded-sm bg-[color:var(--pb-paper)] sm:h-[4.75rem] sm:w-[4.75rem] ${className}`}
      style={{ backgroundColor: image.tone }}
    >
      <img
        src={src}
        alt=""
        width={76}
        height={76}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </span>
  );
}

interface OptionProps {
  type: "checkbox" | "radio";
  name?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  detail?: string;
  price?: ReactNode;
  disabled?: boolean;
  hint?: string;
  indent?: boolean;
  image?: OptionImage;
}

/** One ledger row. The whole row is the 44px+ hit target; the input stays in the tab order. */
export function Option({ type, name, checked, onChange, label, detail, price, disabled, hint, indent, image }: OptionProps) {
  return (
    <label
      className={[
        "pb-opt group flex min-h-[52px] cursor-pointer items-center gap-4 border-b border-[color:var(--pb-rule)] py-3.5 transition-colors duration-150",
        checked ? "pb-opt-on" : "",
        disabled ? "cursor-not-allowed opacity-55" : "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[color:var(--pb-hover)]",
        indent ? "ps-5 sm:ps-6" : "",
      ].join(" ")}
    >
      <input
        type={type}
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span className="pb-mark h-3.5 w-3.5 flex-none" aria-hidden />
      {image && <Thumb image={image} />}
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="text-base leading-snug text-[color:var(--pb-ink)]">{label}</span>
          {price}
        </span>
        {detail && <span className="mt-1 block text-sm leading-relaxed text-[color:var(--pb-stone)]">{detail}</span>}
        {disabled && hint && <span className="mt-1 block text-sm leading-relaxed text-[color:var(--pb-stone)]">{hint}</span>}
      </span>
    </label>
  );
}

export function Stepper({ value, max, onChange, label, disabled }: { value: number; max: number; onChange: (n: number) => void; label: string; disabled?: boolean }) {
  const btn =
    "pb-press inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] text-[color:var(--pb-ink)] disabled:cursor-not-allowed disabled:opacity-40 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color:var(--pb-stone)]";
  return (
    <div role="group" aria-label={label} className="inline-flex items-center gap-1">
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={disabled || value <= 0} aria-label={`One fewer: ${label}`}>
        <Minus className="h-4 w-4" strokeWidth={1.5} aria-hidden />
      </button>
      <output aria-live="polite" className="w-10 text-center text-base tabular-nums">
        {value}
      </output>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={disabled || value >= max} aria-label={`One more: ${label}`}>
        <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden />
      </button>
    </div>
  );
}

export function SampleImage({ prompt, alt, tone, ratio = "landscape_4_3" }: { prompt: string; alt: string; tone?: string; ratio?: string }) {
  const [loaded, setLoaded] = useState(false);
  const src = `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${ratio}`;
  return (
    <figure className="m-0">
      <span
        className="block aspect-[16/9] w-full overflow-hidden rounded-md bg-[color:var(--pb-rule)] sm:aspect-[4/3]"
        style={tone ? { backgroundColor: tone } : undefined}
      >
        <img
          src={src}
          alt={alt}
          width={960}
          height={720}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-opacity duration-300 ease-out ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      </span>
      <figcaption className="mt-2 text-sm text-[color:var(--pb-stone)]">Sample style, AI-generated</figcaption>
    </figure>
  );
}
