import { User as PrismaUser } from '@prisma/client';

/** Prisma row type for a user (was Mongoose hydrated document) */
export type User = PrismaUser;
/** Back-compat alias used across services/controllers */
export type UserDocument = PrismaUser;

export type UserRole = 'seller' | 'buyer' | 'rider';
