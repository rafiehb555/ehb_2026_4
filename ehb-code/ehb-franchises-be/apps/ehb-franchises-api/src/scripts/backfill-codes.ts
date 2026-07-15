/**
 * backfill-codes.ts — assigns `code` + `display_name` + `region_label` to any
 * franchise row that predates the naming-service work.
 *
 * Idempotent: a franchise that already has a non-empty `code` is left alone.
 *
 * Strategy:
 *   1. Find rows without a `code`, sorted by `created_at` (oldest first) so
 *      sequence numbers match the order they were originally created.
 *   2. For each row, derive `region_label` from `region`, claim the next
 *      atomic sequence number from the same `counters` table the runtime
 *      uses, and write the three new fields.
 *   3. Copy the legacy `name` into `display_name` if `display_name` is empty.
 *
 * Run:   npm run backfill:codes
 */
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import {
  buildDefaultDisplayName,
  buildFranchiseCode,
  getRegionLabel,
} from '@ehb-franchises/utils';

const prisma = new PrismaClient();

async function nextSeq(
  level: 'sub' | 'corporate' | 'master',
  regionLabel: string,
): Promise<number> {
  const id = `${level}:${regionLabel}`;
  const result = await prisma.counter.upsert({
    where: { id },
    create: { id, seq: 1 },
    update: { seq: { increment: 1 } },
  });
  return result.seq ?? 1;
}

async function run() {
  console.log('Connected via DATABASE_URL');

  // `code` is a non-null column under Prisma; legacy rows that never got one
  // carry an empty string. Backfill those (oldest first).
  const pending = await prisma.franchise.findMany({
    where: { code: '' },
    orderBy: { created_at: 'asc' },
  });

  let touched = 0;
  for (const doc of pending) {
    const level = doc.level as 'sub' | 'corporate' | 'master';
    const region = String(doc.region ?? 'unknown');
    const region_label = getRegionLabel(region);
    const seq = await nextSeq(level, region_label);
    const code = buildFranchiseCode(level, region_label, seq);
    const display_name =
      doc.display_name || doc.name || buildDefaultDisplayName(level, region_label, seq);

    await prisma.franchise.update({
      where: { id: doc.id },
      data: {
        code,
        display_name,
        name: display_name, // keep the deprecated mirror in sync
        region_label,
      },
    });
    touched++;
    console.log(`  ${doc.id}  ${level}  ->  ${code}`);
  }

  console.log(`Backfill complete. ${touched} franchise(s) updated.`);
  await prisma.$disconnect();
}

run().catch((err) => {
  console.error('Backfill failed:', err);
  process.exit(1);
});
