/**
 * The four EI triggers + decision-maker tone profiles — Spec §4.1.
 * (MATCH-006: Stage 2 opens ONLY on these four; MATCH-014-adjacent copy
 * cites the published SLA, never a bare promise.)
 *
 * Triggers are DETECTED, not asked. Detection inputs are Stage-1 facts
 * (occasion wording, day rows / portion labels) plus — once Stage 2 is
 * open — the live context brief, per §3.1 ("contextBrief evaluated by
 * ported EI heuristics").
 *
 * Harvest provenance (consultation-harvest.md):
 *  - vendor_trauma_callback  ← B1/B2 (empathy wrapper + protected milestone payments framing;
 *    continuity, never compensation — the compensation promise is DROP).
 *  - women_only_reassurance  ← C2/C4 (strongest reassurance pattern +
 *    privacy-detection vocabulary), re-anchored to portion level (G4).
 *  - decision_maker_tone     ← A1/A3/A4/A5/A6 (six tone profiles; the
 *    harvest's known holes — missing couple/council/discussing lines —
 *    are closed here, not replicated).
 *  - imminent_date_urgency   ← D1/D4 (calm register) + §4.1 fast path
 *    ("desk picks up now") for an event within the week.
 *
 * Operator revision (2026-09-12, GOVERNANCE C-12): client-visible lines
 * (panel titles/bodies, greetings, respect lines, Stage-2 lines) were
 * rewritten to a calm, humble service register at the operator's direct
 * order ("omg is it conceited"). Where harvest wording conflicts with
 * that register, the operator's order supersedes the PRESERVE marker.
 * Detection logic is unchanged.
 *
 * Operator revision (2026-09-12, GOVERNANCE C-13): the C-12 register was
 * rejected too ("it's pretentious af" — announcing care, thanks, or
 * apology is still self-reference). Client-visible lines now follow the
 * plain-voice rule: name the mechanism, never the sentiment. The desk
 * appears only as the mechanism actor, never as a persona making
 * pledges; unused `greeting` copy was deleted outright. Detection logic
 * remains unchanged.
 *
 * Production revision (2026-09-19, The Production Desk Brief): panel and
 * tone-profile copy re-anchored to the /match directive (§4.1/§4.2) —
 * reassurance panels gain an eyebrow plus grounded operational copy
 * (female-floor operations, vault + protected milestone payments, bench mobilization);
 * tone profiles collapse to one in-app line plus the desk note. Detection
 * logic remains unchanged.
 */
import { SLA_RESPONSE_WINDOW_HOURS } from '../config/deskConfig';

/** Canonical trigger ids — the ONLY Stage-2 entry conditions (§4.1). */
export const EI_TRIGGER_IDS = [
  'vendor_trauma_callback',
  'women_only_reassurance',
  'decision_maker_tone',
  'imminent_date_urgency',
] as const;

export type EiTriggerId = (typeof EI_TRIGGER_IDS)[number];

/** Loose day reference — the shape detection needs from Stage-1 form values. */
export interface EiDayRef {
  date?: string;
  label?: string;
  portions?: { label?: string; womenOnlyDesired?: boolean }[];
}

export interface EiTriggerInput {
  /** Occasion in the family's words (Stage 1 wording / umbrella label). */
  occasionWording?: string;
  days?: EiDayRef[];
  contextBrief?: string;
  adjacentFamilyEvents?: string;
  /** Injectable "today" (YYYY-MM-DD) for deterministic detection. */
  todayIso?: string;
}

/** C4 (PRESERVE): ladies-only detection vocabulary, verbatim + hyphen variants. */
const WOMEN_ONLY_KEYWORDS = [
  'ladies only',
  'ladies-only',
  'female photographer',
  'pardah',
  'parda',
  'women only',
  'women-only',
];

/** B4-adjacent vendor-trauma phrases (Stage-2/context-brief heuristics, §3.1). */
const VENDOR_TRAUMA_PHRASES = [
  'previous photographer',
  'last photographer',
  'did not deliver',
  "didn't deliver",
  'never delivered',
  'cancelled on us',
  'canceled on us',
  'bad experience',
  'still waiting for',
  'missed our',
];

/** A1/A5 (PRESERVE): decision-maker vocabulary for tone detection. */
const DECISION_MAKER_TERMS = [
  'ammi',
  'abbu',
  'dadi',
  'dada',
  'nani',
  'mother',
  'father',
  'grandmother',
  'grandfather',
  'parents',
  'family council',
  'we are deciding together',
  'in-laws',
  'elders',
];

function collectFreeText(input: EiTriggerInput): string {
  return [input.occasionWording, input.contextBrief, input.adjacentFamilyEvents]
    .filter((s): s is string => Boolean(s))
    .join('\n')
    .toLowerCase();
}

