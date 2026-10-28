import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, ShieldCheck } from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { Switch } from "@/components/ui/switch";
import {
  APPROACH_ORDER,
  inquiryHref,
  previewComparison,
  previewSpec,
  type PreviewAdjustments,
  type PreviewApproachId,
  type PreviewSpec,
} from "@/lib/productionPreview";

/**
 * Production Preview: a pre-launch, interactive demonstration of Dignitas
 * production planning on the /package-builder route. One illustrative
 * one-day wedding, three canonical production approaches (each resolved from
 * the published Slice 2 recipes), and one real, engine-validated adjustment
 * set. It is an inquiry surface, not a booking workflow: no prices, no
 * availability, no roster claims.
 */

const BUILDER_PATH = "/package-builder";

// Localization note: /package-builder is not in URDU_READY, so under /ur the
// app renders this page in English with the pending notice and noindex. All
// visible strings live in this one object so they lift into copy({ en, ur })
// verbatim when the page joins URDU_READY. (New Urdu strings will need native
// review at that point.)
const T = {
  chip: "Illustrative example",
  title: "What a wedding production really requires",
  sub: "One illustrative wedding day. Three production approaches. The exact crew, equipment and rules behind each.",
  briefHeading: "The example brief",
  briefLines: [
    "One day, one venue in Sialkot. A Baraat: daylight preparations, an evening ceremony, coverage until rukhsati.",
    "The couple wants the day covered in full, in photo and film: directed portraits, guests and details, and an album to keep.",
    "Shown with our first example studio, Alveena's Studio. Every booking is contracted and managed by Dignitas.",
  ],
  approachLabel: "Production approach",
  objective: "Production objective",
  crew: "Crew on site",
  equipment: "Equipment that changes the outcome",
  after: "After the event",
  eligible: "Crew and equipment rules: all checks pass.",
  ineligible: "This combination is not eligible under the production rules.",
  adjustHeading: "Make one change",
  adjustIntro:
    "The Standard approach carries two published options. Switch one on to see exactly what it adds to the day.",
  fixedScope: "This approach is a fixed scope for the example brief, so there is nothing to switch.",
  compareHeading: "What your change adds",
  crewInsteadOf: (after: number, before: number) => `Crew on site: ${after} instead of ${before}.`,
  priceNote:
    "No price appears in this preview. Dignitas prepares your quote after reviewing your scope and the sourcing path.",
  cta: "Discuss Your Event",
  ctaNote:
    "Opens WhatsApp with your example configuration. Nothing is booked, no price is quoted, and no crew is confirmed.",
  endNote:
    "This page demonstrates Dignitas production planning with an illustrative example. Crew shown is required scope, not a confirmed roster.",
} as const;

const APPROACH_COPY: Record<PreviewApproachId, { name: string; oneLiner: string; objective: string }> = {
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

const ADJUSTMENTS_COPY: { key: keyof PreviewAdjustments; id: string; label: string; desc: string }[] = [
  {
    key: "secondPhotographer",
    id: "pp-adjust-second-photographer",
    label: "Second photographer",
    desc: "One more associate photographer for the whole day.",
  },
  {
    key: "drone",
    id: "pp-adjust-drone",
    label: "Drone coverage with licensed operator",
    desc: "Adds the commercial drone and its own licensed operator for the day.",
  },
];

const rule = "border-[color:var(--pb-rule)]";
const stoneText = "text-[color:var(--pb-stone)]";

const approachBtn = (active: boolean) =>
  `pb-press flex min-h-[44px] flex-col items-start gap-1 rounded-sm border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--pb-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--pb-surface)] ${
    active
      ? `border-[color:var(--pb-ink)] bg-[color:var(--pb-paper)]`
      : `border-[color:var(--pb-rule)] text-[color:var(--pb-stone)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color:var(--pb-stone)]`
  }`;

function SpecList({ rows }: { rows: PreviewSpec["crew"] }) {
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
      <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[color:var(--pb-ink)]">{title}</h3>
      {children}
    </section>
  );
}

