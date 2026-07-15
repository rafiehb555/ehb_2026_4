import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { User } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';

export interface CreateUserDto {
  email: string;
  password: string;
  full_name: string;
  phone?: string;
}

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });
  }

  async findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async createUser(dto: CreateUserDto): Promise<User> {
    const existing = await this.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('Email already registered');
    }
    const hashed = await bcrypt.hash(dto.password, 10);
    return this.prisma.user.create({
      data: {
        email: dto.email.toLowerCase().trim(),
        password: hashed,
        full_name: dto.full_name,
        phone: dto.phone ?? null,
      },
    });
  }

  /**
   * Increment token_version to invalidate all currently-issued JWTs for this user.
   * Called on logout — any token with an old version is rejected by JwtStrategy.
   */
  async incrementTokenVersion(userId: string): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: { token_version: { increment: 1 } },
    });
  }

  async addRegisteredPlatform(userId: string, platformId: string): Promise<User> {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    // Deduplicate — equivalent to MongoDB $addToSet
    if (user.registered_platforms.includes(platformId)) return user;

    return this.prisma.user.update({
      where: { id: userId },
      data: { registered_platforms: [...user.registered_platforms, platformId] },
    });
  }

  /**
   * Search EHB users for the backoffice "Assign Franchise" picker.
   * Case-insensitive matches against email + full_name. Capped at 20 rows.
   */
  async search(query: string, limit = 20): Promise<User[]> {
    const q = (query ?? '').trim();
    if (!q) return [];
    return this.prisma.user.findMany({
      where: {
        is_active: true,
        OR: [
          { email: { contains: q, mode: 'insensitive' } },
          { full_name: { contains: q, mode: 'insensitive' } },
        ],
      },
      take: limit,
    });
  }

  /** Safe public profile — never expose password */
  toPublic(user: User) {
    return {
      ehb_user_id: user.id,
      email: user.email,
      full_name: user.full_name,
      phone: user.phone,
      avatar_url: user.avatar_url,
      is_active: user.is_active,
      is_verified: user.is_verified,
      registered_platforms: user.registered_platforms,
    };
  }
}
