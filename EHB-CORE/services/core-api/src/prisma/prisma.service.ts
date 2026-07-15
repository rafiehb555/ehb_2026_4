import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

/**
 * Prisma client as a Nest provider. Degrades gracefully: if the DB is
 * unavailable at boot we log and continue (Vol 6 §6 — never process.exit on optional deps).
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit(): Promise<void> {
    try {
      await this.$connect();
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn('[PrismaService] DB not reachable at boot — continuing (degraded).', err);
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
