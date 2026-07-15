import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import {
  PurchaseRequestDocument,
  PurchaseRequestStatus,
} from './purchase-request.schema';
import { FranchiseService } from '../franchise/franchise.service';
import { AuditService } from '../audit/audit.service';

export interface CreateRequestInput {
  franchise_id: string;
  full_name: string;
  email: string;
  phone?: string;
  message?: string;
}

export interface ApproveRequestInput {
  request_id: string;
  staff_id: string;
  note?: string;
}

export interface RejectRequestInput {
  request_id: string;
  staff_id: string;
  note?: string;
}

@Injectable()
export class PurchaseRequestsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly franchiseService: FranchiseService,
    private readonly auditService: AuditService,
  ) {}

  async create(input: CreateRequestInput): Promise<PurchaseRequestDocument> {
    const franchise = await this.franchiseService.findById(input.franchise_id);

    if (franchise.owner_id || franchise.owner_email) {
      throw new ConflictException('This franchise has already been assigned to an owner.');
    }

    // Block duplicate pending requests for the same (franchise, email) pair.
    const existing = await this.prisma.purchaseRequest.findFirst({
      where: {
        franchise_id: input.franchise_id,
        email: input.email.toLowerCase().trim(),
        status: 'pending',
      },
    });
    if (existing) {
      throw new ConflictException(
        'You already have a pending request for this franchise — please wait for admin review.',
      );
    }

    return this.prisma.purchaseRequest.create({
      data: {
        franchise_id: input.franchise_id,
        franchise_code: franchise.code,
        franchise_display_name: franchise.display_name ?? franchise.name,
        franchise_level: franchise.level,
        full_name: input.full_name.trim(),
        email: input.email.toLowerCase().trim(),
        phone: input.phone?.trim() || null,
        message: input.message?.trim() ?? '',
      },
    });
  }

  async list(filter: { status?: PurchaseRequestStatus } = {}): Promise<PurchaseRequestDocument[]> {
    const where: Prisma.PurchaseRequestWhereInput = {};
    if (filter.status) where.status = filter.status;
    return this.prisma.purchaseRequest.findMany({
      where,
      orderBy: { created_at: 'desc' },
    });
  }

  async findById(id: string): Promise<PurchaseRequestDocument> {
    const doc = await this.prisma.purchaseRequest.findUnique({ where: { id } });
    if (!doc) throw new NotFoundException(`Purchase request ${id} not found`);
    return doc;
  }

  /**
   * Approve a purchase request:
   *   1. Generate a temp password (cryptographically random, 12 chars).
   *   2. bcrypt-hash it onto the franchise (owner_email + owner_password_hash).
   *   3. Mark owner_must_change_password = true.
   *   4. Stamp the request with status=approved + temp_password (plaintext so
   *      the admin can copy it and forward it to the buyer manually).
   *   5. Audit row: `franchise.assigned` mirroring the EHB-SSO assign flow,
   *      with metadata.via = 'purchase_request'.
   */
  async approve(input: ApproveRequestInput): Promise<{
    request: PurchaseRequestDocument;
    temp_password: string;
  }> {
    const request = await this.findById(input.request_id);
    if (request.status !== 'pending') {
      throw new BadRequestException(`Request is already ${request.status}`);
    }

    const franchise = await this.franchiseService.findById(request.franchise_id);
    if (franchise.owner_id || franchise.owner_email) {
      // Race condition guard: someone else assigned this franchise between
      // request creation and approval.
      throw new ConflictException('Franchise was assigned to another owner in the meantime.');
    }

    const tempPassword = this.generateTempPassword();
    const passwordHash = await bcrypt.hash(tempPassword, 12);

    await this.prisma.franchise.update({
      where: { id: franchise.id },
      data: {
        owner_email: request.email,
        owner_name: request.full_name,
        owner_password_hash: passwordHash,
        owner_must_change_password: true,
        status: 'Assigned',
      },
    });

    const updatedRequest = await this.prisma.purchaseRequest.update({
      where: { id: request.id },
      data: {
        status: 'approved',
        reviewed_by: input.staff_id,
        reviewed_at: new Date(),
        review_note: input.note ?? '',
        temp_password: tempPassword,
      },
    });

    await this.auditService.write({
      action: 'franchise.assigned',
      franchise_id: request.franchise_id,
      actor: `backoffice:${input.staff_id}`,
      reason: `Approved purchase request from ${request.email} — temp password issued`,
      metadata: {
        via: 'purchase_request',
        request_id: request.id,
        buyer_email: request.email,
        buyer_name: request.full_name,
      },
    });

    return { request: updatedRequest, temp_password: tempPassword };
  }

  async reject(input: RejectRequestInput): Promise<PurchaseRequestDocument> {
    const request = await this.findById(input.request_id);
    if (request.status !== 'pending') {
      throw new BadRequestException(`Request is already ${request.status}`);
    }

    const updatedRequest = await this.prisma.purchaseRequest.update({
      where: { id: request.id },
      data: {
        status: 'rejected',
        reviewed_by: input.staff_id,
        reviewed_at: new Date(),
        review_note: input.note ?? '',
      },
    });

    await this.auditService.write({
      action: 'franchise.revoked',
      franchise_id: request.franchise_id,
      actor: `backoffice:${input.staff_id}`,
      reason: `Rejected purchase request from ${request.email}`,
      metadata: {
        via: 'purchase_request',
        request_id: request.id,
        buyer_email: request.email,
      },
    });

    return updatedRequest;
  }

  /**
   * Generate a random 12-char temp password using A-Z a-z 0-9 (no ambiguous
   * 0/O/l/1). Long enough that bcrypt is the bottleneck, short enough to
   * type/copy by hand when forwarding to the buyer.
   */
  private generateTempPassword(): string {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    const bytes = crypto.randomBytes(12);
    let out = '';
    for (let i = 0; i < 12; i++) {
      out += alphabet[bytes[i] % alphabet.length];
    }
    return out;
  }
}
