// Engine-level types for client packages. A package is data the desk
// supplies: itinerary, unit rates and option rows. The engine (state, code,
// pricing) stays generic and never names a client, city or date.

/** How a function is declared: a ladies-only gathering, or a mixed one.
 *  Segregated days put the crew floor on the women; mixed days are unisex,
 *  so a man or a woman on the crew satisfies them alike. */
export type DayMode = "segregated" | "mixed";

export interface Ritual {
  key: string;
  label: string;
  /** Ticking this moment pulls its day into off-camera lighting
   *  automatically; everything else lights only when the family asks. */
  lights?: boolean;
}

export interface EventDay {
  key: string;
  title: string;
  /** ISO date for fixed days; null when the family still has to pick one. */
  date: string | null;
  optional: boolean;
  /** Minutes from midnight. */
  start: number;
  end: number;
  /** Venue when the itinerary knows it; omitted until the desk fixes one. */
  place?: string;
  /** Round-trip drive in minutes from the team's home city, commuting alternatives only. */
  driveMin: number;
  note?: string;
  image?: { prompt: string; alt: string; tone: string };
  /** The desk's default declaration; the family can change it per day. */
  mode: DayMode;
  rituals: Ritual[];
}

/** Chosen travel alternative id, from the package's travel plan. */
export type Travel = string;
export type Privacy = "nda" | "custodian";

/** Sample-style image for an option: generated, with a tonal fallback swatch. */
export interface OptionImage {
  prompt: string;
  alt: string;
  /** Muted swatch hex shown instantly and kept if the image never loads. */
  tone: string;
}

/** Unit rates in PKR, supplied by the desk with the package. Crew are
 *  priced by person and day; the photo and cinema split is worked out by
 *  the operator after booking, never asked of the family. */
export interface Rates {
  /** One female crew member, per covered day. */
  crewFemale: number;
  /** One male crew member, per covered day. */
  crewMale: number;
  /** Off-camera lighting kit with its assistant, per lit day. */
  lighting: number;
  /** Pop-up portrait backdrop, quoted as a from-price. */
  popupFrom: number;
  /** Drone, per covered day. */
  drone: number;
  /** Standard paid shift length in minutes. */
  shiftMin: number;
  /** Overtime, per person per hour. */
  overtimeHour: number;
  /** Highlight film, each. */
  highlight: number;
  /** Priority delivery of the full set. */
  priority: number;
  /** Archival master film of the whole sequence. */
  archival: number;
  /** Sit-down interview segment. */
  interview: number;
  /** Multi-microphone ceremony audio. */
  multimic: number;
  /** Female data custodian on site. */
  custodian: number;
}

/** A second lens a shooter carries beyond the default 20-85mm zoom.
 *  Priced as a flat addition per sequence, whatever the glass. */
export interface LensOption {
  key: string;
  label: string;
  detail: string;
  price: number;
}

/** Album type. Quantities only: the layout focus is design work decided
 *  after booking, never a priced choice. */
export interface AlbumType {
  key: string;
  label: string;
  detail: string;
  price: number;
  image: OptionImage;
}

/** Corridor strip geometry: named stops at percent positions. Segments
 *  before `baseIndex` are the daily commute; from it on, local movement. */
export interface RouteGeometry {
  points: { name: string; at: number }[];
  baseIndex: number;
}

/** One travel alternative. Externally calculated by the desk: the price is a
 *  fixed quote for the whole sequence, never derived by the builder. */
export interface TravelAlternative {
  /** State value and radio identity. */
  id: string;
  /** Radio row title. */
  title: string;
  /** Radio row description. */
  detail: string;
  /** Short name used in comparison sentences. */
  short: string;
  /** Quote line label and detail. */
  lineLabel: string;
  lineDetail?: string;
  /** Fixed quote in PKR for the whole sequence. */
  price: number;
  /** True when the team commutes from the home city each day: the day's
   *  driveMin counts inside the crew's span and can tip into overtime. */
  commutes: boolean;
  image?: OptionImage;
  /** Shown under the route strip when this alternative is chosen. */
  routeNote?: string;
}

/** Seasonal advisory. Fires only when a dated covered day falls inside one of
 *  the listed months AND the chosen alternative commutes. Never fires merely
 *  because a lodging alternative exists. */
export interface TravelAdvisory {
  /** Month numbers, 1 to 12. */
  months: number[];
  text: string;
}

export interface TravelPlan {
  heading: string;
  intro: string;
  route?: RouteGeometry;
  alternatives: TravelAlternative[];
  /** Blank builders start here. */
  defaultAlternative: string;
  advisory?: TravelAdvisory;
}

/** One client package: everything the builder renders is derived from this. */
export interface PackageDef {
  /** Stable id used in desk links (?p=...). */
  id: string;
  days: EventDay[];
  /** Anchor for encoding optional dates as day offsets; null while the
   *  package carries no fixed date, in which case optional dates encode
   *  absolutely and the date inputs carry no clamp. */
  anchorDate: string | null;
  rates: Rates;
  /** Travel and lodging, when the package works outside the home city.
   *  Alternatives are mutually exclusive fixed quotes. */
  travel?: TravelPlan;
  /** What switching lighting on for a day puts on site. */
  lightingNote: string;
  /** What the family accepts about the cameras crew may bring. No
   *  upsell: the operator decides the tool. */
  cameraPolicy: string;
  /** Second-lens options beyond the default 20-85mm zoom. */
  lenses: LensOption[];
  albums: AlbumType[];
  albumMax: number;
  optionImages: Record<string, OptionImage>;
}
