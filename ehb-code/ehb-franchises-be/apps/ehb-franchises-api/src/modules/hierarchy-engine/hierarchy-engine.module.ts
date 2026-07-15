import { Module } from '@nestjs/common';
import { FranchiseModule } from '../franchise/franchise.module';
import { AuditModule } from '../audit/audit.module';
import { NamingModule } from '../naming/naming.module';
import { HierarchyEngineService } from './hierarchy-engine.service';

@Module({
  imports: [FranchiseModule, AuditModule, NamingModule],
  providers: [HierarchyEngineService],
  exports: [HierarchyEngineService],
})
export class HierarchyEngineModule {}
