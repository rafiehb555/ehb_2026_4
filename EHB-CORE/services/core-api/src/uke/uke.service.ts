import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  IndexKnowledgeInput,
  KnowledgeUnitRecord,
  RetrieveChunk,
  Lifecycle,
} from '@ehb/contracts';
import { KnowledgeUnit, KnowledgeUnitDocument } from './knowledge.schema';
import { EventBus } from '../events/event-bus';
import { canTransition, canPublish, defaultTrustFloor } from './knowledge.rules';

/**
 * UKE — Universal Knowledge Engine (E7). One brain for canon/docs/policies/AI memory
 * (Vol 2 §12). Canon is HUMAN-authored and HUMAN-approved; UKE indexes + serves — it
 * does not author truth. AI Ocean reads memory here (retrieve/search). AI_GENERATED
 * units are never published without hallucination-clear + human approval.
 */
@Injectable()
export class UkeService {
  constructor(
    @InjectModel(KnowledgeUnit.name) private readonly model: Model<KnowledgeUnitDocument>,
    private readonly bus: EventBus,
  ) {}

  /** Author a knowledge unit (starts in draft). */
  async index(input: IndexKnowledgeInput): Promise<KnowledgeUnitRecord> {
    const doc = await this.model.create({
      sourceClass: input.sourceClass,
      kind: input.kind,
      title: input.title,
      content: input.content,
      trustFloor: input.trustFloor ?? defaultTrustFloor(input.kind),
      lifecycle: 'draft',
      authoredBy: input.authoredBy,
      hallucinationClear: input.hallucinationClear ?? false,
      graphLinks: input.graphLinks ?? [],
    });
    return this.toRecord(doc);
  }

  async submitForReview(id: string): Promise<KnowledgeUnitRecord> {
    return this.setLifecycle(id, 'review');
  }

  /** Publish → official. Human approver required; AI_GENERATED gate enforced. */
  async approve(id: string, approverId: string): Promise<KnowledgeUnitRecord> {
    const doc = await this.get(id);
    const gate = canPublish({ sourceClass: doc.sourceClass, approvedBy: approverId, hallucinationClear: doc.hallucinationClear });
    if (!gate.ok) throw new ForbiddenException(gate.reason);
    if (!canTransition(doc.lifecycle, 'official')) throw new BadRequestException(`INVALID_LIFECYCLE: ${doc.lifecycle} → official`);
    doc.lifecycle = 'official';
    doc.approvedBy = approverId;
    doc.updatedAt = new Date();
    await doc.save();
    await this.bus.publish('knowledge.updated', { id, type: 'DPT' }, { lifecycle: 'official', title: doc.title });
    return this.toRecord(doc);
  }

  async deprecate(id: string): Promise<KnowledgeUnitRecord> {
    return this.setLifecycle(id, 'deprecated');
  }

  /** Quarantine (recall) — Vol 3 knowledge-grid. */
  async quarantine(id: string): Promise<KnowledgeUnitRecord> {
    const r = await this.setLifecycle(id, 'quarantined');
    await this.bus.publish('knowledge.updated', { id, type: 'DPT' }, { lifecycle: 'quarantined' });
    return r;
  }

  /** Search — only OFFICIAL units are served (Vol 2 §12). */
  async search(q: string, kind?: string): Promise<KnowledgeUnitRecord[]> {
    const rx = new RegExp(this.escape(q), 'i');
    const rows = await this.model
      .find({ lifecycle: 'official', ...(kind ? { kind } : {}), $or: [{ title: rx }, { content: rx }] })
      .limit(25)
      .lean();
    return rows.map((r) => this.leanToRecord(r));
  }

  /** RAG retrieve for AI Ocean — official only, returns snippets. */
  async retrieve(query: string, limit = 5): Promise<RetrieveChunk[]> {
    const rx = new RegExp(this.escape(query), 'i');
    const rows = await this.model
      .find({ lifecycle: 'official', $or: [{ title: rx }, { content: rx }] })
      .limit(limit)
      .lean();
    return rows.map((r) => ({
      id: String(r._id),
      title: r.title,
      snippet: r.content.slice(0, 240),
      trustFloor: r.trustFloor,
    }));
  }

  /** Policy lookup for UGE — official policy units. */
  async getPolicy(name: string): Promise<KnowledgeUnitRecord | null> {
    const rx = new RegExp('^' + this.escape(name) + '$', 'i');
    const row = await this.model.findOne({ lifecycle: 'official', kind: 'policy', title: rx }).lean();
    return row ? this.leanToRecord(row) : null;
  }

  private async setLifecycle(id: string, to: Lifecycle): Promise<KnowledgeUnitRecord> {
    const doc = await this.get(id);
    if (!canTransition(doc.lifecycle, to)) throw new BadRequestException(`INVALID_LIFECYCLE: ${doc.lifecycle} → ${to}`);
    doc.lifecycle = to;
    doc.updatedAt = new Date();
    await doc.save();
    return this.toRecord(doc);
  }

  private async get(id: string): Promise<KnowledgeUnitDocument> {
    const doc = await this.model.findById(id);
    if (!doc) throw new NotFoundException('NOT_FOUND');
    return doc;
  }

  private escape(s: string): string {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  private toRecord(d: KnowledgeUnitDocument): KnowledgeUnitRecord {
    return {
      id: String(d._id),
      sourceClass: d.sourceClass,
      kind: d.kind,
      title: d.title,
      content: d.content,
      trustFloor: d.trustFloor,
      lifecycle: d.lifecycle,
      authoredBy: d.authoredBy,
      approvedBy: d.approvedBy,
      updatedAt: d.updatedAt.toISOString(),
    };
  }

  private leanToRecord(r: {
    _id: unknown; sourceClass: string; kind: string; title: string; content: string;
    trustFloor: number; lifecycle: string; authoredBy: string; approvedBy?: string; updatedAt?: Date;
  }): KnowledgeUnitRecord {
    return {
      id: String(r._id),
      sourceClass: r.sourceClass as KnowledgeUnitRecord['sourceClass'],
      kind: r.kind as KnowledgeUnitRecord['kind'],
      title: r.title, content: r.content, trustFloor: r.trustFloor,
      lifecycle: r.lifecycle as Lifecycle, authoredBy: r.authoredBy, approvedBy: r.approvedBy,
      updatedAt: (r.updatedAt ?? new Date()).toISOString(),
    };
  }
}
