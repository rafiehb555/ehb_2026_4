import { BackofficeAudit as PrismaBackofficeAudit } from '@prisma/client';

/**
 * BackofficeAudit — ehb_backoffice_db.backoffice_audit (PostgreSQL via Prisma)
 * Logs staff actions inside the admin panel (login, view, assign).
 *
 * See prisma/schema.prisma model BackofficeAudit for the persisted shape.
 */

/** Prisma row type for a backoffice audit entry */
export type BackofficeAudit = PrismaBackofficeAudit;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type BackofficeAuditDocument = PrismaBackofficeAudit;
