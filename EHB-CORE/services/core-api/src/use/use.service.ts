import { BadRequestException, ForbiddenException, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import {
  CreateSettlementInput,
  Settlement,
  SettlementState,
  SplitPart,
  WalletView,
} from '@ehb/contracts';
import { PrismaService } from '../prisma/prisma.service';
import { UgeService } from '../uge/uge.service';
import { EventBus } from '../events/event-bus';
import { uuidv7, formatSerial } from '../common/id.util';
import { settlementForWorkKind, SETTLEMENT_GATE_ACTION } from './settlement.rules';

/**
 * USE — Universal Settlement Engine (E2). Independent core financial service;
 * Wallet is a read interface only (Vol 2 §7). Append-style ledger; state changes
 * are audited by UGE. Money movement (release/refund) requires a UGE approval.
 * Subscribes to work.completed → records a scheduled settlement (Vol 1 §8).
 */
@Injectable()
export class UseService implements OnModuleInit {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uge: UgeService,
    private readonly bus: EventBus,
  ) {}

  onModuleInit(): void {
    this.bus.subscribe('work.completed', async (env) => {
      const p = env.payload as { kind?: string; ownerId?: string; workerId?: string };
      // A settlement becomes DUE when work is approved. Amount is finalized by the
      // employer/product before release; here we record the scheduled ledger entry.
      await this.create({
        subjectId: p.workerId ?? 'unknown',
        payerId: p.ownerId ?? 'unknown',
        workRef: env.subject.id,
        type: settlementForWorkKind((p.kind as never) ?? 'task'),
        amount: 0,
      });
    });
  }

  // ---- Vol 5 §2.5 ----
  async create(input: CreateSettlementInput): Promise<Settlement> {
    const seq = await this.nextSeq('STL', 'GL');
    const id = uuidv7();
    const serial = formatSerial('STL', 'GL', seq);
    const row = await this.prisma.settlement.create({
      data: {
        id,
        serial,
        subjectId: input.subjectId,
        payerId: input.payerId,
        workRef: input.workRef,
        type: input.type,
        amount: input.amount,
        currency: input.currency ?? 'PKR',
        state: input.escrow ? 'escrow_held' : 'scheduled',
      },
    });
    if (input.escrow) {
      await this.bus.publish('settlement.held', { id, type: 'STL' }, { amount: input.amount });
    }
    return this.toSettlement(row);
  }

  /** Release funds — human-gated (Vol 2 §9). Requires an APPROVED UGE approval. */
  async release(id: string, approvalId: string): Promise<Settlement> {
    await this.assertGate(approvalId);
    const row = await this.setState(id, 'released', approvalId, ['scheduled', 'escrow_held', 'held']);
    await this.bus.publish('settlement.released', { id, type: 'STL' }, { amount: row.amount, subjectId: row.subjectId });
    await this.uge.audit({ action: 'settlement.released:' + row.serial, targetId: id });
    return row;
  }

  /** Refund — human-gated. */
  async refund(id: string, approvalId: string): Promise<Settlement> {
    await this.assertGate(approvalId);
    const row = await this.setState(id, 'refunded', approvalId, ['scheduled', 'escrow_held', 'held', 'released']);
    await this.bus.publish('settlement.refunded', { id, type: 'STL' }, { amount: row.amount });
    await this.uge.audit({ action: 'settlement.refunded:' + row.serial, targetId: id });
    return row;
  }

  async hold(id: string): Promise<Settlement> {
    return this.setState(id, 'held', undefined, ['scheduled', 'escrow_held']);
  }

  /** Revenue split — one payer → many subjects (Vol 2 §7). */
  async split(payerId: string, workRef: string | undefined, parts: SplitPart[]): Promise<Settlement[]> {
    const out: Settlement[] = [];
    for (const part of parts) {
      out.push(
        await this.create({
          subjectId: part.subjectId,
          payerId,
          workRef,
          type: part.type ?? 'revenue_share',
          amount: part.amount,
        }),
      );
    }
    return out;
  }

  /** Wallet = READ interface over the ledger (no stored balance) — Vol 2 §7. */
  async wallet(ownerId: string, currency = 'PKR'): Promise<WalletView> {
    const rows = await this.prisma.settlement.findMany({
      where: { subjectId: ownerId, currency },
      orderBy: { createdAt: 'desc' },
    });
    const balance = rows
      .filter((r) => r.state === 'released')
      .reduce((sum, r) => sum + r.amount, 0);
    return {
      ownerId,
      currency,
      balance,
      transactions: rows.map((r) => ({
        id: r.id,
        type: r.type as Settlement['type'],
        amount: r.amount,
        state: r.state as SettlementState,
        at: r.createdAt.toISOString(),
      })),
    };
  }

  private async assertGate(approvalId: string): Promise<void> {
    if (!approvalId || !(await this.uge.isApproved(approvalId, SETTLEMENT_GATE_ACTION))) {
      throw new ForbiddenException('NEEDS_HUMAN_APPROVAL');
    }
  }

  private async setState(
    id: string,
    to: SettlementState,
    gateRef: string | undefined,
    allowedFrom: SettlementState[],
  ): Promise<Settlement> {
    const row = await this.prisma.settlement.findUnique({ where: { id } });
    if (!row) throw new NotFoundException('NOT_FOUND');
    if (!allowedFrom.includes(row.state as SettlementState)) {
      throw new BadRequestException(`INVALID_SETTLEMENT_STATE: ${row.state} → ${to}`);
    }
    const updated = await this.prisma.settlement.update({
      where: { id },
      data: { state: to, ...(gateRef ? { gateRef } : {}) },
    });
    return this.toSettlement(updated);
  }

  private async nextSeq(type: string, region: string): Promise<number> {
    const c = await this.prisma.serialCounter.upsert({
      where: { type_region: { type, region } },
      create: { type, region, seq: 1 },
      update: { seq: { increment: 1 } },
    });
    return c.seq;
  }

  private toSettlement(row: {
    id: string; serial: string; subjectId: string; payerId: string; workRef: string | null;
    type: string; amount: number; currency: string; state: string; gateRef: string | null; createdAt: Date;
  }): Settlement {
    return {
      id: row.id, serial: row.serial, subjectId: row.subjectId, payerId: row.payerId,
      workRef: row.workRef ?? undefined, type: row.type as Settlement['type'],
      amount: row.amount, currency: row.currency, state: row.state as SettlementState,
      gateRef: row.gateRef ?? undefined, createdAt: row.createdAt.toISOString(),
    };
  }
}
