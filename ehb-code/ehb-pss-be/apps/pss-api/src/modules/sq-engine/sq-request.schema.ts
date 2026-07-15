import { SqRequest as PrismaSqRequest } from '@prisma/client';

/**
 * SQ Request — pss_db.sq_requests (PostgreSQL via Prisma)
 *
 * Lifecycle record for a single SQ approval flow. entity_data is stored as Json.
 * See prisma/schema.prisma model SqRequest.
 */

/** Prisma row type for an SQ request */
export type SqRequest = PrismaSqRequest;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type SqRequestDocument = PrismaSqRequest;
