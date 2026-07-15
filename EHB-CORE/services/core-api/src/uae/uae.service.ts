import { Injectable, OnModuleInit } from '@nestjs/common';
import { KpiValue, Forecast, DashboardData } from '@ehb/contracts';
import { PrismaService } from '../prisma/prisma.service';
import { EventBus } from '../events/event-bus';
import { EVENT_METRICS, ROLE_DASHBOARDS } from './analytics.rules';

/**
 * UAE — Universal Analytics Engine (E8). Builds read-model projections from fact
 * events ONLY (Vol 1 §9) — it never queries other engines' stores live. Produces
 * KPIs / reports / forecasts that DESCRIBE and PREDICT; they never auto-execute a
 * business action (Vol 2 §13). Forecasts are labelled advisory.
 */
@Injectable()
export class UaeService implements OnModuleInit {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bus: EventBus,
  ) {}

  onModuleInit(): void {
    for (const [event, metric] of Object.entries(EVENT_METRICS)) {
      this.bus.subscribe(event as never, async (env) => {
        const scope = env.workspaceId ?? 'global';
        await this.bump(metric.key, scope, 1);
        if (metric.amountKey) {
          const amount = Number((env.payload as { amount?: number }).amount ?? 0);
          if (amount) await this.bump(metric.amountKey, scope, amount);
        }
      });
    }
  }

  private async bump(name: string, scope: string, by: number): Promise<void> {
    await this.prisma.metricCounter.upsert({
      where: { name_scope: { name, scope } },
      create: { name, scope, value: BigInt(by) },
      update: { value: { increment: BigInt(by) } },
    });
  }

  async getKPI(name: string, scope = 'global'): Promise<KpiValue> {
    const row = await this.prisma.metricCounter.findUnique({ where: { name_scope: { name, scope } } });
    return { name, scope, value: Number(row?.value ?? 0n) };
  }

  async getReport(scope = 'global'): Promise<KpiValue[]> {
    const rows = await this.prisma.metricCounter.findMany({ where: { scope } });
    return rows.map((r) => ({ name: r.name, scope: r.scope, value: Number(r.value) }));
  }

  /** Naive advisory forecast (placeholder for the real model) — NEVER auto-executes. */
  async forecast(target: string, horizon: number, scope = 'global'): Promise<Forecast> {
    const current = (await this.getKPI(target, scope)).value;
    // Foundation: baseline projection = current (no time-series yet). Advisory only.
    return { target, horizon, current, projected: current, method: 'naive-baseline', advisory: true };
  }

  async dashboard(role: string, scope = 'global'): Promise<DashboardData> {
    const keys = ROLE_DASHBOARDS[role] ?? ROLE_DASHBOARDS.founder;
    const kpis = await Promise.all(keys.map((k) => this.getKPI(k, scope)));
    return { role, kpis, generatedAt: new Date().toISOString() };
  }
}
