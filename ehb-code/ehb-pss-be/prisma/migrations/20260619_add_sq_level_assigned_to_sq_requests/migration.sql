-- AlterTable: add sq_level_assigned column to sq_requests
ALTER TABLE "sq_requests" ADD COLUMN IF NOT EXISTS "sq_level_assigned" INTEGER;

-- Backfill: for all already-approved requests, copy the actual assigned level
-- from sq_records (the trust ledger) so the PSS admin UI shows the correct badge.
UPDATE "sq_requests" sr
SET    sq_level_assigned = rec.sq_level
FROM   "sq_records" rec
WHERE  sr.entity_id           = rec.entity_id
  AND  sr.platform_id         = rec.platform_id
  AND  sr.status              = 'approved'
  AND  rec.status             = 'approved'
  AND  rec.sq_level           IS NOT NULL
  AND  sr.sq_level_assigned   IS NULL;
