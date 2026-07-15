import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UgeModule } from '../uge/uge.module';
import { UneService } from './une.service';
import { UneController } from './une.controller';

/** E6 — UNE module. Uses IntegrationBus (delivery, global) + UGE (announce gate) + EventBus. */
@Module({
  imports: [UgeModule],
  controllers: [UneController],
  providers: [PrismaService, UneService],
  exports: [UneService],
})
export class UneModule {}
