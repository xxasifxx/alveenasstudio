import { z } from 'zod';

// Post-event client feedback (Wave-4) — consent-gated per the consent rule
// (consent-before-publish), mirroring supplierConsent.ts:
//
// G7: a publish consent = DECLARATION + VERIFIABLE EVIDENCE ARTIFACT.
// A feedback entry may exist unconsented (internal truth for the desk);
// it may appear on public surfaces ONLY with publishConsent=true backed
// by non-empty evidence. R-11: the public view anchors consent to the
// evidence artifact id. Never fabricate consent (R-15 spirit): a consent
// flag without evidence is refused at the schema level.

export const FEEDBACK_CHANNELS = Object.freeze([
  'SURVEY', // post-event survey response
  'DIRECT_MESSAGE', // WhatsApp / direct written exchange
  'WRITTEN', // letter / card
] as const);
export type FeedbackChannel = (typeof FEEDBACK_CHANNELS)[number];

/** Fixed publish-consent wording (G7 — the client signs known text, not freeform). */
export const FEEDBACK_PUBLISH_DECLARATION =
  'I consent to the studio publishing this feedback, attributed to my booking, on its public surfaces.';

const isoTimestamp = z
  .string()
  .min(1)
  .refine((v) => !Number.isNaN(Date.parse(v)), {
    message: 'at must be a parseable ISO-8601 timestamp',
  });

export const feedbackEntrySchema = z
  .strictObject({
    feedbackId: z.string().min(1),
    at: isoTimestamp,
    bookingId: z.string().min(1),
    clientRef: z.string().min(1),
    rating: z.number().int().min(1).max(5),
    body: z.string().min(1),
    channel: z.enum(FEEDBACK_CHANNELS),
    publishConsent: z.boolean(),
    /** Required WHEN publishConsent — the verifiable artifact (G7). */
    publishConsentEvidence: z.string().optional(),
  })
  .refine(
    (f) => !f.publishConsent || (f.publishConsentEvidence?.trim().length ?? 0) > 0,
    { message: 'publish consent requires a verifiable evidence artifact (G7)' },
  );

export type FeedbackEntry = z.infer<typeof feedbackEntrySchema>;
export type FeedbackStore = readonly FeedbackEntry[];

export class FeedbackError extends Error {
  constructor(message: string) {
    super(`Feedback refusal: ${message}`);
    this.name = 'FeedbackError';
  }
}

export function submitFeedback(store: FeedbackStore, input: FeedbackEntry): FeedbackStore {
  const parsed = feedbackEntrySchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues
      .map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('; ');
    throw new FeedbackError(`invalid feedback (${issue})`);
  }
  if (store.some((f) => f.feedbackId === input.feedbackId)) {
    throw new FeedbackError(`feedback ${input.feedbackId} already recorded — ids are append-only`);
  }
  return Object.freeze([...store, parsed.data]);
}

/** Record publish consent on an existing unconsented entry — append-only amendment. */
export const FEEDBACK_CONSENT_AMENDMENT_KIND = 'PUBLISH_CONSENT' as const;

export interface FeedbackConsentAmendment {
  readonly kind: typeof FEEDBACK_CONSENT_AMENDMENT_KIND;
  readonly feedbackId: string;
  readonly at: string;
  /** Verifiable evidence artifact (G7) — never empty. */
  readonly evidence: string;
}

export function amendPublishConsent(
  store: FeedbackStore,
  amendments: readonly FeedbackConsentAmendment[],
  amendment: FeedbackConsentAmendment,
): { store: FeedbackStore; amendments: readonly FeedbackConsentAmendment[] } {
  if (!amendment.evidence || amendment.evidence.trim().length === 0) {
    throw new FeedbackError('consent amendment requires verifiable evidence (G7)');
  }
  if (Number.isNaN(Date.parse(amendment.at))) {
    throw new FeedbackError('consent amendment at must be a parseable ISO-8601 timestamp');
  }
  if (!store.some((f) => f.feedbackId === amendment.feedbackId)) {
    throw new FeedbackError(`unknown feedback ${amendment.feedbackId}`);
  }
  const entry = store.find((f) => f.feedbackId === amendment.feedbackId)!;
  if (entry.publishConsent) {
    throw new FeedbackError(`feedback ${amendment.feedbackId} already carries publish consent — consent is append-only`);
  }
  if (amendments.some((a) => a.feedbackId === amendment.feedbackId)) {
    throw new FeedbackError(`consent already amended for ${amendment.feedbackId}`);
  }
  return {
    store: Object.freeze(
      store.map((f) =>
        f.feedbackId === amendment.feedbackId
          ? { ...f, publishConsent: true, publishConsentEvidence: amendment.evidence }
          : f,
      ),
    ),
    amendments: Object.freeze([...amendments, amendment]),
  };
}

/** The ONLY public surface: consented entries, client refs stripped (R-11). */
export interface PublicTestimonial {
  readonly rating: number;
  readonly body: string;
  readonly attributedTo: string; // bookingId — per the fixed declaration
  readonly consentEvidence: string;
}

export function publicTestimonialView(store: FeedbackStore): readonly PublicTestimonial[] {
  return Object.freeze(
    store
      .filter((f) => f.publishConsent && (f.publishConsentEvidence?.trim().length ?? 0) > 0)
      .map(
        (f): PublicTestimonial => ({
          rating: f.rating,
          body: f.body,
          attributedTo: f.bookingId,
          consentEvidence: f.publishConsentEvidence as string,
        }),
      ),
  );
}

export interface RatingSummary {
  count: number;
  /** Average over ALL recorded feedback (internal truth — not publish-gated). */
  average: number | null;
}

export function ratingSummary(store: FeedbackStore): RatingSummary {
  if (store.length === 0) return { count: 0, average: null };
  const sum = store.reduce((acc, f) => acc + f.rating, 0);
  return { count: store.length, average: Math.round((sum / store.length) * 10) / 10 };
}
