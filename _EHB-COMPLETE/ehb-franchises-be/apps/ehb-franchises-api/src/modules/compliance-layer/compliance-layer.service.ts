import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { haversineKm } from '@ehb-franchises/utils';
import type { GeoPoint, LatLng } from '@ehb-franchises/types';

export interface ComplianceResult {
  ok: boolean;
  violations: string[];
}

/**
 * ComplianceLayerService — territory governance gate.
 *
 * Runs BEFORE the allocation engine commits a new Sub franchise. Blocks (with
 * an audited violation) anything that would break the rules. Phase 2 covers
 * the highest-value check: territory overlap. Region-key consistency and
 * orphan-franchise checks come later as additional `violations[]` entries.
 *
 * Overlap tolerance: a new Sub may not be created within OVERLAP_TOLERANCE_KM
 * of an existing Sub's centre. Defaults to half the Sub radius (5 km for the
 * 10 km default), so two Subs share at most a thin border instead of full
 * territory overlap.
 */
@Injectable()
export class ComplianceLayerService {
  private readonly logger = new Logger(ComplianceLayerService.name);
  private readonly overlapToleranceKm: number;

  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
    config: ConfigService,
  ) {
    const subRadius = Number(config.get('SUB_FRANCHISE_RADIUS_KM', 10));
    this.overlapToleranceKm = Number(
      config.get('OVERLAP_TOLERANCE_KM', subRadius / 2),
    );
  }

  async validateNewSubFranchise(point: LatLng): Promise<ComplianceResult> {
    const violations: string[] = [];

    // Territory overlap check — within tolerance of an existing Sub centre.
    // Replaces the Mongo 2dsphere `$near` query: load Subs, compute the
    // precise haversine distance, take the 5 closest within tolerance.
    const allSubs = await this.prisma.franchise.findMany({ where: { level: 'sub' } });
    const nearbySubs = allSubs
      .map((sub) => {
        const center = sub.center as unknown as GeoPoint;
        const d = haversineKm(point, {
          lng: center.coordinates[0],
          lat: center.coordinates[1],
        });
        return { sub, center, d };
      })
      .filter(({ d }) => d <= this.overlapToleranceKm * 1000)
      .sort((a, b) => a.d - b.d)
      .slice(0, 5);

    for (const { sub, d } of nearbySubs) {
      if (d < this.overlapToleranceKm) {
        violations.push(
          `Overlap with Sub franchise ${sub.id} (${d.toFixed(2)} km < tolerance ${this.overlapToleranceKm} km)`,
        );
      }
    }

    if (violations.length > 0) {
      await this.auditService.write({
        action: 'compliance.violation_blocked',
        actor: 'engine:compliance',
        reason: `New Sub blocked: ${violations.join('; ')}`,
        metadata: { point, violations },
      });
      return { ok: false, violations };
    }
    return { ok: true, violations: [] };
  }
}
