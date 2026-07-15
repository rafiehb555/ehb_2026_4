import { Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, MinLength, MaxLength } from 'class-validator';
import { Request } from 'express';
import { FranchiseManagementService } from './franchise-management.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { StaffDocument } from '../staff/staff.schema';

export class AssignFranchiseDto {
  @IsString() @IsNotEmpty()
  new_owner_id: string;

  @IsString() @IsOptional()
  note?: string;
}

export class RevokeFranchiseDto {
  @IsString() @IsOptional()
  note?: string;
}

export class RenameDisplayNameDto {
  @IsString()
  @MinLength(2)
  @MaxLength(60)
  display_name: string;
}

/**
 * Franchise management endpoints for EHB staff.
 * All routes require a staff JWT. Assignment additionally requires the `admin`
 * role; `viewer` staff get read-only access.
 */
@ApiTags('Franchise Management')
@Controller('franchises')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class FranchiseManagementController {
  constructor(private readonly service: FranchiseManagementService) {}

  @Get()
  @ApiOperation({ summary: 'List + filter franchises (Sub/Corporate/Master, by status, by region)' })
  list(
    @Query('level') level?: string,
    @Query('status') status?: string,
    @Query('region') region?: string,
  ) {
    return this.service.list({ level, status, region });
  }

  @Get('users/search')
  @ApiOperation({ summary: 'Search EHB users to assign a franchise to' })
  searchUsers(@Query('q') q: string) {
    return this.service.searchUsers(q ?? '');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Franchise detail — level, territory, store count, region' })
  detail(@Param('id') id: string) {
    return this.service.detail(id);
  }

  @Get(':id/history')
  @ApiOperation({ summary: 'Assignment + reassignment history' })
  history(@Param('id') id: string) {
    return this.service.history(id);
  }

  @Post(':id/assign')
  @Roles('admin')
  @ApiOperation({ summary: 'Assign a franchise to an EHB user (admin only)' })
  assign(@Param('id') id: string, @Body() dto: AssignFranchiseDto, @Req() req: Request) {
    const staff = req.user as StaffDocument;
    return this.service.assign(id, {
      new_owner_id: dto.new_owner_id,
      staff_id: staff.id,
      note: dto.note,
    });
  }

  @Patch(':id/display-name')
  @Roles('admin')
  @ApiOperation({
    summary:
      'Rename a franchise display_name (admin only). Bypasses the owner cooldown. The franchise `code` is immutable and never changed.',
  })
  rename(
    @Param('id') id: string,
    @Body() dto: RenameDisplayNameDto,
    @Req() req: Request,
  ) {
    const staff = req.user as StaffDocument;
    return this.service.renameDisplayName(id, {
      display_name: dto.display_name,
      staff_id: staff.id,
    });
  }

  @Post(':id/revoke')
  @Roles('admin')
  @ApiOperation({ summary: 'Revoke the current owner of a franchise (admin only)' })
  revoke(@Param('id') id: string, @Body() dto: RevokeFranchiseDto, @Req() req: Request) {
    const staff = req.user as StaffDocument;
    return this.service.revoke(id, {
      staff_id: staff.id,
      note: dto.note,
    });
  }
}
