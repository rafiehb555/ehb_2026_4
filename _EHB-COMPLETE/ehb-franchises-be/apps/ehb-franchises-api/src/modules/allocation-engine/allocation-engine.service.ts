import { Injectable, Logger, ConflictException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Prisma } from '@prisma/client';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { FranchiseDocument } from '../franchise/franchise.schema';
import { FranchiseService } from '../franchise/franchise.service';
import { StoreLinkService } from '../store-link/store-link.service';
import { GeoEngineService } from '../geo-engine/geo-engine.service';
import { ComplianceLayerService } from '../compliance-layer/compliance-layer.service';
import { AuditService } from '../audit/audit.service';
import { NamingService } from '../naming/naming.service';
import { toGeoPoint } from '@ehb-franchises/utils';
import type { GeoPoint, LatLng } from '@ehb-franchises/types';

export interface AllocateStoreInput {
  storeId: string;
  sourcePlatform: 'gosellr';
  location: LatLng;
  /** Optional cached display name for the store (e.g. GoSellr seller business_name). */
  storeName?: string | null;
}

export interface AllocateStoreResult {
  franchise_id: string;
  region: string;
  created_new_franchise: boolean;
  /** Whether the allocation engine also created a Corporate as part of this call. */
  created_new_corporate: boolean;
  /** Whether the allocation engine also created a Master as part of this call. */
  created_new_master: boolean;
  redistributed: boolean;
}

/**
 * AllocationEngineService — auto-creates the FULL hierarchy in one shot.
 *
 * Hierarchy (Corporate is the top of every territory):
 *   Corporate (parent_id=null)  -> Master  -> Sub  -> stores
 *
 * New-territory flow (first store in an uncovered area):
 *   1. Compliance check.
 *   2. Mint Corporate (no radius, parent_id=null) — territory root.
 *   3. Mint Master (no radius) parented to the Corporate.
 *   4. Mint Sub (the territory anchor, radius from .env) parented to the Master.
 *   5. Link the store to the Sub.
 *
 * Subsequent stores in the same territory:
 *   - Any covering Sub has room → link the store to it.
 *   - All covering Subs at capacity → mint a parallel Sub at the anchor's
 *     centre + radius. Attach it to a Master that still has child capacity
 *     (MASTER_TRIGGER_SUB_COUNT). If every Master in this territory is
 *     also full, mint a new Master under the SAME Corporate. Corporate is
 *     one per territory — never duplicated.
 *
 * No hierarchy engine call is needed afterwards — every level a new store
 * needs is created inline by this method.
 */
@Injectable()
export class AllocationEngineService {
  private readonly logger = new Logger(AllocationEngineService.name);
  private readonly subRadiusKm: number;
  private readonly subMaxStores: number;
  /**
   * Max child Subs per Master. When every Master in a territory is at this
   * count, the engine adds another Master under the same Corporate.
   * Backward-compat: falls back to the old CORPORATE_TRIGGER_SUB_COUNT env var
   * if the new MASTER_TRIGGER_SUB_COUNT isn't set.
   */
  private readonly masterTriggerSubCount: number;

  constructor(
    private readonly prisma: PrismaService,
    private readonly franchiseService: FranchiseService,
    private readonly storeLinkService: StoreLinkService,
    private readonly geoEngine: GeoEngineService,
    private readonly compliance: ComplianceLayerService,
    private readonly auditService: AuditService,
    private readonly naming: NamingService,
    config: ConfigService,
  ) {
    this.subRadiusKm = Number(config.get('SUB_FRANCHISE_RADIUS_KM', 10));
    this.subMaxStores = Number(config.get('SUB_FRANCHISE_MAX_STORES', 10));
    this.masterTriggerSubCount = Number(
      config.get('MASTER_TRIGGER_SUB_COUNT')
        ?? config.get('CORPORATE_TRIGGER_SUB_COUNT', 10),
    );
  }

