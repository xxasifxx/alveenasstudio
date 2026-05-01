/**
 * Shared mapping layer between long-tail landing descriptors, the Package
 * Builder matrix, and the contact-form schemas. Single source of truth so
 * URL intent, builder state, and form prefill cannot drift apart.
 */
import {
  EVENTS,
  TIERS,
  type AddonId,
  type EventDefinition,
  type TierId,
} from './packageOptions';
import {
  getEventsForClientType,
  type CityId,
  type ClientTypeId,
  type IntentModifierId,
  type LandingPageDescriptor,
} from './keywordGraph';

// ---------------------------------------------------------------
// Builder context
// ---------------------------------------------------------------

export interface BuilderContext {
  clientType?: ClientTypeId;
  cityId?: CityId;
  eventId?: string;
  modifierId?: IntentModifierId;
  sourcePath?: string;
}

export interface ResolvedBuilderSeed {
  /** Event ids the picker is allowed to show (filtered by client type). */
  allowedEvents: EventDefinition[];
  /** Pre-resolved event, if URL intent specified one. */
  initialEvent?: EventDefinition;
  /** Pre-resolved tier, derived from modifier intent + event constraints. */
  initialTier?: TierId;
  /** Pre-resolved coverage length (always set when initialEvent is set). */
  initialDays?: number;
  /** Add-ons preselected from URL modifier (only those the event allows). */
  initialAddons: AddonId[];
  /** First step the builder should show. */
  initialStep: 'event' | 'tier' | 'duration' | 'addons' | 'review';
}

/** Map a known eventId/category alias from URL intent to the package matrix. */
const EVENT_ALIASES: Record<string, string> = {
  // family pillar — keywordGraph emits these expansion ids that don't 1:1
  // match packageOptions ids:
  'newborn': 'newborn-aqiqah',
  'aqiqah': 'newborn-aqiqah',
};

const resolveEvent = (id?: string): EventDefinition | undefined => {
  if (!id) return undefined;
  const normalized = EVENT_ALIASES[id] ?? id;
  return EVENTS.find((e) => e.id === normalized);
};

/**
 * Bias the default tier from URL intent.
 *   affordable → cheapest allowed
 *   luxury / best → priciest allowed
 *   otherwise → event.defaultTier
 */
const TIER_RANK: TierId[] = ['Bronze', 'Silver', 'Gold', 'Platinum'];

const pickTierForModifier = (
  event: EventDefinition,
  modifierId: IntentModifierId | undefined,
): TierId => {
  const allowed = event.allowedTiers;
  if (modifierId === 'affordable') {
    for (const t of TIER_RANK) if (allowed.includes(t)) return t;
  }
  if (modifierId === 'luxury' || modifierId === 'best') {
    for (let i = TIER_RANK.length - 1; i >= 0; i--) {
      const t = TIER_RANK[i];
      if (allowed.includes(t)) return t;
    }
  }
  return event.defaultTier;
};

/**
 * Map URL modifiers to add-ons that should be preselected if the event allows.
 * If the event doesn't allow the add-on, we silently drop it rather than
 * forcing an invalid combination.
 */
const MODIFIER_ADDONS: Partial<Record<IntentModifierId, AddonId[]>> = {
  drone: ['Drone Coverage'],
  'same-day': ['Same-day Highlights', 'Same-day Edit Delivery'],
};

const pickAddonsForModifier = (
  event: EventDefinition,
  modifierId: IntentModifierId | undefined,
): AddonId[] => {
  if (!modifierId) return [];
  const wanted = MODIFIER_ADDONS[modifierId];
  if (!wanted) return [];
  return wanted.filter((a) =>
    (event.allowedAddons as readonly string[]).includes(a),
  ) as AddonId[];
};

/**
 * Translate a builder context into the seed state the Package Builder should
 * boot with. Pure function — no React, easy to unit-test and validate from
 * `scripts/validate-landings.mjs`.
 */
