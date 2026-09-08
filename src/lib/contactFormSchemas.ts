import { z } from 'zod';
import type { ClientTypeId } from './keywordGraph';

// ============================================================
// Pakistani phone validation
// Accepts +923XXXXXXXXX, 03XXXXXXXXX, 92 3XX XXXXXXX (loose)
// ============================================================
const PHONE_REGEX = /^(?:\+?92|0)?[\s-]?3\d{2}[\s-]?\d{3}[\s-]?\d{4}$/;

const phone = z
  .string()
  .trim()
  .min(10, 'Phone number is too short')
  .max(20, 'Phone number is too long')
  .regex(PHONE_REGEX, 'Enter a valid Pakistani mobile number (e.g. 0301 1234567)');

const name = z
  .string()
  .trim()
  .min(2, 'Please enter your name')
  .max(100, 'Name must be under 100 characters');

const email = z
  .string()
  .trim()
  .email('Enter a valid email address')
  .max(255, 'Email is too long')
  .optional()
  .or(z.literal('').transform(() => undefined));

const message = z
  .string()
  .trim()
  .max(1000, 'Please keep the message under 1000 characters')
  .optional()
  .or(z.literal('').transform(() => undefined));

const eventDate = z
  .string()
  .trim()
  .max(20, 'Invalid date')
  .optional()
  .or(z.literal('').transform(() => undefined));

const cityId = z
  .enum(['lahore', 'islamabad', 'rawalpindi', 'other'])
  .optional();

// ============================================================
// Per-pillar schemas
// ============================================================

export const weddingContactSchema = z.object({
  clientType: z.literal('wedding'),
  name,
  phone,
  email,
  cityId,
  eventDate,
  eventType: z
    .enum(['full-wedding', 'mehndi', 'barat', 'walima', 'nikkah', 'engagement', 'dholki', 'other'])
    .optional(),
  daysOfCoverage: z.coerce.number().int().min(1).max(7).optional(),
  venue: z.string().trim().max(200).optional().or(z.literal('').transform(() => undefined)),
  guestCount: z.coerce.number().int().min(0).max(5000).optional(),
  ladiesOnly: z.boolean().optional(),
  bridalPrep: z.boolean().optional(),
  message,
});

export const familyContactSchema = z.object({
  clientType: z.literal('family'),
  name,
  phone,
  email,
  cityId,
  eventDate,
  sessionType: z
    .enum(['family-portraits', 'maternity', 'newborn-aqiqah', 'birthday', 'anniversary', 'couple-shoot', 'other'])
    .optional(),
  familySize: z.coerce.number().int().min(1).max(50).optional(),
  locationPreference: z.enum(['studio', 'outdoor', 'home']).optional(),
  message,
});

export const propertyContactSchema = z.object({
  clientType: z.literal('property'),
  name,
  phone,
  email,
  cityId,
  propertyType: z.enum(['real-estate', 'airbnb', 'hotel', 'guest-house', 'restaurant-cafe', 'other']).optional(),
  bedrooms: z.coerce.number().int().min(0).max(50).optional(),
  address: z.string().trim().max(200).optional().or(z.literal('').transform(() => undefined)),
  listingPlatforms: z
    .array(z.enum(['airbnb', 'booking', 'zameen', 'graana', 'instagram', 'website', 'other']))
    .optional(),
  droneOk: z.boolean().optional(),
  floorPlanNeeded: z.boolean().optional(),
  message,
});

export const brandContactSchema = z.object({
  clientType: z.literal('brand'),
  name,
  phone,
  email,
  cityId,
  brandName: z.string().trim().max(120).optional().or(z.literal('').transform(() => undefined)),
  instagramHandle: z
    .string()
    .trim()
    .max(60)
    .regex(/^@?[A-Za-z0-9._]*$/, 'Use only letters, numbers, dots and underscores')
    .optional()
    .or(z.literal('').transform(() => undefined)),
  shootType: z.enum(['product-ecom', 'fashion-lookbook', 'corporate-headshots', 'social-content', 'commercial-video', 'food-menu', 'other']).optional(),
  productCount: z.coerce.number().int().min(0).max(10000).optional(),
  usageRights: z.enum(['web-only', 'web-print', 'paid-ads', 'broadcast']).optional(),
  deliveryDeadline: eventDate,
  message,
});

