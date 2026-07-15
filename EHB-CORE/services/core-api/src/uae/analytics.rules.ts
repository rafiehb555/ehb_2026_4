import { CanonicalEvent } from '@ehb/contracts';

/**
 * Which fact events feed which read-model counters (Vol 1 §9).
 * `amountKey` = also sum payload.amount into this counter (money flow).
 */
export const EVENT_METRICS: Partial<Record<CanonicalEvent, { key: string; amountKey?: string }>> = {
  'work.created': { key: 'work.created' },
  'work.completed': { key: 'work.completed' },
  'settlement.released': { key: 'settlement.released', amountKey: 'settlement.released.amount' },
  'settlement.refunded': { key: 'settlement.refunded' },
  'case.opened': { key: 'case.opened' },
  'case.decided': { key: 'case.decided' },
  'reputation.updated': { key: 'reputation.updated' },
  'notification.sent': { key: 'notification.sent' },
  'approval.decided': { key: 'approval.decided' },
};

/** KPIs surfaced on each role's dashboard. */
export const ROLE_DASHBOARDS: Record<string, string[]> = {
  founder: ['work.completed', 'settlement.released', 'settlement.released.amount', 'case.opened', 'case.decided', 'reputation.updated', 'notification.sent'],
  dmo: ['case.opened', 'case.decided', 'approval.decided', 'settlement.refunded'],
  company_admin: ['work.completed', 'settlement.released', 'notification.sent'],
};
