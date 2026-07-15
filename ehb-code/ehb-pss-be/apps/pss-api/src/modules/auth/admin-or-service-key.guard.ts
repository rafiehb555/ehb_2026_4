import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { Request } from 'express';

/**
 * Allows a request if EITHER the PSS admin key OR the franchise service key matches.
 *   - x-ehb-admin-key  === EHB_ADMIN_KEY        (PSS admin dashboard)
 *   - x-service-key    === FRANCHISE_SERVICE_KEY (ehb-franchises backend)
 * Used on franchise review endpoints so both surfaces can drive the queue/decision.
 */
@Injectable()
export class AdminOrServiceKeyGuard implements CanActivate {
  private readonly logger = new Logger(AdminOrServiceKeyGuard.name);

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    const adminKey = req.headers['x-ehb-admin-key'] as string | undefined;
    const serviceKey = req.headers['x-service-key'] as string | undefined;
    const expectedAdmin = process.env['EHB_ADMIN_KEY'];
    const expectedService = process.env['FRANCHISE_SERVICE_KEY'];

    if (expectedAdmin && adminKey && adminKey === expectedAdmin) return true;
    if (expectedService && serviceKey && serviceKey === expectedService) return true;

    throw new UnauthorizedException('Invalid or missing admin/service key');
  }
}
