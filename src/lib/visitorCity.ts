/**
 * Approximate visitor city, used to decide which studios lead the homepage.
 *
 * The lookup is a browser-side call to a public IP geolocation endpoint. It is
 * advisory: the homepage renders a default set immediately and swaps in nearby
 * studios only if the lookup returns a city the network covers. Nothing is
 * stored, and no request is made on the server.
 */

import { NETWORK_CITIES } from '@/data/suppliers';

const CACHE_KEY = 'psn.visitor-city';

/** Cities that sit close enough to swap for one another. */
const NEIGHBOURS: Record<string, string[]> = {
  Sialkot: ['Gujranwala', 'Lahore'],
  Gujranwala: ['Sialkot', 'Lahore'],
  Lahore: ['Gujranwala', 'Faisalabad', 'Sialkot'],
  Islamabad: ['Rawalpindi', 'Peshawar'],
  Rawalpindi: ['Islamabad', 'Peshawar'],
  Peshawar: ['Islamabad', 'Rawalpindi'],
  Faisalabad: ['Sargodha', 'Lahore'],
  Sargodha: ['Faisalabad', 'Islamabad'],
  Multan: ['Bahawalpur', 'Faisalabad'],
  Bahawalpur: ['Multan'],
  Karachi: ['Hyderabad'],
  Hyderabad: ['Karachi'],
};

/** Match a free-text city name to a network city. */
const normalise = (raw: string): string | null => {
  const v = raw.trim().toLowerCase();
  return NETWORK_CITIES.find((c) => c.toLowerCase() === v || v.includes(c.toLowerCase())) ?? null;
};

/** The visitor's city and the cities we treat as next door. */
export const nearbyCities = (city: string | null): string[] =>
  city ? [city, ...(NEIGHBOURS[city] ?? [])] : [];

/**
 * Best guess at the visitor's city, or null. Resolves fast from cache after
 * the first visit; a failed or blocked lookup simply yields null.
 */
export const lookupVisitorCity = async (): Promise<string | null> => {
  if (typeof window === 'undefined') return null;
  const cached = window.sessionStorage.getItem(CACHE_KEY);
  if (cached !== null) return cached === '' ? null : cached;

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2500);
    const res = await fetch('https://ipapi.co/json/', { signal: controller.signal });
    window.clearTimeout(timer);
    if (!res.ok) throw new Error(String(res.status));
    const data: { city?: string; region?: string } = await res.json();
    const city = normalise(data.city ?? '') ?? normalise(data.region ?? '');
    window.sessionStorage.setItem(CACHE_KEY, city ?? '');
    return city;
  } catch {
    window.sessionStorage.setItem(CACHE_KEY, '');
    return null;
  }
};
