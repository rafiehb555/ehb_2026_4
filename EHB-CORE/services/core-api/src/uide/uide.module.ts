import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UideService } from './uide.service';
import { UideController } from './uide.controller';

/** F1 — UIDE module. Exports UideService so other engines resolve entities by UUID. */
@Module({
  controllers: [UideController],
  providers: [PrismaService, UideService],
  exports: [UideService],
})
export class UideModule {}
