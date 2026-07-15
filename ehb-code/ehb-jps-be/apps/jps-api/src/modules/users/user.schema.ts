import { User as PrismaUser } from '@prisma/client';

/**
 * User — jps_db.users (PostgreSQL via Prisma)
 *
 * A JPS user, find-or-created from EHB identity on SSO callback.
 * See prisma/schema.prisma model User.
 */

/** Prisma row type for a user */
export type User = PrismaUser;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type UserDocument = PrismaUser;
