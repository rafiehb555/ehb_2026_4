import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { ROLES_KEY } from './roles.decorator';
import { StaffDocument } from '../staff/staff.schema';
import type { StaffRole } from '@ehb-backoffice/types';

/** Gates routes by staff role. `viewer` is read-only; `admin` can assign. */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<StaffRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required || required.length === 0) return true;

    const req = context.switchToHttp().getRequest<Request>();
    const staff = req.user as StaffDocument | undefined;
    if (!staff || !required.includes(staff.role as StaffRole)) {
      throw new ForbiddenException('Your staff role cannot perform this action');
    }
    return true;
  }
}
