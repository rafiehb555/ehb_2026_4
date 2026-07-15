-- CreateTable verification_apps
CREATE TABLE "verification_apps" (
    "id" UUID NOT NULL,
    "app_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "category" TEXT NOT NULL DEFAULT 'identity',
    "engine" TEXT NOT NULL DEFAULT 'manual_review',
    "config" JSONB NOT NULL DEFAULT '{}',
    "capture_spec" JSONB NOT NULL DEFAULT '{}',
    "validity_days" INTEGER,
    "reusable" BOOLEAN NOT NULL DEFAULT true,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "verification_apps_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "verification_apps_app_id_key" ON "verification_apps"("app_id");
CREATE INDEX "verification_apps_active_idx" ON "verification_apps"("active");

-- CreateTable user_verifications (the Vault)
CREATE TABLE "user_verifications" (
    "id" UUID NOT NULL,
    "user_id" TEXT NOT NULL,
    "app_id" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "proof_ref" TEXT,
    "match_score" DOUBLE PRECISION,
    "engine" TEXT,
    "reviewed_by" TEXT,
    "result_meta" JSONB,
    "verified_at" TIMESTAMP(3),
    "expires_at" TIMESTAMP(3),
    "last_request_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "user_verifications_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "user_verifications_user_id_app_id_key" ON "user_verifications"("user_id", "app_id");
CREATE INDEX "user_verifications_user_id_idx" ON "user_verifications"("user_id");
CREATE INDEX "user_verifications_app_id_status_idx" ON "user_verifications"("app_id", "status");

-- CreateTable verification_requests (the admin review queue)
CREATE TABLE "verification_requests" (
    "id" UUID NOT NULL,
    "user_id" TEXT NOT NULL,
    "app_id" TEXT NOT NULL,
    "platform_id" TEXT NOT NULL,
    "origin_entity" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "proof_ref" TEXT,
    "cnic_ref" TEXT,
    "match_score" DOUBLE PRECISION,
    "engine" TEXT NOT NULL,
    "decision_by" TEXT,
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "decided_at" TIMESTAMP(3),
    CONSTRAINT "verification_requests_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "verification_requests_app_id_status_created_at_idx" ON "verification_requests"("app_id", "status", "created_at");
CREATE INDEX "verification_requests_user_id_app_id_created_at_idx" ON "verification_requests"("user_id", "app_id", "created_at");
CREATE INDEX "verification_requests_status_created_at_idx" ON "verification_requests"("status", "created_at");