export const eventContactSchema = z.object({
  clientType: z.literal('event'),
  name,
  phone,
  email,
  cityId,
  eventDate,
  eventName: z.string().trim().max(200).optional().or(z.literal('').transform(() => undefined)),
  eventKind: z.enum(['corporate-event', 'conference-stage', 'product-launch', 'school-graduation', 'sports-event', 'ngo-documentary', 'political-rally', 'concert-performance', 'other']).optional(),
  expectedAttendance: z.coerce.number().int().min(0).max(100000).optional(),
  speakerCount: z.coerce.number().int().min(0).max(200).optional(),
  liveStreaming: z.boolean().optional(),
  multiCamera: z.boolean().optional(),
  message,
});

export type WeddingContactInput = z.infer<typeof weddingContactSchema>;
export type FamilyContactInput = z.infer<typeof familyContactSchema>;
export type PropertyContactInput = z.infer<typeof propertyContactSchema>;
export type BrandContactInput = z.infer<typeof brandContactSchema>;
export type EventContactInput = z.infer<typeof eventContactSchema>;
export type AnyContactInput =
  | WeddingContactInput | FamilyContactInput | PropertyContactInput
  | BrandContactInput | EventContactInput;

// ============================================================
// Field metadata for the renderer
// ============================================================

export type FieldKind = 'text' | 'email' | 'tel' | 'date' | 'number' | 'textarea' | 'select' | 'checkbox' | 'multiselect';

export interface FieldDef {
  name: string;
  label: string;
  kind: FieldKind;
  placeholder?: string;
  required?: boolean;
  /** For select/multiselect. */
  options?: { value: string; label: string }[];
  helpText?: string;
  /** Browser-level max length (DoS belt-and-suspenders before zod). */
  maxLength?: number;
  /** Lay these two side-by-side on md+. */
  half?: boolean;
}

const cityOptions: FieldDef['options'] = [
  { value: 'lahore', label: 'Lahore' },
  { value: 'islamabad', label: 'Islamabad' },
  { value: 'rawalpindi', label: 'Rawalpindi' },
  { value: 'other', label: 'Elsewhere in Pakistan' },
];

const baseContactFields = (): FieldDef[] => [
  { name: 'name', label: 'Full name', kind: 'text', required: true, maxLength: 100, half: true, placeholder: 'Your full name' },
  { name: 'phone', label: 'Phone number', kind: 'tel', required: true, maxLength: 20, half: true, placeholder: '0301 1234567' },
  { name: 'email', label: 'Email (optional)', kind: 'email', maxLength: 255, half: true, placeholder: 'you@example.com' },
  { name: 'cityId', label: 'City', kind: 'select', options: cityOptions, half: true },
];

export interface FormConfig {
  clientType: ClientTypeId;
  schema: z.ZodTypeAny;
  fields: FieldDef[];
  /** WhatsApp opener for this persona. */
  whatsappIntro: string;
  /** CTA button label. */
  ctaLabel: string;
  /** Form heading. */
  title: string;
  /** Subtitle / supporting copy. */
  subtitle: string;
}

