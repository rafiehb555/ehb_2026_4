import { EdrReview as PrismaEdrReview } from '@prisma/client';

/**
 * EDR Review — pss_db.edr_reviews (PostgreSQL via Prisma)
 *
 * One record per SQ request assigned to EDR. EDR is EHB-level oversight —
 * it operates across ALL platforms. Override records create additional rows
 * for the same sq_request_id (partial uniqueness enforced in the service).
 * See prisma/schema.prisma model EdrReview.
 */

/** Prisma row type for an EDR review */
export type EdrReview = PrismaEdrReview;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type EdrReviewDocument = PrismaEdrReview;

/**
 * How a request arrived at EDR:
 *   rule_engine           — platform rule had action=edr
 *   franchise_escalation  — franchise staff submitted decision=escalate
 *   override              — EDR re-opened a previously decided request
 */
export type EdrSource = 'rule_engine' | 'franchise_escalation' | 'override';

/**
 * EDR decision states.
 *   pending     — assigned, awaiting EDR staff action
 *   approved    — EDR approved at the assigned SQ level
 *   conditional — EDR approved with conditions
 *   rejected    — EDR rejected; rejection_reason required
 */
export type EdrDecision = 'pending' | 'approved' | 'conditional' | 'rejected' | 'changes_requested';
