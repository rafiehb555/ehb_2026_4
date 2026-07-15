import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditLogDocument } from './audit.schema';
import type { AuditAction } from '@ehb-franchises/types';

export interface WriteAuditInput {
  action: AuditAction;
  actor: string;
  reason: string;
  franchise_id?: string | null;
  metadata?: Record<string, unknown>;
}

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  /** Append an immutable audit entry. Called by every engine + the assignment flow. */
  async write(input: WriteAuditInput): Promise<AuditLogDocument> {
    return this.prisma.auditLog.create({
      data: {
        action: input.action,
        actor: input.actor,
        reason: input.reason,
        franchise_id: input.franchise_id ?? null,
        metadata: (input.metadata ?? {}) as Prisma.InputJsonValue,
      },
    });
  }

  async findByFranchise(franchiseId: string): Promise<AuditLogDocument[]> {
    return this.prisma.auditLog.findMany({
      where: { franchise_id: franchiseId },
      orderBy: { created_at: 'desc' },
    });
  }
}