export const FORM_CONFIGS: Record<ClientTypeId, FormConfig> = {
  wedding: {
    clientType: 'wedding',
    schema: weddingContactSchema,
    title: 'Plan your wedding coverage',
    subtitle: 'Tell us about your celebration — we will reply within one working day.',
    ctaLabel: 'Request wedding consultation',
    whatsappIntro: 'Assalamu Alaikum! We are looking for wedding photography in the Golden Triangle.',
    fields: [
      ...baseContactFields(),
      { name: 'eventDate', label: 'Event date', kind: 'date', half: true },
      {
        name: 'eventType', label: 'Which function?', kind: 'select', half: true,
        options: [
          { value: 'full-wedding', label: 'Full wedding (multi-day)' },
          { value: 'mehndi', label: 'Mehndi' },
          { value: 'barat', label: 'Barat / Rukhsati' },
          { value: 'walima', label: 'Walima / Reception' },
          { value: 'nikkah', label: 'Nikkah only' },
          { value: 'engagement', label: 'Engagement / Mangni' },
          { value: 'dholki', label: 'Dholki / Mayun' },
          { value: 'other', label: 'Something else' },
        ],
      },
      { name: 'daysOfCoverage', label: 'Days of coverage', kind: 'number', half: true, placeholder: '1–5' },
      { name: 'guestCount', label: 'Approx. guest count', kind: 'number', half: true, placeholder: 'e.g. 350' },
      { name: 'venue', label: 'Venue or area', kind: 'text', maxLength: 200, placeholder: 'e.g. DHA Phase 6, Lahore' },
      { name: 'ladiesOnly', label: 'Ladies-only / pardah coverage requested', kind: 'checkbox' },
      { name: 'bridalPrep', label: 'Include bridal preparation coverage', kind: 'checkbox' },
      { name: 'message', label: 'Anything else we should know?', kind: 'textarea', maxLength: 1000 },
    ],
  },
  family: {
    clientType: 'family',
    schema: familyContactSchema,
    title: 'Book a family session',
    subtitle: 'Portraits, milestones and life moments — captured beautifully.',
    ctaLabel: 'Request family session',
    whatsappIntro: 'Hi! We would like to book a family photography session.',
    fields: [
      ...baseContactFields(),
      { name: 'eventDate', label: 'Preferred date', kind: 'date', half: true },
      {
        name: 'sessionType', label: 'Session type', kind: 'select', half: true,
        options: [
          { value: 'family-portraits', label: 'Family portraits' },
          { value: 'maternity', label: 'Maternity' },
          { value: 'newborn-aqiqah', label: 'Newborn / Aqiqah' },
          { value: 'birthday', label: 'Birthday' },
          { value: 'anniversary', label: 'Anniversary' },
          { value: 'couple-shoot', label: 'Couple shoot' },
          { value: 'other', label: 'Something else' },
        ],
      },
      { name: 'familySize', label: 'How many people?', kind: 'number', half: true, placeholder: 'e.g. 6' },
      {
        name: 'locationPreference', label: 'Where?', kind: 'select', half: true,
        options: [
          { value: 'studio', label: 'In studio' },
          { value: 'outdoor', label: 'Outdoor location' },
          { value: 'home', label: 'At home' },
        ],
      },
      { name: 'message', label: 'Anything else we should know?', kind: 'textarea', maxLength: 1000 },
    ],
  },
  property: {
    clientType: 'property',
    schema: propertyContactSchema,
    title: 'Book a property shoot',
    subtitle: 'Real estate, Airbnb, hotels and hospitality — listing-ready imagery.',
    ctaLabel: 'Request property shoot',
    whatsappIntro: 'Hello! We need professional property photography for a listing.',
    fields: [
      ...baseContactFields(),
      {
        name: 'propertyType', label: 'Property type', kind: 'select', half: true,
        options: [
          { value: 'real-estate', label: 'Real estate listing' },
          { value: 'airbnb', label: 'Airbnb / short stay' },
          { value: 'hotel', label: 'Hotel' },
          { value: 'guest-house', label: 'Guest house' },
          { value: 'restaurant-cafe', label: 'Restaurant / Café' },
          { value: 'other', label: 'Other' },
        ],
      },
      { name: 'bedrooms', label: 'Bedrooms / rooms', kind: 'number', half: true, placeholder: 'e.g. 4' },
      { name: 'address', label: 'Property address or area', kind: 'text', maxLength: 200, placeholder: 'e.g. F-7 Markaz, Islamabad' },
      {
        name: 'listingPlatforms', label: 'Where will you list it?', kind: 'multiselect',
        options: [
          { value: 'airbnb', label: 'Airbnb' },
          { value: 'booking', label: 'Booking.com' },
          { value: 'zameen', label: 'Zameen.com' },
          { value: 'graana', label: 'Graana' },
          { value: 'instagram', label: 'Instagram' },
          { value: 'website', label: 'Own website' },
          { value: 'other', label: 'Other' },
        ],
      },
      { name: 'droneOk', label: 'Drone access available on site', kind: 'checkbox' },
      { name: 'floorPlanNeeded', label: 'Need a 2D floor plan', kind: 'checkbox' },
      { name: 'message', label: 'Anything else we should know?', kind: 'textarea', maxLength: 1000 },
    ],
  },
  brand: {
    clientType: 'brand',
    schema: brandContactSchema,
    title: 'Brief us on your brand shoot',
    subtitle: 'E-commerce, fashion, headshots, social and ad content.',
    ctaLabel: 'Request brand consultation',
    whatsappIntro: 'Hi! We are a brand looking for commercial photography / video.',
    fields: [
      ...baseContactFields(),
      { name: 'brandName', label: 'Brand name', kind: 'text', maxLength: 120, half: true, placeholder: 'Your brand' },
      { name: 'instagramHandle', label: 'Instagram handle', kind: 'text', maxLength: 60, half: true, placeholder: '@yourbrand' },
      {
        name: 'shootType', label: 'Type of shoot', kind: 'select', half: true,
        options: [
          { value: 'product-ecom', label: 'Product / e-commerce' },
          { value: 'fashion-lookbook', label: 'Fashion / Lookbook' },
          { value: 'corporate-headshots', label: 'Corporate headshots' },
          { value: 'social-content', label: 'Social media content day' },
          { value: 'commercial-video', label: 'Commercial video / ad spot' },
          { value: 'food-menu', label: 'Food / menu' },
          { value: 'other', label: 'Other' },
        ],
      },
      { name: 'productCount', label: 'Approx. # of items / SKUs / looks', kind: 'number', half: true, placeholder: 'e.g. 25' },
      {
        name: 'usageRights', label: 'Usage rights needed', kind: 'select', half: true,
        options: [
          { value: 'web-only', label: 'Web / social only' },
          { value: 'web-print', label: 'Web + print' },
          { value: 'paid-ads', label: 'Paid ads' },
          { value: 'broadcast', label: 'Broadcast / TVC' },
        ],
      },
      { name: 'deliveryDeadline', label: 'Hard delivery deadline (if any)', kind: 'date', half: true },
      { name: 'message', label: 'Brief / vibe / references', kind: 'textarea', maxLength: 1000 },
    ],
  },
  event: {
    clientType: 'event',
    schema: eventContactSchema,
    title: 'Plan event coverage',
    subtitle: 'Conferences, launches, schools, sports, NGOs and live shows.',
    ctaLabel: 'Request event coverage',
    whatsappIntro: 'Hello! We are organising an event and need professional coverage.',
    fields: [
      ...baseContactFields(),
      { name: 'eventDate', label: 'Event date', kind: 'date', half: true },
      { name: 'eventName', label: 'Event name', kind: 'text', maxLength: 200, half: true, placeholder: 'e.g. Annual Tech Summit' },
      {
        name: 'eventKind', label: 'Event type', kind: 'select', half: true,
        options: [
          { value: 'corporate-event', label: 'Corporate event' },
          { value: 'conference-stage', label: 'Conference / Summit' },
          { value: 'product-launch', label: 'Product launch / activation' },
          { value: 'school-graduation', label: 'School / Graduation' },
          { value: 'sports-event', label: 'Sports event' },
          { value: 'ngo-documentary', label: 'NGO / Documentary' },
          { value: 'political-rally', label: 'Political / Public rally' },
          { value: 'concert-performance', label: 'Concert / Live performance' },
          { value: 'other', label: 'Other' },
        ],
      },
      { name: 'expectedAttendance', label: 'Expected attendance', kind: 'number', half: true, placeholder: 'e.g. 500' },
      { name: 'speakerCount', label: 'Number of speakers (if any)', kind: 'number', half: true, placeholder: 'e.g. 6' },
      { name: 'liveStreaming', label: 'Live streaming required', kind: 'checkbox' },
      { name: 'multiCamera', label: 'Multi-camera coverage required', kind: 'checkbox' },
      { name: 'message', label: 'Anything else we should know?', kind: 'textarea', maxLength: 1000 },
    ],
  },
};

