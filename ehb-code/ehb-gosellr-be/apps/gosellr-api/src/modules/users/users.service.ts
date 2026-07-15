import { Injectable, ConflictException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { UserDocument, UserRole } from './user.schema';
import { hashPassword } from '../../../../../libs/gosellr-utils/src';

export interface CreateUserDto {
  email: string;
  password: string;
  full_name: string;
  role: UserRole;
  phone?: string;
}

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.prisma.user.findFirst({ where: { email: email.toLowerCase().trim() } });
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async findByEhbUserId(ehbUserId: string): Promise<UserDocument | null> {
    return this.prisma.user.findFirst({ where: { ehb_user_id: ehbUserId } });
  }

  /**
   * Batch fetch by id. Used by the Assign Rider modal to attach owner
   * info to rows already filtered down by jps_profile_id.
   */
  async findManyByIds(ids: string[]): Promise<UserDocument[]> {
    if (!ids?.length) return [];
    return this.prisma.user.findMany({ where: { id: { in: ids } } });
  }

  /**
   * Batch fetch by email. Used by the Assign Rider modal to resolve a list
   * of JPS profile owner emails to local gosellr User records in one query.
   */
  async findManyByEmails(emails: string[]): Promise<UserDocument[]> {
    if (!emails?.length) return [];
    const normalized = emails.map((e) => e.toLowerCase().trim());
    return this.prisma.user.findMany({ where: { email: { in: normalized } } });
  }

  async createFromEhb(dto: {
    ehb_user_id: string;
    email: string;
    full_name: string;
    role: UserRole;
  }): Promise<UserDocument> {
    const byEhbId = await this.findByEhbUserId(dto.ehb_user_id);
    if (byEhbId) return byEhbId;

    const byEmail = await this.findByEmail(dto.email);
    if (byEmail) {
      return this.prisma.user.update({
        where: { id: byEmail.id },
        data: { ehb_user_id: dto.ehb_user_id },
      });
    }

    try {
      return await this.prisma.user.create({
        data: {
          email: dto.email.toLowerCase().trim(),
          password: '',
          full_name: dto.full_name,
          role: dto.role,
          ehb_user_id: dto.ehb_user_id,
          is_email_verified: true,
        },
      });
    } catch (err: unknown) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2002'
      ) {
        const recovered =
          (await this.findByEhbUserId(dto.ehb_user_id)) ??
          (await this.findByEmail(dto.email));
        if (recovered) return recovered;
      }
      throw err;
    }
  }

  async incrementTokenVersion(userId: string): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: { token_version: { increment: 1 } },
    });
  }

  async createUser(dto: CreateUserDto): Promise<UserDocument> {
    const existing = await this.findByEmail(dto.email);
    if (existing) throw new ConflictException('Email already registered');
    const hashed = await hashPassword(dto.password);
    return this.prisma.user.create({
      data: {
        email: dto.email.toLowerCase().trim(),
        password: hashed,
        full_name: dto.full_name,
        role: dto.role,
        phone: dto.phone ?? null,
        is_email_verified: false,
      },
    });
  }

  async updatePassword(userId: string, newHashedPassword: string): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: { password: newHashedPassword },
    });
  }

  async updateRole(userId: string, role: UserRole): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: { role },
    });
  }

  async saveOtp(userId: string, otpCode: string, expiresAt: Date): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        otp_code: otpCode,
        otp_expires_at: expiresAt,
      },
    });
  }

  async markEmailVerified(userId: string): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        otp_code: null,
        otp_expires_at: null,
        is_email_verified: true,
      },
    });
  }

  toPublic(user: UserDocument) {
    return {
      id: user.id,
      email: user.email,
      full_name: user.full_name,
      role: user.role,
      phone: user.phone ?? null,
      is_email_verified: user.is_email_verified,
      has_password: !!user.password,
    };
  }
}
