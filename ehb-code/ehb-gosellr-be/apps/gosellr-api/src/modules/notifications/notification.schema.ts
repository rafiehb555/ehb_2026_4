import { Notification as PrismaNotification } from '@prisma/client';

/** Prisma row type for a notification (was Mongoose hydrated document) */
export type Notification = PrismaNotification;
/** Back-compat alias used across services/controllers */
export type NotificationDocument = PrismaNotification;

/**
 * Closed enum so the frontend can switch on it for icons/styling without
 * defensive defaults. Add new variants here when introducing new events.
 */
export type NotificationType =
  // Order lifecycle (buyer, seller, rider see different ones)
  | 'order:created'
  | 'order:confirmed'
  | 'order:ready_for_delivery'
  | 'order:rider_assigned'
  | 'order:picked'
  | 'order:out_for_delivery'
  | 'order:delivered'
  | 'order:cancelled'
  // Delivery request lifecycle
  | 'delivery_request:new'
  | 'delivery_request:accepted'
  | 'delivery_request:rejected'
  | 'delivery_request:expired'
  | 'delivery_request:cancelled'
  // Catch-all
  | 'system';
