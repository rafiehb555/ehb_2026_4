import { Cart as PrismaCart } from '@prisma/client';

/** Prisma row type for a cart (was Mongoose hydrated document) */
export type Cart = PrismaCart;
/** Back-compat alias used across services/controllers */
export type CartDocument = PrismaCart;

/** Shape of an item stored inside the carts.items Json column. */
export interface CartItem {
  product_id: string;
  owner_user_id: string;
  product_name: string;
  product_image_url: string | null;
  unit_price: number;
  quantity: number;
  subtotal: number;
}
