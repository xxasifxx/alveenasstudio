import { useId, useState } from "react";
import type { PackageDef } from "@/lib/packageBuilder/catalog";
import { addDays, formatDate, formatTime, pkr, type DayQuote } from "@/lib/packageBuilder/pricing";
import type { BuilderState } from "@/lib/packageBuilder/state";
import { Option, PriceTag, SampleImage, Stepper } from "./controls";

const TIME_STEPS = Array.from({ length: (1440 - 360) / 15 + 1 }, (_, i) => 360 + i * 15);

const hm = (min: number) => `${Math.floor(min / 60)}h ${String(min % 60).padStart(2, "0")}m`;

const field =
  "h-11 w-full rounded-sm border border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] px-3 text-base tabular-nums text-[color:var(--pb-ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color:var(--pb-stone)]";

const modeBtn = (active: boolean) =>
  `pb-press inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-sm border px-4 text-sm ${
    active
      ? "border-[color:var(--pb-ink)] bg-[color:var(--pb-paper)] font-medium text-[color:var(--pb-ink)]"
      : "border-[color:var(--pb-rule)] text-[color:var(--pb-stone)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color:var(--pb-stone)]"
  }`;

const CREW_MAX = 6;

interface Props {
  pkg: PackageDef;
  q: DayQuote;
  s: BuilderState;
  drive: boolean;
  set: (fn: (s: BuilderState) => BuilderState) => void;
}

