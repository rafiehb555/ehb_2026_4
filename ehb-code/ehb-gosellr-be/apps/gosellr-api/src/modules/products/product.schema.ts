import { Product as PrismaProduct } from '@prisma/client';

export type SqStatus =
  | 'not_submitted'
  | 'pending'
  | 'pending_franchise'
  | 'pending_edr'
  | 'approved'
  | 'rejected'
  | 'changes_requested';

/** Prisma row type for a product (was Mongoose hydrated document) */
export type Product = PrismaProduct;
/** Back-compat alias used across services/controllers */
export type ProductDocument = PrismaProduct;
