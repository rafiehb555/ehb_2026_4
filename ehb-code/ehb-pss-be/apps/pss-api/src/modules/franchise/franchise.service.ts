import { Injectable, Logger, BadRequestException, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { OnEvent } from '@nestjs/event-emitter';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { SqEngineService } from '../sq-engine/sq-engine.service';
import { AuditWriteEvent, SQ_ENGINE_EVENTS } from '../sq-engine/sq-engine.service';
import {
  FranchiseReviewRequestedEvent,
  SqDecisionEvent,
  RULE_ENGINE_EVENTS,
} from '../rule-engine/rule-engine.service';
import { PrismaService } from '../../prisma/prisma.service';
import { FranchiseDocument } from './franchise.schema';
import { FranchiseReviewDocument, FranchiseDecision } from './franchise-review.schema';

// ── Internal Event Contracts ─────────────────────────────────────────────────

export const FRANCHISE_EVENTS = {
  /** Emitted after franchise routes an entity to EDR (escalation) */
  EDR_REVIEW: 'edr.review_requested',
} as const;

// ── DTOs for controller/service boundary ────────────────────────────────────

export interface SubmitFranchiseDecisionInput {
  /** 'approve' | 'reject' | 'escalate' | 'changes_requested' */
  decision: FranchiseDecision;
  /** Required when decision=changes_requested. Message shown to the seller. */
  review_message?: string | null;
  /** Items the seller must fix (e.g. images, description). */
  requested_items?: string[];
  /** Required when decision=approve. Defaults to sq_level_calculated if omitted. */
  sq_level_assigned?: number | null;
  /** Required when decision=reject */
  rejection_reason?: string | null;
  /** Optional internal notes — not forwarded to platform webhook */
  reviewer_notes?: string | null;
  /** ID of the franchise staff member submitting this decision */
  reviewed_by: string;
}

/**
 * Franchise Service
 *
 * Responsibilities:
 *   1. Auto-create (upsert) Franchise records when franchise.review_requested arrives.
 *   2. Create FranchiseReview records linking the SqRequest to the franchise.
 *   3. Accept franchise staff decisions (approve / reject / escalate).
 *   4. Call SqEngineService to finalize the SqRequest and SqRecord.
 *   5. Emit sq.decision (approved/rejected) or edr.review_requested (escalate).
 *   6. Always emit audit.write BEFORE any state mutation.
 *
 * Event flow:
 *   franchise.review_requested  ← rule-engine
 *     → upsert Franchise (platform_id, area)
 *     → upsert FranchiseReview (sq_request_id)
 *     → sqEngineService.assignFranchise()
 *     → sqEngineService.forwardToReview('pending_franchise')
 *     → audit.write(franchise_assigned)
 *
 *   submitDecision(approve) →
 *     audit.write(franchise_decision_approve) →
 *     sqEngineService.finalizeApproval() →
 *     sq.decision(approved)
 *
 *   submitDecision(reject) →
 *     audit.write(franchise_decision_reject) →
 *     sqEngineService.finalizeRejection() →
 *     sq.decision(rejected)
 *
 *   submitDecision(escalate) →
 *     audit.write(franchise_escalate_edr) →
 *     sqEngineService.forwardToReview('pending_edr') →
 *     edr.review_requested
 */
@Injectable()
export class FranchiseService {
  private readonly logger = new Logger(FranchiseService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly sqEngineService: SqEngineService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  // ── Event Handler: franchise.review_requested ────────────────────────────

  /**
   * Triggered by rule-engine when it routes an entity to franchise review.
   *
   * Steps:
   *   1. Derive area from sq_request entity_data (load via sqEngineService.getRequestById).
   *   2. Upsert Franchise by (platform_id, area) — idempotent.
   *   3. Upsert FranchiseReview by sq_request_id — idempotent.
   *   4. Link sq_request → franchise via sqEngineService.assignFranchise().
   *   5. Update sq_request status to 'pending_franchise'.
   *   6. Emit audit.write.
   */
  @OnEvent(RULE_ENGINE_EVENTS.FRANCHISE_REVIEW, { async: true })
  async handleFranchiseReviewRequested(
    event: FranchiseReviewRequestedEvent,
  ): Promise<void> {
    const {
      sq_request_id,
      entity_id,
      entity_type,
      user_id,
      platform_id,
      sq_level_calculated,
      criteria_met,
      total_criteria,
    } = event;

    this.logger.log(
      `franchise.review_requested: sq_request=${sq_request_id} platform=${platform_id} entity=${entity_id}`,
    );

    try {
      // Step 1 — Load request to extract entity_data.area / city
      const sqRequest = await this.sqEngineService.getRequestById(sq_request_id);
      if (!sqRequest) {
        this.logger.error(
          `handleFranchiseReviewRequested: SqRequest ${sq_request_id} not found — skipping`,
        );
        return;
      }

      const entityData = (sqRequest.entity_data as Record<string, unknown>) ?? {};
      const area = this.extractArea(entityData);

      // Step 2 — Resolve the franchise.
      // If the platform passed a real franchise id (territory-routed sub-franchise),
      // use it directly — the franchise dashboard drives the review. Otherwise fall
      // back to a PSS-local franchise office keyed by area (legacy / PSS-admin).
      const passedFranchiseId =
        typeof entityData['franchise_id'] === 'string' && entityData['franchise_id']
          ? (entityData['franchise_id'] as string)
          : null;

      let franchise_id: string;
      if (passedFranchiseId) {
        franchise_id = passedFranchiseId;
        this.logger.log(
          `Franchise routed by territory: franchise_id=${franchise_id} platform=${platform_id}`,
        );
      } else {
        const franchise = await this.prisma.franchise.upsert({
          where: { platform_id_area: { platform_id, area } },
          create: {
            platform_id,
            area,
            franchise_name: null,
            contact_email: null,
            contact_phone: null,
            active: true,
            pending_review_count: 1,
            total_reviews_assigned: 1,
          },
          update: {
            pending_review_count: { increment: 1 },
            total_reviews_assigned: { increment: 1 },
          },
        });
        franchise_id = franchise.id;
        this.logger.log(
          `Franchise upserted (legacy area): franchise_id=${franchise_id} area=${area} platform=${platform_id}`,
        );
      }

      // Step 3 — Upsert FranchiseReview (idempotent by sq_request_id).
      // Existing record is left untouched (matches Mongoose $setOnInsert).
      await this.prisma.franchiseReview.upsert({
        where: { sq_request_id },
        create: {
          sq_request_id,
          franchise_id,
          entity_id,
          entity_type,
          platform_id,
          user_id,
          sq_level_calculated: sq_level_calculated ?? null,
          criteria_met,
          total_criteria,
          status: 'pending',
          decision: null,
          sq_level_assigned: null,
          rejection_reason: null,
          reviewer_notes: null,
          reviewed_by: null,
          decided_at: null,
        },
        update: {},
      });

      // Step 4 — Link sq_request → franchise_id
      await this.sqEngineService.assignFranchise(sq_request_id, franchise_id);

      // Step 5 — Set sq_request status → pending_franchise
      await this.sqEngineService.forwardToReview(sq_request_id, 'pending_franchise');

      // Step 6 — Emit audit.write
      this.emitAuditWrite({
        sq_request_id,
        entity_id,
        entity_type,
        user_id,
        platform_id,
        action: 'franchise_assigned',
        reason: `Entity assigned to franchise ${franchise_id} for area "${area}"`,
        performed_by: 'system',
        sq_level_before: null,
        sq_level_after: null,
        decided_by: 'franchise',
      });

      this.logger.log(
        `FranchiseReview created: sq_request=${sq_request_id} franchise=${franchise_id}`,
      );
    } catch (err) {
      this.logger.error(
        `handleFranchiseReviewRequested ERROR: sq_request=${sq_request_id} — ${(err as Error).message}`,
        (err as Error).stack,
      );
      // Do not rethrow — event handlers must not crash the emitter loop
    }
  }

  // ── Decision Methods ─────────────────────────────────────────────────────

  /**
   * Franchise staff submit their decision on a pending review.
   *
   * @param franchise_review_id - id of the FranchiseReview
   * @param input - Decision payload from franchise staff controller
   *
   * Decisions:
   *   approve   → finalizeApproval → sq.decision(approved)
   *   reject    → finalizeRejection → sq.decision(rejected)
   *   escalate  → forwardToReview('pending_edr') → edr.review_requested
   */
  async submitDecision(
    franchise_review_id: string,
    input: SubmitFranchiseDecisionInput,
  ): Promise<FranchiseReviewDocument> {
    const review = await this.prisma.franchiseReview.findUnique({
      where: { id: franchise_review_id },
    });

    if (!review) {
      throw new NotFoundException(
        `FranchiseReview with id="${franchise_review_id}" not found`,
      );
    }

    if (review.status !== 'pending') {
      throw new BadRequestException(
        `FranchiseReview "${franchise_review_id}" is already in status "${review.status}" — cannot re-decide`,
      );
    }

    const { decision, sq_level_assigned, rejection_reason, reviewer_notes, reviewed_by, review_message, requested_items } = input;

    // Validation
    if (decision === 'reject' && !rejection_reason) {
      throw new BadRequestException(
        'rejection_reason is required when decision=reject',
      );
    }
    if (decision === 'changes_requested' && !review_message) {
      throw new BadRequestException(
        'review_message is required when decision=changes_requested',
      );
    }

    const decidedAt = new Date();

    // Resolve SQ level for approve
    const resolvedSqLevel: number | null =
      decision === 'approve'
        ? (sq_level_assigned ?? review.sq_level_calculated ?? null)
        : null;

    if (decision === 'approve' && resolvedSqLevel === null) {
      throw new BadRequestException(
        `decision=approve requires sq_level_assigned or sq_level_calculated on the review. Neither is available for review="${franchise_review_id}"`,
      );
    }

    // ── Audit FIRST ────────────────────────────────────────────────────────
    this.emitAuditWrite({
      sq_request_id: review.sq_request_id,
      entity_id: review.entity_id,
      entity_type: review.entity_type,
      user_id: review.user_id,
      platform_id: review.platform_id,
      action: `franchise_decision_${decision}`,
      reason:
        decision === 'reject'
          ? (rejection_reason as string)
          : decision === 'escalate'
          ? 'Franchise escalated to EDR for oversight review'
          : decision === 'changes_requested'
          ? (review_message as string)
          : `Approved at SQ level ${resolvedSqLevel}`,
      performed_by: reviewed_by,
      sq_level_before: null,
      sq_level_after: decision === 'approve' ? resolvedSqLevel : null,
      decided_by: 'franchise',
    });

    // ── State Mutation ─────────────────────────────────────────────────────

    if (decision === 'approve') {
      await this.sqEngineService.finalizeApproval(
        review.sq_request_id,
        resolvedSqLevel as number,
        'franchise',
      );

      const decisionEvent: SqDecisionEvent = {
        sq_request_id: review.sq_request_id,
        entity_id: review.entity_id,
        entity_type: review.entity_type,
        user_id: review.user_id,
        platform_id: review.platform_id,
        decision: 'approved',
        sq_level: resolvedSqLevel,
        decided_by: 'franchise',
        decided_at: decidedAt,
        rejection_reason: null,
      };
      this.eventEmitter.emit(RULE_ENGINE_EVENTS.DECISION, decisionEvent);

    } else if (decision === 'reject') {
      await this.sqEngineService.finalizeRejection(
        review.sq_request_id,
        rejection_reason as string,
        'franchise',
      );

      const decisionEvent: SqDecisionEvent = {
        sq_request_id: review.sq_request_id,
        entity_id: review.entity_id,
        entity_type: review.entity_type,
        user_id: review.user_id,
        platform_id: review.platform_id,
        decision: 'rejected',
        sq_level: null,
        decided_by: 'franchise',
        decided_at: decidedAt,
        rejection_reason: rejection_reason as string,
      };
      this.eventEmitter.emit(RULE_ENGINE_EVENTS.DECISION, decisionEvent);

    } else if (decision === 'changes_requested') {
      // Franchise asked the seller to fix items & resubmit. No SqRecord — the
      // platform picks this up via getSqStatus and re-opens the resubmit flow.
      await this.sqEngineService.finalizeChangesRequested(
        review.sq_request_id,
        review_message ?? null,
        requested_items ?? [],
      );
    } else {
      // escalate → forward to EDR
      await this.sqEngineService.forwardToReview(
        review.sq_request_id,
        'pending_edr',
      );

      this.eventEmitter.emit(FRANCHISE_EVENTS.EDR_REVIEW, {
        sq_request_id: review.sq_request_id,
        entity_id: review.entity_id,
        entity_type: review.entity_type,
        user_id: review.user_id,
        platform_id: review.platform_id,
        sq_level_calculated: review.sq_level_calculated,
        criteria_met: review.criteria_met,
        total_criteria: review.total_criteria,
      });
    }

    // ── Update FranchiseReview record ──────────────────────────────────────
    const newStatus: 'decided' | 'escalated' =
      decision === 'escalate' ? 'escalated' : 'decided';

    const updatedReview = await this.prisma.franchiseReview.update({
      where: { id: franchise_review_id },
      data: {
        status: newStatus,
        decision,
        sq_level_assigned: resolvedSqLevel,
        rejection_reason: rejection_reason ?? null,
        reviewer_notes: reviewer_notes ?? review_message ?? null,
        reviewed_by,
        decided_at: decidedAt,
      },
    });

    // Decrement pending_review_count on the franchise (no-op if franchise is gone)
    await this.prisma.franchise.updateMany({
      where: { id: review.franchise_id },
      data: { pending_review_count: { decrement: 1 } },
    });

    this.logger.log(
      `Franchise decision: review=${franchise_review_id} sq_request=${review.sq_request_id} decision=${decision} by=${reviewed_by}`,
    );

    return updatedReview;
  }

  // ── Query Methods ────────────────────────────────────────────────────────

  /** Returns all franchises for a platform, sorted by area */
  async getFranchisesForPlatform(platform_id: string): Promise<FranchiseDocument[]> {
    return this.prisma.franchise.findMany({
      where: { platform_id },
      orderBy: { area: 'asc' },
    });
  }

  /** Returns all pending reviews assigned to a specific franchise */
  async getPendingReviews(franchise_id: string): Promise<FranchiseReviewDocument[]> {
    return this.prisma.franchiseReview.findMany({
      where: { franchise_id, status: 'pending' },
      orderBy: { created_at: 'asc' },
    });
  }

  /** Returns a single franchise review by id */
  async getReviewById(franchise_review_id: string): Promise<FranchiseReviewDocument | null> {
    return this.prisma.franchiseReview.findUnique({
      where: { id: franchise_review_id },
    });
  }

  /**
   * Review + the submission context (entity_data, score) so the franchise
   * dashboard can show CNIC / images / product details before deciding.
   */
  async getReviewWithContext(
    franchise_review_id: string,
  ): Promise<Record<string, unknown> | null> {
    const review = await this.prisma.franchiseReview.findUnique({
      where: { id: franchise_review_id },
    });
    if (!review) return null;
    const sqRequest = await this.sqEngineService.getRequestById(review.sq_request_id);
    return {
      ...review,
      entity_data: sqRequest?.entity_data ?? null,
      sq_score: sqRequest?.sq_score ?? null,
      sq_level_calculated:
        sqRequest?.sq_level_calculated ?? review.sq_level_calculated ?? null,
    };
  }

  /**
   * Returns the FranchiseReview linked to a given SqRequest.
   * Used by EdrService when building the full-detail view for EDR staff
   * (GET /edr/review/:sq_request_id shows franchise context if escalated).
   */
  async getReviewBySqRequestId(
    sq_request_id: string,
  ): Promise<FranchiseReviewDocument | null> {
    return this.prisma.franchiseReview.findFirst({
      where: { sq_request_id },
      orderBy: { created_at: 'desc' },  // Most recent if somehow multiple exist
    });
  }

  /** Update franchise contact info (name, email, phone) — admin operation */
  async updateFranchise(
    franchise_id: string,
    patch: {
      franchise_name?: string | null;
      contact_email?: string | null;
      contact_phone?: string | null;
      active?: boolean;
    },
  ): Promise<FranchiseDocument | null> {
    try {
      return await this.prisma.franchise.update({
        where: { id: franchise_id },
        data: patch,
      });
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2025'
      ) {
        return null;
      }
      throw err;
    }
  }

  // ── Private Helpers ──────────────────────────────────────────────────────

  /**
   * Extracts the geographic area from entity_data.
   * Priority: entity_data.area → entity_data.city → 'unknown'
   * Lowercased and trimmed for consistent compound index matching.
   */
  private extractArea(entityData: Record<string, unknown>): string {
    const raw =
      (entityData['area'] as string | undefined) ??
      (entityData['city'] as string | undefined) ??
      'unknown';
    return raw.toString().toLowerCase().trim();
  }

  /** Emits an audit.write event — audit module subscribes and persists it */
  private emitAuditWrite(payload: AuditWriteEvent): void {
    this.eventEmitter.emit(SQ_ENGINE_EVENTS.AUDIT_WRITE, payload);
  }
}
