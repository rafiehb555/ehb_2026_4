import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

export interface EhbVerifyResponse {
  valid: true;
  user: { ehb_user_id: string; email: string; full_name: string };
}

/**
 * EhbClientService - verifies EHB SSO tokens against EHB Main (port 5000) so
 * franchise-owner login is anchored to the same identity record (pss_db.users)
 * used by every other EHB platform. Mirrors the jps-api EhbClientService.
 */
@Injectable()
export class EhbClientService {
  private readonly logger = new Logger(EhbClientService.name);
  private readonly ehbApiUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly config: ConfigService,
  ) {
    this.ehbApiUrl = this.config.getOrThrow<string>('EHB_API_URL');
  }

  async verifyToken(ehbToken: string): Promise<EhbVerifyResponse['user']> {
    try {
      const res = await firstValueFrom(
        this.httpService.get<EhbVerifyResponse>(
          `${this.ehbApiUrl}/auth/verify-token`,
          { headers: { Authorization: `Bearer ${ehbToken}` } },
        ),
      );
      return res.data.user;
    } catch (err: unknown) {
      this.logger.error(`EHB token verification failed: ${String(err)}`);
      throw new UnauthorizedException('Invalid or expired EHB token');
    }
  }

  async linkPlatform(ehbToken: string): Promise<void> {
    try {
      await firstValueFrom(
        this.httpService.post(
          `${this.ehbApiUrl}/auth/link-platform`,
          { platform_id: 'franchises' },
          { headers: { Authorization: `Bearer ${ehbToken}` } },
        ),
      );
    } catch (err: unknown) {
      this.logger.warn(`EHB link-platform failed (non-fatal): ${String(err)}`);
    }
  }
}