export function resolveBuilderSeed(ctx: BuilderContext): ResolvedBuilderSeed {
  // 1. Determine which events the picker may surface.
  const allowedEvents = ctx.clientType
    ? getEventsForClientType(ctx.clientType)
    : EVENTS;

  // 2. Resolve the URL-specified event (must be in allowedEvents to count).
  const candidate = resolveEvent(ctx.eventId);
  let initialEvent: EventDefinition | undefined;
  if (candidate && allowedEvents.some((e) => e.id === candidate.id)) {
    initialEvent = candidate;
  } else if (allowedEvents.length === 1) {
    // Pillar with only a single event — auto-select it.
    initialEvent = allowedEvents[0];
  }

  if (!initialEvent) {
    return {
      allowedEvents,
      initialEvent: undefined,
      initialTier: undefined,
      initialDays: undefined,
      initialAddons: [],
      initialStep: 'event',
    };
  }

  // 3. Tier + duration + add-ons.
  const initialTier = pickTierForModifier(initialEvent, ctx.modifierId);
  const initialDays = initialEvent.defaultDays;
  const initialAddons = pickAddonsForModifier(initialEvent, ctx.modifierId);

  // 4. First step: jump past 'event' since intent already resolved it.
  //    If the event has only one tier choice, jump past 'tier' too.
  let initialStep: ResolvedBuilderSeed['initialStep'] = 'tier';
  if (initialEvent.allowedTiers.length <= 1) {
    initialStep = initialEvent.durationOptions.length > 1 ? 'duration' : 'addons';
  }

  return {
    allowedEvents,
    initialEvent,
    initialTier,
    initialDays,
    initialAddons,
    initialStep,
  };
}

// ---------------------------------------------------------------
// Form initial-values
// ---------------------------------------------------------------

/**
 * Per-pillar mapping from package-options EVENT id to the schema enum value
 * used by EnhancedContactSection. Mirrors the one previously living inline
 * inside LongTailLanding.tsx.
 */
const EVENT_TO_SCHEMA: Record<ClientTypeId, { fieldName: string; map: Record<string, string> }> = {
  wedding: {
    fieldName: 'eventType',
    map: {
      'wedding-full': 'full-wedding',
      mehndi: 'mehndi',
      barat: 'barat',
      walima: 'walima',
      nikkah: 'nikkah',
      engagement: 'engagement',
      dholki: 'dholki',
    },
  },
  family: {
    fieldName: 'sessionType',
    map: {
      'family-portraits': 'family-portraits',
      'couple-shoot': 'couple-shoot',
      anniversary: 'anniversary',
      birthday: 'birthday',
      maternity: 'maternity',
      'newborn-aqiqah': 'newborn-aqiqah',
      aqiqah: 'newborn-aqiqah',
      newborn: 'newborn-aqiqah',
    },
  },
  property: {
    fieldName: 'propertyType',
    map: {
      'real-estate': 'real-estate',
      'airbnb-hospitality': 'airbnb',
      'restaurant-cafe': 'restaurant-cafe',
      'food-photography': 'restaurant-cafe',
    },
  },
  brand: {
    fieldName: 'shootType',
    map: {
      'product-ecom': 'product-ecom',
      'fashion-lookbook': 'fashion-lookbook',
      'corporate-headshots': 'corporate-headshots',
      'social-content': 'social-content',
      'commercial-video': 'commercial-video',
    },
  },
  event: {
    fieldName: 'eventKind',
    map: {
      'corporate-event': 'corporate-event',
      'conference-stage': 'conference-stage',
      'product-launch': 'product-launch',
      'school-graduation': 'school-graduation',
      'sports-event': 'sports-event',
      'ngo-documentary': 'ngo-documentary',
      'political-rally': 'political-rally',
      'concert-performance': 'concert-performance',
    },
  },
};

const MODIFIER_TO_FLAGS: Record<string, Record<string, unknown>> = {
  'ladies-only': { ladiesOnly: true },
  drone: { droneOk: true },
};

/**
 * Build the initial values prefill for EnhancedContactSection from a long-tail
 * landing descriptor. Used by both LongTailLanding and other landing surfaces.
 */
export function descriptorToFormInitialValues(
  descriptor: Pick<LandingPageDescriptor, 'clientTypeId' | 'cityId' | 'eventId' | 'modifierId'>,
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (descriptor.cityId) out.cityId = descriptor.cityId;

  if (descriptor.eventId && descriptor.clientTypeId) {
    const cfg = EVENT_TO_SCHEMA[descriptor.clientTypeId];
    const mapped = cfg?.map[descriptor.eventId];
    if (mapped && cfg) out[cfg.fieldName] = mapped;
  }

  if (descriptor.modifierId && MODIFIER_TO_FLAGS[descriptor.modifierId]) {
    Object.assign(out, MODIFIER_TO_FLAGS[descriptor.modifierId]);
  }

  return out;
}

// Re-export tier basePrice lookup for builder-context unit tests. Kept thin.
export const tierBasePrice = (t: TierId) => TIERS[t].basePrice;