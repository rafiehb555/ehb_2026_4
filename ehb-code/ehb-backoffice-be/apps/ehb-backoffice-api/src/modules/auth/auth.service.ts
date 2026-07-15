import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { StaffService } from '../staff/staff.service';
import { StaffDocument } from '../staff/staff.schema';
import { comparePassword } from '@ehb-backoffice/utils';

/**
 * AuthService — standalone JWT auth for EHB staff (approved Phase 0).
 * Not connected to EHB SSO; the backoffice maintains its own staff accounts.
 */
@Injectable()
export class AuthService {
  constructor(
    private readonly staffService: StaffService,
    private readonly jwtService: JwtService,
  ) {}

  private signToken(staff: StaffDocument): string {
    return this.jwtService.sign({
      sub: staff.id,
      email: staff.email,
      role: staff.role,
      token_version: staff.token_version ?? 0,
    });
  }

  async login(email: string, password: string) {
    const staff = await this.staffService.findByEmail(email);
    if (!staff || !staff.is_active) throw new UnauthorizedException('Invalid credentials');

    const ok = await comparePassword(password, staff.password_hash);
    if (!ok) throw new UnauthorizedException('Invalid credentials');

    return {
      access_token: this.signToken(staff),
      staff: this.staffService.toPublic(staff),
    };
  }

  async getMe(staffId: string) {
    const staff = await this.staffService.findById(staffId);
    if (!staff) throw new UnauthorizedException('Staff not found');
    return this.staffService.toPublic(staff);
  }

  async logout(staffId: string) {
    await this.staffService.incrementTokenVersion(staffId);
    return { success: true, message: 'Logged out. All backoffice sessions revoked.' };
  }
}
