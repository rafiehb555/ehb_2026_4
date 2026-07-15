import { Injectable, NestMiddleware } from '@nestjs/common';
import { Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';
import { EhbRequest } from './request-context';

/**
 * Gateway step 1 + 3 (Vol 5 §5): establish the request context.
 *  - principalId from the auth layer. F2 reads a header placeholder
 *    (`X-EHB-Principal`); real JWT/session auth is wired later.
 *  - workspaceId from `X-EHB-Workspace` (tenancy stamp).
 *  - traceId for correlation/audit.
 * This middleware only POPULATES context; enforcement is TenancyGuard + PermissionPort.
 */
@Injectable()
export class ContextMiddleware implements NestMiddleware {
  use(req: EhbRequest, _res: Response, next: NextFunction): void {
    const principalId = header(req, 'x-ehb-principal');
    const workspaceId = header(req, 'x-ehb-workspace');
    const traceId = header(req, 'x-ehb-trace') ?? randomUUID();
    req.ehb = { principalId, workspaceId, traceId };
    next();
  }
}

function header(req: EhbRequest, name: string): string | undefined {
  const v = req.headers[name];
  if (Array.isArray(v)) return v[0];
  return v ?? undefined;
}
