import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import {
  PermissionCheck,
  PermissionResult,
  RoleName,
  AssignRoleInput,
  RequestApprovalInput,
  DecideApprovalInput,
  Approval,
  AuditRecord,
} from '@ehb/contracts';
import { PrismaService } from '../prisma/prisma.service';
import { PermissionPort } from '../platform/permission.port';
import { EventBus } from '../events/event-bus';
import { uuidv7, formatSerial } from '../common/id.util';
import { computeAuditHash } from './audit.util';
import { permits, isHumanGated, canDecide } from './governance.rules';

/**
 * UGE — Universal Governance Engine (F3). The control plane: RBAC + policy +
 * human-approval gates + immutable audit. Implements PermissionPort, so binding
 * PERMISSION_PORT to UgeService replaces the F2 permissive stub with real RBAC.
 *
 * AI Golden Rule (Vol 2 §9): AI recommends, humans decide. Human-gated actions
 * return NEEDS_HUMAN_APPROVAL from checkPermission and can only be granted via a
 * human decideApproval.
 */
@Injectable()
export class UgeService implements PermissionPort, OnModuleInit {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bus: EventBus,
  ) {}

  /** Subscribe to fact events that must land in the audit trail (Vol 1 §8). */
  onModuleInit(): void {
    this.bus.subscribe('identity.created', async (env) => {
      await this.audit({
        actorId: env.actorId,
        action: 'identity.created:' + env.subject.type,
        targetId: env.subject.id,
        workspaceId: env.workspaceId,
      });
    });
  }

  // ---- RBAC (PermissionPort) — Vol 5 §2.10 POST /gov/check-permission ----
  async check(input: PermissionCheck): Promise<PermissionResult> {
    if (!input.principalId) return { allow: false, reason: 'AUTH_REQUIRED' };

    // Human-gated actions never pass a raw check — they need an approval workflow.
    if (isHumanGated(input.action)) {
      return { allow: false, reason: 'NEEDS_HUMAN_APPROVAL' };
    }

    const roles = await this.rolesOf(input.principalId, input.scopeId);
    if (permits(roles, input.action)) return { allow: true };
    return { allow: false, reason: 'RBAC_DENIED' };
  }

  async rolesOf(principalId: string, scopeId?: string): Promise<RoleName[]> {
    const rows = await this.prisma.roleAssignment.findMany({
      where: {
        principalId,
        OR: [{ scopeId: null }, ...(scopeId ? [{ scopeId }] : [])],
      },
    });
    const roles = rows.map((r) => r.role as RoleName);
    return roles.length ? roles : ['guest'];
  }

  async assignRole(input: AssignRoleInput): Promise<{ id: string }> {
    const id = uuidv7();
    await this.prisma.roleAssignment.upsert({
      where: {
        principalId_role_scopeId: {
          principalId: input.principalId,
          role: input.role,
          scopeId: input.scopeId ?? null,
        },
      },
      create: { id, principalId: input.principalId, role: input.role, scopeId: input.scopeId },
      update: {},
    });
    await this.audit({ actorId: input.principalId, action: 'role.assigned:' + input.role, targetId: input.principalId, workspaceId: input.scopeId });
    return { id };
  }

  // ---- Approvals — Vol 5 §2.10 ----
  async requestApproval(input: RequestApprovalInput): Promise<Approval> {
    const id = uuidv7();
    const row = await this.prisma.approval.create({
      data: {
        id,
        action: input.action,
        requestedBy: input.requestedBy,
        status: 'pending',
        workspaceId: input.workspaceId,
      },
    });
    await this.audit({ actorId: input.requestedBy, action: 'approval.requested:' + input.action, targetId: id, workspaceId: input.workspaceId });
    return this.toApproval(row);
  }

  /** Human-only decision. AI or unauthorized roles are rejected. */
  async decideApproval(id: string, input: DecideApprovalInput): Promise<Approval> {
    const existing = await this.prisma.approval.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('NOT_FOUND');

    const roles = await this.rolesOf(input.decidedBy, existing.workspaceId ?? undefined);
    if (roles.includes('ai_agent') && roles.length === 1) {
      throw new ForbiddenException('AI_CANNOT_DECIDE'); // AI Golden Rule
    }
    if (!canDecide(roles)) throw new ForbiddenException('RBAC_DENIED');

    const row = await this.prisma.approval.update({
      where: { id },
      data: { status: input.outcome, decidedBy: input.decidedBy, decidedAt: new Date() },
    });
    await this.audit({ actorId: input.decidedBy, action: 'approval.' + input.outcome + ':' + existing.action, targetId: id, workspaceId: existing.workspaceId ?? undefined });
    return this.toApproval(row);
  }

  /** Is this approval granted? Engines call this before executing a gated action. */
  async isApproved(approvalId: string, action?: string): Promise<boolean> {
    const a = await this.prisma.approval.findUnique({ where: { id: approvalId } });
    if (!a || a.status !== 'approved') return false;
    if (action && a.action !== action) return false;
    return true;
  }

  // ---- Policy ----
  async createPolicy(name: string, rule: unknown, region?: string): Promise<{ id: string; serial: string }> {
    const id = uuidv7();
    const seq = await this.nextPolicySeq(region ?? 'GL');
    const serial = formatSerial('POL', region ?? 'GL', seq);
    await this.prisma.policy.create({ data: { id, serial, name, rule: rule as object, region } });
    await this.audit({ action: 'policy.created:' + name, targetId: id, workspaceId: region });
    return { id, serial };
  }

  // ---- Immutable audit (hash-chain) — Vol 3 §3.10 ----
  async audit(input: { actorId?: string; action: string; targetId?: string; workspaceId?: string | null }): Promise<void> {
    const last = await this.prisma.audit.findFirst({ orderBy: { seq: 'desc' } });
    const at = new Date();
    const hash = computeAuditHash(last?.hash ?? null, {
      actorId: input.actorId,
      action: input.action,
      targetId: input.targetId,
      workspaceId: input.workspaceId ?? undefined,
      at: at.toISOString(),
    });
    await this.prisma.audit.create({
      data: {
        id: uuidv7(),
        actorId: input.actorId,
        action: input.action,
        targetId: input.targetId,
        workspaceId: input.workspaceId ?? undefined,
        hashPrev: last?.hash ?? null,
        hash,
        at,
      },
    });
  }

  async queryAudit(targetId?: string, workspaceId?: string): Promise<AuditRecord[]> {
    const rows = await this.prisma.audit.findMany({
      where: { ...(targetId ? { targetId } : {}), ...(workspaceId ? { workspaceId } : {}) },
      orderBy: { seq: 'asc' },
    });
    return rows.map((r) => ({
      id: r.id,
      seq: r.seq,
      actorId: r.actorId ?? undefined,
      action: r.action,
      targetId: r.targetId ?? undefined,
      workspaceId: r.workspaceId ?? undefined,
      hashPrev: r.hashPrev ?? undefined,
      hash: r.hash,
      at: r.at.toISOString(),
    }));
  }

  private async nextPolicySeq(region: string): Promise<number> {
    const c = await this.prisma.serialCounter.upsert({
      where: { type_region: { type: 'POL', region: region.toUpperCase() } },
      create: { type: 'POL', region: region.toUpperCase(), seq: 1 },
      update: { seq: { increment: 1 } },
    });
    return c.seq;
  }

  private toApproval(row: {
    id: string;
    action: string;
    requestedBy: string;
    decidedBy: string | null;
    status: string;
    workspaceId: string | null;
    createdAt: Date;
    decidedAt: Date | null;
  }): Approval {
    return {
      id: row.id,
      action: row.action,
      requestedBy: row.requestedBy,
      decidedBy: row.decidedBy ?? undefined,
      status: row.status as Approval['status'],
      workspaceId: row.workspaceId ?? undefined,
      createdAt: row.createdAt.toISOString(),
      decidedAt: row.decidedAt?.toISOString(),
    };
  }
}
