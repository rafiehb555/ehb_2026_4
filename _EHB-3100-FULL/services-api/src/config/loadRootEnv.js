/**
 * Load `.env` from monorepo root first (pnpm runs with cwd in `services/api`),
 * then optional `services/api/.env` overrides. Falls back to default dotenv cwd.
 */
import { config } from 'dotenv';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repoRootEnv = join(here, '../../../..', '.env');
const pkgEnv = join(here, '../../.env');

export function loadRootEnv() {
  if (existsSync(repoRootEnv)) {
    config({ path: repoRootEnv });
  }
  if (existsSync(pkgEnv)) {
    config({ path: pkgEnv, override: true });
  }
  if (!existsSync(repoRootEnv) && !existsSync(pkgEnv)) {
    config();
  }
}
