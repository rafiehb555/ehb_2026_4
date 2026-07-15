import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { BackofficeAuditDocument } from './audit.schema';

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  async write(
    staffId: string,
    action: string,
    metadata: Record<string, unknown> = {},
  ): Promise<BackofficeAuditDocument> {
    return this.prisma.backofficeAudit.create({
      data: {
        staff_id: staffId,
        action,
        metadata: metadata as Prisma.InputJsonValue,
      },
    });
  }
}
