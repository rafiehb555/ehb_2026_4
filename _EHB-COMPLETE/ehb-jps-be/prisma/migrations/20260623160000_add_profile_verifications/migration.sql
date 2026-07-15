-- Persist verification proofs (app_id -> data URL) so they survive resubmits.
ALTER TABLE "profiles" ADD COLUMN IF NOT EXISTS "verifications" JSONB NOT NULL DEFAULT '{}';
