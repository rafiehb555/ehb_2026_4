import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  AppendRecordInput,
  Passport as PassportContract,
  PassportSection,
  PassportView,
} from '@ehb/contracts';
import { Passport, PassportDocument } from './passport.schema';
import { EventBus } from '../events/event-bus';
import { scopeSections, EVENT_TO_SECTION } from './passport.views';

/**
 * UPPE — Universal Professional Passport Engine (E4). Lifelong, employee-owned,
 * portable 25-section passport (Vol 2 §10, Vol 3 §3.5). Append-only history driven
 * by fact events (Vol 1 §8). Reads are view-scoped (public/employer/private).
 */
@Injectable()
export class UppeService implements OnModuleInit {
  constructor(
    @InjectModel(Passport.name) private readonly model: Model<PassportDocument>,
    private readonly bus: EventBus,
  ) {}

  onModuleInit(): void {
    // A person's passport is created on identity.created (type USR).
    this.bus.subscribe('identity.created', async (env) => {
      if (env.subject.type === 'USR') await this.ensure(env.subject.id);
    });
    // Fact events append to the matching section.
    for (const [event, section] of Object.entries(EVENT_TO_SECTION)) {
      this.bus.subscribe(event as never, async (env) => {
        const ownerId = this.ownerFromEvent(env);
        if (ownerId) await this.appendRecord(ownerId, { section: section as PassportSection, record: { ...(env.payload as object), at: env.occurredAt, ref: env.subject.id } });
      });
    }
  }

  /** Lazily create an empty passport (idempotent). */
  async ensure(ownerId: string, serial?: string): Promise<void> {
    await this.model.updateOne(
      { ownerId },
      { $setOnInsert: { ownerId, serial, sections: {}, updatedAt: new Date() } },
      { upsert: true },
    );
  }

  /** Append a record to a section (append-only) → emit passport.updated. */
  async appendRecord(ownerId: string, input: AppendRecordInput): Promise<void> {
    await this.ensure(ownerId);
    await this.model.updateOne(
      { ownerId },
      { $push: { [`sections.${input.section}`]: input.record }, $set: { updatedAt: new Date() } },
    );
    await this.bus.publish('passport.updated', { id: ownerId, type: 'PAS' }, { section: input.section });
  }

  /** Read a passport scoped to a view — Vol 2 §10. */
  async getPassport(ownerId: string, view: PassportView = 'public'): Promise<PassportContract | null> {
    const doc = await this.model.findOne({ ownerId }).lean();
    if (!doc) return null;
    return {
      ownerId,
      serial: doc.serial,
      sections: scopeSections(doc.sections ?? {}, view),
      updatedAt: (doc.updatedAt ?? new Date()).toISOString(),
    };
  }

  async getSection(ownerId: string, section: PassportSection, view: PassportView = 'public'): Promise<Record<string, unknown>[] | null> {
    const p = await this.getPassport(ownerId, view);
    if (!p) return null;
    return p.sections[section] ?? [];
  }

  private ownerFromEvent(env: { payload: unknown; subject: { id: string } }): string | undefined {
    const p = env.payload as { subjectId?: string; workerId?: string; ownerId?: string };
    return p.subjectId ?? p.workerId ?? p.ownerId;
  }
}
