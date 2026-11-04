import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Info, MessageCircle, ShieldCheck } from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { Switch } from "@/components/ui/switch";
import { circuitById } from "@/lib/publishedFloors";
import {
  BAND_ORDER,
  WEDDING_FUNCTIONS,
  builderCrewAtDefaults,
  builderInquiryHref,
  builderOptions,
  builderSpec,
  type BuilderArc,
  type BuilderBand,
  type BuilderBrief,
  type BuilderObjective,
  type BuilderRegion,
  type BuilderSpecRow,
} from "@/lib/packageBuilderEngine";

/**
 * Package Builder: the live, family-facing builder on /package-builder.
 * Region, functions and coverage set the brief; objective × band selects a
 * published recipe; every optional line is a switch. The Slice 1–4 commercial
 * engine resolves crew, equipment and eligibility for every state, and the
 * estimate is always the published regional floor for the crew the engine
 * requires — never an invented number, never a committed quote.
 */

const BUILDER_PATH = "/package-builder";

// Localization note: /package-builder is not in URDU_READY, so under /ur the
// app renders this page in English with the pending notice and noindex. All
// visible strings live in this one object so they lift into copy({ en, ur })
// verbatim when the page joins URDU_READY. (New Urdu strings will need native
// review at that point.)

const T = {
  chip: "Live estimate · published floors",
  title: "Build your wedding coverage",
  sub: "Choose your city, your functions and the production you want. The crew, the equipment and the estimate update as you decide.",
  // Brief
  briefHeading: "Your event",
  regionLabel: "Where is the wedding?",
  functionsLabel: "Which functions?",
  functionsNote: "Tap every function you want covered.",
  coverageLabel: "How much of the arc?",
  oneDay: "One ceremony day",
  oneDayDesc: "A single function, covered in full.",
  arc: "The three-day arc",
  arcDesc: "Mehndi to walima, every function covered.",
  // Production
  productionHeading: "The production",
  depthLabel: "Choose the depth",
  crewCount: (n: number) => `${n} crew`,
  // Spec
  objective: "Production objective",
  crew: "Crew on site",
  equipment: "Equipment that changes the outcome",
  after: "After the event",
  peopleOnSite: (n: number) => `${n} people on site`,
  optionsHeading: "Add to your day",
  fixedScope: "This production is a fixed scope, so there is nothing to switch.",
  eligible: "Crew and equipment rules: all checks pass.",
  ineligible: "This combination is not eligible under the production rules.",
  provisional:
    "Working configuration: some counts are under review with our studios. The desk confirms final scope before your booking.",
  // Estimate
  estimateHeading: "Your estimate",
  forOneDay: "for one ceremony day",
  forArc: "for the three-day wedding arc",
  perDay: (text: string) => `${text} / day`,
  arcAlt: (text: string) => `${text} · three-day arc`,
  deposit: (text: string) => `Booking deposit (25%): ${text}`,
  basis: (circuit: string, crew: number) =>
    `From the published ${circuit} floor for a crew of ${crew}. Dignitas confirms your final quote after reviewing your scope.`,
  // Handoff
  cta: "Discuss Your Event",
  ctaNote: "Opens WhatsApp with your brief. Nothing is booked, no price is quoted, and no crew is confirmed.",
  endNote:
    "Crew shown is the required scope for this production, not a confirmed roster. Every booking is contracted and managed by Dignitas.",
} as const;

const APPROACH_COPY: Record<BuilderObjective, { name: string; oneLiner: string; objective: string }> = {
  budget: {
    name: "Budget",
    oneLiner: "Essential coverage by one experienced hybrid operator.",
    objective:
      "Cover the day faithfully. One hybrid operator with modern bodies and an edited, digitally delivered gallery.",
  },
  standard: {
    name: "Standard",
    oneLiner: "The full wedding crew: dedicated photo and video, portraits, controlled light, printed delivery.",
    objective:
      "Cover the day completely. Dedicated photographers and a video operator, a portrait specialist for the couple, controlled light, and a printed album.",
  },
  cinematic: {
    name: "Cinematic",
    oneLiner: "A senior-led film unit making a directed wedding film.",
    objective:
      "Produce a directed wedding film. Senior crew, cinema cameras, recorded sound, aerial cinematography, and a graded, scored deliverable set.",
  },
};

