import { Module } from '@nestjs/common';
import { FranchiseService } from './franchise.service';
import { FranchiseController } from './franchise.controller';
import { AuditModule } from '../audit/audit.module';
import { ServiceKeyGuard } from '../../common/service-key.guard';

@Module({
  imports: [AuditModule],
  providers: [FranchiseService, ServiceKeyGuard],
  controllers: [FranchiseController],
  exports: [FranchiseService],
})
export class FranchiseModule {}
