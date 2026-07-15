import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  buildDefaultDisplayName,
  buildFranchiseCode,
  geoClusterKey,
  getRegionLabel,
} from '@ehb-franchises/utils';
import type { FranchiseLevel, LatLng } from '@ehb-franchises/types';

export interface AllocatedName {
  code: string;
  display_name: string;
  region_key: string;
  region_label: string;
  sequence: number;
}

/**
 * NamingService — single source of truth for franchise identity.
 *
 *   1. Resolve a lat/lng (or explicit region key) to a region_label (LHR, ISB…).
 *   2. Atomically bump the counter for that (level, region_label) bucket.
 *   3. Emit a fresh `code` + default `display_name` for the engine to use.
 *
 * Counters live in their own table, isolated from `franchises`, so even
 * partial create failures don't waste numbers (the seq is always claimed first
 * and the franchise is inserted afterwards using it).
 */
@Injectable()
export class NamingService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Mint a brand-new identity (code + default display_name) for a franchise
   * about to be created at `point` for the given `level`.
   *
   * `regionKey` can be supplied directly when the caller already computed it
   * (e.g. allocation engine derives it once at the top of allocateStore).
   */
  async allocate(input: {
    level: FranchiseLevel;
    point: LatLng;
    regionKey?: string;
  }): Promise<AllocatedName> {
    const region_key = input.regionKey ?? geoClusterKey(input.point);
    // Country franchises are keyed by ISO2 country code, not a geo-cluster.
    // The caller passes regionKey = the ISO2 code (e.g. "PK"), which becomes the
    // label verbatim -> code CNT-PK-001, counter `country:PK`.
    const region_label =
      input.level === 'country'
        ? (input.regionKey ?? 'XX').toUpperCase()
        : getRegionLabel(region_key);

    const counterId = `${input.level}:${region_label}`;
    // Atomic per-(level, region_label) sequence. Upsert mirrors the old
    // findOneAndUpdate($inc:{seq:1}, {upsert,new}): first insert claims 1,
    // subsequent calls increment.
    const result = await this.prisma.counter.upsert({
      where: { id: counterId },
      create: { id: counterId, seq: 1 },
      update: { seq: { increment: 1 } },
    });

    const sequence = result?.seq ?? 1;

    return {
      code: buildFranchiseCode(input.level, region_label, sequence),
      display_name: buildDefaultDisplayName(input.level, region_label, sequence),
      region_key,
      region_label,
      sequence,
    };
  }
}