  async allocateStore(input: AllocateStoreInput): Promise<AllocateStoreResult> {
    const region = this.geoEngine.regionKeyFor(input.location);

    // All Subs whose territory covers this store. Ordered oldest-first; the
    // first one is the territory anchor.
    const coveringSubs = await this.geoEngine.findAllCoveringSubs(
      input.location,
      this.subRadiusKm,
    );

    // ── Case A: brand-new territory ────────────────────────────────────────
    if (coveringSubs.length === 0) {
      return this.createTerritoryAndLink(input, region);
    }

    // ── Case B: a covering Sub has capacity ────────────────────────────────
    const available = coveringSubs.find((s) => s.store_count < this.subMaxStores);
    if (available) {
      return this.linkAndCount(available, input, region);
    }

    // ── Case C: every covering Sub is full -> mint a parallel Sub ──────────
    const anchor = coveringSubs[0];
    return this.createParallelSubInTerritory(anchor, input, region);
  }

  // ── helpers ────────────────────────────────────────────────────────────────

  private async linkAndCount(
    sub: FranchiseDocument,
    input: AllocateStoreInput,
    region: string,
  ): Promise<AllocateStoreResult> {
    await this.storeLinkService.link({
      store_id: input.storeId,
      source_platform: input.sourcePlatform,
      franchise_id: sub.id,
      store_location: toGeoPoint(input.location),
      store_name: input.storeName ?? null,
    });
    const store_count = await this.storeLinkService.countByFranchise(sub.id);
    await this.prisma.franchise.update({
      where: { id: sub.id },
      data: { store_count },
    });

    await this.auditService.write({
      action: 'store.assigned',
      franchise_id: sub.id,
      actor: 'engine:allocation',
      reason: `Store ${input.storeId} linked to existing Sub (count=${store_count})`,
      metadata: { store_id: input.storeId, location: input.location },
    });

    return {
      franchise_id: sub.id,
      region,
      created_new_franchise: false,
      created_new_corporate: false,
      created_new_master: false,
      redistributed: false,
    };
  }

  /**
   * Mint the full chain for a fresh territory: Corporate ← Master ← Sub.
   * All three sit at the store's location. Corporate and Master get
   * radius_km = 0 (they're organisational containers, no territory of their own).
   * The Sub gets radius_km = SUB_FRANCHISE_RADIUS_KM and is the territory anchor.
   */
  /**
   * Find-or-create the Country franchise (tree root) for a store's location.
   * Country is resolved from lat/lng via the geo engine (reverse-geocode +
   * DEFAULT_COUNTRY fallback). Created lazily on the first store in a country
   * and reused for every territory thereafter, so a Country holds only that
   * country's franchises.
   */
  private async ensureCountryFranchise(point: LatLng): Promise<FranchiseDocument> {
    const iso2 = this.geoEngine.countryFor(point);

    const existing = await this.prisma.franchise.findFirst({
      where: { level: 'country', country_code: iso2 },
    });
    if (existing) return existing;

    const naming = await this.naming.allocate({
      level: 'country',
      point,
      regionKey: iso2,
    });
    const created = await this.prisma.franchise.create({
      data: {
        level: 'country',
        parent_id: null,
        code: naming.code,
        display_name: naming.display_name,
        name: naming.display_name,
        region: iso2,
        region_label: naming.region_label,
        country_code: iso2,
        center: toGeoPoint(point) as unknown as Prisma.InputJsonValue,
        radius_km: 0,
        store_count: 0,
        child_count: 0,
        status: 'Auto-Created',
        owner_id: null,
        created_by: 'auto',
      },
    });

    await this.auditService.write({
      action: 'hierarchy.country_created',
      franchise_id: created.id,
      actor: 'engine:allocation',
      reason: `First store in country ${iso2} - Country franchise auto-created`,
      metadata: { country_code: iso2, code: naming.code, center: point },
    });
    this.logger.log(`Created Country ${created.id} (${naming.code}) for ${iso2}`);
    return created;
  }

