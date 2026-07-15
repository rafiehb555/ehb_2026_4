import {
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PrismaService } from '../../prisma/prisma.service';
import { CriteriaService } from '../criteria/criteria.service';
import { VaultService } from './vault.service';
import { EngineRegistry } from './engines/engine.registry';

// audit module listens on this event name (same bus sq-engine uses).
const AUDIT_WRITE = 'audit.write';

export interface PreflightItem {
  app_id: string;
  name: string;
  status: string; // missing | pending_review | verified | failed | expired | revoked
  satisfied: boolean;
  expires_at: Date | null;
}

@Injectable()
export class VerificationService {
  private readonly logger = new Logger(VerificationService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly criteriaService: CriteriaService,
    private readonly vault: VaultService,
    private readonly engines: EngineRegistry,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  // ── Registry CRUD (admin) ───────────────────────────────────────────────

  listApps(active?: boolean) {
    return this.prisma.verificationApp.findMany({
      where: active === undefined ? {} : { active },
      orderBy: { created_at: 'asc' },
    });
  }

  async getApp(appId: string) {
    const app = await this.prisma.verificationApp.findUnique({ where: { app_id: appId } });
    if (!app) throw new NotFoundException(`Verification app "${appId}" not found`);
    return app;
  }

  async createApp(data: {
    app_id: string;
    name: string;
    description?: string | null;
    category?: string;
    engine?: string;
    config?: Prisma.InputJsonValue;
    capture_spec?: Prisma.InputJsonValue;
    validity_days?: number | null;
    reusable?: boolean;
    active?: boolean;
  }) {
    const existing = await this.prisma.verificationApp.findUnique({
      where: { app_id: data.app_id },
    });
    if (existing) {
      throw new ConflictException(`Verification app "${data.app_id}" already exists`);
    }
    return this.prisma.verificationApp.create({
      data: data as unknown as Prisma.VerificationAppCreateInput,
    });
  }

  async updateApp(
    appId: string,
    patch: {
      name?: string;
      description?: string | null;
      category?: string;
      engine?: string;
      config?: Prisma.InputJsonValue;
      capture_spec?: Prisma.InputJsonValue;
      validity_days?: number | null;
      reusable?: boolean;
      active?: boolean;
    },
  ) {
    try {
      return await this.prisma.verificationApp.update({
        where: { app_id: appId },
        data: patch as unknown as Prisma.VerificationAppUpdateInput,
      });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
        throw new NotFoundException(`Verification app "${appId}" not found`);
      }
      throw err;
    }
  }

  // ── Preflight (platform, service-to-service) ────────────────────────────

  /**
   * Resolves which verification apps the (platform, entity_type, subtype) requires,
   * and whether the user already satisfies each (verified + not expired) via the vault.
   */
  async preflight(
    userId: string,
    platformId: string,
    entityType: string,
    entitySubtype = '*',
  ): Promise<{ required: PreflightItem[]; all_satisfied: boolean }> {
    const { criteria } = await this.criteriaService.resolveCriteria(
      platformId,
      entityType,
      entitySubtype,
    );
    const appIds = this.criteriaService.extractVerificationAppIds(criteria);
    if (appIds.length === 0) return { required: [], all_satisfied: true };

    const vault = await this.vault.getVaultStatus(userId, appIds);
    const apps = await this.prisma.verificationApp.findMany({
      where: { app_id: { in: appIds } },
    });
    const nameById = new Map(apps.map((a) => [a.app_id, a.name]));

    const required: PreflightItem[] = appIds.map((appId) => {
      const entry = vault.get(appId);
      return {
        app_id: appId,
        name: nameById.get(appId) ?? appId,
        status: entry?.status ?? 'missing',
        satisfied: VaultService.isSatisfied(entry),
        expires_at: entry?.expires_at ?? null,
      };
    });

    return { required, all_satisfied: required.every((r) => r.satisfied) };
  }

  // ── User capture (end-user) ─────────────────────────────────────────────

  async start(userId: string, appId: string, platformId: string, originEntity?: string) {
    const app = await this.getApp(appId);
    if (!app.active) throw new BadRequestException(`Verification app "${appId}" is inactive`);

    const req = await this.prisma.verificationRequest.create({
      data: {
        user_id: userId,
        app_id: appId,
        platform_id: platformId,
        origin_entity: originEntity ?? null,
        status: 'pending',
        engine: app.engine,
      },
    });

    this.audit(userId, platformId, appId, 'verification_started',
      `Verification started for "${appId}"`, req.origin_entity ?? appId, req.id);

    return { request_id: req.id, capture_spec: app.capture_spec };
  }

