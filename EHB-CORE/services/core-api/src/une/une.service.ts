import { ForbiddenException, Injectable, OnModuleInit } from '@nestjs/common';
import {
  SendInput,
  NotificationPrefsInput,
  NotificationRecord,
  Channel,
  NotificationStatus,
  Priority,
} from '@ehb/contracts';
import { PrismaService } from '../prisma/prisma.service';
import { IntegrationBus } from '../integration/integration-bus';
import { UgeService } from '../uge/uge.service';
import { EventBus } from '../events/event-bus';
import { uuidv7 } from '../common/id.util';
import {
  DEFAULT_CHANNELS,
  DEFAULT_LANGUAGE,
  isQuietHour,
  shouldDefer,
  resolveChannel,
  ANNOUNCE_ACTION,
} from './notification.rules';

/**
 * UNE — Universal Notification Engine (E6). One outbound layer (Vol 2 §11).
 * Products/engines NEVER call providers directly — they raise events / call send;
 * UNE delivers through the Integration Bus (messaging adapter). Respects per-user
 * channel prefs + quiet hours; logs every message; emits notification.sent.
 */
@Injectable()
export class UneService implements OnModuleInit {
  constructor(
    private readonly prisma: PrismaService,
    private readonly integration: IntegrationBus,
    private readonly uge: UgeService,
    private readonly bus: EventBus,
  ) {}

  onModuleInit(): void {
    // Fact events trigger notifications (product raises event → UNE delivers).
    this.bus.subscribe('settlement.released', async (env) => {
      const p = env.payload as { subjectId?: string };
      if (p.subjectId) await this.send({ recipientId: p.subjectId, templateId: 'settlement.released', eventRef: env.subject.id });
    });
    this.bus.subscribe('case.decided', async (env) => {
      const p = env.payload as { againstId?: string };
      if (p.againstId) await this.send({ recipientId: p.againstId, templateId: 'case.decided', priority: 'high', eventRef: env.subject.id });
    });
  }

  async send(input: SendInput): Promise<NotificationRecord> {
    const prefs = await this.prisma.notificationPrefs.findUnique({ where: { ownerId: input.recipientId } });
    const channel: Channel = resolveChannel(input.channel, (prefs?.channels as Channel[]) ?? DEFAULT_CHANNELS);
    const language = input.language ?? prefs?.language ?? DEFAULT_LANGUAGE;
    const priority: Priority = input.priority ?? 'normal';

    const quiet = isQuietHour(new Date().getHours(), prefs?.quietHoursStart, prefs?.quietHoursEnd);
    let status: NotificationStatus;

    if (shouldDefer(priority, quiet)) {
      status = 'queued'; // respect quiet hours (non-urgent)
    } else {
      const res = await this.integration.execute({
        domain: 'messaging',
        capability: 'send',
        payload: { recipientId: input.recipientId, channel, templateId: input.templateId, language, data: input.data },
        idempotencyKey: input.eventRef,
      });
      status = res.ok ? 'sent' : 'failed';
    }

    const row = await this.prisma.notification.create({
      data: {
        id: uuidv7(),
        recipientId: input.recipientId,
        channel,
        templateId: input.templateId,
        language,
        priority,
        status,
        eventRef: input.eventRef,
      },
    });
    if (status === 'sent') {
      await this.bus.publish('notification.sent', { id: row.id, type: 'USR' }, { recipientId: input.recipientId, channel });
    }
    return this.toRecord(row);
  }

  async setPrefs(ownerId: string, input: NotificationPrefsInput): Promise<void> {
    await this.prisma.notificationPrefs.upsert({
      where: { ownerId },
      create: {
        ownerId,
        channels: input.channels ?? DEFAULT_CHANNELS,
        language: input.language ?? DEFAULT_LANGUAGE,
        quietHoursStart: input.quietHoursStart,
        quietHoursEnd: input.quietHoursEnd,
      },
      update: {
        ...(input.channels ? { channels: input.channels } : {}),
        ...(input.language ? { language: input.language } : {}),
        quietHoursStart: input.quietHoursStart,
        quietHoursEnd: input.quietHoursEnd,
      },
    });
  }

  async inbox(recipientId: string): Promise<NotificationRecord[]> {
    const rows = await this.prisma.notification.findMany({ where: { recipientId }, orderBy: { at: 'desc' } });
    return rows.map((r) => this.toRecord(r));
  }

  /** Broadcast — governed action (Vol 5 §2.7). Requires notify.announce permission. */
  async announce(principalId: string, audience: string, templateId: string): Promise<{ ok: boolean }> {
    const perm = await this.uge.check({ principalId, action: ANNOUNCE_ACTION });
    if (!perm.allow) throw new ForbiddenException(perm.reason ?? 'RBAC_DENIED');
    await this.integration.execute({ domain: 'messaging', capability: 'announce', payload: { audience, templateId } });
    await this.uge.audit({ actorId: principalId, action: 'notify.announce:' + audience, targetId: templateId });
    return { ok: true };
  }

  private toRecord(row: {
    id: string; recipientId: string; channel: string; templateId: string; language: string;
    priority: string; status: string; eventRef: string | null; at: Date;
  }): NotificationRecord {
    return {
      id: row.id, recipientId: row.recipientId, channel: row.channel as Channel,
      templateId: row.templateId, language: row.language, priority: row.priority as Priority,
      status: row.status as NotificationStatus, eventRef: row.eventRef ?? undefined,
      at: row.at.toISOString(),
    };
  }
}
