import {
  SetMetadata,
  createParamDecorator,
  ExecutionContext,
} from '@nestjs/common';
import { getContext, EhbRequest } from './request-context';

/** Mark a route/controller as workspace-scoped → TenancyGuard enforces membership. */
export const WORKSPACE_SCOPED = 'ehb:workspace_scoped';
export const WorkspaceScoped = (): MethodDecorator & ClassDecorator =>
  SetMetadata(WORKSPACE_SCOPED, true);

/** Inject the acting principal id. */
export const Principal = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): string | undefined =>
    getContext(ctx.switchToHttp().getRequest<EhbRequest>()).principalId,
);

/** Inject the active workspace id. */
export const WorkspaceId = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): string | undefined =>
    getContext(ctx.switchToHttp().getRequest<EhbRequest>()).workspaceId,
);
