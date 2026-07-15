import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { StaffDocument } from './staff.schema';
import type { StaffRole } from '@ehb-backoffice/types';

@Injectable()
export class StaffService {
  constructor(private readonly prisma: PrismaService) {}

  findById(id: string): Promise<StaffDocument | null> {
    return this.prisma.staff.findUnique({ where: { id } });
  }

  findByEmail(email: string): Promise<StaffDocument | null> {
    return this.prisma.staff.findFirst({ where: { email: email.toLowerCase() } });
  }

  async create(input: {
    email: string;
    password_hash: string;
    full_name: string;
    role: StaffRole;
  }): Promise<StaffDocument> {
    return this.prisma.staff.create({ data: { ...input, email: input.email.toLowerCase() } });
  }

  async incrementTokenVersion(id: string): Promise<void> {
    await this.prisma.staff.update({
      where: { id },
      data: { token_version: { increment: 1 } },
    });
  }

  toPublic(staff: StaffDocument) {
    return {
      id: staff.id,
      email: staff.email,
      full_name: staff.full_name,
      role: staff.role,
      is_active: staff.is_active,
    };
  }
}
