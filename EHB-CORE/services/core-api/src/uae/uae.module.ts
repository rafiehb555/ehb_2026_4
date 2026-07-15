import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UaeService } from './uae.service';
import { UaeController } from './uae.controller';

/** E8 — UAE module. Read-models (Prisma) built from Event Bus (global). */
@Module({
  controllers: [UaeController],
  providers: [PrismaService, UaeService],
  exports: [UaeService],
})
export class UaeModule {}
