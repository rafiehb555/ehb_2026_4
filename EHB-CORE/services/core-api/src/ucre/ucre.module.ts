import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UgeModule } from '../uge/uge.module';
import { UseModule } from '../use/use.module';
import { UcreService } from './ucre.service';
import { UcreController } from './ucre.controller';

/** E3 — UCRE module. Uses UGE (authority + approval + audit) + USE (money outcomes) + EventBus. */
@Module({
  imports: [UgeModule, UseModule],
  controllers: [UcreController],
  providers: [PrismaService, UcreService],
  exports: [UcreService],
})
export class UcreModule {}
