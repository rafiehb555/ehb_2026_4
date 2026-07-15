import { Injectable, OnModuleInit } from '@nestjs/common';
import { RecordSignalInput, ReputationSummary, SignalSource } from '@ehb/contracts';
import { PrismaService } from '../prisma/prisma.service';
import { EventBus } from '../events/event-bus';
import { uuidv7 } from '../common/id.util';
import { computeScore, bandFor, weightFor, Signal } from './reputation.rules';

/**
 * UPRE — Universal Professional Reputation Engine (E5). ONE lifelong 0–100 score
 * (Vol 2 §4). Append-only signals; deterministic recompute; emits
 * reputation.updated (UPPE consumes it). Public view = summary only.
 */
@Injectable()
export class UpreService implements OnModuleInit {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bus: EventBus,
  ) {}

  onModuleInit(): void {
    // Approved work is a positive work_quality signal.
    this.bus.subscribe('work.completed', async (env) => {
      const p = env.payload as { workerId?: string };
      if (p.workerId) await this.recordSignal(p.workerId, { source: 'work_quality', value: 0.4, refId: env.subject.id });
    });
    // A case upheld/partial against someone is a negative performance signal.
    this.bus.subscribe('case.decided', async (env) => {
      const p = env.payload as { outcome?: string; againstId?: string };
      if (p.againstId && (p.outcome === 'upheld' || p.outcome === 'partial')) {
        await this.recordSignal(p.againstId, {
          source: 'performance',
          value: p.outcome === 'partial' ? -0.4 : -0.8,
          refId: env.subject.id,
        });
      }
    });
  }

  /** Record a signal → recompute score → emit reputation.updated. */
  async recordSignal(ownerId: string, input: RecordSignalInput): Promise<ReputationSummary> {
    const weight = input.weight ?? weightFor(input.source);
    await this.prisma.reputationSignal.create({
      data: { id: uuidv7(), ownerId, source: input.source, weight, value: input.value, refId: input.refId },
    });
    return this.recompute(ownerId);
  }

  private async recompute(ownerId: string): Promise<ReputationSummary> {
    const rows = await this.prisma.reputationSignal.findMany({ where: { ownerId } });
    const signals: Signal[] = rows.map((r) => ({ source: r.source as SignalSource, value: r.value, weight: r.weight }));
    const score = computeScore(signals);
    const band = bandFor(score);
    const row = await this.prisma.reputation.upsert({
      where: { ownerId },
      create: { ownerId, score, band },
      update: { score, band },
    });
    await this.bus.publish('reputation.updated', { id: ownerId, type: 'USR' }, { score, band, subjectId: ownerId });
    return this.toSummary(row);
  }

  /** Public summary — score + band only (Vol 2 §4). */
  async getReputation(ownerId: string): Promise<ReputationSummary> {
    const row = await this.prisma.reputation.findUnique({ where: { ownerId } });
    if (!row) return { ownerId, score: 50, band: 'Professional', updatedAt: new Date().toISOString() };
    return this.toSummary(row);
  }

  async getBand(ownerId: string): Promise<{ band: string }> {
    const r = await this.getReputation(ownerId);
    return { band: r.band };
  }

  private toSummary(row: { ownerId: string; score: number; band: string; updatedAt: Date }): ReputationSummary {
    return {
      ownerId: row.ownerId,
      score: row.score,
      band: row.band as ReputationSummary['band'],
      updatedAt: row.updatedAt.toISOString(),
    };
  }
}
