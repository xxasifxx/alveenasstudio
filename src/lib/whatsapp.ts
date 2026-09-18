// The desk's WhatsApp line — single source of truth for every submission on the site.
// Every form compiles a plain-English message the desk can read directly:
// no bracket tags, no internal codes, no tier vocabulary (E10 discipline).
//
// MATCH-011 (rev. C-14): the client message is fully human-readable end to
// end — no machine JSON block. The day-table machinery (serialize → zod
// strict parse) is desk-side; the desk records the brief into the ledger
// from the form data (R-08 record-only). Zero legacy fields: the seven
// out-of-scope intake fields (B8/§5.8) and event-level women-only (G4)
// appear nowhere in the intake.
import {
  type DayRow,
  type EventDayTable,
  type OccasionCode,
  type Portion,
} from './desk/dayTable';
import { assertStandardChannel } from './desk/dignitasSeam';

export const WHATSAPP_NUMBER = '923275324081';
export const WHATSAPP_DISPLAY = '+92 327 532 4081';

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string): void {
  window.open(buildWhatsAppHref(message), '_blank', 'noopener,noreferrer');
}

/* ------------------------------------------------------------------ */
/* Guild application brief                                             */
/* ------------------------------------------------------------------ */

export interface GuildBriefInput {
  name: string;
  homeCity: string;
  workCities: string[];
  phone: string;
  craft: string;
  experience: string;
  links?: string;
  womenOnly: boolean;
  availability: string[];
}

export function buildGuildBrief(v: GuildBriefInput): string {
  const lines: string[] = [
    "Hello — I'd like to join the Photo Studio Network Guild.",
    '',
    `Name: ${v.name.trim()}`,
    `Home city: ${v.homeCity.trim()}`,
    `Cities I can work in: ${v.workCities.join(', ')}`,
    `Phone / WhatsApp: ${v.phone.trim()}`,
    `Craft: ${v.craft}`,
    `My experience, in my own words: ${v.experience.trim()}`,
  ];

  if (v.links && v.links.trim()) {
    lines.push(`Where you can see my work: ${v.links.trim()}`);
  }

  lines.push(
    `Women-only assignments: ${v.womenOnly ? 'yes, I can take them' : 'not for now'}`
  );

  if (v.availability.length) {
    lines.push(`Availability: ${v.availability.join(', ')}`);
  }

  lines.push('', 'Sent from photo-studio.online/join-guild');
  return lines.join('\n');
}

/* ------------------------------------------------------------------ */
/* Client match brief — built on the day-table (§3.1, MATCH-011)       */
/* ------------------------------------------------------------------ */

/** Intake shape handed over by the matcher (Stage 1 + Stage 2 values). */
export interface MatcherIntake {
  occasion: OccasionCode;
  /** Occasion in the family's words (required wording when the code is OTHER). */
  occasionWording?: string;
  /** The ONE city the matcher collects (§4.1) — stamped onto every day row. */
  city: string;
  days: Array<{
    date: string;
    label?: string;
    portions?: Array<{ label: string; womenOnlyDesired?: boolean }>;
  }>;
  contextBrief?: string;
  adjacentFamilyEvents?: string;
}

/**
 * Compile the matcher intake into a strict §3.1 day-table:
 * - city stamped on every day row (matcher collects one city);
 * - `womenOnlyDesired` set ONLY when true — absent means no constraint (G4);
 * - the family's occasion wording (when the code is OTHER) is prepended to
 *   the context brief so the desk still reads the occasion in their words.
 */
export function toDayTable(intake: MatcherIntake): EventDayTable {
  // DIGN-001 seam gate (§5 B4): premium machinery may never compile into a
  // standard-flow day-table — the matcher channel is client-blind by law.
  assertStandardChannel({ occasion: intake.occasion });
  const days: DayRow[] = intake.days.map((d) => {
    const portions: Portion[] = (d.portions ?? []).map((p) => {
      const portion: Portion = { label: p.label.trim() };
      if (p.womenOnlyDesired === true) {
        portion.womenOnlyDesired = true;
      }
      return portion;
    });
    const row: DayRow = { date: d.date, portions };
    const label = d.label?.trim();
    if (label) {
      row.label = label;
    }
    row.city = intake.city.trim();
    return row;
  });

  const briefLines: string[] = [];
  const wording = intake.occasionWording?.trim();
  if (wording) {
    briefLines.push(`Occasion in the family's words: ${wording}`);
  }
  const brief = intake.contextBrief?.trim();
  if (brief) {
    briefLines.push(brief);
  }

  return {
    occasion: intake.occasion,
    days,
    ...(briefLines.length ? { contextBrief: briefLines.join('\n') } : {}),
    ...(intake.adjacentFamilyEvents?.trim()
      ? { adjacentFamilyEvents: intake.adjacentFamilyEvents.trim() }
      : {}),
  };
}

const OCCASION_HEADLINE: Record<OccasionCode, string> = {
  WEDDING_ARC: 'wedding arc',
  PORTRAITS_HERITAGE: 'portraits/heritage',
  ATELIER_STUDIO: 'Atelier studio',
  CULTURAL_EVENT: 'cultural event',
  MICRO_EVENT_ENCOUNTERS: 'micro-event/Encounters',
  DESTINATION_ADVENTURE: 'destination/adventure',
  CORPORATE: 'corporate',
  OTHER: 'other',
};

export interface MatchBriefInput {
  table: EventDayTable;
  /** Routing context passthrough — a request, never a probe (the desk confirms availability). */
  requestedSupplier?: string;
}

/**
 * The full brief, human-readable end to end (C-14): the desk reads it as
 * plain text and records it into the ledger (R-08 record-only). The
 * day-table machinery (serialize → strict zod parse) stays desk-side and
 * is exercised by the verify scripts, not by the client message.
 */
export function buildMatchBrief(v: MatchBriefInput): string {
  const { table } = v;
  const lines: string[] = [
    "Hello — I'd like to book through the Photo Studio Network.",
    '',
    `Occasion: ${OCCASION_HEADLINE[table.occasion]}`,
    `City: ${table.days[0]?.city ?? ''}`,
  ];

  table.days.forEach((d, i) => {
    const head = d.label ? `${d.label} — ${d.date}` : d.date;
    lines.push(`Day ${i + 1} — ${head}`);
    d.portions.forEach((p) => {
      lines.push(
        p.womenOnlyDesired
          ? `  • ${p.label} — women-only requested`
          : `  • ${p.label}`,
      );
    });
  });

  if (table.contextBrief?.trim()) {
    lines.push(`In the family's words: ${table.contextBrief.trim()}`);
  }

  if (table.adjacentFamilyEvents?.trim()) {
    lines.push(`Around the same time: ${table.adjacentFamilyEvents.trim()}`);
  }

  if (v.requestedSupplier) {
    lines.push(
      `Photographer requested: ${v.requestedSupplier} (the desk confirms availability first)`
    );
  }

  lines.push('', 'Sent from photo-studio.online');
  return lines.join('\n');
}