const BAND_NAME: Record<BuilderBand, string> = {
  bronze: "Bronze",
  silver: "Silver",
  gold: "Gold",
};

const REGION_ORDER: BuilderRegion[] = ["lahore", "twin-cities", "sialkot"];

const rule = "border-[color:var(--pb-rule)]";
const stoneText = "text-[color:var(--pb-stone)]";

const DEFAULT_BRIEF: BuilderBrief = {
  region: "sialkot",
  functions: ["Baraat"],
  arcDays: 1,
  objective: "standard",
  band: "silver",
  options: {},
};

function SpecList({ rows }: { rows: BuilderSpecRow[] }) {
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.label} className={`flex items-baseline justify-between gap-4 border-b py-2 last:border-0 ${rule}`}>
          <span className="text-[15px] text-[color:var(--pb-ink)]">
            <span className="mr-2 inline-block min-w-[1.5rem] font-medium tabular-nums">{row.quantity}</span>
            {row.label}
            {row.note ? <span className={`block pl-10 text-sm ${stoneText}`}>{row.note}</span> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}

function SpecSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className={`mb-2 text-sm font-semibold uppercase tracking-wide text-[color:var(--pb-ink)]`}>{title}</h3>
      {children}
    </section>
  );
}

function PanelHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-newsreader text-xl text-[color:var(--pb-ink)]">
      {children}
    </h2>
  );
}

const fieldLabel = "mb-2 block text-sm font-semibold uppercase tracking-wide text-[color:var(--pb-ink)]";

