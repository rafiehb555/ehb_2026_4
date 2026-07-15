import { Rider as PrismaRider } from '@prisma/client';

/** Prisma row type for a rider (was Mongoose hydrated document) */
export type Rider = PrismaRider;
/** Back-compat alias used across services/controllers */
export type RiderDocument = PrismaRider;

export type SqStatus =
  | 'not_submitted'
  | 'pending'
  | 'pending_franchise'
  | 'pending_edr'
  | 'approved'
  | 'rejected';

export type VehicleType = 'bike' | 'motorcycle' | 'car' | 'van' | 'truck';
export type RiderAvailability = 'online' | 'offline' | 'on_delivery';
