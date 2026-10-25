import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { RotateCcw } from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { Invitation } from "@/components/packageBuilder/Invitation";
import { QuickBuilder } from "@/components/packageBuilder/QuickBuilder";
import { Drawer } from "@/components/packageBuilder/controls";
import { DayBlock } from "@/components/packageBuilder/DayBlock";
import { TravelChoice } from "@/components/packageBuilder/TravelChoice";
import { QuoteSummary } from "@/components/packageBuilder/QuoteSummary";
import { MobileQuote } from "@/components/packageBuilder/MobileQuote";
import {
  AlbumsBody,
  DeliverablesBody,
  LensBody,
  LightingBody,
  PrivacyBody,
} from "@/components/packageBuilder/OptionsSections";
import { BUILDER_PATH, DEFAULT_PACKAGE, getPackage } from "@/lib/packageBuilder/catalog";
import { decodeState, encodeState } from "@/lib/packageBuilder/code";
import { computeQuickQuote, computeQuote, LINE_GROUPS, travelOf, type LineCategory, type Quote } from "@/lib/packageBuilder/pricing";
import { blankState, normalize, type BuilderState } from "@/lib/packageBuilder/state";

// The URL is an input, not a record. A desk link names the package (?p=)
// and may carry a shared configuration (?c=); both are read once on load,
// validated against the package registry, then stripped from the address
// bar, which never changes again. Work in progress lives in a per-tab
// draft; a share link is minted only when the family copies one or sends
// the booking brief.
const pkg = resolvePackage();
const BLANK_CODE = encodeState(pkg, blankState(pkg));
const DRAFT_KEY = `dignitas:builder:${pkg.id}`;
const SHARE_CODE = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("c");
/** A share link that decodes is a family invitation: the page opens with a
 *  greeting card before the builder. Blank opens and drafts never show it. */
const INVITED = !!(SHARE_CODE && decodeState(pkg, SHARE_CODE));

/** Resolves the package named by the desk link; unknown ids fall back to
 *  the default rather than trusting link data over the registry. */
function resolvePackage() {
  if (typeof window === "undefined") return DEFAULT_PACKAGE;
  const p = new URLSearchParams(window.location.search).get("p");
  return (p && getPackage(p)) || DEFAULT_PACKAGE;
}

function readDraft(): BuilderState | null {
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY);
    return raw ? decodeState(pkg, raw) : null;
  } catch {
    return null;
  }
}

function initialState(): BuilderState {
  if (typeof window === "undefined") return blankState(pkg);
  if (SHARE_CODE) {
    const loaded = decodeState(pkg, SHARE_CODE);
    if (loaded) return loaded;
  }
  return readDraft() ?? blankState(pkg);
}

/** Drawer titles come from the same source as the summary rail groups, so a
 *  category reads identically in both places. */
const GROUP_LABEL = Object.fromEntries(LINE_GROUPS.map((g) => [g.category, g.label])) as Record<LineCategory, string>;

const textBtn =
  "pb-press inline-flex min-h-[44px] items-center gap-2 rounded-sm text-sm text-[color:var(--pb-ink)] underline decoration-[color:var(--pb-rule)] underline-offset-[3px] [@media(hover:hover)_and_(pointer:fine)]:hover:decoration-[color:var(--pb-gold-deep)]";

const modeBtn = (active: boolean) =>
  `pb-press inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-sm border px-4 text-sm ${
    active
      ? "border-[color:var(--pb-ink)] bg-[color:var(--pb-paper)] font-medium text-[color:var(--pb-ink)]"
      : "border-[color:var(--pb-rule)] text-[color:var(--pb-stone)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color:var(--pb-stone)]"
  }`;

