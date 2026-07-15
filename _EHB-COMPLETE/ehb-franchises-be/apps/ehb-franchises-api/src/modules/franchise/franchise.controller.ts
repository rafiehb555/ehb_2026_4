import { Body, Controller, Get, Param, Patch, Query, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiSecurity } from '@nestjs/swagger';
import { IsString, MinLength, MaxLength } from 'class-validator';
import { Request } from 'express';
import { FranchiseService } from './franchise.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ServiceKeyGuard } from '../../common/service-key.guard';
import type { FranchiseJwtPayload } from '../auth/jwt.strategy';
import type { FranchiseLevel, FranchiseStatus } from '@ehb-franchises/types';

export class RenameDisplayNameDto {
  @IsString()
  @MinLength(2)
  @MaxLength(60)
  display_name: string;
}

export class StaffRenameDisplayNameDto extends RenameDisplayNameDto {
  /** Backoffice staff id performing the rename — required so the audit log
   *  records the human responsible, not just the service key. */
  @IsString()
  performed_by: string;
}

/**
 * Read + rename endpoints over the franchise registry.
 * Reads are guarded by EITHER a franchise-owner JWT (dashboards) OR the shared
 * service key (ehb-backoffice). The two rename endpoints are explicit:
 *
 *   PATCH /franchises/me/display-name   (JWT, owner-only, 30-day cap)
 *   PATCH /franchises/:id/display-name  (service-key, backoffice admin, no cap)
 */
@ApiTags('Franchises')
@Controller('franchises')
export class FranchiseController {
  constructor(private readonly franchiseService: FranchiseService) {}

  @Get()
  @UseGuards(ServiceKeyGuard)
  @ApiSecurity('service-key')
  @ApiOperation({ summary: 'List + filter franchises (used by ehb-backoffice)' })
  async list(
    @Query('level') level?: FranchiseLevel,
    @Query('status') status?: FranchiseStatus,
    @Query('region') region?: string,
  ) {
    return this.franchiseService.findAll({ level, status, region });
  }

  @Patch('me/display-name')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary:
      'Owner-side rename of the current franchise display_name. Capped at one rename per OWNER_RENAME_MIN_INTERVAL_DAYS (default 30).',
  })
  async renameMyDisplayName(@Req() req: Request, @Body() dto: RenameDisplayNameDto) {
    const user = req.user as FranchiseJwtPayload;
    return this.franchiseService.renameDisplayName({
      franchiseId: user.franchise_id,
      new_display_name: dto.display_name,
      actor: { type: 'owner', ehb_user_id: user.sub },
    });
  }

  @Patch(':id/display-name')
  @UseGuards(ServiceKeyGuard)
  @ApiSecurity('service-key')
  @ApiOperation({
    summary:
      'Backoffice rename of any franchise display_name. No cooldown applies. Staff id is required so the audit log records the responsible human.',
  })
  async renameDisplayName(
    @Param('id') id: string,
    @Body() dto: StaffRenameDisplayNameDto,
  ) {
    return this.franchiseService.renameDisplayName({
      franchiseId: id,
      new_display_name: dto.display_name,
      actor: { type: 'staff', staff_id: dto.performed_by },
    });
  }

  @Get(':id')
  @UseGuards(ServiceKeyGuard)
  @ApiSecurity('service-key')
  @ApiOperation({ summary: 'Get one franchise with territory + hierarchy detail' })
  async detail(@Param('id') id: string) {
    return this.franchiseService.findById(id);
  }

  @Get(':id/children')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Direct child franchises (Corporate/Master dashboard aggregation)' })
  async children(@Param('id') id: string) {
    return this.franchiseService.findChildren(id);
  }
}
