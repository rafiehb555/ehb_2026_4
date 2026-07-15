import { Order as PrismaOrder } from '@prisma/client';

/** Prisma row type for an order (was Mongoose hydrated document) */
export type Order = PrismaOrder;
/** Back-compat alias used across services/controllers */
export type OrderDocument = PrismaOrder;

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'ready_for_delivery'
  | 'picked'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

/** Shape of an item stored inside the orders.items Json column. */
export interface OrderItem {
  product_id: string;
  product_name: string;
  product_image_url: string | null;
  unit_price: number;
  quantity: number;
  subtotal: number;
}

/** Shape of an entry stored inside the orders.status_history Json column. */
export interface StatusHistoryEntry {
  status: OrderStatus;
  timestamp: Date | string;
  note: string | null;
}

/** Shape of the orders.delivery_address Json column. */
export interface DeliveryAddress {
  address_line: string;
  city: string;
  area: string;
  lat: number | null;
  lng: number | null;
}
