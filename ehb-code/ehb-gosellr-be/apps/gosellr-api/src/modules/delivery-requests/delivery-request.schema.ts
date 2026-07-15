import { DeliveryRequest as PrismaDeliveryRequest } from '@prisma/client';

/** Prisma row type for a delivery request (was Mongoose hydrated document) */
export type DeliveryRequest = PrismaDeliveryRequest;
/** Back-compat alias used across services/controllers */
export type DeliveryRequestDocument = PrismaDeliveryRequest;

/**
 * Lifecycle:
 *   pending  ─► accepted   (rider hits Accept; order.rider_id is set)
 *            ─► rejected   (rider hits Reject)
 *            ─► expired    (auto, 60s after requested_at)
 *            ─► cancelled  (seller hits Cancel before any of the above)
 *
 * Only ONE pending request may exist per order at a time — enforced in the
 * service (findFirst before create). Once a request reaches `accepted`, the
 * order's rider_id is locked.
 */
export type DeliveryRequestStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'expired'
  | 'cancelled';

export const DELIVERY_REQUEST_TTL_MS = 60_000;
