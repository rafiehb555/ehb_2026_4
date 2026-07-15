import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { FranchiseDocument } from './franchise.schema';
import { AuditService } from '../audit/audit.service';
import { haversineKm } from '@ehb-franchises/utils';
import type { FranchiseLevel, FranchiseStatus, GeoPoint } from '@ehb-franchises/types';

export interface RenameInput {
  franchiseId: string;
  new_display_name: string;
  /** Identity of who's renaming. Used in the audit log. */
  actor: { type: 'owner'; ehb_user_id: string } | { type: 'staff'; staff_id: string };
}

export interface FranchiseFilter {
  level?: FranchiseLevel;
  status?: FranchiseStatus;
  region?: string;
  parent_id?: string;
  owner_id?: string;
}

/**
 * FranchiseService — read/query surface over ehb_franchises_db.franchises.
 *
 * Phase 1 scope: CRUD-read + simple queries used by the controller, backoffice,
 * and the dashboards. The auto-creation WRITE paths (create Sub, split, escalate
 * to Corporate/Master) are owned by the allocation + hierarchy engines (Phase 2)
 * and call the lower-level helpers exposed here.
 *
 * GEO note: the `center` GeoJSON Point is stored as Json; nearest-franchise
 * matching is done in app code via the haversine helpers (PostGIS comes later).
 */
@Injectable()
export class FranchiseService {
  private readonly minRenameIntervalDays: number;

  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
    config: ConfigService,
  ) {
    this.minRenameIntervalDays = Number(
      config.get('OWNER_RENAME_MIN_INTERVAL_DAYS', 30),
    );
  }

  async findAll(filter: FranchiseFilter = {}): Promise<FranchiseDocument[]> {
    const where: Prisma.FranchiseWhereInput = {};
    if (filter.level) where.level = filter.level;
    if (filter.status) where.status = filter.status;
    if (filter.region) where.region = filter.region;
    if (filter.parent_id) where.parent_id = filter.parent_id;
    if (filter.owner_id) where.owner_id = filter.owner_id;
    return this.prisma.franchise.findMany({ where, orderBy: { created_at: 'desc' } });
  }

  async findById(id: string): Promise<FranchiseDocument> {
    const doc = await this.prisma.franchise.findUnique({ where: { id } });
    if (!doc) throw new NotFoundException(`Franchise ${id} not found`);
    return doc;
  }

  async findChildren(parentId: string): Promise<FranchiseDocument[]> {
    return this.prisma.franchise.findMany({ where: { parent_id: parentId } });
  }

  /** Used by the hierarchy engine: count franchises of a level within a region. */
  async countByRegionLevel(region: string, level: FranchiseLevel): Promise<number> {
    return this.prisma.franchise.count({ where: { region, level } });
  }

  /** Used by the geo engine: nearest Sub franchise to a point, within maxDistanceKm. */
  async findNearestSub(
    lng: number,
    lat: number,
    maxDistanceKm: number,
  ): Promise<FranchiseDocument | null> {
    const within = await this.findSubsWithinKm(lng, lat, maxDistanceKm);
    return within[0] ?? null;
  }

  /**
   * ALL Sub franchises whose centre sits within `maxDistanceKm` of the point,
   * sorted by distance ascending. Caller filters further by each Sub's own
   * `radius_km`. Used when parallel Subs share a territory anchor.
   *
   * Replaces the Mongo 2dsphere `$near` query — Subs are fetched, then the
   * precise haversine distance is computed in app code and used to filter +
   * sort (PostGIS will replace this later).
   */
  async findSubsWithinKm(
    lng: number,
    lat: number,
    maxDistanceKm: number,
  ): Promise<FranchiseDocument[]> {
    const subs = await this.prisma.franchise.findMany({ where: { level: 'sub' } });
    const point = { lat, lng };
    return subs
      .map((f) => {
        const center = f.center as unknown as GeoPoint;
        const d = haversineKm(point, {
          lng: center.coordinates[0],
          lat: center.coordinates[1],
        });
        return { f, d };
      })
      .filter(({ d }) => d <= maxDistanceKm)
      .sort((a, b) => a.d - b.d)
      .map(({ f }) => f);
  }

  /**
   * Rename a franchise's display_name. The immutable `code` is never touched.
   *
   * Authorisation rules (caller responsibility — controller enforces):
   *   - actor.type === 'owner' -> caller must be the assigned owner, and the
   *     30-day cooldown (OWNER_RENAME_MIN_INTERVAL_DAYS) applies.
   *   - actor.type === 'staff' -> backoffice admin; cooldown is bypassed.
   *
   * Always writes a `franchise.renamed` audit row with old + new values.
   */
  async renameDisplayName(input: RenameInput): Promise<FranchiseDocument> {
    const next = (input.new_display_name ?? '').trim();
    if (next.length < 2 || next.length > 60) {
      throw new BadRequestException('Display name must be 2–60 characters');
    }

    const franchise = await this.findById(input.franchiseId);

    if (input.actor.type === 'owner') {
      if (franchise.owner_id !== input.actor.ehb_user_id) {
        throw new ForbiddenException('You do not own this franchise');
      }
      // 30-day cap, bypassed by backoffice admin (handled in the staff branch).
      const last = franchise.display_name_updated_at;
      if (last) {
        const daysSince = (Date.now() - last.getTime()) / (1000 * 60 * 60 * 24);
        if (daysSince < this.minRenameIntervalDays) {
          const wait = Math.ceil(this.minRenameIntervalDays - daysSince);
          throw new BadRequestException(
            `You can rename again in ${wait} day(s). Limit is one rename per ${this.minRenameIntervalDays} days.`,
          );
        }
      }
    }

    if (next === franchise.display_name) {
      return franchise; // no-op
    }

    const previous = franchise.display_name;
    const updated = await this.prisma.franchise.update({
      where: { id: input.franchiseId },
      data: {
        display_name: next,
        name: next, // deprecated mirror, kept in sync
        display_name_updated_at: new Date(),
      },
    });

    await this.auditService.write({
      action: 'franchise.renamed',
      franchise_id: input.franchiseId,
      actor:
        input.actor.type === 'owner'
          ? `owner:${input.actor.ehb_user_id}`
          : `backoffice:${input.actor.staff_id}`,
      reason: `Display name changed from "${previous}" to "${next}"`,
      metadata: { previous, next, code: updated.code, by: input.actor.type },
    });

    return updated;
  }
}