  async submit(userId: string, appId: string, requestId: string, proofRef: string) {
    const app = await this.getApp(appId);
    const req = await this.prisma.verificationRequest.findUnique({ where: { id: requestId } });
    if (!req || req.user_id !== userId || req.app_id !== appId) {
      throw new NotFoundException('Verification request not found');
    }

    const engine = this.engines.get(app.engine);
    const decision = await engine.decide({
      user_id: userId,
      proof_ref: proofRef,
      capture: {},
      config: (app.config as Record<string, unknown>) ?? {},
    });

    if (decision.pass) {
      // Automated pass (future engines only — manual engine never returns pass).
      await this.prisma.verificationRequest.update({
        where: { id: requestId },
        data: {
          status: 'passed',
          proof_ref: proofRef,
          match_score: decision.match_score ?? null,
          decision_by: `engine:${app.engine}`,
          decided_at: new Date(),
        },
      });
      await this.vault.setVerified(userId, appId, `engine:${app.engine}`, app.validity_days ?? null);
      this.audit(userId, req.platform_id, appId, 'verification_approved',
        'Auto-passed by engine', req.origin_entity ?? appId, requestId);
      return { status: 'verified', message: 'Verified' };
    }

    // v1 manual review: park for a PSS admin.
    await this.prisma.verificationRequest.update({
      where: { id: requestId },
      data: { status: 'needs_review', proof_ref: proofRef },
    });
    await this.vault.setPendingReview(userId, appId, proofRef, app.engine, requestId);
    this.audit(userId, req.platform_id, appId, 'verification_submitted',
      'Submitted for manual PSS admin review', req.origin_entity ?? appId, requestId);

    return {
      status: 'pending_review',
      message: 'Submitted — a PSS admin will review shortly',
    };
  }

  getMine(userId: string) {
    return this.vault.getForUser(userId);
  }

  // ── Admin review queue ──────────────────────────────────────────────────

  listRequests(filters: { status?: string; app_id?: string }) {
    const where: Prisma.VerificationRequestWhereInput = {};
    if (filters.status) where.status = filters.status;
    if (filters.app_id) where.app_id = filters.app_id;
    return this.prisma.verificationRequest.findMany({
      where,
      orderBy: { created_at: 'desc' },
    });
  }

  async getRequest(id: string) {
    const r = await this.prisma.verificationRequest.findUnique({ where: { id } });
    if (!r) throw new NotFoundException(`Verification request "${id}" not found`);
    return r;
  }

  async approve(id: string, staffId: string, notes?: string) {
    const req = await this.getRequest(id);
    const app = await this.getApp(req.app_id);
    await this.prisma.verificationRequest.update({
      where: { id },
      data: {
        status: 'passed',
        decision_by: `admin:${staffId}`,
        notes: notes ?? null,
        decided_at: new Date(),
      },
    });
    await this.vault.setVerified(req.user_id, req.app_id, `admin:${staffId}`, app.validity_days ?? null);
    this.audit(req.user_id, req.platform_id, req.app_id, 'verification_approved',
      notes ?? 'Approved by PSS admin', req.origin_entity ?? req.app_id, id, `admin:${staffId}`);
    return { success: true, status: 'verified' };
  }

  async reject(id: string, staffId: string, reason: string) {
    const req = await this.getRequest(id);
    await this.prisma.verificationRequest.update({
      where: { id },
      data: {
        status: 'failed',
        decision_by: `admin:${staffId}`,
        notes: reason,
        decided_at: new Date(),
      },
    });
    await this.vault.setFailed(req.user_id, req.app_id, `admin:${staffId}`);
    this.audit(req.user_id, req.platform_id, req.app_id, 'verification_rejected',
      reason, req.origin_entity ?? req.app_id, id, `admin:${staffId}`);
    return { success: true, status: 'failed' };
  }

  // ── Vault admin ─────────────────────────────────────────────────────────

  vaultForUser(userId: string) {
    return this.vault.getForUser(userId);
  }

  async revoke(userId: string, appId: string, staffId: string, reason: string) {
    await this.vault.revoke(userId, appId, `admin:${staffId}`);
    this.audit(userId, 'pss', appId, 'verification_revoked',
      reason, appId, null, `admin:${staffId}`);
    return { success: true, status: 'revoked' };
  }

  // ── Audit helper (emits to the existing audit pipeline) ─────────────────

  private audit(
    userId: string,
    platformId: string,
    appId: string,
    action: string,
    reason: string,
    entityId: string,
    requestId: string | null,
    performedBy = 'system',
  ): void {
    this.eventEmitter.emit(AUDIT_WRITE, {
      sq_request_id: requestId ?? `verification:${appId}`,
      entity_id: entityId,
      entity_type: 'verification',
      user_id: userId,
      platform_id: platformId,
      action,
      reason,
      performed_by: performedBy,
      metadata: { app_id: appId },
    });
  }
}
