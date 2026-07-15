import { Module } from '@nestjs/common';
import { PurchaseRequestsService } from './purchase-requests.service';
import { PurchaseRequestsController } from './purchase-requests.controller';
import { FranchiseModule } from '../franchise/franchise.module';
import { AuditModule } from '../audit/audit.module';
import { ServiceKeyGuard } from '../../common/service-key.guard';

@Module({
  imports: [FranchiseModule, AuditModule],
  controllers: [PurchaseRequestsController],
  providers: [PurchaseRequestsService, ServiceKeyGuard],
})
export class PurchaseRequestsModule {}
