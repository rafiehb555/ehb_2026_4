import { Franchise as PrismaFranchise } from '@prisma/client';

/**
 * Franchise — pss_db.franchises (PostgreSQL via Prisma)
 *
 * A PSS-registered franchise office for a given platform + area.
 * Auto-created (upserted) when the rule-engine routes an entity to franchise
 * review. One franchise per (platform_id, area) — enforced by @@unique.
 * See prisma/schema.prisma model Franchise.
 */

/** Prisma row type for a franchise */
export type Franchise = PrismaFranchise;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type FranchiseDocument = PrismaFranchise;
