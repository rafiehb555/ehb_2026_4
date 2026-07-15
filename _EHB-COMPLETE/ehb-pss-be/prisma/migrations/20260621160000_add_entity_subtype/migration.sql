-- AlterTable: criteria_sets — add entity_subtype.
-- "*" is the BASE set (shared by all subtypes); a real value (e.g. 'wholesale', 'doctor')
-- is an OVERLAY merged on top of the base at resolve time.
ALTER TABLE "criteria_sets" ADD COLUMN IF NOT EXISTS "entity_subtype" TEXT NOT NULL DEFAULT '*';

-- Swap the (platform_id, entity_type) uniqueness for (platform_id, entity_type, entity_subtype)
-- so a base ('*') row and per-subtype overlays can coexist for the same entity_type.
-- Safe: every pre-existing row gets entity_subtype = '*', so no composite-key collisions arise.
DROP INDEX IF EXISTS "criteria_sets_platform_id_entity_type_key";
CREATE UNIQUE INDEX IF NOT EXISTS "criteria_sets_platform_id_entity_type_entity_subtype_key"
  ON "criteria_sets" ("platform_id", "entity_type", "entity_subtype");

-- AlterTable: platform_rules — optional entity_type / entity_subtype scoping.
-- NULL = wildcard (matches any). Existing rows stay NULL/NULL = platform-wide (legacy behaviour).
ALTER TABLE "platform_rules" ADD COLUMN IF NOT EXISTS "entity_type" TEXT;
ALTER TABLE "platform_rules" ADD COLUMN IF NOT EXISTS "entity_subtype" TEXT;
CREATE INDEX IF NOT EXISTS "platform_rules_scope_idx"
  ON "platform_rules" ("platform_id", "active", "entity_type", "entity_subtype", "priority");

-- AlterTable: sq_requests — record the subtype used at submit time (audit + admin UI).
ALTER TABLE "sq_requests" ADD COLUMN IF NOT EXISTS "entity_subtype" TEXT NOT NULL DEFAULT '*';

-- AlterTable: sq_records — record the subtype on the trust-ledger entry.
ALTER TABLE "sq_records" ADD COLUMN IF NOT EXISTS "entity_subtype" TEXT NOT NULL DEFAULT '*';
