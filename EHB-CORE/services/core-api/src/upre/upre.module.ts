import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpreService } from './upre.service';
import { UpreController } from './upre.controller';

/** E5 — UPRE module. Postgres (Prisma) + EventBus (global). */
@Module({
  controllers: [UpreController],
  providers: [PrismaService, UpreService],
  exports: [UpreService],
})
export class UpreModule {}
