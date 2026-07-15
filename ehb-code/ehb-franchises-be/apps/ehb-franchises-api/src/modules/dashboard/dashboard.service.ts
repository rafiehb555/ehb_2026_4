import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { FranchiseService } from '../franchise/franchise.service';
import { FranchiseDocument } from '../franchise/franchise.schema';
import { StoreLinkService } from '../store-link/store-link.service';
import { StoreLinkDocument } from '../store-link/store-link.schema';
import type { FranchiseJwtPayload } from '../auth/jwt.strategy';

export interface SubDashboardData {
  franchise: FranchiseDocument;
  stores: StoreLinkDocument[];
  kpis: {
    assigned_store_count: number;
    capacity_remaining: number;
    capacity_max: number;
  };
}

/**
 * Master sits in the middle of the new Corporate > Master > Sub hierarchy, so
 * it owns the direct list of Subs and rolls up their store counts.
 */
export interface MasterDashboardData {
  franchise: FranchiseDocument;
  child_subs: FranchiseDocument[];
  kpis: {
    sub_count: number;
    total_stores: number;
    active_subs: number;
  };
}

/**
 * Corporate is the territory root — it owns every Master in the territory and
 * (via grandchild_subs) every Sub. Useful for the regional map.
 */
export interface CorporateDashboardData {
  franchise: FranchiseDocument;
  child_masters: FranchiseDocument[];
  /** Sub franchises one level below the Masters - useful for the regional map. */
  grandchild_subs: FranchiseDocument[];
  kpis: {
    master_count: number;
    sub_count: number;
    total_stores: number;
    active_masters: number;
  };
}

/**
 * Country is the tree root — it owns every Corporate in the country and, rolled
 * up, every Master / Sub / store beneath them.
 */
export interface CountryDashboardData {
  franchise: FranchiseDocument;
  child_corporates: FranchiseDocument[];
  kpis: {
    corporate_count: number;
    master_count: number;
    sub_count: number;
    total_stores: number;
    active_corporates: number;
  };
}

/**
 * DashboardService - role-scoped aggregations for the dashboards.
 * Every method asserts the JWT's franchise_id matches the requested level and
 * blocks any owner from peeking into a sibling's territory.
 */
@Injectable()
export class DashboardService {
  constructor(
    private readonly franchiseService: FranchiseService,
    private readonly storeLinkService: StoreLinkService,
  ) {}

  private async assertOwnsRole(
    user: FranchiseJwtPayload,
    expectedLevel: 'sub' | 'corporate' | 'master' | 'country',
  ): Promise<FranchiseDocument> {
    if (user.role !== expectedLevel) {
      throw new ForbiddenException(`This dashboard is for ${expectedLevel} franchises`);
    }
    const f = await this.franchiseService.findById(user.franchise_id);
    if (!f) throw new NotFoundException('Franchise not found');
    if (f.level !== expectedLevel) {
      throw new ForbiddenException('Franchise level no longer matches your role');
    }
    return f;
  }

  async sub(user: FranchiseJwtPayload): Promise<SubDashboardData> {
    const franchise = await this.assertOwnsRole(user, 'sub');
    const stores = await this.storeLinkService.findByFranchise(user.franchise_id);
    const SUB_MAX = Number(process.env.SUB_FRANCHISE_MAX_STORES ?? 10);
    return {
      franchise,
      stores,
      kpis: {
        assigned_store_count: stores.length,
        capacity_remaining: Math.max(0, SUB_MAX - stores.length),
        capacity_max: SUB_MAX,
      },
    };
  }

  /**
   * Master dashboard (middle layer) — owns a list of Subs and rolls up their
   * store counts. Mirrors the pre-swap "Corporate" dashboard shape.
   */
  async master(user: FranchiseJwtPayload): Promise<MasterDashboardData> {
    const franchise = await this.assertOwnsRole(user, 'master');
    const child_subs = await this.franchiseService.findChildren(user.franchise_id);

    const total_stores = child_subs.reduce((sum, s) => sum + (s.store_count ?? 0), 0);
    const active_subs = child_subs.filter((s) => s.status === 'Active').length;

    return {
      franchise,
      child_subs,
      kpis: {
        sub_count: child_subs.length,
        total_stores,
        active_subs,
      },
    };
  }

  /**
   * Corporate dashboard (territory root) — owns child Masters plus a flat list
   * of every grandchild Sub. Mirrors the pre-swap "Master" dashboard shape.
   */
  async corporate(user: FranchiseJwtPayload): Promise<CorporateDashboardData> {
    const franchise = await this.assertOwnsRole(user, 'corporate');
    const child_masters = await this.franchiseService.findChildren(user.franchise_id);

    // Pull grandchildren in a single round-trip per Master. Volumes are
    // bounded (Corporate has <= a few Masters, each <= MASTER_TRIGGER_SUB_COUNT
    // Subs) so a simple sequential loop is fine.
    const grandchild_subs: FranchiseDocument[] = [];
    for (const m of child_masters) {
      const subs = await this.franchiseService.findChildren(m.id);
      grandchild_subs.push(...subs);
    }

    const total_stores = grandchild_subs.reduce((sum, s) => sum + (s.store_count ?? 0), 0);
    const active_masters = child_masters.filter((m) => m.status === 'Active').length;

    return {
      franchise,
      child_masters,
      grandchild_subs,
      kpis: {
        master_count: child_masters.length,
        sub_count: grandchild_subs.length,
        total_stores,
        active_masters,
      },
    };
  }

  /**
   * Country dashboard (tree root) — owns child Corporates and rolls up every
   * Master / Sub / store beneath them. Mirrors the Corporate dashboard one
   * level higher.
   */
  async country(user: FranchiseJwtPayload): Promise<CountryDashboardData> {
    const franchise = await this.assertOwnsRole(user, 'country');
    const child_corporates = await this.franchiseService.findChildren(user.franchise_id);

    const masters: FranchiseDocument[] = [];
    for (const c of child_corporates) {
      masters.push(...(await this.franchiseService.findChildren(c.id)));
    }
    const subs: FranchiseDocument[] = [];
    for (const m of masters) {
      subs.push(...(await this.franchiseService.findChildren(m.id)));
    }

    const total_stores = subs.reduce((sum, s) => sum + (s.store_count ?? 0), 0);
    const active_corporates = child_corporates.filter((c) => c.status === 'Active').length;

    return {
      franchise,
      child_corporates,
      kpis: {
        corporate_count: child_corporates.length,
        master_count: masters.length,
        sub_count: subs.length,
        total_stores,
        active_corporates,
      },
    };
  }
}
