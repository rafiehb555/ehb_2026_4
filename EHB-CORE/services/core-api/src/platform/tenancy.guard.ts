import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { WORKSPACE_SCOPED } from './decorators';
import { getContext, EhbRequest } from './request-context';
import { WorkspaceService } from './workspace.service';

/**
 * Enforces multi-tenant isolation (Vol 1 §5.3, Vol 2 §14) on routes marked
 * @WorkspaceScoped(): a workspace must be selected AND the principal must be a
 * member of it. Blocks cross-workspace access.
 */
@Injectable()
export class TenancyGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly workspaces: WorkspaceService,
  ) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const scoped = this.reflector.getAllAndOverride<boolean>(WORKSPACE_SCOPED, [
      ctx.getHandler(),
      ctx.getClass(),
    ]);
    if (!scoped) return true;

    const { principalId, workspaceId } = getContext(
      ctx.switchToHttp().getRequest<EhbRequest>(),
    );
    if (!principalId) throw new ForbiddenException('AUTH_REQUIRED');
    if (!workspaceId) throw new ForbiddenException('WORKSPACE_REQUIRED');

    const member = await this.workspaces.isMember(workspaceId, principalId);
    if (!member) throw new ForbiddenException('WORKSPACE_SCOPE_VIOLATION');
    return true;
  }
}
