import { Injectable, NotFoundException } from '@nestjs/common';
import { Workspace, CreateWorkspaceInput, WorkspaceType } from '@ehb/contracts';
import { PrismaService } from '../prisma/prisma.service';
import { UideService } from '../uide/uide.service';

/**
 * Multi-tenant / workspace manager (Vol 1 §5.3, Vol 3 §3.3).
 * A workspace IS a UIDE entity (type WSP): we mint identity first, then store the
 * tenant row. Membership lives in the UIDE graph as a `member_of` edge (scoped to
 * the workspace) so isolation and multi-employment reuse one source of truth.
 */
@Injectable()
export class WorkspaceService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uide: UideService,
  ) {}

  async create(input: CreateWorkspaceInput): Promise<Workspace> {
    const region = input.region.toUpperCase();
    const type: WorkspaceType = input.type ?? 'company';
    const { id, serial } = await this.uide.mint({ type: 'WSP', region });

    const row = await this.prisma.workspace.create({
      data: {
        id,
        serial,
        orgId: input.orgId,
        region,
        type,
        parentId: input.parentId,
        status: 'active',
      },
    });
    return this.toWorkspace(row);
  }

  async resolve(id: string): Promise<Workspace> {
    const row = await this.prisma.workspace.findUnique({ where: { id } });
    if (!row) throw new NotFoundException('NOT_FOUND');
    return this.toWorkspace(row);
  }

  /** Add a principal to a workspace (member_of edge, scoped to the workspace). */
  async addMember(workspaceId: string, principalId: string): Promise<void> {
    await this.resolve(workspaceId);
    await this.uide.link(principalId, workspaceId, 'member_of', workspaceId);
  }

  /** Isolation check: is this principal a member of this workspace? */
  async isMember(workspaceId: string, principalId: string): Promise<boolean> {
    const count = await this.prisma.relationship.count({
      where: {
        fromId: principalId,
        toId: workspaceId,
        kind: 'member_of',
        active: true,
      },
    });
    return count > 0;
  }

  private toWorkspace(row: {
    id: string;
    serial: string;
    orgId: string;
    region: string;
    type: string;
    parentId: string | null;
    status: string;
    createdAt: Date;
  }): Workspace {
    return {
      id: row.id,
      serial: row.serial,
      orgId: row.orgId,
      region: row.region,
      type: row.type as WorkspaceType,
      parentId: row.parentId ?? undefined,
      status: row.status as Workspace['status'],
      createdAt: row.createdAt.toISOString(),
    };
  }
}
