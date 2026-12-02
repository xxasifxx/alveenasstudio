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

import { WHATSAPP_NUMBER } from './contactNumber';
export { WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from './contactNumber';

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
  FOOTER_DIGNITAS:
    'Hello — I want more than photography for my event. Can Dignitas Events coordinate the venue, decor, food and guest arrangements?',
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
/* Talent intake brief (docs/02 §8/§12) — one normalized object in,    */
/* plain-language desk brief out. Empty or irrelevant answers are      */
/* omitted; nothing is ever claimed as delivered before Send.          */
/* ------------------------------------------------------------------ */

export interface TalentBriefInput {
  /* §12 normalized model. */
  work_mode: 'media_business' | 'individual_crew' | 'allied_trade';
  craft_family: string;
  craft: string;
  /* Essentials. */
  name: string;
  homeCity: string;
  workCities: string[];
  phone: string;
  womenOnlyCapable: boolean;
  /* Capacity + craft-adaptive answers (all optional; omitted when empty). */
  otherCraft?: string;
  availability?: string[];
  years?: string;
  chargeUnit?: string;
  teamSize?: string;
  jobSize?: string;
  firmName?: string;
  crewSize?: string;
  kit?: string;
  role?: string;
  rawHandoff?: string;
  postWorkType?: string;
  software?: string;
  workstation?: string;
  monthlyCapacity?: string;
  turnaround?: string;
  reviewRounds?: string;
  fileTransfer?: string;
  kitOwnership?: string;
  setupStrike?: string;
  overtimeRule?: string;
  powerNeeds?: string;
  vehicle?: string;
  licenceStatus?: string;
  outstationRoutes?: string;
  overnightAvailability?: string;
  fuelTollNeeds?: string;
  craftNotes?: string;
  stuckMoney?: string;
  preWorkCosts?: string[];
  advanceTiming?: string[];
  topProblem?: string[];
  signOff?: string;
  settlementNeed?: string;
  /* Portfolio + referrals. */
  links?: string;
  referrals?: string;
  /** Introduction code from ?ref= — recorded, never auto-tracked (§9). */
  referredBy?: string;
}

type BriefLang = 'en' | 'ur';

const PATH_LABEL: Record<TalentBriefInput['work_mode'], { en: string; ur: string }> = {
  media_business: { en: 'Media or production business', ur: 'میڈیا یا پروڈکشن کا کاروبار' },
  individual_crew: { en: 'Individual production crew', ur: 'انفرادی پروڈکشن کریو' },
  allied_trade: { en: 'Allied event services', ur: 'ایونٹ کی دوسری سروسز' },
};

const trimOrSkip = (s?: string): string => (s && s.trim() ? s.trim() : '');

/**
 * Compile the talent intake into a plain-language WhatsApp brief:
 * language selected, application type, top-level path, exact craft,
 * identity, capacity, the relevant technical answers, advance need,
 * recurring problem, sign-off preference, portfolio, referrals and the
 * source/referral code — per docs/02 §8.
 */
export function buildTalentBrief(v: TalentBriefInput, lang: BriefLang = 'en'): string {
  if (lang === 'ur') return buildTalentBriefUrdu(v);
  const allied = v.work_mode === 'allied_trade';
  const lines: string[] = [
    allied
      ? 'Hello — I want to pre-register my trade with Photo Studio Network.'
      : "Hello — I'd like to apply for accreditation with Photo Studio Network.",
    '',
    `Application: ${allied ? 'Trade pre-registration' : 'Media accreditation'}`,
    `Path: ${PATH_LABEL[v.work_mode].en}`,
    `Craft: ${v.craft}`,
    `Language: English`,
    '',
    `Name: ${v.name.trim()}`,
    `City: ${v.homeCity.trim()} — works in ${v.workCities.join(', ')}`,
    `WhatsApp: ${v.phone.trim()}`,
  ];

  const capacity: Array<[string, string]> = [
    ['Firm', trimOrSkip(v.firmName)],
    ['Crew', trimOrSkip(v.crewSize)],
    ['Team', trimOrSkip(v.teamSize)],
    ['Job size', trimOrSkip(v.jobSize)],
    ['Availability', v.availability?.length ? v.availability.join(', ') : ''],
    ['Years doing this work', trimOrSkip(v.years)],
    ['Charges by', trimOrSkip(v.chargeUnit)],
  ];
  const technical: Array<[string, string]> = [
    ['Camera and support kit', trimOrSkip(v.kit)],
    ['Role', trimOrSkip(v.role)],
    ['Raw-card handoff', trimOrSkip(v.rawHandoff)],
    ['Work type', trimOrSkip(v.postWorkType)],
    ['Software', trimOrSkip(v.software)],
    ['Workstation and storage', trimOrSkip(v.workstation)],
    ['Monthly capacity', trimOrSkip(v.monthlyCapacity)],
    ['Typical turnaround', trimOrSkip(v.turnaround)],
    ['Review rounds', trimOrSkip(v.reviewRounds)],
    ['File transfer', trimOrSkip(v.fileTransfer)],
    ['Kit owned vs operated', trimOrSkip(v.kitOwnership)],
    ['Setup and strike', trimOrSkip(v.setupStrike)],
    ['Overtime rule', trimOrSkip(v.overtimeRule)],
    ['Power dependencies', trimOrSkip(v.powerNeeds)],
    ['Vehicle or dispatch role', trimOrSkip(v.vehicle)],
    ['Licence / verification', trimOrSkip(v.licenceStatus)],
    ['Outstation routes', trimOrSkip(v.outstationRoutes)],
    ['Overnight availability', trimOrSkip(v.overnightAvailability)],
    ['Fuel, toll and waiting needs', trimOrSkip(v.fuelTollNeeds)],
    ['Work notes', trimOrSkip(v.craftNotes)],
  ];
  const money: Array<[string, string]> = [
    ['In ten jobs, money still stuck in', trimOrSkip(v.stuckMoney)],
    ['Before work I pay for', v.preWorkCosts?.length ? v.preWorkCosts.join(', ') : ''],
    ['Advance needed', v.advanceTiming?.length ? v.advanceTiming.join(', ') : ''],
    ['Biggest recurring problem', v.topProblem?.length ? v.topProblem.join(', ') : ''],
  ];
  const signoff: Array<[string, string]> = [
    ['Work is complete when', trimOrSkip(v.signOff)],
    ['Desk should settle', trimOrSkip(v.settlementNeed)],
  ];

  for (const group of [capacity, technical, money, signoff]) {
    for (const [label, value] of group) {
      if (value) lines.push(`${label}: ${value}`);
    }
  }

  lines.push(
    `Women-only assignments: ${v.womenOnlyCapable ? 'yes, I can take them' : 'not for now'}`,
  );
  const portfolio = trimOrSkip(v.links);
  if (portfolio) lines.push(`Portfolio: ${portfolio}`);
  const recommends = trimOrSkip(v.referrals);
  if (recommends) lines.push(`Recommends: ${recommends}`);
  const referredBy = trimOrSkip(v.referredBy);
  if (referredBy) lines.push(`Referred by: ${referredBy}`);

  lines.push('', 'Sent from photo-studio.online/join-guild');
  return lines.join('\n');
}

/** Urdu twin of buildTalentBrief — same §8 sections, conversational register. */
function buildTalentBriefUrdu(v: TalentBriefInput): string {
  const allied = v.work_mode === 'allied_trade';
  const lines: string[] = [
    allied
      ? 'سلام — میں اپنا کام فوٹو اسٹوڈیو نیٹ ورک میں پہلے رجسٹر کروانا چاہتا یا چاہتی ہوں۔'
      : 'سلام — میں فوٹو اسٹوڈیو نیٹ ورک کی رجسٹریشن کے لیے درخواست بھیج رہا یا رہی ہوں۔',
    '',
    `درخواست: ${allied ? 'کام کی پہلے رجسٹریشن' : 'میڈیا رجسٹریشن'}`,
    `راستہ: ${PATH_LABEL[v.work_mode].ur}`,
    `کام: ${v.craft}`,
    'زبان: اردو',
    '',
    `نام: ${v.name.trim()}`,
    `شہر: ${v.homeCity.trim()} — کام کے شہر: ${v.workCities.join(', ')}`,
    `واٹس ایپ: ${v.phone.trim()}`,
  ];

  const capacity: Array<[string, string]> = [
    ['فرم', trimOrSkip(v.firmName)],
    ['ٹیم', trimOrSkip(v.crewSize)],
    ['تنہا یا ٹیم', trimOrSkip(v.teamSize)],
    ['کام کا سائز', trimOrSkip(v.jobSize)],
    ['دستیابی', v.availability?.length ? v.availability.join(', ') : ''],
    ['اس کام کے سال', trimOrSkip(v.years)],
    ['چارجز کی بنیاد', trimOrSkip(v.chargeUnit)],
  ];
  const technical: Array<[string, string]> = [
    ['کیمرہ اور سامان', trimOrSkip(v.kit)],
    ['کردار', trimOrSkip(v.role)],
    ['راؤ کارڈ کا ہینڈ اوور', trimOrSkip(v.rawHandoff)],
    ['کام کی قسم', trimOrSkip(v.postWorkType)],
    ['سافٹ ویئر', trimOrSkip(v.software)],
    ['ورک اسٹیشن اور اسٹوریج', trimOrSkip(v.workstation)],
    ['مہانہ کیپیسٹی', trimOrSkip(v.monthlyCapacity)],
    ['عام وقت', trimOrSkip(v.turnaround)],
    ['ریویژن راؤنڈ', trimOrSkip(v.reviewRounds)],
    ['فائل ٹرانسفر', trimOrSkip(v.fileTransfer)],
    ['سامان اپنا یا کرایہ', trimOrSkip(v.kitOwnership)],
    ['سیٹ اپ اور لپیٹ', trimOrSkip(v.setupStrike)],
    ['اوور ٹائم کا اصول', trimOrSkip(v.overtimeRule)],
    ['بجلی کا انحصار', trimOrSkip(v.powerNeeds)],
    ['گاڑی یا ڈسپیچ کا کام', trimOrSkip(v.vehicle)],
    ['لائسنس / تصدیق', trimOrSkip(v.licenceStatus)],
    ['آؤٹ سٹیشن روٹ', trimOrSkip(v.outstationRoutes)],
    ['رات رکنا', trimOrSkip(v.overnightAvailability)],
    ['پٹرول، ٹول اور انتظار', trimOrSkip(v.fuelTollNeeds)],
    ['کام کی تفصیل', trimOrSkip(v.craftNotes)],
  ];
  const money: Array<[string, string]> = [
    ['دس کاموں میں پیسے کتنوں میں پھنسے', trimOrSkip(v.stuckMoney)],
    ['کام سے پہلے خرچ', v.preWorkCosts?.length ? v.preWorkCosts.join(', ') : ''],
    ['ایڈوانس کب', v.advanceTiming?.length ? v.advanceTiming.join(', ') : ''],
    ['سب سے بڑا مسئلہ', v.topProblem?.length ? v.topProblem.join(', ') : ''],
  ];
  const signoff: Array<[string, string]> = [
    ['کام مکمل کب سمجھیں', trimOrSkip(v.signOff)],
    ['ڈیسک کیا طے کرے', trimOrSkip(v.settlementNeed)],
  ];

  for (const group of [capacity, technical, money, signoff]) {
    for (const [label, value] of group) {
      if (value) lines.push(`${label}: ${value}`);
    }
  }

  lines.push(
    `صرف خواتین والا کام: ${v.womenOnlyCapable ? 'جی ہاں، کر سکتا یا سکتی ہوں' : 'ابھی نہیں'}`,
  );
  const portfolio = trimOrSkip(v.links);
  if (portfolio) lines.push(`کام کا لنک: ${portfolio}`);
  const recommends = trimOrSkip(v.referrals);
  if (recommends) lines.push(`تجویز: ${recommends}`);
  const referredBy = trimOrSkip(v.referredBy);
  if (referredBy) lines.push(`تعارف کا کوڈ: ${referredBy}`);

  lines.push('', 'photo-studio.online/join-guild سے بھیجا گیا');
  return lines.join('\n');
}

/* ------------------------------------------------------------------ */
/* Voice-note prefill (docs/02 §8): the prefill identifies the selected */
/* path and craft BEFORE the applicant records the voice note — wa.me   */
/* can carry text only, so the recording happens inside WhatsApp.       */
/* ------------------------------------------------------------------ */

export interface VoiceNotePrefillInput {
  pathLabel: string;
  craftLabel: string;
  lang: BriefLang;
}

export function buildVoiceNotePrefill(v: VoiceNotePrefillInput): string {
  if (v.lang === 'ur') {
    return [
      `سلام — photo-studio.online/join-guild سے۔ راستہ: ${v.pathLabel}؛ کام: ${v.craftLabel}۔`,
      'فارم مشکل لگ رہا ہے؟ میں 60 سیکنڈ کا وائس نوٹ بھیج رہا یا رہی ہوں: اپنا نام، کام اور شہر بتاتے ہوئے۔',
    ].join('\n');
  }
  return [
    `Hello — from photo-studio.online/join-guild. Path: ${v.pathLabel}; Craft: ${v.craftLabel}.`,
    'Form difficult? I will send a 60-second voice note with my name, work and city.',
  ].join('\n');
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
