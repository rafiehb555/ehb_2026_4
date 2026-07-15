import { Module } from '@nestjs/common';
import { GosellrIntakeController } from './gosellr-intake.controller';
import { GosellrIntakeService } from './gosellr-intake.service';
import { ServiceKeyGuard } from '../../common/service-key.guard';
import { AllocationEngineModule } from '../allocation-engine/allocation-engine.module';

@Module({
  // Hierarchy engine is no longer needed here — the allocation engine
  // creates the full Master/Corporate/Sub chain inline on new territory.
  imports: [AllocationEngineModule],
  controllers: [GosellrIntakeController],
  providers: [GosellrIntakeService, ServiceKeyGuard],
  exports: [ServiceKeyGuard],
})
export class GosellrIntakeModule {}
