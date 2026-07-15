import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import {
  CreateWorkInput,
  WorkItem,
  WorkState,
  CreateEmploymentInput,
  Employment,
  EmploymentStage,
} from '@ehb/contracts';
import { PrismaService } from '../prisma/prisma.service';
import { UideService } from '../uide/uide.service';
import { UgeService } from '../uge/uge.service';
import { EventBus } from '../events/event-bus';
import { uuidv7, formatSerial } from '../common/id.util';
import { canTransition, branchFor, isGatedStage, gateAction } from './work.rules';

/**
 * UWE — Universal Work Engine (E1). Every job/project/task/order/service/employment
 * runs one structure (Vol 2 §6). Emits work.created / work.completed (Vol 5 §3).
 * Sensitive employment stages pass a UGE human-approval gate (Vol 2 §9).
 */
@Injectable()
export class UweService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uide: UideService,
    private readonly uge: UgeService,
    private readonly bus: EventBus,
  ) {}

  // ---- Work items — Vol 5 §2.4 ----
  async create(input: CreateWorkInput): Promise<WorkItem> {
    const region = 'GL';
    const seq = await this.nextSeq('WRK', region);
    const id = uuidv7();
    const serial = formatSerial('WRK', region, seq);
    const row = await this.prisma.workItem.create({
      data: {
        id,
        serial,
        kind: input.kind,
        workspaceId: input.workspaceId,
        ownerId: input.ownerId,
        workerId: input.workerId,
        state: 'created',
      },
    });
    await this.bus.publish('work.created', { id, type: 'WRK' }, { kind: input.kind }, { workspaceId: input.workspaceId });
    return this.toWork(row);
  }

  async assign(id: string, workerId: string): Promise<WorkItem> {
    return this.transition(id, 'assigned', { workerId });
  }
  async submit(id: string): Promise<WorkItem> {
    return this.transition(id, 'review');
  }
  async review(id: string, approve: boolean): Promise<WorkItem> {
    return this.transition(id, approve ? 'approved' : 'in_progress');
  }

  /** Approve → emit work.completed (drives USE/UPRE/UPPE/UAE/UNE chain — Vol 1 §8). */
  async approve(id: string): Promise<WorkItem> {
    const work = await this.transition(id, 'approved');
    await this.bus.publish(
      'work.completed',
      { id: work.id, type: 'WRK' },
      { kind: work.kind, ownerId: work.ownerId, workerId: work.workerId },
      { workspaceId: work.workspaceId },
    );
    return work;
  }

  private async transition(
    id: string,
    to: WorkState,
    extra: { workerId?: string } = {},
  ): Promise<WorkItem> {
    const row = await this.prisma.workItem.findUnique({ where: { id } });
    if (!row) throw new NotFoundException('NOT_FOUND');
    if (!canTransition(row.state as WorkState, to)) {
      throw new BadRequestException(`INVALID_TRANSITION: ${row.state} → ${to}`);
    }
    const updated = await this.prisma.workItem.update({
      where: { id },
      data: { state: to, ...(extra.workerId ? { workerId: extra.workerId } : {}) },
    });
    return this.toWork(updated);
  }

  // ---- Employment — Vol 2 §6 ----
  async createEmployment(input: CreateEmploymentInput): Promise<Employment> {
    const { id, serial } = await this.uide.mint({ type: 'CTR', region: 'GL' });
    const branch = branchFor(input.type);
    const row = await this.prisma.employment.create({
      data: {
        id,
        serial,
        workerId: input.workerId,
        employerId: input.employerId,
        workspaceId: input.workspaceId,
        type: input.type,
        branch,
        stage: 'profile',
        status: 'active',
      },
    });
    return this.toEmployment(row);
  }

  /**
   * Advance an employment stage. Gated stages (offer/onboarding/confirmation/
   * promotion/leadership) require an APPROVED UGE approval (AI can never grant it).
   * Payroll trigger: entering onboarding sets startedOn = First Official Working Day.
   */
  async advanceStage(id: string, stage: EmploymentStage, approvalId?: string): Promise<Employment> {
    const row = await this.prisma.employment.findUnique({ where: { id } });
    if (!row) throw new NotFoundException('NOT_FOUND');

    if (isGatedStage(stage)) {
      const action = gateAction(stage)!;
      if (!approvalId || !(await this.uge.isApproved(approvalId, action))) {
        throw new ForbiddenException('NEEDS_HUMAN_APPROVAL');
      }
    }

    const updated = await this.prisma.employment.update({
      where: { id },
      data: {
        stage,
        ...(stage === 'onboarding' && !row.startedOn ? { startedOn: new Date() } : {}),
        ...(stage === 'alumni' ? { status: 'alumni' as const } : {}),
      },
    });
    return this.toEmployment(updated);
  }

  private async nextSeq(type: string, region: string): Promise<number> {
    const c = await this.prisma.serialCounter.upsert({
      where: { type_region: { type, region } },
      create: { type, region, seq: 1 },
      update: { seq: { increment: 1 } },
    });
    return c.seq;
  }

  private toWork(row: {
    id: string; serial: string; kind: string; workspaceId: string;
    ownerId: string; workerId: string | null; state: string; createdAt: Date;
  }): WorkItem {
    return {
      id: row.id, serial: row.serial, kind: row.kind as WorkItem['kind'],
      workspaceId: row.workspaceId, ownerId: row.ownerId,
      workerId: row.workerId ?? undefined, state: row.state as WorkState,
      createdAt: row.createdAt.toISOString(),
    };
  }

  private toEmployment(row: {
    id: string; serial: string; workerId: string; employerId: string; workspaceId: string;
    type: string; branch: string; stage: string; status: string; startedOn: Date | null; createdAt: Date;
  }): Employment {
    return {
      id: row.id, serial: row.serial, workerId: row.workerId, employerId: row.employerId,
      workspaceId: row.workspaceId, type: row.type as Employment['type'],
      branch: row.branch as Employment['branch'], stage: row.stage as EmploymentStage,
      status: row.status as Employment['status'],
      startedOn: row.startedOn?.toISOString(), createdAt: row.createdAt.toISOString(),
    };
  }
}
