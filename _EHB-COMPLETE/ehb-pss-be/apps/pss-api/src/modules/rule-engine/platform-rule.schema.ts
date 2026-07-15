import { PlatformRule as PrismaPlatformRule } from '@prisma/client';

/**
 * Platform Rule — pss_db.platform_rules (PostgreSQL via Prisma)
 *
 * Admin-configured routing rules per platform. Evaluated in ascending
 * priority order — first matching rule wins.
 * See prisma/schema.prisma model PlatformRule.
 */

/** Prisma row type for a platform rule */
export type PlatformRule = PrismaPlatformRule;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type PlatformRuleDocument = PrismaPlatformRule;

/**
 * Valid operators for rule threshold matching.
 *   gte     → criteria_met >= criteria_threshold
 *   lte     → criteria_met <= criteria_threshold
 *   eq      → criteria_met === criteria_threshold
 *   between → criteria_threshold <= criteria_met <= threshold_max
 */
export type RuleOperator = 'gte' | 'lte' | 'eq' | 'between';

/**
 * Routing actions that a rule can trigger.
 *   auto_approve → assign SQ level immediately, emit sq.decision
 *   franchise    → forward to franchise for manual review
 *   edr          → forward to EDR for oversight review
 *   reject       → reject entity, emit sq.decision with rejection_reason
 */
export type RuleAction = 'auto_approve' | 'franchise' | 'edr' | 'reject';
