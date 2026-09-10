// The desk's WhatsApp line — single source of truth for every submission on the site.
// Every form compiles a plain-English message the desk can read directly:
// no bracket tags, no internal codes, no tier vocabulary.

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
/* Client match brief                                                  */
/* ------------------------------------------------------------------ */

export interface MatchBriefInput {
  occasion: string;
  otherOccasion?: string;
  city: string;
  date: string;
  guests: string;
  venue: string;
  budget: string;
  womenOnly: boolean;
  returningClient: boolean;
  requestedSupplier?: string;
  // Step 2 — coverage & package
  coverageDays?: string;
  coverageHours?: string;
  deliverables?: string[];
  secondShooter?: boolean;
  notes?: string;
}

export function buildMatchBrief(v: MatchBriefInput): string {
  const occasion = v.occasion === 'Other' && v.otherOccasion?.trim()
    ? `${v.occasion} — ${v.otherOccasion.trim()}`
    : v.occasion;

  const lines: string[] = [
    "Hello — I'd like to book through the Photo Studio Network.",
    '',
    `Occasion: ${occasion}`,
    `City: ${v.city}`,
    `Date: ${v.date}`,
    `Guests: ${v.guests}`,
    `Venue: ${v.venue}`,
    `Budget: ${v.budget}`,
    `Women-only crew: ${v.womenOnly ? 'yes, please' : 'no preference'}`,
    `Booked with the network before: ${v.returningClient ? 'yes' : 'no'}`,
  ];

  if (v.requestedSupplier) {
    lines.push(`Photographer requested: ${v.requestedSupplier}`);
  }

  if (v.coverageDays || v.coverageHours) {
    const coverage = [v.coverageDays, v.coverageHours].filter(Boolean).join(', ');
    lines.push('', `Coverage: ${coverage}`);
  }

  if (v.deliverables && v.deliverables.length) {
    lines.push(`Deliverables: ${v.deliverables.join(', ')}`);
  }

  if (v.secondShooter !== undefined && (v.coverageDays || v.coverageHours)) {
    lines.push(`Second photographer: ${v.secondShooter ? 'yes' : 'not needed'}`);
  }

  if (v.notes && v.notes.trim()) {
    lines.push(`Anything else: ${v.notes.trim()}`);
  }

  lines.push('', 'Sent from photo-studio.online');
  return lines.join('\n');
}
