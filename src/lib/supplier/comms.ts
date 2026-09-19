import { z } from 'zod';

// Supplier communication tools (Wave-4, supplier-facing).
//
// Threads between the desk and a supplier. A thread always begins with an
// opening message (which names the subject), and every subsequent message is
// appended to an append-only store. `awaiting` is derived from who sent the
// last message — the other party is the one on the clock. Desk response
// urgency surfaces through the journal (SLA category), not a new SLA here.

export const COMMS_PARTIES = Object.freeze(['DESK', 'SUPPLIER'] as const);
export type CommsParty = (typeof COMMS_PARTIES)[number];

const isoTimestamp = z
  .string()
  .min(1)
  .refine((v) => !Number.isNaN(Date.parse(v)), {
    message: 'at must be a parseable ISO-8601 timestamp',
  });

export const commsMessageSchema = z.strictObject({
  at: isoTimestamp,
  threadId: z.string().min(1),
  supplierId: z.string().min(1),
  from: z.enum(COMMS_PARTIES),
  body: z.string().min(1),
});

export type CommsMessage = z.infer<typeof commsMessageSchema>;
export type CommsStore = readonly CommsMessage[];

export class CommsError extends Error {
  constructor(message: string) {
    super(`Supplier comms refusal: ${message}`);
    this.name = 'CommsError';
  }
}

/**
 * Open a thread. The opening message is mandatory — a thread never exists
 * without content, so there is nothing empty to render anywhere.
 */
export function openThread(
  store: CommsStore,
  input: CommsMessage & { subject: string },
): CommsStore {
  if (store.some((m) => m.threadId === input.threadId)) {
    throw new CommsError(`thread ${input.threadId} already exists`);
  }
  if (!input.subject || input.subject.trim().length === 0) {
    throw new CommsError('opening message requires a subject');
  }
  // `subject` names the thread but is not part of the message schema —
  // strip it BEFORE strict parsing (strictObject would refuse it).
  const { subject, ...message } = input;
  const parsed = commsMessageSchema.safeParse(message);
  if (!parsed.success) {
    const issue = parsed.error.issues
      .map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('; ');
    throw new CommsError(`invalid opening message (${issue})`);
  }
  const opening: CommsMessage = { ...parsed.data, body: `${input.subject} — ${input.body}` };
  return Object.freeze([...store, opening]);
}

export function appendCommsMessage(
  store: CommsStore,
  input: CommsMessage,
): CommsStore {
  const parsed = commsMessageSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues
      .map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('; ');
    throw new CommsError(`invalid message (${issue})`);
  }
  const thread = store.find((m) => m.threadId === input.threadId);
  if (!thread) {
    throw new CommsError(
      `unknown thread ${input.threadId} — open it with openThread first`,
    );
  }
  if (thread.supplierId !== input.supplierId) {
    throw new CommsError(`thread ${input.threadId} belongs to ${thread.supplierId}`);
  }
  return Object.freeze([...store, parsed.data]);
}

export interface CommsThreadView {
  threadId: string;
  supplierId: string;
  messages: readonly CommsMessage[];
  lastAt: string;
  /** The party the next reply is expected from — the other side is on the clock. */
  awaiting: CommsParty;
}

export function threadView(store: CommsStore, threadId: string): CommsThreadView {
  const messages = store.filter((m) => m.threadId === threadId);
  if (messages.length === 0) {
    throw new CommsError(`unknown thread ${threadId}`);
  }
  const last = messages[messages.length - 1];
  return {
    threadId,
    supplierId: last.supplierId,
    messages: Object.freeze([...messages]),
    lastAt: last.at,
    // The other party is on the clock — no special case for opening messages.
    awaiting: last.from === 'DESK' ? 'SUPPLIER' : 'DESK',
  };
}

export function threadsForSupplier(
  store: CommsStore,
  supplierId: string,
): readonly CommsThreadView[] {
  const threadIds = [...new Set(
    store.filter((m) => m.supplierId === supplierId).map((m) => m.threadId),
  )];
  return Object.freeze(threadIds.map((id) => threadView(store, id)));
}

export interface CommsSummary {
  threads: number;
  awaitingDesk: number;
  awaitingSupplier: number;
  lastMessageAt: string | null;
}

export function commsSummary(store: CommsStore, supplierId: string): CommsSummary {
  const views = threadsForSupplier(store, supplierId);
  return {
    threads: views.length,
    awaitingDesk: views.filter((v) => v.awaiting === 'DESK').length,
    awaitingSupplier: views.filter((v) => v.awaiting === 'SUPPLIER').length,
    // Latest message across ALL the supplier's threads (ISO strings sort
    // chronologically), not merely the most recently opened thread.
    lastMessageAt: views.reduce<string | null>(
      (latest, v) => (!latest || v.lastAt > latest ? v.lastAt : latest),
      null,
    ),
  };
}
