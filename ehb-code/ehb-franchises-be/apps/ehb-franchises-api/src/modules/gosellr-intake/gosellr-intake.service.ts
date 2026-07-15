import { Injectable, Logger } from '@nestjs/common';
import { AllocationEngineService } from '../allocation-engine/allocation-engine.service';
import type { StoreRegisteredDto } from './gosellr-intake.controller';

/**
 * GosellrIntakeService — entry point of the auto-creation flow.
 *
 *   GoSellr -> POST /intake/store-registered
 *     -> allocationEngine.allocateStore()
 *        - new territory? mints Master + Corporate + Sub all wired together
 *        - existing territory? links to a Sub with room, or mints a parallel
 *          Sub (and a new Corporate, if all current ones are full)
 *     -> 202 Accepted, returns the resolved franchise id
 *
 * The hierarchy engine is no longer invoked from this path — every level a
 * new store needs is created inline by the allocation engine. The hierarchy
 * engine module is kept around in case anyone wants a manual re-evaluation
 * (e.g. after fixing up legacy data), but it's not part of the normal flow.
 */
@Injectable()
export class GosellrIntakeService {
  private readonly logger = new Logger(GosellrIntakeService.name);

  constructor(private readonly allocationEngine: AllocationEngineService) {}

  async handleStoreRegistered(dto: StoreRegisteredDto): Promise<{
    accepted: true;
    store_id: string;
    franchise_id: string;
    region: string;
    created_new_franchise: boolean;
    created_new_corporate: boolean;
    created_new_master: boolean;
    redistributed: boolean;
  }> {
    this.logger.log(
      `Store registered: ${dto.store_id} @ (${dto.location.lat}, ${dto.location.lng}) from ${dto.source_platform}`,
    );

    const allocation = await this.allocationEngine.allocateStore({
      storeId: dto.store_id,
      sourcePlatform: dto.source_platform,
      location: dto.location,
      storeName: dto.store_name ?? null,
    });

    return {
      accepted: true,
      store_id: dto.store_id,
      franchise_id: allocation.franchise_id,
      region: allocation.region,
      created_new_franchise: allocation.created_new_franchise,
      created_new_corporate: allocation.created_new_corporate,
      created_new_master: allocation.created_new_master,
      redistributed: allocation.redistributed,
    };
  }
}
