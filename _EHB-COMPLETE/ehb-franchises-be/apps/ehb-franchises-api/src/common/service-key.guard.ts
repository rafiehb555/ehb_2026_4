import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

/**
 * ServiceKeyGuard — guards endpoints called server-to-server by other EHB
 * platforms (GoSellr store-registration intake, ehb-backoffice franchise
 * list/assign). Mirrors the proven jps-client pattern in ehb-gosellr.
 *
 *   Header: x-service-key : <shared secret, = FRANCHISES_SERVICE_KEY in .env>
 *   Header: x-service-id  : <calling platform id, e.g. "gosellr"> (informational)
 *
 * Fails closed: if FRANCHISES_SERVICE_KEY is unset, ALL traffic is rejected.
 * Depends only on the global ConfigService, so it can be listed as a provider
 * in any module that declares a service-key-protected controller.
 */
@Injectable()
export class ServiceKeyGuard implements CanActivate {
  private readonly logger = new Logger(ServiceKeyGuard.name);

  constructor(private readonly config: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    const provided = req.header('x-service-key');
    const expected = this.config.get<string>('FRANCHISES_SERVICE_KEY');

    if (!expected) {
      this.logger.error('FRANCHISES_SERVICE_KEY not configured — rejecting service request');
      throw new UnauthorizedException('Service auth not configured');
    }
    if (!provided || provided !== expected) {
      const callerId = req.header('x-service-id') ?? 'unknown';
      this.logger.warn(`ServiceKeyGuard rejected request from "${callerId}" at ${req.path}`);
      throw new UnauthorizedException('Invalid service key');
    }
    return true;
  }
}
