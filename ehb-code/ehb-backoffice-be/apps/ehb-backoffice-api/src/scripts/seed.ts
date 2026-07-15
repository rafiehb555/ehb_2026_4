/**
 * seed.ts — creates the initial EHB backoffice admin staff account.
 * Reads SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD from .env.
 * Idempotent: skips if the admin already exists. Run: npm run seed
 */
import 'reflect-metadata';
import { PrismaClient } from '@prisma/client';
import { config } from 'dotenv';
import * as bcrypt from 'bcrypt';

config();

async function run() {
  const email = (process.env.SEED_ADMIN_EMAIL ?? 'admin@ehb.local').toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD ?? 'changeme-admin-pass';

  const prisma = new PrismaClient();

  // Upsert: create the admin if missing, OR reset its password to SEED_ADMIN_PASSWORD
  // if it already exists. Re-running `npm run seed` always syncs the password.
  const password_hash = await bcrypt.hash(password, 12);
  await prisma.staff.upsert({
    where: { email },
    update: { password_hash, role: 'admin', is_active: true },
    create: {
      email,
      password_hash,
      full_name: 'EHB Administrator',
      role: 'admin',
      is_active: true,
      token_version: 0,
    },
  });

  console.log(`Admin staff ready: ${email} (password set from SEED_ADMIN_PASSWORD)`);
  await prisma.$disconnect();
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