  private async createTerritoryAndLink(
    input: AllocateStoreInput,
    region: string,
  ): Promise<AllocateStoreResult> {
    const check = await this.compliance.validateNewSubFranchise(input.location);
    if (!check.ok) {
      throw new ConflictException(`Compliance violation: ${check.violations.join('; ')}`);
    }

    const center = toGeoPoint(input.location);
    // Country is the root of the tree. Created on the first store in a country,
    // reused thereafter. The new Corporate parents to it.
    const country = await this.ensureCountryFranchise(input.location);
    const countryCode = country.country_code;
    const corpId = randomUUID();
    const masterId = randomUUID();
    const subId = randomUUID();

    // ── Corporate (no radius, territory root)
    const corpNaming = await this.naming.allocate({
      level: 'corporate',
      point: input.location,
      regionKey: region,
    });
    const corporate = await this.prisma.franchise.create({
      data: {
        id: corpId,
        level: 'corporate',
        parent_id: country.id,
        code: corpNaming.code,
        display_name: corpNaming.display_name,
        name: corpNaming.display_name,
        region,
        region_label: corpNaming.region_label,
        country_code: countryCode,
        center: center as unknown as Prisma.InputJsonValue,
        radius_km: 0,
        store_count: 0,
        child_count: 1, // immediately gets a Master child
        status: 'Auto-Created',
        owner_id: null,
        created_by: 'auto',
      },
    });

    // ── Master (no radius) parented to Corporate
    // The Country gains a Corporate child.
    await this.prisma.franchise.update({
      where: { id: country.id },
      data: { child_count: { increment: 1 } },
    });

    const masterNaming = await this.naming.allocate({
      level: 'master',
      point: input.location,
      regionKey: region,
    });
    const master = await this.prisma.franchise.create({
      data: {
        id: masterId,
        level: 'master',
        parent_id: corpId,
        code: masterNaming.code,
        display_name: masterNaming.display_name,
        name: masterNaming.display_name,
        region,
        region_label: masterNaming.region_label,
        country_code: countryCode,
        center: center as unknown as Prisma.InputJsonValue,
        radius_km: 0,
        store_count: 0,
        child_count: 1, // immediately gets a Sub child
        status: 'Auto-Created',
        owner_id: null,
        created_by: 'auto',
      },
    });

    // ── Sub (territory anchor) parented to Master
    const subNaming = await this.naming.allocate({
      level: 'sub',
      point: input.location,
      regionKey: region,
    });
    const sub = await this.prisma.franchise.create({
      data: {
        id: subId,
        level: 'sub',
        parent_id: masterId,
        code: subNaming.code,
        display_name: subNaming.display_name,
        name: subNaming.display_name,
        region,
        region_label: subNaming.region_label,
        country_code: countryCode,
        center: center as unknown as Prisma.InputJsonValue,
        radius_km: this.subRadiusKm,
        store_count: 0,
        child_count: 0,
        status: 'Auto-Created',
        owner_id: null,
        created_by: 'auto',
      },
    });

    // ── Audit
    await this.auditService.write({
      action: 'hierarchy.corporate_created',
      franchise_id: corpId,
      actor: 'engine:allocation',
      reason: `New territory at (${input.location.lat}, ${input.location.lng}) — default Corporate created`,
      metadata: {
        region,
        center: input.location,
        triggered_by_store: input.storeId,
        corporate_code: corpNaming.code,
        master_code: masterNaming.code,
        sub_code: subNaming.code,
      },
    });
    await this.auditService.write({
      action: 'hierarchy.master_created',
      franchise_id: masterId,
      actor: 'engine:allocation',
      reason: `Default Master created under Corporate ${corpNaming.code} for new territory`,
      metadata: { corporate_id: corpId, region },
    });
    await this.auditService.write({
      action: 'franchise.auto_created',
      franchise_id: subId,
      actor: 'engine:allocation',
      reason: `Default Sub (territory anchor) created under Master ${masterNaming.code}`,
      metadata: {
        master_id: masterId,
        corporate_id: corpId,
        region,
        center: input.location,
        radius_km: this.subRadiusKm,
      },
    });

    this.logger.log(
      `New territory created: ${corpNaming.code} -> ${masterNaming.code} -> ${subNaming.code} ` +
        `@ (${input.location.lat}, ${input.location.lng})`,
    );

    // Suppress unused-variable warnings — corporate + master are needed for
    // their side effects (insertion + IDs above).
    void corporate;
    void master;

    // Link the triggering store to the new Sub.
    const linked = await this.linkAndCount(sub, input, region);
    return {
      ...linked,
      created_new_franchise: true,
      created_new_corporate: true,
      created_new_master: true,
    };
  }

