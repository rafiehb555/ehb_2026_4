import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UgeModule } from '../uge/uge.module';
import { UseService } from './use.service';
import { UseController } from './use.controller';

/** E2 — USE module. Uses UGE (release/refund gate + audit) + EventBus (global). */
@Module({
  imports: [UgeModule],
  controllers: [UseController],
  providers: [PrismaService, UseService],
  exports: [UseService],
})
export class UseModule {}
