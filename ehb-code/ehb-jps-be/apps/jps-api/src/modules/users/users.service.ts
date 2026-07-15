import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { UserDocument } from './user.schema';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<UserDocument | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async findByEhbId(ehb_user_id: string): Promise<UserDocument | null> {
    return this.prisma.user.findFirst({ where: { ehb_user_id } });
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.prisma.user.findFirst({ where: { email: email.toLowerCase() } });
  }

  /**
   * Batch fetch — used by service-to-service roster lookups (e.g. the
   * Assign Rider modal in GoSellr) to attach owner emails to profiles.
   */
  async findManyByIds(ids: string[]): Promise<UserDocument[]> {
    if (!ids?.length) return [];
    return this.prisma.user.findMany({ where: { id: { in: ids } } });
  }

  /**
   * Find-or-create a JPS user from EHB identity.
   * Called on every EHB SSO callback.
   */
  async findOrCreateFromEhb(data: {
    ehb_user_id: string;
    email: string;
    full_name: string;
  }): Promise<UserDocument> {
    const existing = await this.prisma.user.findFirst({
      where: { ehb_user_id: data.ehb_user_id },
    });
    if (existing) {
      // Sync name/email in case they changed on EHB
      return this.prisma.user.update({
        where: { id: existing.id },
        data: { email: data.email, full_name: data.full_name },
      });
    }
    return this.prisma.user.create({ data });
  }

  async incrementTokenVersion(userId: string): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: { token_version: { increment: 1 } },
    });
  }

  toPublic(user: UserDocument) {
    return {
      id: user.id,
      ehb_user_id: user.ehb_user_id,
      email: user.email,
      full_name: user.full_name,
      is_active: user.is_active,
    };
  }
}
