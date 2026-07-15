import { AuditLog as PrismaAuditLog } from '@prisma/client';

/**
 * Audit Log — pss_db.audit_logs (PostgreSQL via Prisma)
 *
 * Immutable append-only record of every significant event in the SQ pipeline.
 * See prisma/schema.prisma model AuditLog for the persisted shape.
 */

/** Prisma row type for an audit log entry */
export type AuditLog = PrismaAuditLog;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type AuditLogDocument = PrismaAuditLog;

/**
 * Complete registry of action strings emitted across PSS modules.
 * Every audit.write event uses one of these values for `action`.
 *
 * sq-engine:
 *   sq_submitted           — entity submitted for SQ evaluation
 *
 * rule-engine:
 *   sq_auto_approved       — rule matched with action=auto_approve
 *   sq_rule_rejected       — rule matched with action=reject
 *   sq_forwarded_franchise — rule matched with action=franchise
 *   sq_forwarded_edr       — rule matched with action=edr
 *   no_rule_matched        — no platform rule matched the score
 *   rule_engine_error      — unhandled exception in rule evaluation
 *
 * franchise:
 *   franchise_assigned        — franchise office assigned to review
 *   franchise_decision_approve   — franchise approved
 *   franchise_decision_reject    — franchise rejected
 *   franchise_decision_escalate  — franchise escalated to EDR
 *
 * edr:
 *   edr_assigned           — EDR review created (from rule_engine or franchise_escalation)
 *   edr_decision_approved  — EDR approved
 *   edr_decision_conditional — EDR conditional approval
 *   edr_decision_rejected  — EDR rejected
 *   edr_edited_request     — EDR edited entity_data before deciding
 *   edr_override           — EDR re-opened and re-decided a prior decision
 *
 * webhook:
 *   webhook_queued         — sq.decision received, delivery job enqueued in Bull
 *   webhook_delivered      — platform returned 2xx, delivery confirmed
 *   webhook_failed         — all retries exhausted, delivery permanently failed
 */
export const AUDIT_ACTIONS = [
  // sq-engine
  'sq_submitted',
  // rule-engine
  'sq_auto_approved',
  'sq_rule_rejected',
  'sq_forwarded_franchise',
  'sq_forwarded_edr',
  'no_rule_matched',
  'rule_engine_error',
  // franchise
  'franchise_assigned',
  'franchise_decision_approve',
  'franchise_decision_reject',
  'franchise_decision_escalate',
  // edr
  'edr_assigned',
  'edr_decision_approved',
  'edr_decision_conditional',
  'edr_decision_rejected',
  'edr_edited_request',
  'edr_override',
  // webhook
  'webhook_queued',
  'webhook_delivered',
  'webhook_failed',
] as const;

export type AuditAction = typeof AUDIT_ACTIONS[number];