function collectAllText(input: EiTriggerInput): string {
  const dayText = (input.days ?? []).flatMap((d) => [
    d.label ?? '',
    ...(d.portions ?? []).map((p) => p.label ?? ''),
  ]);
  return [...dayText, collectFreeText(input)].join('\n').toLowerCase();
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Fast-path check (§4.1): any day falls within the next 7 days. */
export function isEventThisWeek(input: EiTriggerInput): boolean {
  const today = input.todayIso ?? todayIso();
  if (!ISO_DATE.test(today)) return false;
  const t = Date.parse(`${today}T00:00:00Z`);
  if (Number.isNaN(t)) return false;
  return (input.days ?? []).some((d) => {
    if (!d.date || !ISO_DATE.test(d.date)) return false;
    const dt = Date.parse(`${d.date}T00:00:00Z`);
    if (Number.isNaN(dt)) return false;
    const diffDays = Math.round((dt - t) / 86_400_000);
    return diffDays >= 0 && diffDays <= 7;
  });
}

/** Deterministic today (UTC calendar date) for the imminent-date trigger. */
export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Detect which of the four §4.1 triggers fire. Returned in canonical order.
 * Stage-1 facts alone can fire triggers; once Stage 2 is open the live
 * context brief re-feeds detection (MATCH-006).
 */
export function detectEiTriggers(input: EiTriggerInput): EiTriggerId[] {
  const fired = new Set<EiTriggerId>();

  // Trigger 1 — vendor-trauma callback: painful prior-vendor phrasing in free text.
  const freeText = collectFreeText(input);
  if (VENDOR_TRAUMA_PHRASES.some((p) => freeText.includes(p))) {
    fired.add('vendor_trauma_callback');
  }

  // Trigger 2 — women-only reassurance: the portion-level flag (G4) or C4 privacy vocabulary.
  const portionFlagged = (input.days ?? []).some((d) =>
    (d.portions ?? []).some((p) => p.womenOnlyDesired === true),
  );
  const allText = collectAllText(input);
  if (portionFlagged || WOMEN_ONLY_KEYWORDS.some((k) => allText.includes(k))) {
    fired.add('women_only_reassurance');
  }

  // Trigger 3 — decision-maker tone: family decision-makers present in the wording.
  if (DECISION_MAKER_TERMS.some((t) => allText.includes(t))) {
    fired.add('decision_maker_tone');
  }

  // Trigger 4 — imminent-date calm urgency (fast path when within the week).
  if (isEventThisWeek(input)) {
    fired.add('imminent_date_urgency');
  }

  return EI_TRIGGER_IDS.filter((id) => fired.has(id));
}

/** Stage-2 gate (§4.1): the stage opens ONLY when at least one trigger fired. */
export function shouldOpenStage2(triggerIds: readonly EiTriggerId[]): boolean {
  return triggerIds.length > 0;
}

/* ------------------------------------------------------------------ */
/* Decision-maker tone profiles (6/6 — A1/A3/A4/A5/A6, holes closed)   */
/* ------------------------------------------------------------------ */

export type DecisionMakerId = 'mother' | 'grandmother' | 'father' | 'couple' | 'council' | 'discussing';

export interface ToneProfile {
  id: DecisionMakerId;
  /** §4.2 desk-label shown in the Stage-2 picker. */
  label: string;
  /** A1 (PRESERVE) emphasis. */
  emphasis: string;
  /** A1 (PRESERVE) vocabulary — desk-side register, not rendered as-is. */
  vocabulary: string[];
  /** §4.2 desk note — compiled into the WhatsApp brief. */
  deskNote: string;
  /** §4.2 in-app reassurance line — the single line rendered on Stage 2. */
  stage2Line: string;
}

export const TONE_PROFILES: readonly ToneProfile[] = Object.freeze([
  {
    id: 'mother',
    label: 'My Mother (Ammi)',
    emphasis: 'family-honor',
    vocabulary: ['respectful', 'dignified', 'family pride', 'community standing'],
    deskNote:
      'Lead Decision-Maker: Ammi. Emphasize set adab, privacy protocols, modesty, stage warnings, and respectful presence.',
    stage2Line:
      'Family adab and modesty are our first priority. The desk ensures all camera teams maintain gracious stage conduct, observe privacy boundaries, and coordinate stage entries with family organizers.',
  },
  {
    id: 'father',
    label: 'My Father (Abbu)',
    emphasis: 'professional-competency',
    vocabulary: ['professional standards', 'technical excellence', 'clarity of process'],
    deskNote:
      'Lead Decision-Maker: Abbu. Emphasize protected milestone payments, locked T-14 pricing, calendar locks, and formal contract terms.',
    stage2Line:
      'Crystal-clear commercial clarity. The desk provides exact milestone terms, verified rate floors, and a plain-English contract before any deposit is paid.',
  },
  {
    id: 'grandmother',
    label: 'My Grandmother (Dadi)',
    emphasis: 'traditional-respect',
    vocabulary: ['cultural authenticity', 'elder wisdom', 'heritage', 'tradition'],
    deskNote:
      'Lead Decision-Maker: Dadi. Emphasize traditional family portraits, ceremonial reverence, and elder hospitality.',
    stage2Line:
      'Preserving heirloom traditions with reverence. The desk briefs your crew on essential family rites, multi-generational portraits, and traditional pacing.',
  },
  {
    id: 'couple',
    label: 'We Are Deciding Together as a Couple',
    emphasis: 'modern-balance',
    vocabulary: ['contemporary', 'artistic', 'your vision', 'personal story'],
    deskNote:
      'Lead Decision-Maker: The Couple. Emphasize cinematic reels, modern color grading, candid storytelling, and creative rapport.',
    stage2Line:
      'Aesthetic storytelling and cinematic vision. The desk matches auteurs and filmmakers who capture modern movement, natural candids, and authentic emotion.',
  },
  {
    id: 'council',
    label: 'Multiple Family Members (Family Council)',
    emphasis: 'comprehensive-coordination',
    vocabulary: ['family coordination', 'multi-generational', 'everyone included'],
    deskNote:
      'Lead Decision-Maker: Family Council. Multi-host coordination required. Provide partitioned event quotes if requested.',
    stage2Line:
      "Multi-host coordination made effortless. Whether the bride's side hosts the Mehndi and the groom's side hosts the Walima, billing and crew calls are partitioned cleanly.",
  },
  {
    id: 'discussing',
    label: 'Still Discussing Within Family',
    emphasis: 'balanced',
    vocabulary: ['professional', 'respectful', 'beautiful'],
    deskNote:
      'Decision Status: Family deliberation. Share gentle estimates, avoid sales pressure, and hold inquiry open.',
    stage2Line:
      'Take your time—no pressure. The desk shares preliminary availability and estimated quote bands so your family can consult comfortably.',
  },
]);

export const TONE_PROFILE_BY_ID: Record<DecisionMakerId, ToneProfile> = TONE_PROFILES.reduce(
  (acc, p) => ({ ...acc, [p.id]: p }),
  {} as Record<DecisionMakerId, ToneProfile>,
);

/* ------------------------------------------------------------------ */
/* Stage-2 trigger panel copy (client-visible; §4.1)                   */
/* Plain-voice rule — operator-revised 2026-09-12, C-13: name the      */
/* mechanism, never the sentiment. Invariants kept: protected milestone payments framing in  */
/* the trauma panel; the spec-pinned business-hours-qualified SLA in   */
/* the urgency panel; no unbacked refund/compensation promises.        */
/* ------------------------------------------------------------------ */

export interface TriggerPanel {
  /** §4.1 panel eyebrow (kicker line above the heading). */
  eyebrow: string;
  title: string;
  body: string;
}

const slaLine = `within ${SLA_RESPONSE_WINDOW_HOURS} hours during business hours`;

export const TRIGGER_PANELS: Record<EiTriggerId, TriggerPanel> = {
  vendor_trauma_callback: {
    eyebrow: 'Production Underwriting',
    title: 'Protected Against Ghosting, Lateness & Data Loss',
    body:
      'If an unverified photographer has let your family down before, our structural guarantees eliminate that risk. ' +
      "Your date is locked on the lead artist's calendar, your deposit is held by the network under the Secured Milestone Protocol, " +
      'and master raw files are secured in our central vault within 24–48 hours of wrap — released only when finished films and albums are in your hands.',
  },
  women_only_reassurance: {
    eyebrow: 'Privacy & Cultural Protocol',
    title: 'Dedicated Female Photographers & Absolute Social Media Discretion',
    body:
      'When you designate a celebration as ladies-only, accredited female camera operators manage the floor with complete ' +
      'discretion—giving the bride, cousins, and guests total freedom to celebrate without male presence. Lighting is pre-set ' +
      'before guests arrive or handled via unobtrusive on-camera setups, and our team provides advance warning before any male ' +
      "family members enter the stage for rasmaat. Your family's izzat is strictly protected: zero footage is ever shared on " +
      'Instagram, TikTok, or studio display screens without explicit, written permission.',
  },
  decision_maker_tone: {
    eyebrow: 'Family Decision Context',
    title: 'Who is this decision sitting with?',
    body:
      "Tell us who's deciding and the desk will plan around their preferences — family honor, " +
      'heritage, professional standards, or none of these. Optional.',
  },
  imminent_date_urgency: {
    eyebrow: 'Rapid Production Mobilization',
    title: 'Short-Notice Date? Our Active Bench Is Mobilized.',
    body:
      'Peak season or tight timelines are no barrier. Even when individual studio heads are booked, our regional bench and ' +
      'shared equipment pool assemble accredited lead artists, second shooters, and cinema packages straight away. ' +
      `Your brief receives priority desk evaluation, with a first reply ${slaLine}.`,
  },
};
