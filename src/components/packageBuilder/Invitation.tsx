import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { formatDate, type Quote } from "@/lib/packageBuilder/pricing";
import { ctaClass } from "./QuoteSummary";

// A family link (?p=...&c=...) opens with a greeting card, the way an
// invitation arrives before the ledger. The card carries only what the
// share code truthfully knows: the functions and the first date. The bare
// builder never sees this moment. One authored motion beat per page lives
// here; everything after is feedback, not spectacle.
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const ART_PROMPT =
  "ornate gold foil floral border with jasmine, roses and fine jaali corner details on ivory paper, Pakistani wedding invitation card ornament, symmetrical flat design, no text, luxury print";

export function Invitation({ q, onOpen }: { q: Quote; onOpen: () => void }) {
  const reduce = useReducedMotion();
  const btnRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btnRef.current?.focus({ preventScroll: true });
  }, []);

  const covered = q.days.filter((d) => d.covered);
  const occasion = covered.map((d) => d.day.title).join(", ") || "The wedding plan";
  const firstDate = covered.map((d) => d.date).filter((x): x is string => !!x).sort()[0] ?? q.firstDate;

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0.15 : 0.45, delay: reduce ? 0 : delay, ease: EASE_OUT },
  });

  return (
    <motion.section
      aria-labelledby="invitation-h"
      exit={{ opacity: 0, transition: { duration: 0.2, ease: EASE_OUT } }}
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[color:var(--pb-surface)] px-5 py-10"
    >
      <motion.div
        initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduce ? 0.15 : 0.5, ease: EASE_OUT }}
        className="w-full max-w-md rounded-md border border-[color:var(--pb-rule)] bg-[color:var(--pb-paper)] p-6 text-center shadow-[0_24px_48px_-24px_rgba(28,24,20,0.28)] sm:p-8"
      >
        <motion.span
          aria-hidden
          {...rise(0.15)}
          className="mx-auto block aspect-[16/9] w-full overflow-hidden rounded-sm"
          style={{ backgroundColor: "#c9b58a" }}
        >
          <img
            src={`https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(ART_PROMPT)}&image_size=landscape_16_9`}
            alt=""
            width={1600}
            height={900}
            decoding="async"
            className="h-full w-full object-cover"
          />
        </motion.span>
        <motion.h1
          id="invitation-h"
          {...rise(0.3)}
          className="mt-6 font-newsreader text-3xl leading-[1.15] text-[color:var(--pb-ink)] sm:text-4xl"
        >
          {occasion}
        </motion.h1>
        <motion.p {...rise(0.42)} className="mt-3 text-base tabular-nums text-[color:var(--pb-stone)]">
          {firstDate ? formatDate(firstDate) : "Dates to be confirmed"}
        </motion.p>
        <motion.p {...rise(0.54)} className="mx-auto mt-4 max-w-[36ch] text-base leading-relaxed text-[color:var(--pb-stone)]">
          A coverage plan prepared for your family by Dignitas.
        </motion.p>
        <motion.div {...rise(0.68)}>
          <button type="button" ref={btnRef} onClick={onOpen} className={`${ctaClass} mt-7`}>
            Open the plan
          </button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
