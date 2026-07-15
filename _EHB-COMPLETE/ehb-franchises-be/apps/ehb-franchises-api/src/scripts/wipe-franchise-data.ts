// Wipe-and-re-seed helper for the hierarchy flip (Corporate > Master > Sub).
//
// What it deletes from ehb_franchises_db:
//   - franchises          (every level)
//   - store_links         (so GoSellr stores can re-allocate cleanly)
//   - purchase_requests   (so previously approved/rejected rows don't dangle)
//   - audit_logs          (optional — keeps the audit trail clean)
//   - counters            (so SUB/COR/MAS codes restart at -001)
//
// Run with:
//   npm run wipe:franchises
// or directly:
//   ts-node apps/ehb-franchises-api/src/scripts/wipe-franchise-data.ts
//
// After this, just register a store via GoSellr and the allocation engine
// will mint a fresh Corporate -> Master -> Sub chain under the new hierarchy.

import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const steps: Array<{ name: string; run: () => Promise<{ count: number }> }> = [
    { name: 'franchises', run: () => prisma.franchise.deleteMany({}) },
    { name: 'store_links', run: () => prisma.storeLink.deleteMany({}) },
    { name: 'purchase_requests', run: () => prisma.purchaseRequest.deleteMany({}) },
    { name: 'audit_logs', run: () => prisma.auditLog.deleteMany({}) },
    { name: 'counters', run: () => prisma.counter.deleteMany({}) },
  ];

  for (const step of steps) {
    try {
      const result = await step.run();
      // eslint-disable-next-line no-console
      console.log(`  ✔ wiped ${step.name} (${result.count} rows)`);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.log(`  · ${step.name} skipped (${(err as Error).message})`);
    }
  }

  await prisma.$disconnect();
  // eslint-disable-next-line no-console
  console.log('Done. Register a store to bootstrap a fresh hierarchy.');
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
