/**
 * migrate-indexes.ts — ehb_franchises_db index migration (legacy).
 *
 * Under MongoDB this script guaranteed the 2dsphere + unique compound indexes
 * in every environment. After the migration to PostgreSQL/Prisma, every index
 * is declared directly in `prisma/schema.prisma` (@@index / @@unique) and
 * applied by `prisma migrate dev` / `prisma migrate deploy`. The geospatial
 * 2dsphere indexes have no direct Postgres equivalent yet — nearest-franchise
 * matching is currently done in app code via haversine, and PostGIS will be
 * introduced in a later phase.
 *
 * This script is therefore a no-op kept only so the npm script alias and any
 * CI step that calls it don't break. Run the Prisma migration instead:
 *   npx prisma migrate deploy
 */
async function run(): Promise<void> {
  // eslint-disable-next-line no-console
  console.log(
    'migrate-indexes is a no-op under Prisma. Indexes live in prisma/schema.prisma; ' +
      'apply them with `npx prisma migrate deploy`.',
  );
}

run().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Migration failed:', err);
  process.exit(1);
});
