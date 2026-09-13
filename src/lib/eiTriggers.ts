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
 *  - vendor_trauma_callback  ← B1/B2 (empathy wrapper + escrow framing;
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
  /** A5 (PRESERVE) desk-label vocabulary, verbatim. */
  label: string;
  /** A1 (PRESERVE) emphasis. */
  emphasis: string;
  /** A1 (PRESERVE) vocabulary — desk-side register, not rendered as-is. */
  vocabulary: string[];
  /** A4 (ADAPT) respect line — full set of 6, father's line reframed to the published process. Plain-voice rule (C-13). */
  respectLine: string;
  /** A6 (ADAPT) desk involvement note — full set of 6. */
  deskNote: string;
  /** A2 (ADAPT) Stage-2 messaging — all 6 covered (harvest hole closed). */
  stage2Line: string;
}

export const TONE_PROFILES: readonly ToneProfile[] = Object.freeze([
  {
    id: 'mother',
    label: 'My mother (Ammi)',
    emphasis: 'family-honor',
    vocabulary: ['respectful', 'dignified', 'family pride', 'community standing'],
    respectLine:
      'If family honor and respectful treatment are the priority, say so — the desk matches suppliers who work to that standard.',
    deskNote:
      'Ammi wants to be part of the conversation to ensure cultural protocols are honored and family honor is preserved.',
    stage2Line: 'Tell us about the celebration — dates, city, and the days that matter most.',
  },
  {
    id: 'grandmother',
    label: 'My grandmother (Dadi)',
    emphasis: 'traditional-respect',
    vocabulary: ['cultural authenticity', 'elder wisdom', 'heritage', 'tradition'],
    respectLine:
      'Name the traditions that matter and they go into the brief the desk works from.',
    deskNote:
      'Dadi wants to be involved to ensure traditional values and family reputation are respected.',
    stage2Line: 'Tell us about the celebration and any traditions the desk should know.',
  },
  {
    id: 'father',
    label: 'My father (Abbu)',
    emphasis: 'professional-competency',
    vocabulary: ['professional standards', 'technical excellence', 'clarity of process'],
    respectLine:
      'Every payment step is published on the trust page and defined before anyone is booked.',
    deskNote:
      'Abbu wants to discuss the logistics and professional details; the desk shares the published process in plain terms.',
    stage2Line: 'Tell us the shape of the day and the desk will plan it step by step.',
  },
  {
    id: 'couple',
    label: 'We are deciding together as a couple',
    emphasis: 'modern-balance',
    vocabulary: ['contemporary', 'artistic', 'your vision', 'personal story'],
    respectLine:
      'Tell us the style you both want; the process is the same for every booking.',
    deskNote:
      'The couple is deciding together; the desk keeps both partners in the conversation.',
    stage2Line:
      'Describe the celebration in your own words — contemporary, artistic, or a blend.',
  },
  {
    id: 'council',
    label: 'Multiple family members (family council)',
    emphasis: 'comprehensive-coordination',
    vocabulary: ['family coordination', 'multi-generational', 'everyone included'],
    respectLine:
      "Each family member's portion is recorded separately, so every arrangement lands in the brief.",
    deskNote:
      'Multiple family members will be involved in the final decision, so coordination may be needed.',
    stage2Line:
      'Tell us who is hosting which portion of the day; each one is recorded separately.',
  },
  {
    id: 'discussing',
    label: 'Still discussing within family',
    emphasis: 'balanced',
    vocabulary: ['professional', 'respectful', 'beautiful'],
    respectLine:
      "There's no deadline — the brief can be amended any time before booking.",
    deskNote:
      'The family is still discussing; the desk follows up gently and lets them decide in their own time.',
    stage2Line: "Share what's settled so far; the rest can wait.",
  },
]);

export const TONE_PROFILE_BY_ID: Record<DecisionMakerId, ToneProfile> = TONE_PROFILES.reduce(
  (acc, p) => ({ ...acc, [p.id]: p }),
  {} as Record<DecisionMakerId, ToneProfile>,
);

/* ------------------------------------------------------------------ */
/* Stage-2 trigger panel copy (client-visible; §4.1)                   */
/* Plain-voice rule — operator-revised 2026-09-12, C-13: name the      */
/* mechanism, never the sentiment. Invariants kept: escrow framing in  */
/* the trauma panel; the spec-pinned business-hours-qualified SLA in   */
/* the urgency panel; no unbacked refund/compensation promises.        */
/* ------------------------------------------------------------------ */

export interface TriggerPanel {
  title: string;
  body: string;
}

const slaLine = `within ${SLA_RESPONSE_WINDOW_HOURS} hours during business hours`;

export const TRIGGER_PANELS: Record<EiTriggerId, TriggerPanel> = {
  vendor_trauma_callback: {
    title: 'If a photographer let you down before',
    body:
      'Your deposit is held by the network and released only when the work is delivered and you accept it. ' +
      'If a crew cannot continue, a replacement is assigned so the date holds.',
  },
  women_only_reassurance: {
    title: 'Women-only portions',
    body:
      'Portions you mark women-only go only to suppliers who field women-only teams. ' +
      'The desk confirms the roster with you before booking.',
  },
  decision_maker_tone: {
    title: 'Who is this decision sitting with?',
    body:
      "Tell us who's deciding and the desk will plan around their preferences — family honor, " +
      'heritage, professional standards, or none of these. Optional.',
  },
  imminent_date_urgency: {
    title: 'Your date is close',
    body:
      "Share what's settled so far and the desk will start on it straight away. First reply " +
      `${slaLine}.`,
  },
};
