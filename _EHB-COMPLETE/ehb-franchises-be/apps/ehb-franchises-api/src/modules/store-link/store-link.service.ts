import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { StoreLinkDocument } from './store-link.schema';
import type { GeoPoint, SourcePlatform } from '@ehb-franchises/types';

@Injectable()
export class StoreLinkService {
  constructor(private readonly prisma: PrismaService) {}

  async findByStore(
    storeId: string,
    sourcePlatform: SourcePlatform = 'gosellr',
  ): Promise<StoreLinkDocument | null> {
    return this.prisma.storeLink.findFirst({
      where: { store_id: storeId, source_platform: sourcePlatform },
    });
  }

  async findByFranchise(franchiseId: string): Promise<StoreLinkDocument[]> {
    return this.prisma.storeLink.findMany({
      where: { franchise_id: franchiseId, active: true },
    });
  }

  /**
   * Idempotent upsert of a store -> franchise link. Used by the allocation engine.
   * `store_name` is optional and only overwrites the cached value when supplied
   * — re-binding a store to a new franchise during a split shouldn't blank the
   * cached display name.
   */
  async link(input: {
    store_id: string;
    source_platform: SourcePlatform;
    franchise_id: string;
    store_location: GeoPoint;
    store_name?: string | null;
  }): Promise<StoreLinkDocument> {
    const update: Record<string, unknown> = {
      franchise_id: input.franchise_id,
      store_location: input.store_location as unknown as Prisma.InputJsonValue,
      active: true,
    };
    if (typeof input.store_name === 'string' && input.store_name.trim()) {
      update.store_name = input.store_name.trim();
    }
    return this.prisma.storeLink.upsert({
      where: {
        store_id_source_platform: {
          store_id: input.store_id,
          source_platform: input.source_platform,
        },
      },
      create: {
        store_id: input.store_id,
        source_platform: input.source_platform,
        franchise_id: input.franchise_id,
        store_location: input.store_location as unknown as Prisma.InputJsonValue,
        active: true,
        store_name:
          typeof input.store_name === 'string' && input.store_name.trim()
            ? input.store_name.trim()
            : null,
      },
      update,
    });
  }

  async countByFranchise(franchiseId: string): Promise<number> {
    return this.prisma.storeLink.count({
      where: { franchise_id: franchiseId, active: true },
    });
  }
}
