import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { ROLES_KEY } from './roles.decorator';
import type { FranchiseJwtPayload } from './jwt.strategy';
import type { FranchiseOwnerRole } from '@ehb-franchises/types';

/**
 * Gates dashboard routes by franchise-owner role. Use together with
 * JwtAuthGuard and the @Roles(...) decorator. A Sub owner can never reach a
 * Corporate/Master route, and vice versa.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<FranchiseOwnerRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required || required.length === 0) return true;

    const req = context.switchToHttp().getRequest<Request>();
    const user = req.user as FranchiseJwtPayload | undefined;
    if (!user || !required.includes(user.role)) {
      throw new ForbiddenException('Your franchise role cannot access this resource');
    }
    return true;
  }
}
