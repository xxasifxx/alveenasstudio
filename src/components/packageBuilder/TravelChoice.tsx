import type { RouteGeometry, TravelAlternative, TravelPlan } from "@/lib/packageBuilder/packages/types";
import type { Travel } from "@/lib/packageBuilder/catalog";
import { pkr, type Quote } from "@/lib/packageBuilder/pricing";
import { Thumb } from "./controls";

function RouteStrip({ route, commuting }: { route: RouteGeometry; commuting: boolean }) {
  const base = route.points[route.baseIndex];
  return (
    <div className="px-1 pb-2 pt-1" aria-hidden>
      <div className="relative h-10 overflow-hidden">
        <div className="absolute inset-x-0 top-[9px] h-px bg-[color:var(--pb-rule)]" />
        <div
          className="pb-route-dot absolute top-[8px] h-[3px] origin-left bg-[color:var(--pb-gold-deep)]"
          style={{ left: 0, width: `${base.at}%`, transform: `scaleX(${commuting ? 1 : 0})` }}
        />
        <div className="absolute top-[8px] h-[3px] bg-[color:var(--pb-gold-deep)]" style={{ left: `${base.at}%`, right: 0 }} />
        {route.points.map((p, i) => {
          const align =
            i === 0 ? "items-start" : i === route.points.length - 1 ? "-translate-x-full items-end" : "-translate-x-1/2 items-center";
          return (
            <div key={p.name} className={`absolute top-0 flex flex-col ${align}`} style={{ left: `${p.at}%` }}>
              <span className="h-[19px] w-[19px] rounded-full border-2 border-[color:var(--pb-gold-deep)] bg-[color:var(--pb-surface)]" />
              <span className="mt-1 text-sm text-[color:var(--pb-ink)]">{p.name}</span>
            </div>
          );
        })}
        <div className="pb-route-dot absolute left-[9px] right-[9px] top-0" style={{ transform: `translateX(${commuting ? 0 : 100}%)` }}>
          <span className="absolute top-[4px] h-[11px] w-[11px] -translate-x-1/2 rounded-full bg-[color:var(--pb-ink)]" />
        </div>
      </div>
    </div>
  );
}

interface Props {
  plan: TravelPlan;
  /** Chosen alternative, resolved by the page via travelOf. */
  selected: TravelAlternative;
  quotes: Record<string, Quote>;
  onChange: (t: Travel) => void;
}

const overtimeOf = (q: Quote) => q.days.reduce((n, d) => n + d.overtimeCost, 0);

export function TravelChoice({ plan, selected, quotes, onChange }: Props) {
  const active = (quotes[plan.alternatives[0].id]?.crewDays ?? 0) > 0;
  const [first, second] = plan.alternatives;
  let compare = "Both options cost the same for this selection.";
  if (second && quotes[first.id] && quotes[second.id]) {
    const diff = quotes[second.id].total - quotes[first.id].total;
    if (diff !== 0) compare = `For this selection, ${diff > 0 ? first.short : second.short} costs ${pkr(Math.abs(diff))} less.`;
  }

  return (
    <div>
      {plan.route && <RouteStrip route={plan.route} commuting={selected.commutes} />}
      {selected.routeNote && (
        <p className="mt-4 text-sm text-[color:var(--pb-stone)]">{selected.routeNote}</p>
      )}
      <div role="radiogroup" aria-label={plan.heading} className="mt-2">
        {plan.alternatives.map((r) => {
          const checked = selected.id === r.id;
          const q = quotes[r.id];
          const ot = q ? overtimeOf(q) : 0;
          return (
            <label
              key={r.id}
              className={[
                "pb-opt group flex min-h-[52px] cursor-pointer items-center gap-4 border-b border-[color:var(--pb-rule)] py-4 transition-colors duration-150",
                checked ? "pb-opt-on" : "",
                "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[color:var(--pb-hover)]",
              ].join(" ")}
            >
              <input type="radio" name="travel" checked={checked} onChange={() => onChange(r.id)} className="sr-only" />
              <span className="pb-mark h-3.5 w-3.5 flex-none" aria-hidden />
              {r.image && <Thumb image={r.image} />}
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="text-base leading-snug text-[color:var(--pb-ink)]">{r.title}</span>
                  <span className="pb-num whitespace-nowrap text-base text-[color:var(--pb-ink)]">
                    {active && q ? `${q.from ? "from " : ""}${pkr(q.total)}` : "Not yet priced"}
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-[color:var(--pb-stone)]">{r.detail}</span>
                <dl className="pb-dl mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                  <div className="flex items-baseline gap-2">
                    <dt className="text-[color:var(--pb-stone)]">Travel</dt>
                    <dd>{pkr(r.price)}</dd>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <dt className="text-[color:var(--pb-stone)]">Overtime</dt>
                    <dd>{ot ? pkr(ot) : "None"}</dd>
                  </div>
                </dl>
              </span>
            </label>
          );
        })}
      </div>
      <p className="mt-4 text-sm tabular-nums text-[color:var(--pb-ink)]" aria-live="polite">
        {!active ? "Travel is priced once a ladies' or shared moment is ticked." : compare}
      </p>
    </div>
  );
}
