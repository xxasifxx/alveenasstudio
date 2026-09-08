/**
 * URL-backed talent filtering.
 *
 * The directory's filter state lives entirely in the URL query string, so any
 * filtered view is linkable, shareable, and indexable. Invalid or unknown param
 * values are silently dropped by the type guards — never crash, never 404.
 */

import {
  TALENT_CATEGORIES,
  TALENT_TIERS,
  SERVICE_CITIES,
  CATEGORY_LABELS,
  CITY_LABELS,
  TIER_LABELS,
  type ServiceCity,
  type TalentCategory,
  type TalentProfile,
  type TalentTier,
} from '@/data/talentRoster';

export interface TalentFilterState {
  city?: ServiceCity;
  category?: TalentCategory;
  tier?: TalentTier;
  allFemale?: boolean;
}

const isServiceCity = (v: string): v is ServiceCity =>
  (SERVICE_CITIES as readonly string[]).includes(v);

const isTalentCategory = (v: string): v is TalentCategory =>
  (TALENT_CATEGORIES as readonly string[]).includes(v);

const isTalentTier = (v: string): v is TalentTier =>
  (TALENT_TIERS as readonly string[]).includes(v);

/** Parse URL search params into a typed filter state, dropping invalid values. */
export const parseTalentFilters = (params: URLSearchParams): TalentFilterState => {
  const filters: TalentFilterState = {};

  const city = params.get('city');
  if (city && isServiceCity(city)) filters.city = city;

  const category = params.get('category');
  if (category && isTalentCategory(category)) filters.category = category;

  const tier = params.get('tier');
  if (tier && isTalentTier(tier)) filters.tier = tier;

  if (params.get('allFemale') === 'true') filters.allFemale = true;

  return filters;
};

/** Serialize a filter state back to URL search params, omitting inactive keys. */
export const talentFiltersToSearchParams = (filters: TalentFilterState): URLSearchParams => {
  const params = new URLSearchParams();
  if (filters.city) params.set('city', filters.city);
  if (filters.category) params.set('category', filters.category);
  if (filters.tier) params.set('tier', filters.tier);
  if (filters.allFemale) params.set('allFemale', 'true');
  return params;
};

/** Predicate filtering over the roster. */
export const applyTalentFilters = (
  roster: TalentProfile[],
  filters: TalentFilterState,
): TalentProfile[] =>
  roster.filter(
    (p) =>
      (!filters.city || p.cities.includes(filters.city)) &&
      (!filters.category || p.categories.includes(filters.category)) &&
      (!filters.tier || p.tier === filters.tier) &&
      (!filters.allFemale || p.allFemale),
  );

export const hasActiveTalentFilter = (filters: TalentFilterState): boolean =>
  Boolean(filters.city || filters.category || filters.tier || filters.allFemale);

/** Human sentence describing the active filters (directory count line). */
export const describeTalentFilters = (filters: TalentFilterState): string => {
  const parts: string[] = [];
  if (filters.tier) parts.push(TIER_LABELS[filters.tier]);
  if (filters.category) parts.push(CATEGORY_LABELS[filters.category]);
  if (filters.city) parts.push(CITY_LABELS[filters.city]);
  if (filters.allFemale) parts.push("Women's Wing all-female crews");
  return parts.length ? parts.join(' · ') : 'all disciplines';
};
