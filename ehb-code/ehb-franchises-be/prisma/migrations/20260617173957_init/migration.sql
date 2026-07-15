-- CreateTable
CREATE TABLE "franchises" (
    "id" UUID NOT NULL,
    "level" TEXT NOT NULL,
    "parent_id" TEXT,
    "child_count" INTEGER NOT NULL DEFAULT 0,
    "code" TEXT NOT NULL,
    "display_name" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "display_name_updated_at" TIMESTAMP(3),
    "region" TEXT NOT NULL,
    "region_label" TEXT NOT NULL,
    "center" JSONB NOT NULL,
    "radius_km" DOUBLE PRECISION NOT NULL DEFAULT 10,
    "polygon" JSONB,
    "store_count" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'Auto-Created',
    "owner_id" TEXT,
    "owner_email" TEXT,
    "owner_name" TEXT,
    "owner_password_hash" TEXT,
    "owner_must_change_password" BOOLEAN NOT NULL DEFAULT false,
    "created_by" TEXT NOT NULL DEFAULT 'auto',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "franchises_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "store_links" (
    "id" UUID NOT NULL,
    "store_id" TEXT NOT NULL,
    "store_name" TEXT,
    "source_platform" TEXT NOT NULL DEFAULT 'gosellr',
    "franchise_id" TEXT NOT NULL,
    "store_location" JSONB NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "store_links_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "assignment_history" (
    "id" UUID NOT NULL,
    "franchise_id" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "previous_owner_id" TEXT,
    "new_owner_id" TEXT,
    "performed_by" TEXT NOT NULL,
    "note" TEXT NOT NULL DEFAULT '',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "assignment_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audit_logs" (
    "id" UUID NOT NULL,
    "action" TEXT NOT NULL,
    "franchise_id" TEXT,
    "actor" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "metadata" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "counters" (
    "id" TEXT NOT NULL,
    "seq" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "counters_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchase_requests" (
    "id" UUID NOT NULL,
    "franchise_id" TEXT NOT NULL,
    "franchise_code" TEXT NOT NULL,
    "franchise_display_name" TEXT NOT NULL,
    "franchise_level" TEXT NOT NULL,
    "full_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "message" TEXT NOT NULL DEFAULT '',
    "status" TEXT NOT NULL DEFAULT 'pending',
    "reviewed_by" TEXT,
    "reviewed_at" TIMESTAMP(3),
    "review_note" TEXT NOT NULL DEFAULT '',
    "temp_password" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "purchase_requests_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "franchises_code_key" ON "franchises"("code");

-- CreateIndex
CREATE INDEX "franchises_level_idx" ON "franchises"("level");

-- CreateIndex
CREATE INDEX "franchises_parent_id_idx" ON "franchises"("parent_id");

-- CreateIndex
CREATE INDEX "franchises_region_level_idx" ON "franchises"("region", "level");

-- CreateIndex
CREATE INDEX "franchises_status_level_idx" ON "franchises"("status", "level");

-- CreateIndex
CREATE INDEX "franchises_owner_id_idx" ON "franchises"("owner_id");

-- CreateIndex
CREATE INDEX "franchises_owner_email_idx" ON "franchises"("owner_email");

-- CreateIndex
CREATE INDEX "store_links_franchise_id_idx" ON "store_links"("franchise_id");

-- CreateIndex
CREATE UNIQUE INDEX "store_links_store_id_source_platform_key" ON "store_links"("store_id", "source_platform");

-- CreateIndex
CREATE INDEX "assignment_history_franchise_id_created_at_idx" ON "assignment_history"("franchise_id", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_action_idx" ON "audit_logs"("action");

-- CreateIndex
CREATE INDEX "audit_logs_franchise_id_idx" ON "audit_logs"("franchise_id");

-- CreateIndex
CREATE INDEX "audit_logs_created_at_idx" ON "audit_logs"("created_at");

-- CreateIndex
CREATE INDEX "purchase_requests_email_idx" ON "purchase_requests"("email");

-- CreateIndex
CREATE INDEX "purchase_requests_franchise_id_idx" ON "purchase_requests"("franchise_id");

-- CreateIndex
CREATE INDEX "purchase_requests_status_created_at_idx" ON "purchase_requests"("status", "created_at");

-- CreateIndex
CREATE INDEX "purchase_requests_franchise_id_status_idx" ON "purchase_requests"("franchise_id", "status");
