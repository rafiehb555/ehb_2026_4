/**
 * migrate-indexes.ts — OBSOLETE under PostgreSQL/Prisma.
 *
 * Indexes are now declared in prisma/schema.prisma (@@index / @@unique) and
 * created/maintained by Prisma migrations:
 *
 *   npx prisma migrate dev --name init   (development)
 *   npx prisma migrate deploy            (production)
 *
 * This script is retained only so `npm run migrate:indexes` does not error;
 * it performs no work.
 */
import 'reflect-metadata';

function run() {
  console.log(
    'migrate-indexes is a no-op under Prisma. ' +
      'Indexes live in prisma/schema.prisma and are applied via `prisma migrate`.',
  );
}

run();
