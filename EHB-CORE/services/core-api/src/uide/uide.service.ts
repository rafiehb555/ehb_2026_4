import { Injectable, NotFoundException } from '@nestjs/common';
import {
  Identity,
  MintIdentityInput,
  MintIdentityOutput,
  RelationshipEdge,
  RelationshipKind,
  IdentityStatus,
  isEntityTypeCode,
} from '@ehb/contracts';
import { PrismaService } from '../prisma/prisma.service';
import { EventBus } from '../events/event-bus';
import { uuidv7, formatSerial } from '../common/id.util';

/**
 * UIDE — Universal Identity Engine (F1).
 * Mints one immutable UUID + display serial per entity, owns the relationship graph.
 * Vol 5 §2.1 contracts. Serial is immutable; only status changes.
 * Publishes identity.* facts on the Event Bus (F4).
 */
@Injectable()
export class UideService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bus: EventBus,
  ) {}

  /** POST /identity — mint identity (UUIDv7 + atomic per-(type,region) serial). */
  async mint(input: MintIdentityInput): Promise<MintIdentityOutput> {
    const type = input.type;
    if (!isEntityTypeCode(type)) {
      throw new Error(`INVALID_ENTITY_TYPE: ${type}`);
    }
    const region = input.region.toUpperCase();

    // Atomic counter + insert in one transaction so serials never collide.
    return this.prisma.$transaction(async (tx) => {
      const counter = await tx.serialCounter.upsert({
        where: { type_region: { type, region } },
        create: { type, region, seq: 1 },
        update: { seq: { increment: 1 } },
      });

      const id = uuidv7();
      const serial = formatSerial(type, region, counter.seq);

      await tx.identity.create({
        data: { id, serial, type, region, status: 'active' },
      });

      return { id, serial };
    }).then(async (res) => {
      // Publish the fact (Vol 5 §3). Subscriber failures never break mint.
      await this.bus.publish('identity.created', { id: res.id, type }, { serial: res.serial });
      return res;
    });
  }

  /** GET /identity/:id — resolve. */
  async resolve(id: string): Promise<Identity> {
    const row = await this.prisma.identity.findUnique({ where: { id } });
    if (!row) throw new NotFoundException('NOT_FOUND');
    return this.toIdentity(row);
  }

  /** POST /identity/:id/link — add a relationship edge. */
  async link(
    fromId: string,
    toId: string,
    kind: RelationshipKind,
    scopeId?: string,
  ): Promise<{ edgeId: string }> {
    await this.assertExists(fromId);
    await this.assertExists(toId);
    const id = uuidv7();
    await this.prisma.relationship.create({
      data: { id, fromId, toId, kind, scopeId, active: true },
    });
    return { edgeId: id };
  }

  /** PATCH /identity/:id/status — status change (UUID/serial stay fixed). Gated by UGE in F3. */
  async setStatus(id: string, status: IdentityStatus): Promise<Identity> {
    await this.assertExists(id);
    const row = await this.prisma.identity.update({ where: { id }, data: { status } });
    await this.bus.publish('identity.statusChanged', { id, type: row.type }, { status });
    return this.toIdentity(row);
  }

  /** GET /identity/:id/graph — edges from this identity (optionally by kind). */
  async graph(id: string, kind?: RelationshipKind): Promise<RelationshipEdge[]> {
    await this.assertExists(id);
    const rows = await this.prisma.relationship.findMany({
      where: { fromId: id, active: true, ...(kind ? { kind } : {}) },
    });
    return rows.map((r) => ({
      id: r.id,
      fromId: r.fromId,
      toId: r.toId,
      kind: r.kind as RelationshipKind,
      scopeId: r.scopeId ?? undefined,
      active: r.active,
      createdAt: r.createdAt.toISOString(),
    }));
  }

  private async assertExists(id: string): Promise<void> {
    const count = await this.prisma.identity.count({ where: { id } });
    if (count === 0) throw new NotFoundException(`NOT_FOUND: ${id}`);
  }

  private toIdentity(row: {
    id: string;
    serial: string;
    type: string;
    region: string;
    status: string;
    pssLevel: number | null;
    kyb: boolean | null;
    verifiedAt: Date | null;
    createdAt: Date;
  }): Identity {
    return {
      id: row.id,
      serial: row.serial,
      type: row.type as Identity['type'],
      region: row.region,
      status: row.status as IdentityStatus,
      verification:
        row.pssLevel != null || row.kyb != null || row.verifiedAt != null
          ? {
              pssLevel: row.pssLevel ?? undefined,
              kyb: row.kyb ?? undefined,
              verifiedAt: row.verifiedAt?.toISOString(),
            }
          : undefined,
      createdAt: row.createdAt.toISOString(),
    };
  }
}
