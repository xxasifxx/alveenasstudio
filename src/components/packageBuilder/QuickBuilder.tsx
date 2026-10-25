import { useId } from "react";
import type { PackageDef } from "@/lib/packageBuilder/catalog";
import { pkr, QUICK_ROLE_LABEL, quickRoleRate, type Quote } from "@/lib/packageBuilder/pricing";
import { QUICK_ROLES, type BuilderState, type QuickRole } from "@/lib/packageBuilder/state";
import { Stepper } from "./controls";

/** Quick mode body: headcount and booking days for six crew roles, the
 *  first function date, and nothing else. Each row reads its live
 *  arithmetic straight off the quote lines, so the numbers in the
 *  builder and the summary can never drift apart. */
interface Props {
  pkg: PackageDef;
  s: BuilderState;
  q: Quote;
  set: (fn: (s: BuilderState) => BuilderState) => void;
}

const COUNT_MAX = 10;
const DAYS_MAX = 15;
const FEMALE: QuickRole[] = ["fp", "fv", "fa"];

const field =
  "h-11 w-full rounded-sm border border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] px-3 text-base tabular-nums text-[color:var(--pb-ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color:var(--pb-stone)]";

export function QuickBuilder({ pkg, s, q, set }: Props) {
  const uid = useId();
  const setRole = (r: QuickRole, patch: Partial<{ count: number; days: number }>) =>
    set((p) => ({ ...p, quick: { ...p.quick, crew: { ...p.quick.crew, [r]: { ...p.quick.crew[r], ...patch } } } }));
  const line = (key: string) => q.lines.find((l) => l.key === key);
  const women = line("q_women");
  const anyWoman = FEMALE.some((r) => s.quick.crew[r].count > 0);

  return (
    <section aria-labelledby={`${uid}-h`}>
      <h2 id={`${uid}-h`} className="font-newsreader text-2xl leading-tight text-[color:var(--pb-ink)] sm:text-[1.75rem]">
        Crew
      </h2>

      <div className="mt-5 max-w-md">
        <label htmlFor={`${uid}-date`} className="mb-1.5 block text-sm text-[color:var(--pb-ink)]">
          First function date
        </label>
        <input
          id={`${uid}-date`}
          type="date"
          className={field}
          value={s.quick.firstDate ?? ""}
          onChange={(e) => set((p) => ({ ...p, quick: { ...p.quick, firstDate: e.target.value || null } }))}
        />
        <p className="mt-2 text-sm leading-relaxed text-[color:var(--pb-stone)]">
          Optional for now. The 70% instalment is due 14 days before this date.
        </p>
      </div>

      <ul className="mt-6 divide-y divide-[color:var(--pb-rule)] border-y border-[color:var(--pb-rule)]">
        {QUICK_ROLES.map((r) => {
          const c = s.quick.crew[r];
          const l = line(`q_${r}`);
          return (
            <li key={r} className="grid gap-4 py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-8">
              <div className="min-w-0">
                <p className="text-base leading-snug text-[color:var(--pb-ink)]">{QUICK_ROLE_LABEL[r]}</p>
                <p className="mt-1 text-sm leading-relaxed text-[color:var(--pb-stone)]">
                  {pkr(quickRoleRate(pkg, r))} for each day booked
                </p>
                {l && (
                  <p className="mt-1 text-sm tabular-nums text-[color:var(--pb-ink)]" aria-live="polite">
                    {l.detail}, {pkr(l.amount)}
                  </p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4 md:w-[22rem]">
                <div>
                  <p className="mb-1 text-sm text-[color:var(--pb-stone)]">How many</p>
                  <Stepper value={c.count} max={COUNT_MAX} onChange={(n) => setRole(r, { count: n })} label={QUICK_ROLE_LABEL[r]} />
                </div>
                <div>
                  <p className="mb-1 text-sm text-[color:var(--pb-stone)]">Booking days</p>
                  <Stepper
                    value={c.days}
                    max={DAYS_MAX}
                    disabled={c.count === 0}
                    onChange={(n) => setRole(r, { days: n })}
                    label={`${QUICK_ROLE_LABEL[r]} booking days`}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
