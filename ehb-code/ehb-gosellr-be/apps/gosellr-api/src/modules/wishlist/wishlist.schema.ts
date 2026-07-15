import { WishlistItem as PrismaWishlistItem } from '@prisma/client';

/** Prisma row type for a wishlist item (was Mongoose hydrated document) */
export type WishlistItem = PrismaWishlistItem;
/** Back-compat alias used across services/controllers */
export type WishlistItemDocument = PrismaWishlistItem;
