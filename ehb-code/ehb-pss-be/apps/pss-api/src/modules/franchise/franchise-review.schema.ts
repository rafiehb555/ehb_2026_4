import { FranchiseReview as PrismaFranchiseReview } from '@prisma/client';

/**
 * Franchise Review — pss_db.franchise_reviews (PostgreSQL via Prisma)
 *
 * One record per entity routed to franchise review. Unique on sq_request_id.
 * See prisma/schema.prisma model FranchiseReview.
 */

/** Prisma row type for a franchise review */
export type FranchiseReview = PrismaFranchiseReview;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type FranchiseReviewDocument = PrismaFranchiseReview;

/**
 * Valid decisions a franchise reviewer can make.
 *   approve   → entity passes franchise review; SQ level assigned
 *   reject    → entity fails; rejection_reason required
 *   escalate  → franchise escalates to EDR for oversight
 */
export type FranchiseDecision = 'approve' | 'reject' | 'escalate' | 'changes_requested';

/**
 * Review status lifecycle.
 *   pending    → assigned, waiting for franchise reviewer action
 *   decided    → franchise has submitted approve/reject/escalate
 *   escalated  → forwarded to EDR after franchise escalation
 */
export type FranchiseReviewStatus = 'pending' | 'decided' | 'escalated';
