-- "Request Changes / re-submit" reviewer flow.
-- Additive only: new nullable column + array columns (default empty). No data loss.

-- SqRequest: carries the reviewer's message + the items the user must fix,
-- read back by platforms via getSqStatus (status='changes_requested').
ALTER TABLE "sq_requests" ADD COLUMN IF NOT EXISTS "review_message" TEXT;
ALTER TABLE "sq_requests" ADD COLUMN IF NOT EXISTS "requested_items" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];

-- EdrReview: persist which items were requested on each review (history/audit).
ALTER TABLE "edr_reviews" ADD COLUMN IF NOT EXISTS "requested_items" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
