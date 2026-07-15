import { Store as PrismaStore } from '@prisma/client';

// A Store row is the seller's storefront — exactly one per user (user_id @unique).
// It holds every store_* field, the SQ badge, and the JPS link. (Formerly "Seller".)
// Franchises reference this row's id as `store_id`.
// NOTE: products/orders/delivery_requests carry `owner_user_id` (= users.id),
// NOT this row's id.

/** Prisma row type for a store. */
export type Store = PrismaStore;
/** Back-compat alias used across services/controllers. */
export type StoreDocument = PrismaStore;

export type SqStatus =
  | 'not_submitted'
  | 'pending'
  | 'pending_franchise'
  | 'pending_edr'
  | 'approved'
  | 'rejected';

/** GeoJSON Point stored in the sellers.store_location Json column. */
export interface GeoPoint {
  type: 'Point';
  coordinates: [number, number];
}

/** Shape stored in the sellers.bank_info Json column. */
export interface BankInfo {
  bank_name: string;
  account_title: string;
  account_number: string;
  iban: string;
}
