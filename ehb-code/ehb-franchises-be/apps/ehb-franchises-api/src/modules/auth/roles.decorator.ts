import { SetMetadata } from '@nestjs/common';
import type { FranchiseOwnerRole } from '@ehb-franchises/types';

export const ROLES_KEY = 'franchise_roles';

/** Restrict a route to one or more franchise-owner roles (sub/corporate/master). */
export const Roles = (...roles: FranchiseOwnerRole[]) => SetMetadata(ROLES_KEY, roles);
