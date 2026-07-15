import { Injectable, Logger } from '@nestjs/common';
import { EventEnvelope, CanonicalEvent } from '@ehb/contracts';
import { uuidv7 } from '../common/id.util';

export type EventHandler = (env: EventEnvelope) => Promise<void> | void;

export interface PublishContext {
  actorId?: string;
  workspaceId?: string;
  traceId?: string;
}

/**
 * EHB internal Event Bus (F4) — Vol 5 §3.
 * In-process for Phase 1 (Vol 6 §1); the SAME envelope + API move to a broker in
 * Phase 2 with no engine change. Delivery: at-least-once with per-handler
 * idempotent dedupe (by envelope id) + error isolation (one bad subscriber never
 * breaks the publisher or other subscribers).
 */
@Injectable()
export class EventBus {
  private readonly logger = new Logger('EventBus');
  private readonly handlers = new Map<CanonicalEvent, EventHandler[]>();
  private readonly processed = new Map<EventHandler, Set<string>>();

  subscribe(event: CanonicalEvent, handler: EventHandler): void {
    const list = this.handlers.get(event) ?? [];
    list.push(handler);
    this.handlers.set(event, list);
    this.processed.set(handler, new Set());
  }

  async publish<T>(
    event: CanonicalEvent,
    subject: { id: string; type: string },
    payload: T,
    ctx: PublishContext = {},
  ): Promise<EventEnvelope<T>> {
    const env: EventEnvelope<T> = {
      event,
      id: uuidv7(),
      occurredAt: new Date().toISOString(),
      actorId: ctx.actorId,
      workspaceId: ctx.workspaceId,
      subject,
      payload,
      traceId: ctx.traceId,
    };
    await this.dispatch(env);
    return env;
  }

  private async dispatch(env: EventEnvelope): Promise<void> {
    const list = this.handlers.get(env.event) ?? [];
    for (const handler of list) {
      const seen = this.processed.get(handler)!;
      if (seen.has(env.id)) continue; // idempotent: already handled
      try {
        await handler(env);
        seen.add(env.id);
      } catch (err) {
        // at-least-once: single retry, then isolate the failure
        try {
          await handler(env);
          seen.add(env.id);
        } catch (err2) {
          this.logger.error(
            `subscriber failed for ${env.event} (${env.id}) — isolated`,
            err2 as Error,
          );
        }
      }
    }
  }
}
