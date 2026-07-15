import { Profile as PrismaProfile } from '@prisma/client';
import { EhbPlatform, ProfileRole, ProfileStatus } from '@ehb-jps/types';

/**
 * Profile — jps_db.profiles (PostgreSQL via Prisma)
 *
 * See prisma/schema.prisma model Profile.
 */

/** Prisma row type for a profile */
export type Profile = PrismaProfile;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type ProfileDocument = PrismaProfile;

// Re-export the domain unions so consumers that imported them from here keep working.
export type { EhbPlatform, ProfileRole, ProfileStatus };

export const ROLE_ENUM = [
  'seller', 'buyer', 'rider', 'chef', 'driver',
  'cleaner', 'electrician', 'plumber', 'trainer',
  'worker', 'employer', 'freelancer', 'recruiter',
  'doctor', 'nurse', 'lawyer', 'teacher', 'other',
];

export const PLATFORM_ENUM = ['gosellr', 'jps', 'hps', 'ols', 'wms', 'obs'];
