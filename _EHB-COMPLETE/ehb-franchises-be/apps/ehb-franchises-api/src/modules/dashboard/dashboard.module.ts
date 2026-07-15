import { Module } from '@nestjs/common';
import { FranchiseModule } from '../franchise/franchise.module';
import { StoreLinkModule } from '../store-link/store-link.module';
import { AuthModule } from '../auth/auth.module';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';

@Module({
  imports: [FranchiseModule, StoreLinkModule, AuthModule],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
