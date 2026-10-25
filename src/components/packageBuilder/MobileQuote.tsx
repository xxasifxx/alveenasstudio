import { useEffect, useRef, useState } from "react";
import { ChevronUp, X } from "lucide-react";
import { pkr, type Quote } from "@/lib/packageBuilder/pricing";
import { BookButton, QuoteSummary } from "./QuoteSummary";

const barCta =
  "pb-press inline-flex h-11 items-center justify-center whitespace-nowrap rounded-sm bg-[color:var(--pb-gold)] px-4 text-[15px] font-semibold text-[color:var(--pb-ink)]";

/** Phone and tablet: a 64px total bar with the booking action, and a drawer holding the full quote. */
export function MobileQuote({ q, link }: { q: Quote; link: string }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    if (open) {
      el.removeAttribute("inert");
      close.current?.focus();
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
        if (e.key !== "Tab") return;
        const items = el.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      wasOpen.current = true;
      return () => {
        document.body.style.overflow = prev;
        document.removeEventListener("keydown", onKey);
      };
    }
    el.setAttribute("inert", "");
    if (wasOpen.current) trigger.current?.focus();
  }, [open]);

  return (
    <div className="lg:hidden">
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[color:var(--pb-rule)] bg-[color:var(--pb-surface)] pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(28,24,20,0.06)]">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-3 px-4">
          <button
            ref={trigger}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="pb-drawer"
            className="pb-press -ms-2 flex min-h-[44px] min-w-0 shrink-0 items-center rounded-sm px-2 text-start"
          >
            <span className="min-w-0">
              <span className="flex items-center gap-1 text-xs text-[color:var(--pb-stone)]">
                View quote
                <ChevronUp className="h-3.5 w-3.5 flex-none" strokeWidth={1.5} aria-hidden />
              </span>
              <span className="block whitespace-nowrap pb-num text-xl leading-tight text-[color:var(--pb-ink)]">
                {q.from && <span className="text-sm">from </span>}
                {pkr(q.total)}
              </span>
            </span>
          </button>
          <BookButton q={q} link={link} className={barCta} />
        </div>
      </div>

      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-[#1c1814]/40 transition-opacity duration-200 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <div
        ref={panel}
        id="pb-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pb-drawer-h"
        aria-hidden={!open}
        className={`pb-drawer fixed inset-x-0 bottom-0 z-50 max-h-[88dvh] overflow-y-auto overscroll-contain rounded-t-xl bg-[color:var(--pb-surface)] shadow-[0_-8px_32px_rgba(28,24,20,0.18)] ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto max-w-3xl px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-3">
          <div className="flex justify-end">
            <button
              ref={close}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quote"
              className="pb-press inline-flex h-11 w-11 items-center justify-center rounded-sm text-[color:var(--pb-ink)]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden />
            </button>
          </div>
          <QuoteSummary q={q} link={link} titleId="pb-drawer-h" />
        </div>
      </div>
    </div>
  );
}
