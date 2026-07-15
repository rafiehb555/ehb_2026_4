/**
 * EHB Event Bus envelope + canonical event names — Vol 5 §3 (LOCK).
 * Engines publish facts; others react. No engine reads another engine's store.
 */
export interface EventEnvelope<T = unknown> {
  event: CanonicalEvent; // {domain}.{fact}
  id: string; // UUIDv7
  occurredAt: string; // ISO ts
  actorId?: string; // EHB-... serial or UUID
  workspaceId?: string; // if scoped
  subject: { id: string; type: string };
  payload: T;
  traceId?: string;
}

/** Canonical event catalog — Vol 5 §3. */
export type CanonicalEvent =
  | 'identity.created'
  | 'identity.updated'
  | 'identity.statusChanged'
  | 'work.created'
  | 'work.completed'
  | 'settlement.released'
  | 'settlement.refunded'
  | 'settlement.held'
  | 'reputation.updated'
  | 'passport.updated'
  | 'case.opened'
  | 'case.decided'
  | 'approval.requested'
  | 'approval.decided'
  | 'knowledge.updated'
  | 'notification.sent'
  | 'insight.generated';
