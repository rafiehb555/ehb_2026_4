-- CreateTable
CREATE TABLE "audit_logs" (
    "id" UUID NOT NULL,
    "sq_request_id" TEXT NOT NULL,
    "entity_id" TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "platform_id" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "performed_by" TEXT NOT NULL,
    "metadata" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "criteria_sets" (
    "id" UUID NOT NULL,
    "platform_id" TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "criteria" JSONB NOT NULL DEFAULT '[]',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "criteria_sets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "edr_reviews" (
    "id" UUID NOT NULL,
    "sq_request_id" TEXT NOT NULL,
    "franchise_review_id" TEXT,
    "platform_id" TEXT NOT NULL,
    "entity_id" TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "decision" TEXT NOT NULL DEFAULT 'pending',
    "sq_level_assigned" INTEGER,
    "rejection_reason" TEXT,
    "edited_entity_data" JSONB,
    "override_notes" TEXT,
    "reviewed_by" TEXT,
    "reviewed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "edr_reviews_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "franchises" (
    "id" UUID NOT NULL,
    "platform_id" TEXT NOT NULL,
    "area" TEXT NOT NULL,
    "franchise_name" TEXT,
    "contact_email" TEXT,
    "contact_phone" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "pending_review_count" INTEGER NOT NULL DEFAULT 0,
    "total_reviews_assigned" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "franchises_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "franchise_reviews" (
    "id" UUID NOT NULL,
    "sq_request_id" TEXT NOT NULL,
    "franchise_id" TEXT NOT NULL,
    "entity_id" TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "platform_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "sq_level_calculated" INTEGER,
    "criteria_met" INTEGER NOT NULL DEFAULT 0,
    "total_criteria" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "decision" TEXT,
    "sq_level_assigned" INTEGER,
    "rejection_reason" TEXT,
    "reviewer_notes" TEXT,
    "reviewed_by" TEXT,
    "decided_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "franchise_reviews_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "platforms" (
    "id" UUID NOT NULL,
    "platform_id" TEXT NOT NULL,
    "platform_name" TEXT NOT NULL,
    "api_key" TEXT NOT NULL,
    "webhook_url" TEXT NOT NULL,
    "webhook_secret" TEXT NOT NULL,
    "entity_types" TEXT[],
    "contact_email" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "registered_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "platforms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "platform_rules" (
    "id" UUID NOT NULL,
    "platform_id" TEXT NOT NULL,
    "rule_name" TEXT NOT NULL,
    "criteria_threshold" INTEGER NOT NULL,
    "operator" TEXT NOT NULL,
    "threshold_max" INTEGER,
    "action" TEXT NOT NULL,
    "sq_level_assigned" INTEGER,
    "rejection_reason" TEXT,
    "priority" INTEGER NOT NULL DEFAULT 100,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "platform_rules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sq_records" (
    "id" UUID NOT NULL,
    "entity_id" TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "platform_id" TEXT NOT NULL,
    "sq_level" INTEGER,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "badge_label" TEXT,
    "approved_at" TIMESTAMP(3),
    "expires_at" TIMESTAMP(3),
    "rejection_reason" TEXT,
    "rejected_at" TIMESTAMP(3),
    "can_resubmit" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sq_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sq_requests" (
    "id" UUID NOT NULL,
    "entity_id" TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "platform_id" TEXT NOT NULL,
    "entity_data" JSONB NOT NULL,
    "criteria_met" INTEGER NOT NULL DEFAULT 0,
    "total_criteria" INTEGER NOT NULL DEFAULT 0,
    "sq_score" INTEGER NOT NULL DEFAULT 0,
    "sq_level_calculated" INTEGER,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "decided_by" TEXT,
    "rejection_reason" TEXT,
    "decided_at" TIMESTAMP(3),
    "assigned_franchise_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sq_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "webhook_deliveries" (
    "id" UUID NOT NULL,
    "sq_request_id" TEXT NOT NULL,
    "platform_id" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "webhook_url" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "last_attempt_at" TIMESTAMP(3),
    "delivered_at" TIMESTAMP(3),
    "failed_at" TIMESTAMP(3),
    "error_message" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "webhook_deliveries_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "audit_logs_sq_request_id_created_at_idx" ON "audit_logs"("sq_request_id", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_entity_id_platform_id_created_at_idx" ON "audit_logs"("entity_id", "platform_id", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_user_id_platform_id_created_at_idx" ON "audit_logs"("user_id", "platform_id", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_platform_id_action_created_at_idx" ON "audit_logs"("platform_id", "action", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_action_performed_by_created_at_idx" ON "audit_logs"("action", "performed_by", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_created_at_idx" ON "audit_logs"("created_at");

-- CreateIndex
CREATE INDEX "criteria_sets_platform_id_active_idx" ON "criteria_sets"("platform_id", "active");

-- CreateIndex
CREATE UNIQUE INDEX "criteria_sets_platform_id_entity_type_key" ON "criteria_sets"("platform_id", "entity_type");

-- CreateIndex
CREATE INDEX "edr_reviews_sq_request_id_idx" ON "edr_reviews"("sq_request_id");

-- CreateIndex
CREATE INDEX "edr_reviews_decision_created_at_idx" ON "edr_reviews"("decision", "created_at");

-- CreateIndex
CREATE INDEX "edr_reviews_platform_id_decision_created_at_idx" ON "edr_reviews"("platform_id", "decision", "created_at");

-- CreateIndex
CREATE INDEX "franchises_platform_id_active_idx" ON "franchises"("platform_id", "active");

-- CreateIndex
CREATE UNIQUE INDEX "franchises_platform_id_area_key" ON "franchises"("platform_id", "area");

-- CreateIndex
CREATE UNIQUE INDEX "franchise_reviews_sq_request_id_key" ON "franchise_reviews"("sq_request_id");

-- CreateIndex
CREATE INDEX "franchise_reviews_franchise_id_status_created_at_idx" ON "franchise_reviews"("franchise_id", "status", "created_at");

-- CreateIndex
CREATE INDEX "franchise_reviews_platform_id_status_idx" ON "franchise_reviews"("platform_id", "status");

-- CreateIndex
CREATE UNIQUE INDEX "platforms_platform_id_key" ON "platforms"("platform_id");

-- CreateIndex
CREATE UNIQUE INDEX "platforms_api_key_key" ON "platforms"("api_key");

-- CreateIndex
CREATE INDEX "platforms_platform_id_api_key_idx" ON "platforms"("platform_id", "api_key");

-- CreateIndex
CREATE INDEX "platforms_status_idx" ON "platforms"("status");

-- CreateIndex
CREATE INDEX "platform_rules_platform_id_active_priority_idx" ON "platform_rules"("platform_id", "active", "priority");

-- CreateIndex
CREATE INDEX "platform_rules_platform_id_priority_idx" ON "platform_rules"("platform_id", "priority");

-- CreateIndex
CREATE INDEX "sq_records_user_id_platform_id_idx" ON "sq_records"("user_id", "platform_id");

-- CreateIndex
CREATE UNIQUE INDEX "sq_records_entity_id_platform_id_key" ON "sq_records"("entity_id", "platform_id");

-- CreateIndex
CREATE INDEX "sq_requests_entity_id_platform_id_idx" ON "sq_requests"("entity_id", "platform_id");

-- CreateIndex
CREATE INDEX "sq_requests_platform_id_status_idx" ON "sq_requests"("platform_id", "status");

-- CreateIndex
CREATE INDEX "sq_requests_user_id_platform_id_status_idx" ON "sq_requests"("user_id", "platform_id", "status");

-- CreateIndex
CREATE UNIQUE INDEX "webhook_deliveries_sq_request_id_key" ON "webhook_deliveries"("sq_request_id");

-- CreateIndex
CREATE INDEX "webhook_deliveries_platform_id_created_at_idx" ON "webhook_deliveries"("platform_id", "created_at");

-- CreateIndex
CREATE INDEX "webhook_deliveries_status_created_at_idx" ON "webhook_deliveries"("status", "created_at");
