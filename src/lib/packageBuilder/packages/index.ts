// Package registry. Desk links identify a package by id (?p=...); the
// builder resolves the id here and never trusts link data over this file.

import { CORRIDOR_WEDDING } from "./corridor-wedding";
import { STANDARD_WEDDING } from "./standard-wedding";
import type { PackageDef } from "./types";

const REGISTRY: Record<string, PackageDef> = {
  [STANDARD_WEDDING.id]: STANDARD_WEDDING,
  [CORRIDOR_WEDDING.id]: CORRIDOR_WEDDING,
};

/** The bare builder opens this; client packages are reachable only by their
 *  desk links and never carry another family's itinerary by default. */
export const DEFAULT_PACKAGE: PackageDef = STANDARD_WEDDING;

/** Returns the package for an id, or undefined when the id is unknown. */
export function getPackage(id: string): PackageDef | undefined {
  return REGISTRY[id];
}
