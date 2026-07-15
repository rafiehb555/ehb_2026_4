import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { AuthModule } from '../auth/auth.module';
import { PssApprovalsController } from './pss-approvals.controller';
import { PssApprovalsService } from './pss-approvals.service';
import { PssClientService } from './pss-client.service';

@Module({
  imports: [HttpModule.register({ timeout: 10_000, maxRedirects: 3 }), AuthModule],
  controllers: [PssApprovalsController],
  providers: [PssApprovalsService, PssClientService],
})
export class PssApprovalsModule {}
