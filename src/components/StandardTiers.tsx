import { Link } from "react-router-dom";
import { Crown, BadgeCheck, GraduationCap, ArrowRight } from "lucide-react";

const TIERS = [
  {
    icon: Crown,
    tier: "lead-auteur" as const,
    label: "Tier 1 · Lead Auteur",
    summary: "Canon custodians of the network.",
    points: [
      "Sets and defends the PCP Standard canon for their discipline.",
      "Capacity-capped calendars — availability is limited by design.",
      "Granted by canon elevation, not by application.",
    ],
    note: "Alveena — founding auteur and custodian of the PCP Standard canon — currently holds the network's only Tier 1 chair.",
    accent: "border-yellow-400/40 bg-yellow-400/[0.05]",
    iconClass: "text-yellow-400",
  },
  {
    icon: BadgeCheck,
    tier: "certified-professional" as const,
    label: "Tier 2 · Certified Professional",
    summary: "Independently accredited working professionals.",
    points: [
      "Passed the full PCP audit: camera redundancy, colour workflow, and delivery benchmarks.",
      "Delivers client work independently under guild supervision.",
      "Listed in the public talent directory with an audited gear manifest.",
    ],
    note: null,
    accent: "border-yellow-400/15 bg-white/[0.02]",
    iconClass: "text-yellow-400",
  },
  {
    icon: GraduationCap,
    tier: "guild-apprentice" as const,
    label: "Tier 3 · Guild Apprentice",
    summary: "Training placements under the Sialkot Apprenticeship Program.",
    points: [
      "Paid training under the Punjab Apprenticeship Act 2021.",
      "Shadows certified crews; never solely responsible for client delivery.",
      "Progresses to certification on passing the full PCP audit.",
    ],
    note: null,
    accent: "border-yellow-400/15 bg-white/[0.02]",
    iconClass: "text-yellow-400",
  },
];

export default function StandardTiers({ className = "" }: { className?: string }) {
  return (
    <section aria-label="Accreditation tiers" className={`bg-black ${className}`}>
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
            The PCP Standard
          </p>
          <h2 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">
            Three tiers. One standard of proof.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-400">
            Accreditation is earned through audited practice, not portfolio claims. Every tier maps
            to what a client can verifiably expect on set.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TIERS.map((tier) => (
            <div
              key={tier.tier}
              className={`flex flex-col rounded-lg border p-6 ${tier.accent}`}
            >
              <tier.icon className={`h-6 w-6 ${tier.iconClass}`} aria-hidden="true" />
              <h3 className="mt-4 font-playfair text-xl font-semibold text-white">{tier.label}</h3>
              <p className="mt-1 text-sm text-gray-300">{tier.summary}</p>
              <ul className="mt-4 flex-1 space-y-2.5">
                {tier.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-gray-400">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              {tier.note ? (
                <p className="mt-4 border-t border-yellow-400/20 pt-4 text-xs leading-relaxed text-yellow-200/80">
                  {tier.note}
                </p>
              ) : null}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/institute"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-yellow-400 hover:text-yellow-300"
          >
            See the full accreditation framework
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
