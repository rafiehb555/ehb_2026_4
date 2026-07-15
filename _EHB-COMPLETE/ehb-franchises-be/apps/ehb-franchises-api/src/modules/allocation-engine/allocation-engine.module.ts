import { Module } from '@nestjs/common';
import { FranchiseModule } from '../franchise/franchise.module';
import { StoreLinkModule } from '../store-link/store-link.module';
import { GeoEngineModule } from '../geo-engine/geo-engine.module';
import { ComplianceLayerModule } from '../compliance-layer/compliance-layer.module';
import { AuditModule } from '../audit/audit.module';
import { NamingModule } from '../naming/naming.module';
import { AllocationEngineService } from './allocation-engine.service';

@Module({
  imports: [
    FranchiseModule,
    StoreLinkModule,
    GeoEngineModule,
    ComplianceLayerModule,
    AuditModule,
    NamingModule,
  ],
  providers: [AllocationEngineService],
  exports: [AllocationEngineService],
})
export class AllocationEngineModule {}
