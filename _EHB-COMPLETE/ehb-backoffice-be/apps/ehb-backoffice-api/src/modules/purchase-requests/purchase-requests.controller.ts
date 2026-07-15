import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { Request } from 'express';
import { PurchaseRequestsService } from './purchase-requests.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { StaffDocument } from '../staff/staff.schema';

export class ReviewDecisionDto {
  @IsOptional() @IsString() @MaxLength(500)
  note?: string;
}

@ApiTags('Purchase Requests')
@Controller('purchase-requests')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class PurchaseRequestsController {
  constructor(private readonly service: PurchaseRequestsService) {}

  @Get()
  @ApiOperation({ summary: 'List purchase requests (filter by status).' })
  list(@Query('status') status?: string) {
    return this.service.list(status);
  }

  @Get(':id')
  @ApiOperation({ summary: 'One purchase request, including review state.' })
  detail(@Param('id') id: string) {
    return this.service.detail(id);
  }

  @Post(':id/approve')
  @Roles('admin')
  @ApiOperation({
    summary:
      'Approve a purchase request (admin only). Returns the generated plaintext temp password ONCE so admin can forward it to buyer.',
  })
  approve(@Param('id') id: string, @Body() dto: ReviewDecisionDto, @Req() req: Request) {
    const staff = req.user as StaffDocument;
    return this.service.approve(id, {
      staff_id: staff.id,
      note: dto.note,
    });
  }

  @Post(':id/reject')
  @Roles('admin')
  @ApiOperation({ summary: 'Reject a purchase request with an optional note (admin only).' })
  reject(@Param('id') id: string, @Body() dto: ReviewDecisionDto, @Req() req: Request) {
    const staff = req.user as StaffDocument;
    return this.service.reject(id, {
      staff_id: staff.id,
      note: dto.note,
    });
  }
}