export function DayBlock({ pkg, q, s, drive, set }: Props) {
  const { day } = q;
  const uid = useId();
  const [open, setOpen] = useState(!day.optional || q.covered || !!s.dates[day.key]);
  const allTicked = day.rituals.every((r) => s.ticks[r.key]);
  const options = TIME_STEPS.includes(q.start) && TIME_STEPS.includes(q.end) ? TIME_STEPS : [...new Set([...TIME_STEPS, q.start, q.end])].sort((a, b) => a - b);
  const label = (m: number) => (m === 1440 ? "Midnight" : formatTime(m));
  const sel = s.crew[day.key] ?? { f: 0, m: 0 };

  const setTime = (part: "start" | "end", v: number) =>
    set((p) => ({ ...p, times: { ...p.times, [day.key]: { ...p.times[day.key], [part]: v } } }));
  const setCrew = (part: "f" | "m", n: number) =>
    set((p) => ({ ...p, crew: { ...p.crew, [day.key]: { ...p.crew[day.key], [part]: n } } }));

  /** Ticking a moment pulls its day in; a moment that needs lighting
   *  switches that day's lighting on at the same time. */
  const setTicks = (keys: string[], value: boolean) =>
    set((p) => {
      const ticks = { ...p.ticks, ...Object.fromEntries(keys.map((k) => [k, value])) };
      const justifies = day.rituals.some((r) => r.lights && ticks[r.key]);
      if (value && justifies && !p.litDays[day.key]) return { ...p, ticks, litDays: { ...p.litDays, [day.key]: true } };
      return { ...p, ticks };
    });

  const remove = () => {
    set((p) => ({
      ...p,
      ticks: { ...p.ticks, ...Object.fromEntries(day.rituals.map((r) => [r.key, false])) },
      crew: { ...p.crew, [day.key]: { f: 1, m: 0 } },
      litDays: { ...p.litDays, [day.key]: day.rituals.some((r) => !!r.lights) },
      drone: { ...p.drone, [day.key]: false },
      dates: { ...p.dates, [day.key]: null },
      times: { ...p.times, [day.key]: { start: day.start, end: day.end } },
    }));
    setOpen(false);
  };

  const withDrive = q.spanMin + (drive && q.covered ? day.driveMin : 0);

  return (
    <article aria-labelledby={`${uid}-t`} className="border-t border-[color:var(--pb-rule)] py-10">
      <div className={day.image ? "grid gap-6 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-8" : ""}>
        <div className="min-w-0">
          <h3 id={`${uid}-t`} className="font-newsreader text-2xl leading-tight">
            {day.title}
          </h3>
          <p className="mt-1 text-base text-[color:var(--pb-stone)]">
            {q.date ? formatDate(q.date) : day.optional ? "Optional, date to confirm" : "Date to confirm"}
            {day.place ? `, ${day.place}` : ""}
          </p>
          {day.note && <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[color:var(--pb-stone)]">{day.note}</p>}
          {day.optional && !open && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="pb-press mt-5 inline-flex h-11 items-center rounded-sm border border-[color:var(--pb-ink)] px-5 text-base text-[color:var(--pb-ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[color:var(--pb-paper)]"
            >
              Add {day.title}
            </button>
          )}
        </div>
        {day.image && <SampleImage prompt={day.image.prompt} alt={day.image.alt} tone={day.image.tone} />}
      </div>

      {open && (
        <div className="mt-8 space-y-8">
          <div className={`grid gap-4 ${day.optional ? "sm:grid-cols-3" : "grid-cols-2 sm:max-w-md"}`}>
            {day.optional && (
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor={`${uid}-d`} className="mb-1.5 block text-sm text-[color:var(--pb-ink)]">
                  Date
                </label>
                <input
                  id={`${uid}-d`}
                  type="date"
                  className={field}
                  min={pkg.anchorDate ? addDays(pkg.anchorDate, -63) : undefined}
                  max={pkg.anchorDate ? addDays(pkg.anchorDate, 63) : undefined}
                  value={s.dates[day.key] ?? ""}
                  onChange={(e) => set((p) => ({ ...p, dates: { ...p.dates, [day.key]: e.target.value || null } }))}
                />
              </div>
            )}
            {(["start", "end"] as const).map((part) => (
              <div key={part}>
                <label htmlFor={`${uid}-${part}`} className="mb-1.5 block text-sm text-[color:var(--pb-ink)]">
                  {part === "start" ? "First capture" : "Final wrap"}
                </label>
                <select id={`${uid}-${part}`} className={field} value={q[part]} onChange={(e) => setTime(part, Number(e.target.value))}>
                  {options.map((m) => (
                    <option key={m} value={m}>
                      {label(m)}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <p className="-mt-4 text-sm tabular-nums text-[color:var(--pb-stone)]" aria-live="polite">
            {q.invalidTime ? (
              <span className="text-[color:var(--pb-ink)]">Final wrap must come after first capture.</span>
            ) : (
              <>
                {hm(q.spanMin)} from first capture to wrap
                {drive && q.covered ? `, ${hm(withDrive)} with the run to the venue counted in` : ""}. Standard shift is
                5h 00m; setup and pack-down sit outside it.
                {q.overtimeCost > 0 && (
                  <span className="mt-1 block text-[color:var(--pb-ink)]">
                    Overtime: {q.overtimeHours} {q.overtimeHours === 1 ? "hour" : "hours"} for {q.overtimePeople}{" "}
                    {q.overtimePeople === 1 ? "person" : "people"}, {pkr(q.overtimeCost)}.
                  </span>
                )}
              </>
            )}
          </p>

          <div role="group" aria-labelledby={`${uid}-g`}>
            <p id={`${uid}-g`} className="mb-1.5 text-sm text-[color:var(--pb-ink)]">
              How the day gathers
            </p>
            <div className="grid max-w-md grid-cols-2">
              <button
                type="button"
                aria-pressed={q.mode === "segregated"}
                onClick={() => set((p) => ({ ...p, modes: { ...p.modes, [day.key]: "segregated" } }))}
                className={modeBtn(q.mode === "segregated")}
              >
                Segregated
              </button>
              <button
                type="button"
                aria-pressed={q.mode === "mixed"}
                onClick={() => set((p) => ({ ...p, modes: { ...p.modes, [day.key]: "mixed" } }))}
                className={`${modeBtn(q.mode === "mixed")} -ms-px`}
              >
                Mixed
              </button>
            </div>
            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[color:var(--pb-stone)]">
              {q.mode === "segregated"
                ? "A ladies-only gathering, so the crew for this day are women."
                : "A mixed gathering, so this day can take women or men."}
            </p>
          </div>

          <div role="group" aria-labelledby={`${uid}-m`}>
            <div className="mb-3 flex items-end justify-between gap-4">
              <p id={`${uid}-m`} className="text-base text-[color:var(--pb-ink)]">Moments to cover</p>
              <button
                type="button"
                onClick={() => setTicks(day.rituals.map((r) => r.key), !allTicked)}
                className="pb-press -me-2 inline-flex h-11 items-center px-2 text-sm text-[color:var(--pb-ink)] underline decoration-[color:var(--pb-rule)] underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:decoration-[color:var(--pb-ink)]"
              >
                {allTicked ? "Clear all" : "Tick all"}
              </button>
            </div>
            <div className="grid">
              {day.rituals.map((r) => (
                <Option
                  key={r.key}
                  type="checkbox"
                  checked={!!s.ticks[r.key]}
                  onChange={(v) => setTicks([r.key], v)}
                  label={r.label}
                  detail={r.lights ? "Ticks this day's lighting on." : undefined}
                />
              ))}
            </div>
          </div>

          <div role="group" aria-labelledby={`${uid}-c`} className="grid max-w-md grid-cols-2 gap-4">
            <p id={`${uid}-c`} className="col-span-2 text-base text-[color:var(--pb-ink)]">
              Crew for this day
            </p>
            <div>
              <p className="mb-1 text-sm text-[color:var(--pb-stone)]">Women, {pkr(pkg.rates.crewFemale)} each</p>
              <Stepper
                value={sel.f}
                max={CREW_MAX}
                disabled={!q.covered}
                onChange={(n) => setCrew("f", n)}
                label={`Women on ${day.title}`}
              />
            </div>
            <div>
              <p className="mb-1 text-sm text-[color:var(--pb-stone)]">
                Men, {pkr(pkg.rates.crewMale)} each
                {q.mode === "segregated" ? " (ladies-only day)" : ""}
              </p>
              <Stepper
                value={sel.m}
                max={CREW_MAX}
                disabled={!q.covered || q.mode === "segregated"}
                onChange={(n) => setCrew("m", n)}
                label={`Men on ${day.title}`}
              />
            </div>
            <p className="col-span-2 text-sm leading-relaxed text-[color:var(--pb-stone)]" aria-live="polite">
              {!q.covered
                ? "Tick a moment above and the day books its first crew member."
                : q.crew.f + q.crew.m === 1
                  ? "One crew member covers this day; raise the counts to add more."
                  : `${q.crew.f + q.crew.m} crew members cover this day.`}
            </p>
          </div>

          <Option
            type="checkbox"
            checked={q.drone}
            disabled={!q.covered}
            hint="Tick a moment on this day first."
            onChange={(v) => set((p) => ({ ...p, drone: { ...p.drone, [day.key]: v } }))}
            label="Drone on this day"
            price={<PriceTag amount={pkg.rates.drone} />}
            image={pkg.optionImages.drone}
          />

          {day.optional && (
            <button
              type="button"
              onClick={remove}
              className="pb-press -ms-2 inline-flex h-11 items-center px-2 text-sm text-[color:var(--pb-stone)] underline decoration-[color:var(--pb-rule)] underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[color:var(--pb-ink)]"
            >
              Remove {day.title}
            </button>
          )}
        </div>
      )}
    </article>
  );
}
