// Published regional floors — the single source for the /pricing rate card
// (§2.2) and the package builder's live estimate. The `dayRate` / `arcRate`
// strings are verbatim published price copy; the numeric fields mirror those
// same strings so the builder can compute without inventing figures. An
// open-ended floor ("PKR 150,000+") stays open-ended: `from` renders it as a
// floor, never a ceiling (RM-19 spirit — a '+' is never turned into a cap).

export interface FloorTier {
  name: string;
  bracket: string;
  badge?: string;
  /** Published per-ceremony-day price copy, verbatim. */
  dayRate: string;
  /** Published three-day-arc price copy, verbatim. */
  arcRate: string;
  /** Numeric floor mirroring `dayRate`. */
  dayFloor: number;
  /** Numeric floor mirroring `arcRate`. */
  arcFloor: number;
  /** True when the published floor is open-ended ("PKR 150,000+"). */
  openEnded: boolean;
  /** Engine-required crew total up to which this tier applies; null = open. */
  crewMax: number | null;
  features: string[];
  cta: string;
  featured?: boolean;
}

export interface FloorCircuit {
  id: string;
  tab: string;
  title: string;
  tiers: FloorTier[];
}

export const FLOOR_CIRCUITS: FloorCircuit[] = [
  {
    id: "lahore",
    tab: "Lahore District",
    title: "Lahore District & Environs",
    tiers: [
      {
        name: "Core Crew",
        bracket: "Entry Production Floor",
        dayRate: "PKR 50,000",
        arcRate: "PKR 150,000",
        dayFloor: 50000,
        arcFloor: 150000,
        openEnded: false,
        crewMax: 2,
        features: [
          "1 Lead Stills + 1 Cinema Op",
          "Dual-slot redundant backup",
          "300–400 Stills + 2–4m Reel",
          "Archival Lay-Flat Album",
          "FREE Raw Footage Ingest",
        ],
        cta: "Brief for Core Floor",
      },
      {
        name: "Senior Auteur",
        bracket: "Most Popular — 2× Floor",
        badge: "Most Popular",
        dayRate: "PKR 85,000",
        arcRate: "PKR 255,000",
        dayFloor: 85000,
        arcFloor: 255000,
        openEnded: false,
        crewMax: 5,
        features: [
          "2 Stills + 2 Cinema (4 crew)",
          "4K Aerial Drone Coverage",
          "1 Luxury Flush-Mount Album",
          "Cinematic Teaser + Doc Cut",
          "FREE Raw Footage Ingest",
        ],
        cta: "Brief for Senior Auteur",
        featured: true,
      },
      {
        name: "Master Production",
        bracket: "Signature Studio Head",
        dayRate: "PKR 150,000+",
        arcRate: "PKR 450,000+",
        dayFloor: 150000,
        arcFloor: 450000,
        openEnded: true,
        crewMax: null,
        features: [
          "Studio Founder + 6–8 Crew",
          "Full Cinema Primes + Female Crew",
          "2 Heirloom Flush-Mounts",
          "Feature Documentary Film",
          "Priority Central Vaulting",
        ],
        cta: "Inquire for Master Date",
      },
    ],
  },
  {
    id: "twin-cities",
    tab: "Twin Cities (ISB/RWP)",
    title: "Twin Cities Desk (Islamabad / Rawalpindi)",
    tiers: [
      {
        name: "Core Crew",
        bracket: "Entry Production Floor",
        dayRate: "PKR 48,000",
        arcRate: "PKR 145,000",
        dayFloor: 48000,
        arcFloor: 145000,
        openEnded: false,
        crewMax: 2,
        features: [
          "1 Lead Stills + 1 Cinema Op (2 crew)",
          "Lay-flat storybook album",
          "Highlight reel",
          "Uncompressed raw hand-off",
        ],
        cta: "Brief for Core Floor",
      },
      {
        name: "Senior Auteur",
        bracket: "Most Popular — 2× Floor",
        badge: "Most Popular",
        dayRate: "PKR 80,000",
        arcRate: "PKR 240,000",
        dayFloor: 80000,
        arcFloor: 240000,
        openEnded: false,
        crewMax: 5,
        features: [
          "2 Stills + 2 Cinema Ops (4 crew)",
          "4K drone coverage",
          "Margalla portrait session",
          "30-page flush-mount album",
          "Raw hand-off",
        ],
        cta: "Brief for Senior Auteur",
        featured: true,
      },
      {
        name: "Master Production",
        bracket: "Signature Studio Head",
        dayRate: "PKR 140,000+",
        arcRate: "PKR 420,000+",
        dayFloor: 140000,
        arcFloor: 420000,
        openEnded: true,
        crewMax: null,
        features: [
          "Studio head + 6 crew",
          "Full cinema line glass",
          "Serena/cantonment protocol mastery",
          "2 heirloom albums",
        ],
        cta: "Inquire for Master Date",
      },
    ],
  },
  {
    id: "sialkot",
    tab: "Sialkot & Industrial Hub",
    title: "Founding Hub & Industrial Triangle (Sialkot / Gujranwala Hub)",
    tiers: [
      {
        name: "Core Crew",
        bracket: "Entry Production Floor",
        dayRate: "PKR 45,000",
        arcRate: "PKR 135,000",
        dayFloor: 45000,
        arcFloor: 135000,
        openEnded: false,
        crewMax: 2,
        features: [
          "1 Lead Stills + 1 Cinema Op (2 crew)",
          "Chenab Club/Paris Road setups",
          "Lay-flat album",
          "Highlight reel",
          "Raw hand-off",
        ],
        cta: "Brief for Core Floor",
      },
      {
        name: "Senior Auteur",
        bracket: "Most Popular — 2× Floor",
        badge: "Most Popular",
        dayRate: "PKR 75,000",
        arcRate: "PKR 225,000",
        dayFloor: 75000,
        arcFloor: 225000,
        openEnded: false,
        crewMax: 5,
        features: [
          "2 Stills + 2 Cinema Ops (4 crew)",
          "4K drone",
          "Estate portrait session",
          "30-page flush-mount album",
          "Raw hand-off",
        ],
        cta: "Brief for Senior Auteur",
        featured: true,
      },
      {
        name: "Master Production",
        bracket: "Signature Studio Head",
        dayRate: "PKR 120,000+",
        arcRate: "PKR 360,000+",
        dayFloor: 120000,
        arcFloor: 360000,
        openEnded: true,
        crewMax: null,
        features: [
          "Studio head + 5–6 crew",
          "Signature cinema primes",
          "Privacy floor ready",
          "2 archival albums",
          "Full doc film",
        ],
        cta: "Inquire for Master Date",
      },
    ],
  },
];

