import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { citiesWithSuppliers, supplierCount } from '@/data/suppliers';

/**
 * The directory is the real list. Cities come from the roster, so the strip
 * grows on its own as studios join — nothing here is hardcoded.
 */
const DirectoryStrip: React.FC = () => {
  const cities = citiesWithSuppliers();
  const count = supplierCount();

  return (
    <section className="border-y border-sand bg-sand/40">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="font-newsreader text-2xl text-ink">
            {count} accredited {count === 1 ? 'studio' : 'studios'}, booking across Punjab.
          </p>
          <Link
            to="/talent"
            className="inline-flex items-center gap-1.5 text-sm text-bronze hover:underline"
          >
            Open the directory <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {cities.map((c) => (
            <Link
              key={c}
              to={`/talent?city=${encodeURIComponent(c)}`}
              className="border border-sand bg-background px-3.5 py-1.5 text-sm text-ink hover:border-bronze hover:text-bronze transition-colors"
            >
              {c}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DirectoryStrip;
