import { Injectable, Logger } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import type { VaultStatus } from '../criteria/criteria.service';

/**
 * Verification Vault — the single source of truth for "has this user passed
 * verification app X, and is it still valid?" Keyed UNIQUE on (user_id, app_id),
 * so a pass done on one platform is reused everywhere until expiry/revocation.
 */
@Injectable()
export class VaultService {
  private readonly logger = new Logger(VaultService.name);

  constructor(private readonly prisma: PrismaService) {}

  /** Map app_id -> { status, expires_at } for the given user + apps (one query). */
  async getVaultStatus(userId: string, appIds: string[]): Promise<VaultStatus> {
    const map: VaultStatus = new Map();
    if (appIds.length === 0) return map;
    const rows = await this.prisma.userVerification.findMany({
      where: { user_id: userId, app_id: { in: appIds } },
    });
    for (const r of rows) {
      map.set(r.app_id, { status: r.status, expires_at: r.expires_at ?? null });
    }
    return map;
  }

  /** verified AND not expired. pending_review/failed/expired/revoked/missing are NOT satisfied. */
  static isSatisfied(entry?: { status: string; expires_at: Date | null }): boolean {
    if (!entry) return false;
    const notExpired = !entry.expires_at || entry.expires_at > new Date();
    return entry.status === 'verified' && notExpired;
  }

  getForUser(userId: string) {
    return this.prisma.userVerification.findMany({ where: { user_id: userId } });
  }

  async setPendingReview(
    userId: string,
    appId: string,
    proofRef: string,
    engine: string,
    requestId: string,
  ) {
    return this.prisma.userVerification.upsert({
      where: { user_id_app_id: { user_id: userId, app_id: appId } },
      create: {
        user_id: userId,
        app_id: appId,
        status: 'pending_review',
        proof_ref: proofRef,
        engine,
        last_request_id: requestId,
      },
      update: {
        status: 'pending_review',
        proof_ref: proofRef,
        engine,
        last_request_id: requestId,
        reviewed_by: null,
        verified_at: null,
        expires_at: null,
      },
    });
  }

  async setVerified(
    userId: string,
    appId: string,
    reviewedBy: string,
    validityDays: number | null,
    meta?: Prisma.InputJsonValue,
  ) {
    const now = new Date();
    const expiresAt =
      validityDays && validityDays > 0
        ? new Date(now.getTime() + validityDays * 24 * 60 * 60 * 1000)
        : null;
    return this.prisma.userVerification.upsert({
      where: { user_id_app_id: { user_id: userId, app_id: appId } },
      create: {
        user_id: userId,
        app_id: appId,
        status: 'verified',
        reviewed_by: reviewedBy,
        verified_at: now,
        expires_at: expiresAt,
        result_meta: meta,
      },
      update: {
        status: 'verified',
        reviewed_by: reviewedBy,
        verified_at: now,
        expires_at: expiresAt,
        result_meta: meta,
      },
    });
  }

  async setFailed(userId: string, appId: string, reviewedBy: string) {
    return this.prisma.userVerification.updateMany({
      where: { user_id: userId, app_id: appId },
      data: { status: 'failed', reviewed_by: reviewedBy, verified_at: null, expires_at: null },
    });
  }

  async revoke(userId: string, appId: string, reviewedBy: string) {
    return this.prisma.userVerification.updateMany({
      where: { user_id: userId, app_id: appId },
      data: { status: 'revoked', reviewed_by: reviewedBy, verified_at: null, expires_at: null },
    });
  }
}
