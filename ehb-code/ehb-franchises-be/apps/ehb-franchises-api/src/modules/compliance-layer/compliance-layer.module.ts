import { Module } from '@nestjs/common';
import { FranchiseModule } from '../franchise/franchise.module';
import { GeoEngineModule } from '../geo-engine/geo-engine.module';
import { AuditModule } from '../audit/audit.module';
import { ComplianceLayerService } from './compliance-layer.service';

@Module({
  imports: [FranchiseModule, GeoEngineModule, AuditModule],
  providers: [ComplianceLayerService],
  exports: [ComplianceLayerService],
})
export class ComplianceLayerModule {}