export default function PackageBuilder() {
  const [approach, setApproach] = useState<PreviewApproachId>("standard");
  const [adjust, setAdjust] = useState<PreviewAdjustments>({ secondPhotographer: false, drone: false });
  const reduceMotion = useReducedMotion();

  const spec = useMemo(() => previewSpec(approach, adjust), [approach, adjust]);
  const comparison = useMemo(() => previewComparison(approach, adjust), [approach, adjust]);

  return (
    <div className="pb-root min-h-[100dvh]">
      <SEO
        title="Production Preview | Dignitas Media Group"
        description="An interactive look at what a wedding production requires: one illustrative day, three production approaches, and the crew and equipment rules behind each. Discuss your event with Dignitas."
        canonical={BUILDER_PATH}
        noindex
      />

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-24 sm:px-6 lg:pb-24">
        <div className="mx-auto max-w-3xl">
          {/* Hero: chip, heading, sub. Nothing else above the fold. */}
          <p
            className={`mb-5 inline-flex items-center rounded-sm border px-2.5 py-1 text-xs font-medium tracking-wide ${rule} text-[color:var(--pb-ink)]`}
          >
            {T.chip}
          </p>
          <h1 className="font-newsreader text-3xl leading-tight text-[color:var(--pb-ink)] sm:text-4xl">
            {T.title}
          </h1>
          <p className={`mt-4 text-lg leading-relaxed ${stoneText}`}>{T.sub}</p>

          {/* The example brief */}
          <section aria-labelledby="pp-brief" className={`mt-10 rounded-sm border bg-[color:var(--pb-paper)] p-5 sm:p-6 ${rule}`}>
            <h2 id="pp-brief" className="font-newsreader text-xl text-[color:var(--pb-ink)]">
              {T.briefHeading}
            </h2>
            <div className="mt-3 space-y-2">
              {T.briefLines.map((line) => (
                <p key={line.slice(0, 24)} className={`text-[15px] leading-relaxed ${stoneText}`}>
                  {line}
                </p>
              ))}
            </div>
          </section>

          {/* Primary choice: production approach */}
          <section aria-labelledby="pp-approach" className="mt-10">
            <h2 id="pp-approach" className="sr-only">
              {T.approachLabel}
            </h2>
            <div role="group" aria-label={T.approachLabel} className="grid gap-3 sm:grid-cols-3">
              {APPROACH_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={approach === id}
                  onClick={() => setApproach(id)}
                  className={approachBtn(approach === id)}
                >
                  <span className={`text-base font-semibold ${approach === id ? "text-[color:var(--pb-ink)]" : ""}`}>
                    {APPROACH_COPY[id].name}
                  </span>
                  <span className={`text-sm leading-snug ${approach === id ? stoneText : ""}`}>
                    {APPROACH_COPY[id].oneLiner}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Live announcement of the essentials, for screen readers */}
          <p aria-live="polite" className="sr-only">
            {APPROACH_COPY[approach].name} approach, {spec.crewTotal} people on site.
          </p>

          {/* Specification panel: the one authored motion moment (approach crossfade) */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={approach}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className={`mt-8 rounded-sm border p-5 sm:p-6 ${rule}`}
            >
              <h2 className="font-newsreader text-2xl text-[color:var(--pb-ink)]">
                {APPROACH_COPY[approach].name} production
              </h2>

              <div className="mt-5 space-y-6">
                <SpecSection title={T.objective}>
                  <p className="text-[15px] leading-relaxed text-[color:var(--pb-ink)]">
                    {APPROACH_COPY[approach].objective}
                  </p>
                </SpecSection>

                <div className="grid gap-6 sm:grid-cols-2">
                  <SpecSection title={T.crew}>
                    <SpecList rows={spec.crew} />
                    <p className={`mt-2 text-sm tabular-nums ${stoneText}`}>{spec.crewTotal} people on site</p>
                  </SpecSection>
                  <SpecSection title={T.equipment}>
                    <SpecList rows={spec.equipment} />
                  </SpecSection>
                </div>

                <SpecSection title={T.after}>
                  <SpecList rows={spec.services} />
                </SpecSection>

                {/* Engine-verified status: rendered from the Slice 2 resolver */}
                {spec.eligible ? (
                  <p className="flex items-center gap-2 text-sm text-[color:var(--pb-ink)]">
                    <ShieldCheck size={18} strokeWidth={1.5} aria-hidden className="text-[color:var(--pb-gold-deep)]" />
                    {T.eligible}
                  </p>
                ) : (
                  <p role="status" className={`flex items-start gap-2 text-sm ${stoneText}`}>
                    <ShieldCheck size={18} strokeWidth={1.5} aria-hidden />
                    {T.ineligible}
                  </p>
                )}

                {/* The one meaningful adjustment, backed by the recipes */}
                {approach === "standard" ? (
                  <div className={`border-t pt-5 ${rule}`}>
                    <h3 className="font-newsreader text-xl text-[color:var(--pb-ink)]">{T.adjustHeading}</h3>
                    <p className={`mt-1 text-sm leading-relaxed ${stoneText}`}>{T.adjustIntro}</p>
                    <div className="mt-2">
                      {ADJUSTMENTS_COPY.map((item) => (
                        <div key={item.key} className={`flex items-start justify-between gap-4 border-b py-4 last:border-0 ${rule}`}>
                          <div>
                            <label htmlFor={item.id} className="text-[15px] font-medium text-[color:var(--pb-ink)]">
                              {item.label}
                            </label>
                            <p className={`mt-0.5 text-sm leading-snug ${stoneText}`}>{item.desc}</p>
                          </div>
                          <Switch
                            id={item.id}
                            aria-label={item.label}
                            checked={adjust[item.key]}
                            onCheckedChange={(v) => setAdjust((p) => ({ ...p, [item.key]: v }))}
                            className="mt-1 data-[state=checked]:bg-[color:var(--pb-gold-deep)] data-[state=unchecked]:border-[color:var(--pb-rule)] data-[state=unchecked]:bg-[color:var(--pb-surface)]"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Concise comparison against the unchanged approach */}
                    {comparison ? (
                      <div className="mt-4 rounded-sm bg-[color:var(--pb-hover)] p-4">
                        <h4 className="text-sm font-semibold uppercase tracking-wide text-[color:var(--pb-ink)]">
                          {T.compareHeading}
                        </h4>
                        <p className={`mt-2 text-sm tabular-nums ${stoneText}`}>
                          {T.crewInsteadOf(comparison.crewAfter, comparison.crewBefore)}
                        </p>
                        <ul className="mt-2 space-y-1">
                          {[...comparison.addedCrew, ...comparison.addedEquipment].map((row) => (
                            <li key={row.label} className="text-[15px] text-[color:var(--pb-ink)]">
                              <span className="mr-2 font-medium tabular-nums">+{row.quantity}</span>
                              {row.label}
                            </li>
                          ))}
                        </ul>
                        <ul className="mt-3 space-y-2">
                          {comparison.notes.map((note) => (
                            <li key={note.title}>
                              <span className="text-sm font-medium text-[color:var(--pb-ink)]">{note.title}</span>
                              <span className={`block text-sm leading-snug ${stoneText}`}>{note.body}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <p className={`border-t pt-5 text-sm ${rule} ${stoneText}`}>{T.fixedScope}</p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Commercial posture and handoff */}
          <p className={`mt-8 text-[15px] leading-relaxed ${stoneText}`}>{T.priceNote}</p>

          <div className="mt-6">
            <a
              href={inquiryHref(approach, adjust)}
              target="_blank"
              rel="noopener noreferrer"
              className="pb-press inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[color:var(--pb-gold)] px-6 text-base font-semibold text-[color:var(--pb-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--pb-gold-deep)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--pb-surface)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#cfa62a]"
            >
              <MessageCircle size={18} strokeWidth={1.5} aria-hidden />
              {T.cta}
            </a>
            <p className={`mt-3 text-sm leading-relaxed ${stoneText}`}>{T.ctaNote}</p>
          </div>

          <p className={`mt-12 border-t pt-5 text-sm leading-relaxed ${rule} ${stoneText}`}>{T.endNote}</p>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
