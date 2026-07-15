import { Module } from '@nestjs/common';
import { AssignmentService } from './assignment.service';
import { AssignmentController } from './assignment.controller';
import { FranchiseModule } from '../franchise/franchise.module';
import { AuditModule } from '../audit/audit.module';
import { ServiceKeyGuard } from '../../common/service-key.guard';

@Module({
  imports: [FranchiseModule, AuditModule],
  providers: [AssignmentService, ServiceKeyGuard],
  controllers: [AssignmentController],
  exports: [AssignmentService],
})
export class AssignmentModule {}