export const circuitById = (id: string): FloorCircuit =>
  FLOOR_CIRCUITS.find((c) => c.id === id) ?? FLOOR_CIRCUITS[0];

/** The published tier whose floor covers a given engine-required crew total. */
export const tierForCrew = (circuit: FloorCircuit, crewTotal: number): FloorTier =>
  circuit.tiers.find((t) => t.crewMax !== null && crewTotal <= t.crewMax) ??
  circuit.tiers[circuit.tiers.length - 1];

export const formatPkr = (n: number): string => `PKR ${n.toLocaleString("en-US")}`;

export interface FloorEstimate {
  tier: FloorTier;
  circuit: FloorCircuit;
  days: 1 | 3;
  /** Point floor in PKR for the whole coverage arc. */
  floor: number;
  /** True when the tier's published floor is open-ended. */
  from: boolean;
  /** Published per-day copy, verbatim. */
  perDayText: string;
  /** Published total copy for the chosen arc, verbatim. */
  totalText: string;
  /** 25% booking deposit on the floor (published payment ladder). */
  deposit: number;
  depositText: string;
}

/** The live estimate: published floor × published arc. No other math. */
export const floorEstimate = (circuitId: string, crewTotal: number, days: 1 | 3): FloorEstimate => {
  const circuit = circuitById(circuitId);
  const tier = tierForCrew(circuit, crewTotal);
  const floor = days === 1 ? tier.dayFloor : tier.arcFloor;
  const deposit = Math.round(floor * 0.25);
  return {
    tier,
    circuit,
    days,
    floor,
    from: tier.openEnded,
    perDayText: tier.dayRate,
    totalText: days === 1 ? tier.dayRate : tier.arcRate,
    deposit,
    depositText: `${tier.openEnded ? "from " : ""}${formatPkr(deposit)}`,
  };
};
