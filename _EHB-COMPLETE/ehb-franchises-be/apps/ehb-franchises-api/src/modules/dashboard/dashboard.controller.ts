import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { DashboardService } from './dashboard.service';
import type { FranchiseJwtPayload } from '../auth/jwt.strategy';

@ApiTags('Dashboard')
@Controller('dashboard')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('sub')
  @Roles('sub')
  @ApiOperation({ summary: 'Sub-franchise dashboard payload (own franchise + assigned stores)' })
  sub(@Req() req: Request) {
    return this.dashboardService.sub(req.user as FranchiseJwtPayload);
  }

  @Get('corporate')
  @Roles('corporate')
  @ApiOperation({ summary: 'Corporate-franchise dashboard payload (own franchise + child Subs)' })
  corporate(@Req() req: Request) {
    return this.dashboardService.corporate(req.user as FranchiseJwtPayload);
  }

  @Get('master')
  @Roles('master')
  @ApiOperation({ summary: 'Master-franchise dashboard payload (own franchise + child Corporates + grandchild Subs)' })
  master(@Req() req: Request) {
    return this.dashboardService.master(req.user as FranchiseJwtPayload);
  }

  @Get('country')
  @Roles('country')
  @ApiOperation({ summary: 'Country-franchise dashboard payload (own franchise + child Corporates, rolled-up counts)' })
  country(@Req() req: Request) {
    return this.dashboardService.country(req.user as FranchiseJwtPayload);
  }
}
