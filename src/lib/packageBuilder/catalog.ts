// Engine catalogue: stable import surface for the builder. All client data
// lives in packages/ as PackageDef data; nothing client-specific (city,
// date, rate) is defined or re-exported here.

export type {
  AlbumType,
  DayMode,
  EventDay,
  LensOption,
  OptionImage,
  PackageDef,
  Privacy,
  Rates,
  Ritual,
  Travel,
} from "./packages/types";

export { DEFAULT_PACKAGE, getPackage } from "./packages";

export const BUILDER_PATH = "/package-builder";
