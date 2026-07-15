-- Fix Prisma checksum drift (no data loss).
-- The migration 20260619_add_sq_level_assigned_to_sq_requests was applied with
-- different line endings (CRLF) than the current file (LF), so its recorded
-- checksum no longer matches and `prisma migrate dev` wants a full reset.
-- This realigns the recorded checksum with the current file. Nothing else changes.
UPDATE "_prisma_migrations"
SET checksum = '9e068033d4f5bc6c0021eb0fdf5596250383b26a01a20d7c375746ada0808914'
WHERE migration_name = '20260619_add_sq_level_assigned_to_sq_requests';
