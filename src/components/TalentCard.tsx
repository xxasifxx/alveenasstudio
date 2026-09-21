import { Link } from 'react-router-dom';
import { Camera, MapPin, ShieldCheck, Users } from 'lucide-react';
import { BADGE_LABELS, CRAFT_LABELS, affiliationSummary, type Supplier } from '@/data/suppliers';

function BadgeChip({ supplier }: { supplier: Supplier }) {
  const isVerified = supplier.badge === 'network-verified';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        isVerified
          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
          : 'border-amber-200 bg-amber-50 text-amber-800'
      }`}
    >
      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
      {BADGE_LABELS[supplier.badge]}
    </span>
  );
}

export default function TalentCard({ supplier }: { supplier: Supplier }) {
  const cover = supplier.gallery[0];
  const extraCrafts = Math.max(0, supplier.crafts.length - 3);

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:shadow-md">
      <Link
        to={`/talent/${supplier.slug}`}
        className="block overflow-hidden"
        aria-label={`Explore ${supplier.name}'s portfolio`}
      >
        {cover ? (
          <img
            src={cover}
            alt={`${supplier.name} — ${supplier.headline}`}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex aspect-[4/5] w-full items-center justify-center bg-stone-100">
            <Camera className="h-10 w-10 text-stone-300" aria-hidden="true" />
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <BadgeChip supplier={supplier} />

        <h3 className="mt-3 font-playfair text-xl font-semibold text-stone-900">
          <Link to={`/talent/${supplier.slug}`} className="hover:text-yellow-800">
            {supplier.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{supplier.headline}</p>

        <p className="mt-3 flex items-start gap-1.5 text-xs text-stone-500">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-yellow-700" aria-hidden="true" />
          Hub: {supplier.homeCity} · Mobilizes to {supplier.citiesServed.join(', ')}
        </p>

        {affiliationSummary(supplier) && (
          <p className="mt-1.5 flex items-start gap-1.5 text-xs text-stone-500">
            <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-yellow-700" aria-hidden="true" />
            {affiliationSummary(supplier)}
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {supplier.crafts.slice(0, 3).map((craft) => (
            <span
              key={craft}
              className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs text-stone-600"
            >
              {CRAFT_LABELS[craft]}
            </span>
          ))}
          {extraCrafts > 0 && (
            <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs text-stone-500">
              +{extraCrafts} more
            </span>
          )}
          {supplier.womenOnlyCrew && (
            <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs text-rose-700">
              Female Camera Operators · Privacy Discretion
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-4 pt-5 text-sm">
          <Link
            to={`/talent/${supplier.slug}`}
            className="font-medium text-stone-900 underline decoration-yellow-600 decoration-2 underline-offset-4 hover:text-yellow-800"
          >
            Explore Portfolio
          </Link>
          <Link
            to={`/match?supplier=${supplier.slug}`}
            className="font-medium text-stone-500 hover:text-yellow-800"
          >
            Request for Your Dates
          </Link>
        </div>
      </div>
    </div>
  );
}
