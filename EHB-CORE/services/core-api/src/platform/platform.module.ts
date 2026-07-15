import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UideModule } from '../uide/uide.module';
import { UgeModule } from '../uge/uge.module';
import { WorkspaceService } from './workspace.service';
import { WorkspaceController } from './workspace.controller';
import { TenancyGuard } from './tenancy.guard';

/**
 * Platform plane (Vol 1 Plane 2): multi-tenant/workspace + gateway concerns.
 * PERMISSION_PORT is now owned by UGE (F3) — imported here so gateway/guards can
 * consume real RBAC. The F2 permissive stub is retired.
 */
@Module({
  imports: [UideModule, UgeModule],
  controllers: [WorkspaceController],
  providers: [PrismaService, WorkspaceService, TenancyGuard],
  exports: [WorkspaceService, TenancyGuard],
})
export class PlatformModule {}
