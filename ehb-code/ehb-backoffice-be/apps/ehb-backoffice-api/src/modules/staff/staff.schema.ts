import { Staff as PrismaStaff } from '@prisma/client';

/**
 * Staff — ehb_backoffice_db.staff (PostgreSQL via Prisma)
 *
 * EHB internal staff accounts for the backoffice admin panel. Standalone JWT
 * auth (approved Phase 0) — independent of EHB SSO. `admin` can assign
 * franchises; `viewer` is read-only.
 *
 * See prisma/schema.prisma model Staff for the persisted shape.
 */

/** Prisma row type for a staff member */
export type Staff = PrismaStaff;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type StaffDocument = PrismaStaff;
