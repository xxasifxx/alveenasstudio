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
//
// Production revision (2026-09-19, The Production Desk Brief): the matcher
// brief is restructured into the §6 sections (OCCASION & REGION /
// CELEBRATION SCHEDULE / PRODUCTION CONTEXT) with a desk-addressed greeting.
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
/* Global chrome pre-fills (§2/§3 navbar + footer + pricing desk       */
/* dispatch)                                                           */
/* ------------------------------------------------------------------ */

export const CHROME_WHATSAPP_PREFILLS = {
  NAVBAR_MOBILE:
    "Hello — I'm exploring the Photo Studio Network and would like to ask a question.",
  FOOTER_CONCIERGE:
    'Hello — I\'d like to consult the desk regarding Photo Studio Network standards and availability.',
  ERROR_BOUNDARY:
    'Hello — I encountered an issue on photo-studio.online and need assistance from the desk.',
  PRICING_DESK:
    "Hello — I'm reviewing your published rate card floors and would like to check availability.",
  OVERSEAS_DESK:
    "Hello Overseas Desk — I'm planning a wedding in Pakistan from abroad (UK/US/Gulf) and would like to check availability and rates.",
  PARTNER_TRADE_DESK:
    'Hello Trade Desk — I represent an event company ([insert trade: planner/venue/decor/lighting/sound]) and would like to discuss the partner syndicate and category expansion.',
  ABOUT_SENIOR_DESK:
    'Hello Senior Desk — I am reading about the Photo Studio Network and would like to ask a question about your standards and governance.',
  EVENTS_BRIDGE:
    "Hello — I'm planning an event and would like the full coordination package (venues, decor, catering, hospitality) through Dignitas Events. Please tell me more.",
} as const;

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
  leadDp?: string;
  cameraSystems?: string;
  womenOnly: boolean;
  availability: string[];
  archetype?: 'studio' | 'operator' | 'vendor';
  firmName?: string;
  crewSize?: string;
  seasonalCapacity?: string;
  legacyArchiveEstimate?: string;
  referrals?: string;
}

export function buildGuildBrief(v: GuildBriefInput): string {
  const lines: string[] = [
    "Hello — I'd like to apply for studio accreditation with Photo Studio Network.",
    '',
    `Name: ${v.name.trim()}`,
    `Home city: ${v.homeCity.trim()}`,
    `Territory: ${v.workCities.join(', ')}`,
    `Phone / WhatsApp: ${v.phone.trim()}`,
    `Craft: ${v.craft}`,
    `Experience: ${v.experience.trim()}`,
  ];

  if (v.leadDp && v.leadDp.trim()) lines.push(`Lead DP: ${v.leadDp.trim()}`);
  if (v.cameraSystems && v.cameraSystems.trim()) lines.push(`Camera systems: ${v.cameraSystems.trim()}`);
  if (v.links && v.links.trim()) {
    lines.push(`Portfolio: ${v.links.trim()}`);
  }

  lines.push(
    `Women-only assignments: ${v.womenOnly ? 'yes, I can take them' : 'not for now'}`
  );

  if (v.availability.length) {
    lines.push(`Availability: ${v.availability.join(', ')}`);
  }

  if (v.archetype) {
    const label =
      v.archetype === 'studio'
        ? 'Studio / firm owner'
        : v.archetype === 'operator'
          ? 'Senior lead DP / operator'
          : 'Peer vendor / affiliated trade';
    lines.push(`Applying as: ${label}`);
  }
  if (v.firmName?.trim()) lines.push(`Firm: ${v.firmName.trim()}`);
  if (v.crewSize?.trim()) lines.push(`Crew size: ${v.crewSize.trim()}`);
  if (v.seasonalCapacity?.trim()) lines.push(`Peak-season capacity: ${v.seasonalCapacity.trim()}`);
  if (v.legacyArchiveEstimate?.trim()) {
    lines.push(`Legacy archives held (tape/DVD/drive): ${v.legacyArchiveEstimate.trim()}`);
  }
  if (v.referrals?.trim()) {
    lines.push(`Recommends: ${v.referrals.trim()}`);
  }

  lines.push('', 'Sent from photo-studio.online/join-guild');
  return lines.join('\n');
}

/* ------------------------------------------------------------------ */
/* Partner syndicate brief (/partners — B2B onboarding & alerts)       */
/* ------------------------------------------------------------------ */

export interface PartnerBriefInput {
  organization: string;
  disciplines: string[];
  cities: string[];
  goals: string[];
}

/** Compile the partner onboarding intake into a plain-English trade-desk alert. */
export function buildPartnerBrief(v: PartnerBriefInput): string {
  const lines: string[] = [
    'Hello Trade Desk — Partner Brief from photo-studio.online/partners.',
    '',
    `Organization: ${v.organization.trim()}`,
  ];

  if (v.disciplines.length) {
    lines.push(`Trade discipline: ${v.disciplines.join(', ')}`);
  }
  if (v.cities.length) {
    lines.push(`Operational cities: ${v.cities.join(', ')}`);
  }
  if (v.goals.length) {
    lines.push(`Collaboration goals: ${v.goals.join('; ')}`);
  }

  lines.push('', 'Sent from photo-studio.online/partners — Partner Syndicate intake');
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
  WEDDING_ARC: 'Wedding — the complete arc (multi-day shaadi)',
  PORTRAITS_HERITAGE: 'Heritage portraits & couple sessions',
  ATELIER_STUDIO: 'Atelier studio',
  CULTURAL_EVENT: 'Cultural & family occasion',
  MICRO_EVENT_ENCOUNTERS: 'micro-event/Encounters',
  DESTINATION_ADVENTURE: 'Destination wedding & multi-city tour',
  CORPORATE: 'Commercial, institutional & brand work',
  OTHER: 'Bespoke gathering',
};

