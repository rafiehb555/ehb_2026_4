import { SqRecord as PrismaSqRecord } from '@prisma/client';

/**
 * SQ Record — pss_db.sq_records (PostgreSQL via Prisma)
 *
 * The trust ledger — source of truth for an entity's current SQ level.
 * One record per (entity_id + platform_id) — enforced by @@unique.
 * See prisma/schema.prisma model SqRecord.
 */

/** Prisma row type for an SQ record */
export type SqRecord = PrismaSqRecord;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type SqRecordDocument = PrismaSqRecord;
