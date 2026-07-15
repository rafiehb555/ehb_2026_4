-- "Request Changes / re-submit" — reviewer note + items the user must fix.
-- Additive only. No data loss.
ALTER TABLE "profiles" ADD COLUMN IF NOT EXISTS "resubmit_reason" TEXT;
ALTER TABLE "profiles" ADD COLUMN IF NOT EXISTS "resubmit_items" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