  /**
   * All Subs in this territory are full. Mint a parallel Sub at the anchor's
   * centre + radius, parented to a Master in this territory that still has
   * room (< MASTER_TRIGGER_SUB_COUNT children). If every Master is also
   * full, mint a new Master under the SAME Corporate first. Corporate is never
   * duplicated.
   */
  private async createParallelSubInTerritory(
    anchor: FranchiseDocument,
    input: AllocateStoreInput,
    region: string,
  ): Promise<AllocateStoreResult> {
    const anchorCenter = anchor.center as unknown as GeoPoint;
    // Walk up: Sub -> Master -> Corporate
    if (!anchor.parent_id) {
      throw new ConflictException(
        `Anchor Sub ${anchor.id} has no Master parent — territory is in an inconsistent state. ` +
          `Run a backfill or wipe the franchises collection and re-register.`,
      );
    }
    const anchorMaster = await this.franchiseService.findById(anchor.parent_id);
    if (!anchorMaster.parent_id) {
      throw new ConflictException(
        `Anchor Master ${anchorMaster.id} has no Corporate parent — territory is in an inconsistent state.`,
      );
    }
    const corporateId = anchorMaster.parent_id;

    // Every Master in this territory = children of that Corporate.
    const masters = await this.franchiseService.findChildren(corporateId);
    let targetMaster = masters.find((m) => m.child_count < this.masterTriggerSubCount);
    let createdMaster = false;

    if (!targetMaster) {
      // All Masters in this territory are full -> mint another Master
      // under the same Corporate.
      const masterNaming = await this.naming.allocate({
        level: 'master',
        point: { lat: anchorCenter.coordinates[1], lng: anchorCenter.coordinates[0] },
        regionKey: anchor.region,
      });
      targetMaster = await this.prisma.franchise.create({
        data: {
          level: 'master',
          parent_id: corporateId,
          code: masterNaming.code,
          display_name: masterNaming.display_name,
          name: masterNaming.display_name,
          region: anchor.region,
          region_label: anchor.region_label ?? masterNaming.region_label,
          country_code: anchor.country_code,
          center: anchor.center as unknown as Prisma.InputJsonValue,
          radius_km: 0,
          store_count: 0,
          child_count: 0,
          status: 'Auto-Created',
          owner_id: null,
          created_by: 'auto',
        },
      });
      createdMaster = true;

      // Bump the Corporate's child_count.
      await this.prisma.franchise.update({
        where: { id: corporateId },
        data: { child_count: { increment: 1 } },
      });

      await this.auditService.write({
        action: 'hierarchy.master_created',
        franchise_id: targetMaster.id,
        actor: 'engine:allocation',
        reason: `Every Master in territory at child-count ${this.masterTriggerSubCount} — created new Master under same Corporate`,
        metadata: {
          corporate_id: corporateId,
          existing_masters: masters.length,
        },
      });
    }

    const targetMasterId = targetMaster.id;

    // Mint the parallel Sub at the anchor's centre + radius.
    const subNaming = await this.naming.allocate({
      level: 'sub',
      point: { lat: anchorCenter.coordinates[1], lng: anchorCenter.coordinates[0] },
      regionKey: anchor.region,
    });
    const parallel = await this.prisma.franchise.create({
      data: {
        level: 'sub',
        parent_id: targetMasterId,
        code: subNaming.code,
        display_name: subNaming.display_name,
        name: subNaming.display_name,
        region: anchor.region,
        region_label: anchor.region_label ?? subNaming.region_label,
        country_code: anchor.country_code,
        center: anchor.center as unknown as Prisma.InputJsonValue,
        radius_km: anchor.radius_km,
        store_count: 0,
        child_count: 0,
        status: 'Auto-Created',
        owner_id: null,
        created_by: 'auto',
      },
    });

    // Bump the target Master's child_count.
    await this.prisma.franchise.update({
      where: { id: targetMaster.id },
      data: { child_count: { increment: 1 } },
    });

    await this.auditService.write({
      action: 'franchise.auto_created',
      franchise_id: parallel.id,
      actor: 'engine:allocation',
      reason: `Parallel Sub created — every Sub in territory at capacity ${this.subMaxStores}. Parented to Master ${targetMaster.code}.`,
      metadata: {
        anchor_sub_id: anchor.id,
        master_id: targetMasterId,
        corporate_id: corporateId,
        territory_centre: anchorCenter.coordinates,
        territory_radius_km: anchor.radius_km,
      },
    });

    const linked = await this.linkAndCount(parallel, input, region);
    return {
      ...linked,
      created_new_franchise: true,
      created_new_corporate: false,
      created_new_master: createdMaster,
    };
  }
}
