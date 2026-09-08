import React from 'react';
import { X } from 'lucide-react';
import {
  CATEGORY_LABELS,
  CITY_LABELS,
  SERVICE_CITIES,
  TALENT_CATEGORIES,
  TALENT_TIERS,
  TIER_LABELS,
} from '@/data/talentRoster';
import type { TalentFilterState } from '@/lib/talentFilters';

interface TalentFilterChipsProps {
  filters: TalentFilterState;
  /** Applies the next filter state — the parent owns URL syncing. */
  onApply: (next: TalentFilterState) => void;
}

const chipClass = (active: boolean): string =>
  `px-4 py-1.5 rounded-full text-xs border transition ${
    active
      ? 'bg-yellow-500/20 border-yellow-500 text-yellow-200'
      : 'bg-white/[0.03] border-yellow-400/25 text-gray-300 hover:border-yellow-400/60 hover:text-yellow-200'
  }`;

/**
 * Controlled chip filter row. Every click immediately applies through the
 * parent (which writes search params with { replace: true }) — no hidden
 * local state, the URL is the state.
 */
const TalentFilterChips: React.FC<TalentFilterChipsProps> = ({ filters, onApply }) => {
  const toggleCity = (city: (typeof SERVICE_CITIES)[number]) =>
    onApply({ ...filters, city: filters.city === city ? undefined : city });

  const toggleTier = (tier: (typeof TALENT_TIERS)[number]) =>
    onApply({ ...filters, tier: filters.tier === tier ? undefined : tier });

  const toggleCategory = (category: (typeof TALENT_CATEGORIES)[number]) =>
    onApply({ ...filters, category: filters.category === category ? undefined : category });

  return (
    <div className="space-y-3" aria-label="Filter the accredited roster">
      <div className="flex flex-wrap items-center gap-2">
        <span className="w-16 text-xs uppercase tracking-wider text-gray-500">City</span>
        {SERVICE_CITIES.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => toggleCity(city)}
            className={chipClass(filters.city === city)}
            aria-pressed={filters.city === city}
          >
            {CITY_LABELS[city]}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="w-16 text-xs uppercase tracking-wider text-gray-500">Tier</span>
        {TALENT_TIERS.map((tier) => (
          <button
            key={tier}
            type="button"
            onClick={() => toggleTier(tier)}
            className={chipClass(filters.tier === tier)}
            aria-pressed={filters.tier === tier}
          >
            {TIER_LABELS[tier]}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="w-16 text-xs uppercase tracking-wider text-gray-500">Focus</span>
        {TALENT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => toggleCategory(category)}
            className={chipClass(filters.category === category)}
            aria-pressed={filters.category === category}
          >
            {CATEGORY_LABELS[category]}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="w-16 text-xs uppercase tracking-wider text-gray-500">Crew</span>
        <button
          type="button"
          onClick={() => onApply({ ...filters, allFemale: filters.allFemale ? undefined : true })}
          className={chipClass(Boolean(filters.allFemale))}
          aria-pressed={Boolean(filters.allFemale)}
        >
          All-female crew
        </button>
        <button
          type="button"
          onClick={() => onApply({})}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-gray-500 underline-offset-4 hover:text-yellow-300 hover:underline"
        >
          <X className="h-3 w-3" />
          Clear all
        </button>
      </div>
    </div>
  );
};

export default TalentFilterChips;
