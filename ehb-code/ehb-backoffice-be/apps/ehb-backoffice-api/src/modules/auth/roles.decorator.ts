import { SetMetadata } from '@nestjs/common';
import type { StaffRole } from '@ehb-backoffice/types';

export const ROLES_KEY = 'staff_roles';

/** Restrict a route to specific staff roles (e.g. @Roles('admin')). */
export const Roles = (...roles: StaffRole[]) => SetMetadata(ROLES_KEY, roles);