export const getFormConfig = (clientType: ClientTypeId): FormConfig =>
  FORM_CONFIGS[clientType] ?? FORM_CONFIGS.wedding;

// ============================================================
// Guild intake — join the Accredited Talent Network
// Enums are self-contained (not imported from the roster) so the
// esbuild-bundled validator stays decoupled from runtime UI data.
// ============================================================
const GUILD_CITY_IDS = ['sialkot', 'lahore', 'islamabad', 'rawalpindi', 'other'] as const;
const GUILD_CATEGORIES = [
  'ladies-only-wedding',
  'cinematic-wedding-film',
  'commercial-catalogue',
  'executive-headshots',
  'drone-cinematography',
] as const;

export const joinGuildSchema = z.object({
  name,
  phone,
  email,
  basedIn: z.enum(GUILD_CITY_IDS, {
    errorMap: () => ({ message: 'Select the city you are based in' }),
  }),
  languagesSpoken: z
    .string()
    .trim()
    .min(2, 'List the languages you work in')
    .max(200, 'Keep the language list under 200 characters'),
  portfolioLinks: z
    .string()
    .trim()
    .min(10, 'Paste at least one portfolio, reel, or gallery link')
    .max(2000, 'Portfolio links must be under 2000 characters'),
  tierApplied: z.enum(['guild-apprentice', 'certified-professional'], {
    errorMap: () => ({ message: 'Select the tier you are applying for' }),
  }),
  categories: z
    .array(z.enum(GUILD_CATEGORIES))
    .min(1, 'Select at least one discipline'),
  primaryCameraBody: z
    .string()
    .trim()
    .min(2, 'Enter your primary camera body')
    .max(120, 'Keep it under 120 characters'),
  backupCameraBody: z
    .string()
    .trim()
    .min(2, 'A redundant second body is a hard PCP requirement')
    .max(120, 'Keep it under 120 characters'),
  dualCardRecording: z.boolean().refine((v) => v === true, {
    message: 'Dual-card redundant recording is a hard requirement of the PCP Standard',
  }),
  lensesSummary: z
    .string()
    .trim()
    .min(2, 'Summarise your lens set')
    .max(500, 'Keep the lens summary under 500 characters'),
  lightingManifest: z
    .string()
    .trim()
    .max(500, 'Keep the lighting manifest under 500 characters')
    .optional()
    .or(z.literal('').transform(() => undefined)),
  droneOperator: z.boolean().optional(),
  caaClearance: z.boolean().optional(),
  associationMember: z.boolean().optional(),
  womensWing: z.boolean().optional(),
  codeOfConduct: z.boolean().refine((v) => v === true, {
    message: 'You must accept the guild code of conduct to apply',
  }),
  message,
});

export type JoinGuildInput = z.infer<typeof joinGuildSchema>;
export const GUILD_CITY_OPTIONS = GUILD_CITY_IDS;
export const GUILD_CATEGORY_OPTIONS = GUILD_CATEGORIES;
