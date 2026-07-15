import { Module } from '@nestjs/common';
import { UkeModule } from '../uke/uke.module';
import { UneModule } from '../une/une.module';
import { UaeModule } from '../uae/uae.module';
import { UgeModule } from '../uge/uge.module';
import { AiOceanService } from './ai-ocean.service';
import { AiOceanController } from './ai-ocean.controller';

/**
 * E9 — AI Ocean. NOTE: no PrismaService / Mongoose here by design — AI Ocean has
 * NO direct data path (Vol 0 §2). It works only through UKE/UNE/UAE/UGE.
 * (Phase 2 extracts this to apps/ai-ocean behind the same API — Vol 6 §1/§2.)
 */
@Module({
  imports: [UkeModule, UneModule, UaeModule, UgeModule],
  controllers: [AiOceanController],
  providers: [AiOceanService],
  exports: [AiOceanService],
})
export class AiOceanModule {}