export default function PackageBuilder() {
  const [s, setS] = useState<BuilderState>(initialState);
  const [undo, setUndo] = useState<BuilderState | null>(null);
  // Which drawers are open. Days and travel start open; the rest carry
  // their live subtotal in the header until the family opens them.
  const [open, setOpen] = useState<Record<string, boolean>>({ days: true, travel: true });
  const undoTimer = useRef<number>();
  const headingRef = useRef<HTMLHeadingElement>(null);
  // A family link opens on the invitation card; "Open the plan" reveals
  // the builder and hands focus to its heading.
  const [greeting, setGreeting] = useState(INVITED);
  const set = (fn: (p: BuilderState) => BuilderState) => setS((p) => normalize(fn(p), pkg));

  const q = useMemo(() => (s.mode === "quick" ? computeQuickQuote(pkg, s) : computeQuote(pkg, s)), [s]);
  const quotes = useMemo<Record<string, Quote>>(
    () => Object.fromEntries((pkg.travel?.alternatives ?? []).map((a) => [a.id, computeQuote(pkg, { ...s, travel: a.id })])),
    [s],
  );
  const selected = travelOf(pkg, s);
  const code = useMemo(() => encodeState(pkg, s), [s]);
  const blank = code === BLANK_CODE;
  const link = `${typeof window === "undefined" ? "" : window.location.origin}${BUILDER_PATH}?p=${pkg.id}&c=${code}`;

  const drawerIds = LINE_GROUPS.filter((g) => g.category !== "travel" || pkg.travel).map((g) => g.category);
  const allOpen = drawerIds.every((id) => open[id]);
  const toggle = (id: string) => setOpen((p) => ({ ...p, [id]: !p[id] }));
  const setAll = (v: boolean) => setOpen(Object.fromEntries(drawerIds.map((id) => [id, v])));
  const catTotal = (cat: LineCategory) => q.lines.filter((l) => l.category === cat).reduce((n, l) => n + l.amount, 0);

  // Ingest once, then leave the address bar alone.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!params.has("p") && !params.has("c")) return;
    params.delete("p");
    params.delete("c");
    const qs = params.toString();
    window.history.replaceState(
      window.history.state,
      "",
      window.location.pathname + (qs ? `?${qs}` : "") + window.location.hash,
    );
  }, []);

  // Best-effort draft: with the URL no longer recording selections, a
  // refresh restores the tab's work in progress.
  useEffect(() => {
    try {
      window.sessionStorage.setItem(DRAFT_KEY, code);
    } catch {
      /* storage unavailable; the minted share link still carries the state */
    }
  }, [code]);

  useEffect(() => () => window.clearTimeout(undoTimer.current), []);

  useEffect(() => {
    if (!greeting) headingRef.current?.focus();
  }, [greeting]);

  const startOver = () => {
    setUndo(s);
    setS(blankState(pkg));
    window.clearTimeout(undoTimer.current);
    undoTimer.current = window.setTimeout(() => setUndo(null), 8000);
  };
  const restore = () => {
    if (undo) setS(undo);
    setUndo(null);
    window.clearTimeout(undoTimer.current);
  };

  return (
    <div className="pb-root min-h-[100dvh] pb-16 lg:pb-0">
      <SEO
        title="Wedding package builder | Dignitas"
        description="Build a live quote for your wedding coverage. Tick the moments to cover, compare travel options and book through Dignitas."
        canonical={BUILDER_PATH}
        noindex
      />

      <AnimatePresence>
        {greeting && <Invitation key="invitation" q={q} onOpen={() => setGreeting(false)} />}
      </AnimatePresence>

      {!greeting && (
        <>
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-24 sm:px-6 lg:pb-24">
        <header className="max-w-[65ch] pt-6">
          <h1 ref={headingRef} tabIndex={-1} className="font-newsreader text-[2rem] leading-[1.1] tracking-[-0.01em] text-[color:var(--pb-ink)] outline-none sm:text-5xl">
            Your wedding, priced moment by moment
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[color:var(--pb-stone)]">
            {s.mode === "quick"
              ? "Count the crew you need and the days they work. The quote updates as you go."
              : "Tick the moments you want covered and the quote updates as you go."}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6" aria-live="polite">
            {undo ? (
              <>
                <span className="text-sm text-[color:var(--pb-stone)]">Everything was cleared.</span>
                <button type="button" onClick={restore} className={textBtn}>
                  Undo
                </button>
              </>
            ) : (
              !blank && (
                <button type="button" onClick={startOver} className={textBtn}>
                  <RotateCcw className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} aria-hidden />
                  Start over
                </button>
              )
            )}
          </div>
        </header>

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <div role="group" aria-label="How to build" className="grid max-w-md grid-cols-2">
              <button
                type="button"
                aria-pressed={s.mode === "ritual"}
                onClick={() => set((p) => ({ ...p, mode: "ritual" }))}
                className={modeBtn(s.mode === "ritual")}
              >
                Tick by moment
              </button>
              <button
                type="button"
                aria-pressed={s.mode === "quick"}
                onClick={() => set((p) => ({ ...p, mode: "quick" }))}
                className={`${modeBtn(s.mode === "quick")} -ms-px`}
              >
                Count the crew
              </button>
            </div>

            {s.mode === "ritual" ? (
              <>
            <div className="mt-10 flex justify-end">
              <button type="button" onClick={() => setAll(!allOpen)} className={textBtn}>
                {allOpen ? "Collapse all" : "Expand all"}
              </button>
            </div>

            <Drawer
              id="days"
              title="Your days"
              intro="Times follow your plan. Change them if a day moves. Optional functions can be added once you have a date."
              summary={q.coveredCount ? `${q.coveredCount} of ${q.days.length} days covered` : undefined}
              subtotal={catTotal("days")}
              open={!!open.days}
              onToggle={() => toggle("days")}
            >
              <div className="border-t border-[color:var(--pb-rule)]">
                {q.days.map((d) => (
                  <DayBlock key={d.day.key} pkg={pkg} q={d} s={s} drive={!!selected?.commutes} set={set} />
                ))}
              </div>
            </Drawer>

            {pkg.travel && selected && (
              <Drawer
                id="travel"
                title={pkg.travel.heading}
                intro={pkg.travel.intro}
                summary={selected.title}
                subtotal={catTotal("travel")}
                open={!!open.travel}
                onToggle={() => toggle("travel")}
              >
                {pkg.travel.advisory && q.advisory && (
                  <p className="mb-6 max-w-[65ch] rounded-sm border border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] px-4 py-3 text-sm leading-relaxed text-[color:var(--pb-ink)]">
                    {pkg.travel.advisory.text}
                  </p>
                )}
                <TravelChoice
                  plan={pkg.travel}
                  selected={selected}
                  quotes={quotes}
                  onChange={(t) => set((p) => ({ ...p, travel: t }))}
                />
              </Drawer>
            )}

            <Drawer
              id="lighting"
              title={GROUP_LABEL.lighting}
              intro="Lighting rides on the days you set it for. A ticked moment that needs it switches its day on by itself."
              subtotal={catTotal("lighting")}
              open={!!open.lighting}
              onToggle={() => toggle("lighting")}
            >
              <LightingBody pkg={pkg} s={s} q={q} set={set} />
            </Drawer>

            <Drawer
              id="lenses"
              title={GROUP_LABEL.lenses}
              intro={pkg.cameraPolicy}
              subtotal={catTotal("lenses")}
              open={!!open.lenses}
              onToggle={() => toggle("lenses")}
            >
              <LensBody pkg={pkg} s={s} q={q} set={set} />
            </Drawer>

            <Drawer
              id="deliverables"
              title={GROUP_LABEL.deliverables}
              intro="The films and photographs you receive, and how fast."
              subtotal={catTotal("deliverables")}
              open={!!open.deliverables}
              onToggle={() => toggle("deliverables")}
            >
              <DeliverablesBody pkg={pkg} s={s} q={q} set={set} />
            </Drawer>

            <Drawer
              id="albums"
              title={GROUP_LABEL.albums}
              intro="Printed albums, in the counts and covers you choose."
              subtotal={catTotal("albums")}
              open={!!open.albums}
              onToggle={() => toggle("albums")}
            >
              <AlbumsBody pkg={pkg} s={s} q={q} set={set} />
            </Drawer>

            <Drawer
              id="privacy"
              title={GROUP_LABEL.privacy}
              intro="Who holds your photographs and films."
              subtotal={catTotal("privacy")}
              open={!!open.privacy}
              onToggle={() => toggle("privacy")}
            >
              <PrivacyBody pkg={pkg} s={s} q={q} set={set} />
            </Drawer>
              </>
            ) : (
              <>
            <div className="mt-10">
              <QuickBuilder pkg={pkg} s={s} q={q} set={set} />
            </div>

            <Drawer
              id="albums"
              title={GROUP_LABEL.albums}
              intro="Printed albums, in the counts and covers you choose."
              subtotal={catTotal("albums")}
              open={!!open.albums}
              onToggle={() => toggle("albums")}
            >
              <AlbumsBody pkg={pkg} s={s} q={q} set={set} />
            </Drawer>
              </>
            )}
          </div>

          <aside aria-labelledby="pb-aside-h" className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-24 flex max-h-[calc(100dvh-7rem)] flex-col rounded-md border border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] p-6">
              <QuoteSummary q={q} link={link} titleId="pb-aside-h" />
            </div>
          </aside>
        </div>
      </div>

      <MobileQuote q={q} link={link} />
        <SiteFooter />
        </>
      )}
    </div>
  );
}
