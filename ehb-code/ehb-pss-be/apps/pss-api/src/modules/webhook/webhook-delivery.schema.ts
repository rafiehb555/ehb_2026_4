import { WebhookDelivery as PrismaWebhookDelivery } from '@prisma/client';

/**
 * Webhook Delivery — pss_db.webhook_deliveries (PostgreSQL via Prisma)
 *
 * Tracks every outgoing webhook attempt PSS makes to a platform.
 * One row per sq.decision event (unique on sq_request_id), updated in place
 * as Bull retries. payload is stored as Json.
 * See prisma/schema.prisma model WebhookDelivery.
 */

/** Prisma row type for a webhook delivery */
export type WebhookDelivery = PrismaWebhookDelivery;
/** Back-compat alias used across services (was Mongoose HydratedDocument) */
export type WebhookDeliveryDocument = PrismaWebhookDelivery;

export type DeliveryStatus = 'pending' | 'delivered' | 'failed' | 'retrying';

export const DELIVERY_STATUSES: DeliveryStatus[] = [
  'pending',
  'delivered',
  'failed',
  'retrying',
];
