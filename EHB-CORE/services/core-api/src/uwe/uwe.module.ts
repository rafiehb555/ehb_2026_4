import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UideModule } from '../uide/uide.module';
import { UgeModule } from '../uge/uge.module';
import { UweService } from './uwe.service';
import { UweController } from './uwe.controller';

/** E1 — UWE module. Uses UIDE (mint employment) + UGE (gated stages) + EventBus (global). */
@Module({
  imports: [UideModule, UgeModule],
  controllers: [UweController],
  providers: [PrismaService, UweService],
  exports: [UweService],
})
export class UweModule {}
