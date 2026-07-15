import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { FranchiseModule } from './modules/franchise/franchise.module';
import { StoreLinkModule } from './modules/store-link/store-link.module';
import { AssignmentModule } from './modules/assignment/assignment.module';
import { AuditModule } from './modules/audit/audit.module';
import { GeoEngineModule } from './modules/geo-engine/geo-engine.module';
import { AllocationEngineModule } from './modules/allocation-engine/allocation-engine.module';
import { HierarchyEngineModule } from './modules/hierarchy-engine/hierarchy-engine.module';
import { ComplianceLayerModule } from './modules/compliance-layer/compliance-layer.module';
import { GosellrIntakeModule } from './modules/gosellr-intake/gosellr-intake.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { CatalogModule } from './modules/catalog/catalog.module';
import { NamingModule } from './modules/naming/naming.module';
import { PurchaseRequestsModule } from './modules/purchase-requests/purchase-requests.module';
import { HealthModule } from './modules/health/health.module';
import { PssApprovalsModule } from './modules/pss-approvals/pss-approvals.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    // ── PostgreSQL: ehb_franchises_db (via Prisma) ────────────────────────────
    // PrismaModule is @Global — PrismaService is injectable everywhere.
    PrismaModule,
    // ── Domain data ──────────────────────────────────────────────────────────
    AuthModule,
    FranchiseModule,
    StoreLinkModule,
    AssignmentModule,
    AuditModule,
    // ── Auto-creation engines (Phase 2) ──────────────────────────────────────
    GeoEngineModule,
    AllocationEngineModule,
    HierarchyEngineModule,
    ComplianceLayerModule,
    // ── Inbound integration ──────────────────────────────────────────────────
    GosellrIntakeModule,
    DashboardModule,
    CatalogModule,
    NamingModule,
    PurchaseRequestsModule,
    HealthModule,
    PssApprovalsModule,
  ],
})
export class AppModule {}