export default function PackageBuilder() {
  const [brief, setBrief] = useState<BuilderBrief>(DEFAULT_BRIEF);
  const reduceMotion = useReducedMotion();

  const spec = useMemo(() => builderSpec(brief), [brief]);
  const href = useMemo(() => builderInquiryHref(brief, spec), [brief, spec]);
  const { estimate } = spec;

  /** Recipe-shape changes invalidate option keys; options reset with them. */
  const setProduction = (patch: Partial<Pick<BuilderBrief, "objective" | "band" | "arcDays">>) =>
    setBrief((p) => ({ ...p, ...patch, options: {} }));
  const toggleFunction = (fn: string) =>
    setBrief((p) => ({
      ...p,
      functions: p.functions.includes(fn) ? p.functions.filter((f) => f !== fn) : [...p.functions, fn],
    }));
  const setOption = (key: string, value: boolean) =>
    setBrief((p) => ({ ...p, options: { ...p.options, [key]: value } }));

  const crewByBand = useMemo(() => {
    const map = {} as Record<BuilderBand, number>;
    for (const band of BAND_ORDER) map[band] = builderCrewAtDefaults(brief.objective, band, brief.arcDays);
    return map;
  }, [brief.objective, brief.arcDays]);

  const estimateTotal = estimate.from ? `from ${estimate.totalText}` : estimate.totalText;

  return (
    <div className="pb-root min-h-[100dvh]">
      <SEO
        title="Package Builder | Dignitas Media Group"
        description="Build your wedding coverage: choose your city, functions and production, and see the crew, equipment and a live estimate from Dignitas published regional floors. Discuss your event with Dignitas."
        canonical={BUILDER_PATH}
        noindex
      />

      <div className="mx-auto max-w-6xl px-5 pb-32 pt-24 sm:px-6 lg:pb-24">
        {/* Hero */}
        <p
          className={`mb-5 inline-flex items-center rounded-sm border px-2.5 py-1 text-xs font-medium tracking-wide ${rule} text-[color:var(--pb-ink)]`}
        >
          {T.chip}
        </p>
        <h1 className="font-newsreader text-3xl leading-tight text-[color:var(--pb-ink)] sm:text-4xl">
          {T.title}
        </h1>
        <p className={`mt-4 max-w-2xl text-lg leading-relaxed ${stoneText}`}>{T.sub}</p>

        <div className="mt-10 lg:grid lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-start lg:gap-10">
          {/* ── Controls ─────────────────────────────────────────────── */}
          <div className="space-y-6">
            <section
              aria-labelledby="pb-brief"
              className={`rounded-sm border bg-[color:var(--pb-paper)] p-5 sm:p-6 ${rule}`}
            >
              <PanelHeading id="pb-brief">{T.briefHeading}</PanelHeading>

              <div className="mt-5 space-y-6">
                <div>
                  <span className={fieldLabel}>{T.regionLabel}</span>
                  <div role="group" aria-label={T.regionLabel} className="grid gap-2 sm:grid-cols-3">
                    {REGION_ORDER.map((id) => (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={brief.region === id}
                        onClick={() => setBrief((p) => ({ ...p, region: id }))}
                        className={`pb-press min-h-[44px] rounded-sm border px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--pb-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--pb-paper)] ${
                          brief.region === id
                            ? "border-[color:var(--pb-ink)] bg-[color:var(--pb-sel)] text-[color:var(--pb-ink)]"
                            : `border-[color:var(--pb-rule)] ${stoneText} [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color:var(--pb-stone)]`
                        }`}
                      >
                        {circuitById(id).tab}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className={fieldLabel}>{T.functionsLabel}</span>
                  <div role="group" aria-label={T.functionsLabel} className="flex flex-wrap gap-2">
                    {WEDDING_FUNCTIONS.map((fn) => {
                      const on = brief.functions.includes(fn);
                      return (
                        <button
                          key={fn}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggleFunction(fn)}
                          className={`pb-press min-h-[40px] rounded-sm border px-3.5 py-1.5 text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--pb-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--pb-paper)] ${
                            on
                              ? "border-[color:var(--pb-gold-deep)] bg-[color:var(--pb-sel)] font-medium text-[color:var(--pb-ink)]"
                              : `border-[color:var(--pb-rule)] ${stoneText} [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color:var(--pb-stone)]`
                          }`}
                        >
                          {fn}
                        </button>
                      );
                    })}
                  </div>
                  <p className={`mt-2 text-sm ${stoneText}`}>{T.functionsNote}</p>
                </div>

                <div>
                  <span className={fieldLabel}>{T.coverageLabel}</span>
                  <div role="group" aria-label={T.coverageLabel} className="grid gap-2 sm:grid-cols-2">
                    {(
                      [
                        { days: 1 as BuilderArc, title: T.oneDay, desc: T.oneDayDesc },
                        { days: 3 as BuilderArc, title: T.arc, desc: T.arcDesc },
                      ]
                    ).map((choice) => (
                      <button
                        key={choice.days}
                        type="button"
                        aria-pressed={brief.arcDays === choice.days}
                        onClick={() => setProduction({ arcDays: choice.days })}
                        className={`pb-press flex min-h-[44px] flex-col items-start gap-1 rounded-sm border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--pb-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--pb-paper)] ${
                          brief.arcDays === choice.days
                            ? "border-[color:var(--pb-ink)] bg-[color:var(--pb-paper)]"
                            : `border-[color:var(--pb-rule)] ${stoneText} [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color:var(--pb-stone)]`
                        }`}
                      >
                        <span
                          className={`text-base font-semibold ${brief.arcDays === choice.days ? "text-[color:var(--pb-ink)]" : ""}`}
                        >
                          {choice.title}
                        </span>
                        <span className="text-sm leading-snug">{choice.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section
              aria-labelledby="pb-production"
              className={`rounded-sm border bg-[color:var(--pb-paper)] p-5 sm:p-6 ${rule}`}
            >
              <PanelHeading id="pb-production">{T.productionHeading}</PanelHeading>

              <div className="mt-5 space-y-5">
                <div role="group" aria-label={T.productionHeading} className="grid gap-2">
                  {(Object.keys(APPROACH_COPY) as BuilderObjective[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={brief.objective === id}
                      onClick={() => setProduction({ objective: id })}
                      className={`pb-press flex min-h-[44px] flex-col items-start gap-1 rounded-sm border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--pb-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--pb-paper)] ${
                        brief.objective === id
                          ? "border-[color:var(--pb-ink)] bg-[color:var(--pb-paper)]"
                          : `border-[color:var(--pb-rule)] ${stoneText} [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color:var(--pb-stone)]`
                      }`}
                    >
                      <span
                        className={`text-base font-semibold ${brief.objective === id ? "text-[color:var(--pb-ink)]" : ""}`}
                      >
                        {APPROACH_COPY[id].name}
                      </span>
                      <span className="text-sm leading-snug">{APPROACH_COPY[id].oneLiner}</span>
                    </button>
                  ))}
                </div>

                <div>
                  <span className={fieldLabel}>{T.depthLabel}</span>
                  <div role="group" aria-label={T.depthLabel} className="grid grid-cols-3 gap-2">
                    {BAND_ORDER.map((band) => (
                      <button
                        key={band}
                        type="button"
                        aria-pressed={brief.band === band}
                        onClick={() => setProduction({ band })}
                        className={`pb-press flex min-h-[48px] flex-col items-start justify-center rounded-sm border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--pb-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--pb-paper)] ${
                          brief.band === band
                            ? "border-[color:var(--pb-gold-deep)] bg-[color:var(--pb-sel)]"
                            : `border-[color:var(--pb-rule)] ${stoneText} [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color:var(--pb-stone)]`
                        }`}
                      >
                        <span
                          className={`text-[15px] font-semibold ${brief.band === band ? "text-[color:var(--pb-ink)]" : ""}`}
                        >
                          {BAND_NAME[band]}
                        </span>
                        <span className="text-sm tabular-nums">{T.crewCount(crewByBand[band])}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* ── Live output ──────────────────────────────────────────── */}
          <div className="mt-8 lg:mt-0">
            {/* Estimate first: money answers immediately after the choices. */}
            <section
              aria-labelledby="pb-estimate"
              className={`rounded-sm border bg-[color:var(--pb-paper)] p-5 sm:p-6 ${rule}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 id="pb-estimate" className="font-newsreader text-xl text-[color:var(--pb-ink)]">
                  {T.estimateHeading}
                </h2>
                <p className={`text-sm ${stoneText}`}>
                  {estimate.tier.name} · {estimate.tier.bracket}
                </p>
              </div>

              <p className="pb-num mt-4 text-4xl leading-none text-[color:var(--pb-ink)]" aria-live="polite">
                {estimateTotal}
              </p>
              <p className={`mt-1.5 text-[15px] ${stoneText}`}>
                {estimate.days === 1 ? T.forOneDay : T.forArc}
              </p>

              <div className={`mt-4 space-y-1.5 border-t pt-4 text-sm tabular-nums ${rule}`}>
                <p className={stoneText}>
                  {estimate.days === 1 ? T.arcAlt(estimate.tier.arcRate) : T.perDay(estimate.perDayText)}
                </p>
                <p className="font-medium text-[color:var(--pb-ink)]">{T.deposit(estimate.depositText)}</p>
              </div>

              <p className={`mt-4 text-sm leading-relaxed ${stoneText}`}>
                {T.basis(estimate.circuit.title, spec.crewTotal)}
              </p>
            </section>

            {/* Specification panel: the one authored motion moment (recipe crossfade) */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${brief.objective}-${brief.band}-${brief.arcDays}`}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className={`mt-6 rounded-sm border p-5 sm:p-6 ${rule}`}
              >
                <h2 className="font-newsreader text-2xl text-[color:var(--pb-ink)]">
                  {APPROACH_COPY[brief.objective].name} — {BAND_NAME[brief.band]} production
                </h2>

                <div className="mt-5 space-y-6">
                  <SpecSection title={T.objective}>
                    <p className="text-[15px] leading-relaxed text-[color:var(--pb-ink)]">
                      {APPROACH_COPY[brief.objective].objective}
                    </p>
                  </SpecSection>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <SpecSection title={T.crew}>
                      <SpecList rows={spec.crew} />
                      <p className={`mt-2 text-sm tabular-nums ${stoneText}`}>{T.peopleOnSite(spec.crewTotal)}</p>
                    </SpecSection>
                    <SpecSection title={T.equipment}>
                      <SpecList rows={spec.equipment} />
                    </SpecSection>
                  </div>

                  <SpecSection title={T.after}>
                    <SpecList rows={spec.services} />
                  </SpecSection>

                  {/* Engine-verified status, rendered from the eligibility resolver */}
                  {spec.eligible ? (
                    <p className="flex items-center gap-2 text-sm text-[color:var(--pb-ink)]">
                      <ShieldCheck size={18} strokeWidth={1.5} aria-hidden className="text-[color:var(--pb-gold-deep)]" />
                      {T.eligible}
                    </p>
                  ) : (
                    <div role="status" className={`text-sm ${stoneText}`}>
                      <p className="flex items-start gap-2">
                        <ShieldCheck size={18} strokeWidth={1.5} aria-hidden />
                        {T.ineligible}
                      </p>
                      {spec.gateNotes.length ? (
                        <ul className="mt-2 space-y-1 pl-6">
                          {spec.gateNotes.map((note) => (
                            <li key={note}>{note}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  )}

                  {spec.provisional ? (
                    <p className={`flex items-start gap-2 border-t pt-5 text-sm ${rule} ${stoneText}`}>
                      <Info size={18} strokeWidth={1.5} aria-hidden className="mt-0.5 flex-none" />
                      {T.provisional}
                    </p>
                  ) : null}

                  {/* Every published optional line for this recipe, engine-guarded */}
                  {spec.options.length ? (
                    <div className={`border-t pt-5 ${rule}`}>
                      <h3 className="font-newsreader text-xl text-[color:var(--pb-ink)]">{T.optionsHeading}</h3>
                      <div className="mt-2">
                        {spec.options.map((item) => (
                          <div
                            key={item.key}
                            className={`flex items-start justify-between gap-4 border-b py-4 last:border-0 ${rule}`}
                          >
                            <div>
                              <label htmlFor={`pb-option-${item.key}`} className="text-[15px] font-medium text-[color:var(--pb-ink)]">
                                {item.label}
                              </label>
                              {item.note ? (
                                <p className={`mt-0.5 text-sm leading-snug ${stoneText}`}>{item.note}</p>
                              ) : null}
                            </div>
                            <Switch
                              id={`pb-option-${item.key}`}
                              aria-label={item.label}
                              checked={brief.options[item.key] ?? false}
                              onCheckedChange={(v) => setOption(item.key, v)}
                              className="mt-1 data-[state=checked]:bg-[color:var(--pb-gold-deep)] data-[state=unchecked]:border-[color:var(--pb-rule)] data-[state=unchecked]:bg-[color:var(--pb-surface)]"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className={`border-t pt-5 text-sm ${rule} ${stoneText}`}>{T.fixedScope}</p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Commercial posture and handoff */}
            <div className="mt-8">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="pb-press inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[color:var(--pb-gold)] px-6 text-base font-semibold text-[color:var(--pb-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--pb-gold-deep)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--pb-surface)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#cfa62a]"
              >
                <MessageCircle size={18} strokeWidth={1.5} aria-hidden />
                {T.cta}
              </a>
              <p className={`mt-3 text-sm leading-relaxed ${stoneText}`}>{T.ctaNote}</p>
            </div>

            <p className={`mt-10 border-t pt-5 text-sm leading-relaxed ${rule} ${stoneText}`}>{T.endNote}</p>
          </div>
        </div>
      </div>

      {/* Sticky estimate bar — phones only; the numbers stay in reach. */}
      <div
        className={`fixed inset-x-0 bottom-0 z-20 border-t bg-[color:var(--pb-paper)]/95 backdrop-blur-sm lg:hidden ${rule}`}
      >
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[color:var(--pb-ink)]">
              {APPROACH_COPY[brief.objective].name} · {T.crewCount(spec.crewTotal)}
            </p>
            <p className="pb-num truncate text-sm text-[color:var(--pb-stone)]">
              {estimateTotal} · {T.deposit(estimate.depositText)}
            </p>
          </div>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="pb-press inline-flex h-11 flex-none items-center justify-center gap-2 rounded-sm bg-[color:var(--pb-gold)] px-4 text-[15px] font-semibold text-[color:var(--pb-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--pb-gold-deep)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--pb-paper)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#cfa62a]"
          >
            <MessageCircle size={17} strokeWidth={1.5} aria-hidden />
            {T.cta}
          </a>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
