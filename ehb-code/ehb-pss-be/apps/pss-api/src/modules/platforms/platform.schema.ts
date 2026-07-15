import { Platform as PrismaPlatform } from '@prisma/client';

/**
 * Platform — pss_db.platforms (PostgreSQL via Prisma)
 *
 * A registered sub-platform (GoSellr, OLS, HPS, etc.).
 * See prisma/schema.prisma model Platform.
 */

/** Prisma row type for a platform */
export type Platform = PrismaPlatform;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type PlatformDocument = PrismaPlatform;

export type PlatformStatus = 'active' | 'suspended' | 'pending';
