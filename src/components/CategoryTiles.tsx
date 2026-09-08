import { Link } from "react-router-dom";
import { Heart, Film, Briefcase, UserSquare, Plane, ArrowRight } from "lucide-react";
import { TALENT_CATEGORIES, CATEGORY_LABELS, type TalentCategory } from "@/data/talentRoster";

const CATEGORY_META: Record<
  TalentCategory,
  { icon: typeof Film; blurb: string; accent: boolean }
> = {
  "ladies-only-wedding": {
    icon: Heart,
    blurb: "All-female crews under the Women's Wing safe-booking protocol.",
    accent: true,
  },
  "cinematic-wedding-film": {
    icon: Film,
    blurb: "Auteur-led wedding films graded to the PCP colour standard.",
    accent: false,
  },
  "commercial-catalogue": {
    icon: Briefcase,
    blurb: "Product, brand, and catalogue production with delivery benchmarks.",
    accent: false,
  },
  "executive-headshots": {
    icon: UserSquare,
    blurb: "Studio and on-location portraiture for professionals and boards.",
    accent: false,
  },
  "drone-cinematography": {
    icon: Plane,
    blurb: "CAA-cleared aerial cinematography flown by audited operators.",
    accent: false,
  },
};

export default function CategoryTiles({ className = "" }: { className?: string }) {
  return (
    <section aria-label="Production disciplines" className={`bg-black ${className}`}>
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
            Production Disciplines
          </p>
          <h2 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">
            Book by discipline, not by guesswork
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-400">
            Each discipline carries its own accreditation checklist, crew configuration, and
            delivery benchmark under the PCP Standard.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TALENT_CATEGORIES.map((category) => {
            const meta = CATEGORY_META[category];
            const to =
              category === "ladies-only-wedding"
                ? "/ladies-only-crews"
                : `/talent?category=${encodeURIComponent(category)}`;
            return (
              <Link
                key={category}
                to={to}
                className={`group relative flex flex-col rounded-lg border p-6 transition-colors ${
                  meta.accent
                    ? "border-rose-400/30 bg-rose-400/[0.04] hover:border-rose-300/60"
                    : "border-yellow-400/15 bg-white/[0.02] hover:border-yellow-400/40"
                }`}
              >
                <meta.icon
                  className={`h-6 w-6 ${meta.accent ? "text-rose-300" : "text-yellow-400"}`}
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-playfair text-xl font-semibold text-white">
                  {CATEGORY_LABELS[category]}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">{meta.blurb}</p>
                <span
                  className={`mt-4 inline-flex items-center gap-1.5 text-xs font-semibold ${
                    meta.accent ? "text-rose-300" : "text-yellow-400"
                  }`}
                >
                  View accredited crews
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
