import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AssignmentHistoryDocument } from './assignment-history.schema';
import { FranchiseService } from '../franchise/franchise.service';
import { AuditService } from '../audit/audit.service';

export interface AssignInput {
  franchiseId: string;
  newOwnerId: string;
  performedBy: string;
  note?: string;
}

/**
 * AssignmentService — owns the (no-payment) assignment lifecycle.
 *
 *   Auto-Created / Available  --assign-->   Assigned (owner_id set)
 *   Assigned / Active         --reassign--> Assigned (owner_id changed)
 *   Assigned / Active         --revoke-->   Available (owner_id cleared)
 *
 * NOTE: payment is intentionally out of scope. The PAYMENT_HOOK marker below is
 * the single, clean extension point for a future purchase flow.
 */
@Injectable()
export class AssignmentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly franchiseService: FranchiseService,
    private readonly auditService: AuditService,
  ) {}

  async assign(input: AssignInput): Promise<{ success: true; franchise_id: string; status: string }> {
    const franchise = await this.franchiseService.findById(input.franchiseId);
    const previousOwner = franchise.owner_id;
    const isReassign = previousOwner !== null;

    if (previousOwner === input.newOwnerId) {
      throw new BadRequestException('Franchise is already assigned to this user');
    }

    // PAYMENT_HOOK: a future purchase/payment step would be verified here
    // before ownership transfers. Out of scope for the current phase.

    const updated = await this.prisma.franchise.update({
      where: { id: input.franchiseId },
      data: { owner_id: input.newOwnerId, status: 'Assigned' },
    });

    await this.prisma.assignmentHistory.create({
      data: {
        franchise_id: input.franchiseId,
        action: isReassign ? 'reassign' : 'assign',
        previous_owner_id: previousOwner,
        new_owner_id: input.newOwnerId,
        performed_by: input.performedBy,
        note: input.note ?? '',
      },
    });

    await this.auditService.write({
      action: isReassign ? 'franchise.reassigned' : 'franchise.assigned',
      franchise_id: input.franchiseId,
      actor: `backoffice:${input.performedBy}`,
      reason: isReassign
        ? `Reassigned from ${previousOwner} to ${input.newOwnerId}`
        : `Assigned to ${input.newOwnerId}`,
      metadata: { previous_owner_id: previousOwner, new_owner_id: input.newOwnerId },
    });

    return { success: true, franchise_id: input.franchiseId, status: updated.status };
  }

  async revoke(input: { franchiseId: string; performedBy: string; note?: string }) {
    const franchise = await this.franchiseService.findById(input.franchiseId);
    const previousOwner = franchise.owner_id;
    if (!previousOwner) throw new BadRequestException('Franchise has no owner to revoke');

    const updated = await this.prisma.franchise.update({
      where: { id: input.franchiseId },
      data: { owner_id: null, status: 'Available' },
    });

    await this.prisma.assignmentHistory.create({
      data: {
        franchise_id: input.franchiseId,
        action: 'revoke',
        previous_owner_id: previousOwner,
        new_owner_id: null,
        performed_by: input.performedBy,
        note: input.note ?? '',
      },
    });

    await this.auditService.write({
      action: 'franchise.revoked',
      franchise_id: input.franchiseId,
      actor: `backoffice:${input.performedBy}`,
      reason: `Revoked from ${previousOwner}`,
      metadata: { previous_owner_id: previousOwner },
    });

    return { success: true, franchise_id: input.franchiseId, status: updated.status };
  }

  async history(franchiseId: string): Promise<AssignmentHistoryDocument[]> {
    return this.prisma.assignmentHistory.findMany({
      where: { franchise_id: franchiseId },
      orderBy: { created_at: 'desc' },
    });
  }
}
