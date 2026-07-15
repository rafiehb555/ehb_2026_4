import {
  Injectable,
  Logger,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import {
  NotificationDocument,
  NotificationType,
} from './notification.schema';

export interface CreateNotificationInput {
  user_id: string;
  type: NotificationType;
  title: string;
  message?: string;
  link?: string | null;
  metadata?: Record<string, unknown>;
}

/**
 * Pure CRUD for the notification inbox. Does NOT emit the WebSocket push
 * itself — callers (OrdersService, DeliveryRequestsService, ...) are
 * responsible for fan-out via OrdersGateway after a successful create.
 *
 * Keeping this service free of gateway deps avoids a circular-import knot
 * between OrdersModule and NotificationsModule.
 */
@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(private readonly prisma: PrismaService) {}

  // ── Writes ─────────────────────────────────────────────────────────────────

  async create(input: CreateNotificationInput): Promise<NotificationDocument> {
    try {
      return await this.prisma.notification.create({
        data: {
          user_id: input.user_id,
          type: input.type,
          title: input.title,
          message: input.message ?? '',
          link: input.link ?? null,
          metadata: (input.metadata ?? {}) as Prisma.InputJsonValue,
          read: false,
          read_at: null,
        },
      });
    } catch (err) {
      this.logger.error(`create(${input.user_id}, ${input.type}) failed: ${String(err)}`);
      throw err;
    }
  }

  /** Convenience: silently swallow errors so the calling business-flow doesn't break. */
  async createSafe(input: CreateNotificationInput): Promise<NotificationDocument | null> {
    try {
      return await this.create(input);
    } catch {
      return null;
    }
  }

  async markRead(id: string, userId: string): Promise<NotificationDocument> {
    const doc = await this.prisma.notification.findUnique({ where: { id } });
    if (!doc) throw new NotFoundException('Notification not found');
    if (doc.user_id !== userId) {
      throw new ForbiddenException('Not your notification');
    }
    if (!doc.read) {
      return this.prisma.notification.update({
        where: { id },
        data: { read: true, read_at: new Date() },
      });
    }
    return doc;
  }

  async markAllRead(userId: string): Promise<{ updated: number }> {
    const res = await this.prisma.notification.updateMany({
      where: { user_id: userId, read: false },
      data: { read: true, read_at: new Date() },
    });
    return { updated: res.count ?? 0 };
  }

  // ── Reads ──────────────────────────────────────────────────────────────────

  async list(userId: string, opts: { limit?: number; onlyUnread?: boolean } = {}) {
    const limit = Math.min(opts.limit ?? 50, 200);
    const where: Prisma.NotificationWhereInput = { user_id: userId };
    if (opts.onlyUnread) where.read = false;
    return this.prisma.notification.findMany({
      where,
      orderBy: { created_at: 'desc' },
      take: limit,
    });
  }

  async unreadCount(userId: string): Promise<number> {
    return this.prisma.notification.count({
      where: { user_id: userId, read: false },
    });
  }

  // ── Serialization ──────────────────────────────────────────────────────────

  toPublic(doc: NotificationDocument) {
    return {
      id: doc.id,
      user_id: doc.user_id,
      type: doc.type,
      title: doc.title,
      message: doc.message,
      link: doc.link,
      metadata: (doc.metadata as Record<string, unknown>) ?? {},
      read: doc.read,
      read_at: doc.read_at?.toISOString() ?? null,
      created_at: doc.created_at?.toISOString() ?? new Date().toISOString(),
    };
  }
}

export type NotificationPublic = ReturnType<NotificationsService['toPublic']>;
