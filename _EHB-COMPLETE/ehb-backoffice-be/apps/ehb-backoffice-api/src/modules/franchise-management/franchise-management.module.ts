import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { FranchiseManagementController } from './franchise-management.controller';
import { FranchiseManagementService } from './franchise-management.service';
import { EhbUsersService } from './ehb-users.service';
import { FranchisesClientModule } from '../franchises-client/franchises-client.module';
import { AuditModule } from '../audit/audit.module';
import { AuthModule } from '../auth/auth.module';
import { StaffModule } from '../staff/staff.module';

@Module({
  imports: [
    HttpModule.register({ timeout: 10_000, maxRedirects: 3 }),
    ConfigModule,
    FranchisesClientModule,
    AuditModule,
    AuthModule,
    StaffModule,
  ],
  controllers: [FranchiseManagementController],
  providers: [FranchiseManagementService, EhbUsersService],
})
export class FranchiseManagementModule {}
