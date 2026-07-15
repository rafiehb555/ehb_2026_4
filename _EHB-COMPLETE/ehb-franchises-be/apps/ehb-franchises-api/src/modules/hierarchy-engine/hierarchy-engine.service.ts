import { Injectable, Logger } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { FranchiseDocument } from '../franchise/franchise.schema';
import { AuditService } from '../audit/audit.service';
import { FranchiseService } from '../franchise/franchise.service';
import { NamingService } from '../naming/naming.service';
import { geoClusterKey } from '@ehb-franchises/utils';
import type { GeoPoint, HierarchyConfig } from '@ehb-franchises/types';

/**
 * HierarchyEngineService — Corporate + Master auto-formation and parent-child
 * re-parenting. Called by the allocation engine after every new Sub.
 *
 * Trigger model (pure count, no geography):
 *   GLOBAL orphan Sub count       > CORPORATE_TRIGGER_SUB_COUNT       ->  create Corporate
 *   GLOBAL orphan Corporate count > MASTER_TRIGGER_CORPORATE_COUNT    ->  create Master
 *
 * "Orphan" = `parent_id: null`. Once a franchise has a parent, it stops
 * counting. The new parent sits at the centroid of its orphan children and
 * re-parents every orphan in a single updateMany so the next round of counts
 * starts cleanly from zero.
 *
 * Every create + re-parent emits an audit row. Idempotent: if the threshold
 * isn't exceeded, this is a no-op.
 */
@Injectable()
export class HierarchyEngineService {
  private readonly logger = new Logger(HierarchyEngineService.name);
  readonly config: HierarchyConfig;

  constructor(
    private readonly prisma: PrismaService,
    private readonly franchiseService: FranchiseService,
    private readonly auditService: AuditService,
    private readonly naming: NamingService,
    configService: ConfigService,
  ) {
    this.config = {
      subRadiusKm: Number(configService.get('SUB_FRANCHISE_RADIUS_KM', 10)),
      subMaxStores: Number(configService.get('SUB_FRANCHISE_MAX_STORES', 10)),
      corporateTriggerSubCount: Number(configService.get('CORPORATE_TRIGGER_SUB_COUNT', 10)),
      masterTriggerCorporateCount: Number(
        configService.get('MASTER_TRIGGER_CORPORATE_COUNT', 5),
      ),
    };
  }

  /**
   * Called by the intake service after a new Sub is auto-created.
   * `triggerRegion` is the geo-cluster of the Sub that triggered this call —
   * we no longer use it to scope the orphan query (the counts are global), but
   * it's still recorded in the audit metadata so a reviewer can trace which
   * Sub registration caused the escalation.
   */
  async reevaluateRegion(triggerRegion: string): Promise<void> {
    await this.maybeCreateCorporate(triggerRegion);
    await this.maybeCreateMaster(triggerRegion);
  }

  /** Centroid of GeoJSON Point centres — used to place the new parent. */
  private centroidOf(children: FranchiseDocument[]): [number, number] {
    const sum = children.reduce(
      (acc, c) => {
        const center = c.center as unknown as GeoPoint;
        return {
          lng: acc.lng + center.coordinates[0],
          lat: acc.lat + center.coordinates[1],
        };
      },
      { lng: 0, lat: 0 },
    );
    return [sum.lng / children.length, sum.lat / children.length];
  }

