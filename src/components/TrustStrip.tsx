import { BadgeCheck, Landmark, Copy, Users } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: BadgeCheck,
    title: "PCP Standard Accreditation",
    description:
      "Every listed crew is audited against the PCP Standard before it can accept a client brief.",
  },
  {
    icon: Landmark,
    title: "Deposits Held Under Central Governance",
    description:
      "Booking deposits are held under central governance and released only on verified delivery.",
  },
  {
    icon: Copy,
    title: "Dual-Media Recording Required",
    description:
      "All accredited shoots record to dual cards with verified backup protocols — no single point of failure.",
  },
  {
    icon: Users,
    title: "Association-Backed Accountability",
    description:
      "Operated under the All Sialkot Videography & Photography Association with a formal grievance channel.",
  },
];

export default function TrustStrip({ className = "" }: { className?: string }) {
  return (
    <section
      aria-label="Booking governance guarantees"
      className={`border-y border-yellow-400/15 bg-white/[0.02] ${className}`}
    >
      <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-gray-400">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
