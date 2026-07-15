import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { Request } from 'express';
import axios from 'axios';

/**
 * Carries the validated end-user identity (from ehb-main SSO) on the request.
 */
declare module 'express' {
  interface Request {
    ehbUser?: { user_id: string };
  }
}

interface EhbVerifyResponse {
  valid?: boolean;
  user?: { ehb_user_id?: string; email?: string; full_name?: string };
}

/**
 * EHB User Guard — validates the end-user's `ehb_token` (Authorization: Bearer ...)
 * against ehb-main's `GET ${EHB_API_URL}/auth/verify-token` (same contract JPS uses).
 *
 * Applied to the verification CAPTURE endpoints (start/submit/me), which act on the
 * real end-user — not service-to-service. On success, attaches req.ehbUser.user_id.
 * Fails closed.
 */
@Injectable()
export class EhbUserGuard implements CanActivate {
  private readonly logger = new Logger(EhbUserGuard.name);

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const header = req.headers['authorization'];
    const token =
      header && header.startsWith('Bearer ') ? header.slice(7).trim() : undefined;

    if (!token) {
      throw new UnauthorizedException('Missing EHB token (Authorization: Bearer ...)');
    }

    const baseUrl = process.env['EHB_API_URL'];
    if (!baseUrl) {
      this.logger.error('EHB_API_URL is not set — EhbUserGuard denies all requests.');
      throw new UnauthorizedException('Server configuration error — EHB_API_URL not set');
    }

    try {
      const res = await axios.get<EhbVerifyResponse>(
        `${baseUrl}/auth/verify-token`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      const userId = res.data?.user?.ehb_user_id;
      if (!res.data?.valid || !userId) throw new Error('token invalid or user missing');
      req.ehbUser = { user_id: userId };
      return true;
    } catch (err: unknown) {
      this.logger.warn(`EHB token verification failed: ${String(err)}`);
      throw new UnauthorizedException('Invalid or expired EHB token');
    }
  }
}