  private async maybeCreateCorporate(triggerRegion: string): Promise<void> {
    // Global orphan Sub query — count Subs without a Corporate parent across
    // the whole network, not just the triggering region.
    const orphanSubs = await this.prisma.franchise.findMany({
      where: { level: 'sub', parent_id: null },
    });

    if (orphanSubs.length <= this.config.corporateTriggerSubCount) return;

    const [lng, lat] = this.centroidOf(orphanSubs);
    // Place + label the Corporate based on the centroid's own geo-cluster.
    // (The naming service falls back to this if no regionKey is passed.)
    const centroidRegion = geoClusterKey({ lat, lng });
    const naming = await this.naming.allocate({
      level: 'corporate',
      point: { lat, lng },
      regionKey: centroidRegion,
    });
    const corporate = await this.prisma.franchise.create({
      data: {
        level: 'corporate',
        parent_id: null,
        code: naming.code,
        display_name: naming.display_name,
        name: naming.display_name,
        region: centroidRegion,
        region_label: naming.region_label,
        center: { type: 'Point', coordinates: [lng, lat] } as unknown as Prisma.InputJsonValue,
        // Corporate is an organisational layer with no territory of its own —
        // it inherits visibility through its child Subs. radius_km = 0 means
        // "no own circle"; the UI drops a pin at `center` instead.
        radius_km: 0,
        store_count: 0,
        child_count: orphanSubs.length,
        status: 'Auto-Created',
        owner_id: null,
        created_by: 'auto',
      },
    });

    const corporateId = corporate.id;
    await this.prisma.franchise.updateMany({
      where: { id: { in: orphanSubs.map((s) => s.id) } },
      data: { parent_id: corporateId },
    });

    await this.auditService.write({
      action: 'hierarchy.corporate_created',
      franchise_id: corporateId,
      actor: 'engine:hierarchy',
      reason: `Global orphan Sub count (${orphanSubs.length}) exceeded threshold ${this.config.corporateTriggerSubCount}`,
      metadata: {
        trigger_region: triggerRegion,
        centroid_region: centroidRegion,
        sub_count: orphanSubs.length,
        child_ids: orphanSubs.map((s) => s.id),
      },
    });
    this.logger.log(
      `Created Corporate ${corporateId} (${naming.code}) over ${orphanSubs.length} global orphan Subs`,
    );
  }

  private async maybeCreateMaster(triggerRegion: string): Promise<void> {
    // Global orphan Corporate query.
    const orphanCorporates = await this.prisma.franchise.findMany({
      where: { level: 'corporate', parent_id: null },
    });

    if (orphanCorporates.length <= this.config.masterTriggerCorporateCount) return;

    const [lng, lat] = this.centroidOf(orphanCorporates);
    const centroidRegion = geoClusterKey({ lat, lng });
    const naming = await this.naming.allocate({
      level: 'master',
      point: { lat, lng },
      regionKey: centroidRegion,
    });
    const master = await this.prisma.franchise.create({
      data: {
        level: 'master',
        parent_id: null,
        code: naming.code,
        display_name: naming.display_name,
        name: naming.display_name,
        region: centroidRegion,
        region_label: naming.region_label,
        center: { type: 'Point', coordinates: [lng, lat] } as unknown as Prisma.InputJsonValue,
        // Master is an organisational layer with no territory of its own — see
        // the matching comment on Corporate. radius_km = 0 means "no circle".
        radius_km: 0,
        store_count: 0,
        child_count: orphanCorporates.length,
        status: 'Auto-Created',
        owner_id: null,
        created_by: 'auto',
      },
    });

    const masterId = master.id;
    await this.prisma.franchise.updateMany({
      where: { id: { in: orphanCorporates.map((c) => c.id) } },
      data: { parent_id: masterId },
    });

    await this.auditService.write({
      action: 'hierarchy.master_created',
      franchise_id: masterId,
      actor: 'engine:hierarchy',
      reason: `Global orphan Corporate count (${orphanCorporates.length}) exceeded threshold ${this.config.masterTriggerCorporateCount}`,
      metadata: {
        trigger_region: triggerRegion,
        centroid_region: centroidRegion,
        corporate_count: orphanCorporates.length,
        child_ids: orphanCorporates.map((c) => c.id),
      },
    });
    this.logger.log(
      `Created Master ${masterId} (${naming.code}) over ${orphanCorporates.length} global orphan Corporates`,
    );
  }
}
