import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';
import { EhbClientService } from './ehb-client.service';
import type { FranchiseJwtPayload } from './jwt.strategy';

/**
 * AuthService — issues franchise-owner JWTs via TWO paths:
 *
 *   A) EHB SSO callback (existing): admin assigns a franchise to an EHB
 *      user; user signs in via EHB Main; we match owner_id <-> ehb_user_id.
 *
 *   B) Password login (purchase flow): backoffice admin approves a buy
 *      request; we mint a temp password + bcrypt hash onto the franchise;
 *      buyer signs in at /login with email + temp password and is forced to
 *      change it on first use.
 *
 * Both paths sign the same FranchiseJwtPayload shape so every downstream
 * dashboard route (RolesGuard, dashboard endpoints) keeps working.
 */
@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly jwtService: JwtService,
    private readonly ehbClient: EhbClientService,
    private readonly prisma: PrismaService,
  ) {}

  signOwnerToken(payload: FranchiseJwtPayload): string {
    return this.jwtService.sign(payload);
  }

  getMe(payload: FranchiseJwtPayload): FranchiseJwtPayload {
    return payload;
  }

  // ── Path A: EHB SSO callback ───────────────────────────────────────────────

  async ehbCallback(ehbToken: string): Promise<{
    access_token: string;
    user: { ehb_user_id: string; email: string; full_name: string };
    role: FranchiseJwtPayload['role'];
    franchise_id: string;
    must_change_password: false;
  }> {
    const ehbUser = await this.ehbClient.verifyToken(ehbToken);

    const franchise = await this.prisma.franchise.findFirst({
      where: { owner_id: ehbUser.ehb_user_id, status: { in: ['Assigned', 'Active'] } },
    });

    if (!franchise) {
      throw new NotFoundException(
        'No franchise is assigned to this EHB account yet. Ask your EHB backoffice admin to assign one.',
      );
    }

    if (franchise.status === 'Assigned') {
      await this.prisma.franchise.update({
        where: { id: franchise.id },
        data: { status: 'Active' },
      });
      this.logger.log(
        `Franchise ${franchise.id} activated on first login by ${ehbUser.email}`,
      );
    }

    void this.ehbClient.linkPlatform(ehbToken);

    const franchiseId = franchise.id;
    return {
      access_token: this.signOwnerToken({
        sub: ehbUser.ehb_user_id,
        email: ehbUser.email,
        role: franchise.level as FranchiseJwtPayload['role'],
        franchise_id: franchiseId,
      }),
      user: ehbUser,
      role: franchise.level as FranchiseJwtPayload['role'],
      franchise_id: franchiseId,
      must_change_password: false,
    };
  }

  // ── Path B: Password login (purchase flow) ─────────────────────────────────

  async login(
    email: string,
    password: string,
  ): Promise<{
    access_token: string;
    user: { email: string; full_name: null };
    role: FranchiseJwtPayload['role'];
    franchise_id: string;
    must_change_password: boolean;
  }> {
    const normalisedEmail = email.toLowerCase().trim();

    const franchise = await this.prisma.franchise.findFirst({
      where: { owner_email: normalisedEmail },
    });

    if (!franchise || !franchise.owner_password_hash) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const ok = await bcrypt.compare(password, franchise.owner_password_hash);
    if (!ok) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    if (franchise.status === 'Assigned') {
      await this.prisma.franchise.update({
        where: { id: franchise.id },
        data: { status: 'Active' },
      });
      this.logger.log(
        `Franchise ${franchise.id} activated on first password login by ${normalisedEmail}`,
      );
    }

    const franchiseId = franchise.id;
    return {
      access_token: this.signOwnerToken({
        sub: `email:${normalisedEmail}`,
        email: normalisedEmail,
        role: franchise.level as FranchiseJwtPayload['role'],
        franchise_id: franchiseId,
      }),
      user: { email: normalisedEmail, full_name: null },
      role: franchise.level as FranchiseJwtPayload['role'],
      franchise_id: franchiseId,
      must_change_password: franchise.owner_must_change_password === true,
    };
  }

  /**
   * Change the password for the authenticated franchise owner. Verifies
   * the current password, then bcrypts the new one and clears the
   * must_change_password flag.
   */
  async changePassword(
    franchiseId: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<{ success: true }> {
    if (newPassword.length < 8) {
      throw new BadRequestException('New password must be at least 8 characters.');
    }
    const franchise = await this.prisma.franchise.findUnique({ where: { id: franchiseId } });
    if (!franchise || !franchise.owner_password_hash) {
      throw new UnauthorizedException('No password-based credentials on this franchise.');
    }
    const ok = await bcrypt.compare(currentPassword, franchise.owner_password_hash);
    if (!ok) {
      throw new UnauthorizedException('Current password is incorrect.');
    }
    await this.prisma.franchise.update({
      where: { id: franchiseId },
      data: {
        owner_password_hash: await bcrypt.hash(newPassword, 12),
        owner_must_change_password: false,
      },
    });

    // Wipe the plaintext temp_password on the originating purchase request so
    // the backoffice "Temp password" panel collapses to "Buyer has rotated".
    // Safe to ignore failures here — the auth state is already updated and
    // the request row simply keeps the old (now invalid) password visible.
    try {
      await this.prisma.purchaseRequest.updateMany({
        where: { franchise_id: franchiseId, temp_password: { not: null } },
        data: { temp_password: null },
      });
    } catch (err) {
      this.logger.warn(
        `Failed to clear temp_password on purchase requests for franchise ${franchiseId}: ${(err as Error).message}`,
      );
    }

    this.logger.log(`Franchise ${franchiseId} password rotated by owner.`);
    return { success: true };
  }
}
