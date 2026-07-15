-- "Request Changes / re-submit" — items the reviewer asked the seller to fix on a product.
-- Additive only. The reviewer message reuses the existing sq_rejection_reason column.
ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "sq_resubmit_items" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
