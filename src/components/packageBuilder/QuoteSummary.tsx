import { useEffect, useRef, useState } from "react";
import { Check, Link2 } from "lucide-react";
import { buildBrief } from "@/lib/packageBuilder/brief";
import { formatDate, LINE_GROUPS, pkr, type Quote } from "@/lib/packageBuilder/pricing";
import { buildWhatsAppHref } from "@/lib/whatsapp";

export const ctaClass =
  "pb-press inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-sm bg-[color:var(--pb-gold)] px-6 text-base font-semibold text-[color:var(--pb-ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#cfa62a]";

export function BookButton({ q, link, className = ctaClass }: { q: Quote; link: string; className?: string }) {
  if (!q.coveredCount)
    return (
      <button type="button" disabled className={`${className} cursor-not-allowed opacity-50`}>
        Book through Dignitas
      </button>
    );
  return (
    <a href={buildWhatsAppHref(buildBrief(q, link))} target="_blank" rel="noopener noreferrer" className={className}>
      Book through Dignitas
    </a>
  );
}

function CopyLink({ link, disabled }: { link: string; disabled: boolean }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setState("done");
    } catch {
      setState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2400);
  };
  return (
    <button
      type="button"
      onClick={copy}
      disabled={disabled}
      className="pb-press inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] text-sm text-[color:var(--pb-ink)] disabled:cursor-not-allowed disabled:opacity-50 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color:var(--pb-stone)]"
    >
      {state === "done" ? <Check className="h-4 w-4" strokeWidth={1.5} aria-hidden /> : <Link2 className="h-4 w-4" strokeWidth={1.5} aria-hidden />}
      <span aria-live="polite">{state === "done" ? "Link copied" : state === "failed" ? "Copy failed. Use the address bar." : "Copy link to this quote"}</span>
    </button>
  );
}

export function QuoteSummary({ q, link, titleId }: { q: Quote; link: string; titleId: string }) {
  // Empty means no lines at all: rituals unticked, or no crew counted.
  // Quick quotes carry no day blocks; the copy below keys off that.
  const empty = q.lines.length === 0;
  const quick = q.days.length === 0;
  const prefix = q.from ? "from " : "";
  return (
    <div className="flex max-h-full min-h-0 flex-col">
      <h2 id={titleId} className="font-newsreader text-2xl leading-tight">
        Your quote
      </h2>

      <div tabIndex={empty ? undefined : 0} aria-label={empty ? undefined : "Quote lines"} role={empty ? undefined : "region"} className="pb-scroll -me-3 min-h-0 flex-1 overflow-y-auto overscroll-contain pe-3">
      {empty ? (
        <p className="mt-4 text-base leading-relaxed text-[color:var(--pb-stone)]">
          {quick
            ? "No crew counted yet. Set how many photographers, videographers and assistants you need, and the quote builds here with the rate on every line."
            : "Nothing is ticked yet. Tick the moments you want covered on each day and the quote builds here, grouped like the builder."}
        </p>
      ) : (
        <dl className="mt-5 space-y-3 text-sm">
          {LINE_GROUPS.flatMap(({ category, label }) => {
            const ls = q.lines.filter((l) => l.category === category);
            if (!ls.length) return [];
            const sub = ls.reduce((n, l) => n + l.amount, 0);
            return [
              <div key={`${category}-group`} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 border-b border-[color:var(--pb-rule)] pb-1.5">
                <dt className="font-medium text-[color:var(--pb-ink)]">{label}</dt>
                <dd className="pb-num text-end text-[color:var(--pb-stone)]">{pkr(sub)}</dd>
              </div>,
              ...ls.map((l) => (
                <div key={l.key} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4">
                  <dt className="text-[color:var(--pb-ink)]">
                    {l.label}
                    {l.detail && <span className="block text-[color:var(--pb-stone)]">{l.detail}</span>}
                  </dt>
                  <dd className="pb-num text-end text-base text-[color:var(--pb-ink)]">
                    {l.from ? "from " : ""}
                    {pkr(l.amount)}
                  </dd>
                </div>
              )),
            ];
          })}
        </dl>
      )}
      </div>

      <div className="mt-5 border-t border-[color:var(--pb-rule)] pt-5">
        <p className="text-sm text-[color:var(--pb-stone)]">Estimate</p>
        <p className="pb-num font-newsreader text-4xl leading-tight" aria-live="polite">
          {q.from && <span className="text-2xl">from </span>}
          {pkr(q.total)}
        </p>
        {q.extraDates && (
          <p className="mt-2 text-sm leading-relaxed text-[color:var(--pb-stone)]">
            Optional functions are confirmed with the desk once dates are set, so the final quote may differ.
          </p>
        )}
      </div>

      {!empty && (
        <dl className="mt-4 space-y-2 text-sm">
          {[
            ["25% at booking", "", q.deposit],
            ["70% by T-14", q.t14Date ? `By ${formatDate(q.t14Date, true)}` : "14 days before the first function", q.byT14],
            ["100% before the first call time", q.firstDate ? `By ${formatDate(q.firstDate, true)}` : "Before the first function", q.total],
          ].map(([label, when, amount]) => (
            <div key={label as string} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4">
              <dt className="text-[color:var(--pb-ink)]">
                {label}
                {when && <span className="block text-[color:var(--pb-stone)]">{when}</span>}
              </dt>
              <dd className="pb-num text-end text-base">
                {prefix}
                {pkr(amount as number)}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {q.undatedCovered.length > 0 && (
        <p className="mt-4 text-sm leading-relaxed text-[color:var(--pb-stone)]">
          Date to confirm: {q.undatedCovered.map((d) => d.title).join(", ")}.
        </p>
      )}

      <div className="mt-5 space-y-3">
        <BookButton q={q} link={link} />
        <CopyLink link={link} disabled={empty} />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[color:var(--pb-stone)]">
        Live quote. Booked through the Dignitas desk and covered by Alveena's Studio.
      </p>
    </div>
  );
}
