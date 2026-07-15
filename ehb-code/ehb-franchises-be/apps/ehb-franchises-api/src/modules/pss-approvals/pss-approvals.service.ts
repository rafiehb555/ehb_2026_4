import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import type { FranchiseJwtPayload } from '../auth/jwt.strategy';
import { PssClientService } from './pss-client.service';

export interface DecideInput {
  decision: 'approve' | 'reject' | 'changes_requested';
  sq_level_assigned?: number | null;
  rejection_reason?: string | null;
  review_message?: string | null;
  requested_items?: string[];
}

@Injectable()
export class PssApprovalsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pss: PssClientService,
  ) {}

  /** Sub-franchise ids the owner may see + whether they can act (sub = yes). */
  private async resolveScope(
    user: FranchiseJwtPayload,
  ): Promise<{ subIds: string[]; canDecide: boolean }> {
    if (user.role === 'sub') {
      return { subIds: [user.franchise_id], canDecide: true };
    }
    if (user.role === 'corporate') {
      const subs = await this.prisma.franchise.findMany({
        where: { parent_id: user.franchise_id, level: 'sub' },
        select: { id: true },
      });
      return { subIds: subs.map((s) => s.id), canDecide: false };
    }
    if (user.role === 'country') {
      // country owner sees every sub in its country (view-only).
      const cf = await this.prisma.franchise.findUnique({
        where: { id: user.franchise_id },
        select: { country_code: true },
      });
      const subs = cf?.country_code
        ? await this.prisma.franchise.findMany({
            where: { level: 'sub', country_code: cf.country_code },
            select: { id: true },
          })
        : [];
      return { subIds: subs.map((s) => s.id), canDecide: false };
    }
    // master -> corporates -> subs
    const corps = await this.prisma.franchise.findMany({
      where: { parent_id: user.franchise_id, level: 'corporate' },
      select: { id: true },
    });
    const subs = corps.length
      ? await this.prisma.franchise.findMany({
          where: { parent_id: { in: corps.map((c) => c.id) }, level: 'sub' },
          select: { id: true },
        })
      : [];
    return { subIds: subs.map((s) => s.id), canDecide: false };
  }

  async list(user: FranchiseJwtPayload): Promise<{
    role: string;
    can_decide: boolean;
    count: number;
    requests: unknown[];
  }> {
    const { subIds, canDecide } = await this.resolveScope(user);
    const groups = await Promise.all(subIds.map((id) => this.pss.getQueue(id)));
    const requests = groups.flat();
    return { role: user.role, can_decide: canDecide, count: requests.length, requests };
  }

  async detail(user: FranchiseJwtPayload, reviewId: string): Promise<unknown> {
    const { subIds } = await this.resolveScope(user);
    const review = await this.pss.getReview(reviewId);
    if (!review) throw new NotFoundException('PSS review not found');
    if (!subIds.includes(review.franchise_id)) {
      throw new ForbiddenException('This review is not under your franchise');
    }
    return review;
  }

  async decide(
    user: FranchiseJwtPayload,
    reviewId: string,
    input: DecideInput,
  ): Promise<unknown> {
    if (user.role !== 'sub') {
      throw new ForbiddenException('Only the sub-franchise owner can decide PSS requests');
    }
    const review = await this.pss.getReview(reviewId);
    if (!review || review.franchise_id !== user.franchise_id) {
      throw new ForbiddenException('This review is not under your franchise');
    }
    return this.pss.decide(reviewId, {
      decision: input.decision,
      sq_level_assigned: input.sq_level_assigned ?? null,
      rejection_reason: input.rejection_reason ?? null,
      review_message: input.review_message ?? null,
      requested_items: input.requested_items ?? [],
      reviewed_by: user.email ?? user.sub,
    });
  }
}
