import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UgeService } from './uge.service';
import { UgeController } from './uge.controller';
import { PERMISSION_PORT } from '../platform/permission.port';

/**
 * F3 — UGE module. Binds PERMISSION_PORT to UgeService, replacing the F2
 * permissive stub with real RBAC + human-gate enforcement (no caller change).
 */
@Module({
  controllers: [UgeController],
  providers: [
    PrismaService,
    UgeService,
    { provide: PERMISSION_PORT, useExisting: UgeService },
  ],
  exports: [UgeService, PERMISSION_PORT],
})
export class UgeModule {}