export interface MatchBriefInput {
  table: EventDayTable;
  /** Routing context passthrough — a request, never a probe (the desk confirms availability). */
  requestedSupplier?: string;
  /** Message language — Urdu senders get the brief in Urdu so nothing bounces off English. */
  lang?: 'en' | 'ur';
}

const OCCASION_HEADLINE_UR: Record<OccasionCode, string> = {
  WEDDING_ARC: 'شادی — پورا سلسلہ (کئی دن کی تقریبات)',
  PORTRAITS_HERITAGE: 'جوڑے کی اور خاندانی تصاویر',
  ATELIER_STUDIO: 'سٹوڈیو سیشن',
  CULTURAL_EVENT: 'خاندانی یا ثقافتی تقریب',
  MICRO_EVENT_ENCOUNTERS: 'چھوٹی تقریب',
  DESTINATION_ADVENTURE: 'بیرونِ شہر شادی اور ٹور',
  CORPORATE: 'کمپنی یا برانڈ کا کام',
  OTHER: 'خاص تقریب',
};

/** Urdu twin of buildMatchBrief — same §6 sections, conversational register. */
function buildMatchBriefUrdu(v: MatchBriefInput): string {
  const { table } = v;
  const city = table.days[0]?.city ?? '';
  const lines: string[] = [
    'اسلام علیکم — میں نے فوٹو سٹوڈیو نیٹ ورک کی ویب سائٹ سے بکنگ کی تفصیل بھیجی ہے۔',
    '',
    'تقریب اور شہر:',
    `• تقریب: ${OCCASION_HEADLINE_UR[table.occasion]}`,
    `• مین شہر: ${city}`,
  ];

  if (v.requestedSupplier) {
    lines.push(`پسندیدہ فوٹوگرافر: ${v.requestedSupplier} (ڈیسک پہلے تاریخ کی تصدیق کرے گا)`);
  }

  lines.push('', 'تقریبات کا شیڈول:');

  table.days.forEach((d, i) => {
    const head = d.label ? `• دن ${i + 1}: ${d.label} (${d.date})` : `• دن ${i + 1}: ${d.date}`;
    lines.push(head);
    d.portions.forEach((p) => {
      lines.push(
        p.womenOnlyDesired ? `  • ${p.label} — صرف خواتین کے لیے` : `  • ${p.label}`,
      );
    });
  });

  const context = table.contextBrief?.trim();
  if (context) {
    lines.push('', 'مزید تفصیل:');
    context.split('\n').forEach((ln) => {
      const trimmed = ln.trim();
      if (trimmed) lines.push(`• ${trimmed}`);
    });
  }

  if (table.adjacentFamilyEvents?.trim()) {
    if (!context) lines.push('', 'مزید تفصیل:');
    lines.push(`• ساتھ کی تقریبات: ${table.adjacentFamilyEvents.trim()}`);
  }

  lines.push('', 'photo-studio.online سے بھیجا گیا — بکنگ فارم (/match)');
  return lines.join('\n');
}

/**
 * The full brief, human-readable end to end (C-14): the desk reads it as
 * plain text and records it into the ledger (R-08 record-only). The
 * day-table machinery (serialize → strict zod parse) stays desk-side and
 * is exercised by the verify scripts, not by the client message.
 */
export function buildMatchBrief(v: MatchBriefInput): string {
  if (v.lang === 'ur') return buildMatchBriefUrdu(v);
  const { table } = v;
  const city = table.days[0]?.city ?? '';
  const lines: string[] = [
    "Hello Production Desk — I'd like to book through the Photo Studio Network.",
    '',
    'OCCASION & REGION:',
    `• Occasion: ${OCCASION_HEADLINE[table.occasion]}`,
    `• Primary City: ${city}`,
  ];

  if (v.requestedSupplier) {
    lines.push(
      `Photographer requested: ${v.requestedSupplier} (the desk confirms availability first)`,
    );
  }

  lines.push('', 'CELEBRATION SCHEDULE:');

  table.days.forEach((d, i) => {
    const head = d.label ? `• Day ${i + 1}: ${d.label} (${d.date})` : `• Day ${i + 1}: ${d.date}`;
    lines.push(head);
    d.portions.forEach((p) => {
      lines.push(
        p.womenOnlyDesired
          ? `  • ${p.label} — women-only requested`
          : `  • ${p.label}`,
      );
    });
  });

  const context = table.contextBrief?.trim();
  if (context) {
    lines.push('', 'PRODUCTION CONTEXT:');
    context.split('\n').forEach((ln) => {
      const trimmed = ln.trim();
      if (trimmed) lines.push(`• ${trimmed}`);
    });
  }

  if (table.adjacentFamilyEvents?.trim()) {
    if (!context) lines.push('', 'PRODUCTION CONTEXT:');
    lines.push(`• Neighboring Events: ${table.adjacentFamilyEvents.trim()}`);
  }

  lines.push('', 'Sent from photo-studio.online — The Production Desk Brief (/match)');
  return lines.join('\n');
}
