import { ForbiddenException, Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import {
  OpenCaseInput,
  EvidenceInput,
  DecideCaseInput,
  CaseRecord,
  CaseState,
} from '@ehb/contracts';
import { PrismaService } from '../prisma/prisma.service';
import { UgeService } from '../uge/uge.service';
import { UseService } from '../use/use.service';
import { EventBus } from '../events/event-bus';
import { uuidv7, formatSerial } from '../common/id.util';
import { canDecide } from '../uge/governance.rules';

/**
 * UCRE — Universal Case Resolution Engine (E3). All disputes/appeals under DMO
 * governance (Vol 2 §8). AI may collect evidence; only a human officer with
 * authority decides (Vol 2 §9). A money outcome executes through USE under a UGE
 * approval created by the deciding officer — so money stays human-gated.
 */
@Injectable()
export class UcreService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uge: UgeService,
    private readonly use: UseService,
    private readonly bus: EventBus,
  ) {}

  async open(input: OpenCaseInput): Promise<CaseRecord> {
    const seq = await this.nextSeq('CASE', 'GL');
    const id = uuidv7();
    const serial = formatSerial('CASE', 'GL', seq);
    const row = await this.prisma.case.create({
      data: {
        id,
        serial,
        kind: input.kind,
        openedBy: input.openedBy,
        againstId: input.againstId,
        workRef: input.workRef,
        state: 'open',
      },
    });
    await this.bus.publish('case.opened', { id, type: 'CASE' }, { kind: input.kind });
    return this.toCase(row);
  }

  /** Attach evidence (AI or human). Moves the case to under_review. */
  async attachEvidence(caseId: string, input: EvidenceInput): Promise<{ evidenceId: string }> {
    await this.assertCase(caseId);
    const id = uuidv7();
    await this.prisma.caseEvidence.create({
      data: { id, caseId, type: input.type, refId: input.refId, collectedBy: input.collectedBy ?? 'human' },
    });
    await this.prisma.case.update({ where: { id: caseId }, data: { state: 'under_review' } });
    return { evidenceId: id };
  }

  /** Decide — human/DMO only. Money outcomes execute via USE under a UGE approval. */
  async decide(caseId: string, input: DecideCaseInput): Promise<CaseRecord> {
    const row = await this.prisma.case.findUnique({ where: { id: caseId } });
    if (!row) throw new NotFoundException('NOT_FOUND');
    if (row.state === 'decided' || row.state === 'closed') {
      throw new BadRequestException('CASE_ALREADY_DECIDED');
    }

    const roles = await this.uge.rolesOf(input.officerId);
    if (roles.length === 1 && roles[0] === 'ai_agent') throw new ForbiddenException('AI_CANNOT_DECIDE');
    if (!canDecide(roles)) throw new ForbiddenException('RBAC_DENIED');

    // Money outcome → gate + execute through USE (human officer = the approval).
    if (input.settlementId && (input.outcome === 'refund' || input.outcome === 'release' || input.outcome === 'hold')) {
      if (input.outcome === 'hold') {
        await this.use.hold(input.settlementId);
      } else {
        const approvalId = await this.officerApproval(input.officerId);
        if (input.outcome === 'refund') await this.use.refund(input.settlementId, approvalId);
        else await this.use.release(input.settlementId, approvalId);
      }
    }

    const updated = await this.prisma.case.update({
      where: { id: caseId },
      data: { state: 'decided', outcome: input.outcome, officerId: input.officerId, decidedAt: new Date() },
    });
    await this.uge.audit({ actorId: input.officerId, action: 'case.decided:' + input.outcome + ':' + row.serial, targetId: caseId });
    await this.bus.publish('case.decided', { id: caseId, type: 'CASE' }, { outcome: input.outcome, againstId: row.againstId ?? undefined, workRef: row.workRef ?? undefined });
    return this.toCase(updated);
  }

  async appeal(caseId: string): Promise<CaseRecord> {
    const row = await this.assertCase(caseId);
    if (row.state !== 'decided') throw new BadRequestException('ONLY_DECIDED_CAN_APPEAL');
    const updated = await this.prisma.case.update({ where: { id: caseId }, data: { state: 'appealed', appealStatus: 'pending' } });
    return this.toCase(updated);
  }

  async archive(caseId: string): Promise<CaseRecord> {
    const row = await this.assertCase(caseId);
    if (row.state !== 'decided' && row.state !== 'appealed') throw new BadRequestException('ONLY_DECIDED_OR_APPEALED_CAN_CLOSE');
    const updated = await this.prisma.case.update({ where: { id: caseId }, data: { state: 'closed' } });
    return this.toCase(updated);
  }

  /** Officer's decision IS the human approval for the money move (Vol 2 §9). */
  private async officerApproval(officerId: string, workspaceId?: string): Promise<string> {
    const appr = await this.uge.requestApproval({ action: 'financial', requestedBy: officerId, workspaceId });
    await this.uge.decideApproval(appr.id, { outcome: 'approved', decidedBy: officerId });
    return appr.id;
  }

  private async assertCase(caseId: string) {
    const row = await this.prisma.case.findUnique({ where: { id: caseId } });
    if (!row) throw new NotFoundException('NOT_FOUND');
    return row;
  }

  private async nextSeq(type: string, region: string): Promise<number> {
    const c = await this.prisma.serialCounter.upsert({
      where: { type_region: { type, region } },
      create: { type, region, seq: 1 },
      update: { seq: { increment: 1 } },
    });
    return c.seq;
  }

  private toCase(row: {
    id: string; serial: string; kind: string; openedBy: string; againstId: string | null;
    workRef: string | null; officerId: string | null; state: string; outcome: string | null;
    createdAt: Date; decidedAt: Date | null;
  }): CaseRecord {
    return {
      id: row.id, serial: row.serial, kind: row.kind as CaseRecord['kind'], openedBy: row.openedBy,
      againstId: row.againstId ?? undefined, workRef: row.workRef ?? undefined,
      officerId: row.officerId ?? undefined, state: row.state as CaseState,
      outcome: (row.outcome as CaseRecord['outcome']) ?? undefined,
      createdAt: row.createdAt.toISOString(), decidedAt: row.decidedAt?.toISOString(),
    };
  }
}
