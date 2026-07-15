import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { StaffModule } from './modules/staff/staff.module';
import { FranchisesClientModule } from './modules/franchises-client/franchises-client.module';
import { FranchiseManagementModule } from './modules/franchise-management/franchise-management.module';
import { PurchaseRequestsModule } from './modules/purchase-requests/purchase-requests.module';
import { AuditModule } from './modules/audit/audit.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    PrismaModule,
    AuthModule,
    StaffModule,
    FranchisesClientModule,
    FranchiseManagementModule,
    PurchaseRequestsModule,
    AuditModule,
    HealthModule,
  ],
})
export class AppModule {}
