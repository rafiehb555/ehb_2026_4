import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiSecurity,
  ApiTags,
} from '@nestjs/swagger';
import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ServiceKeyGuard } from '../../common/service-key.guard';
import {
  PurchaseRequestsService,
} from './purchase-requests.service';
import type { PurchaseRequestStatus } from './purchase-request.schema';

// ── Public DTO ─────────────────────────────────────────────────────────────

export class CreatePurchaseRequestDto {
  @IsString() @IsNotEmpty()
  franchise_id: string;

  @IsString() @MinLength(2) @MaxLength(80)
  full_name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  phone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  message?: string;
}

// ── Admin DTOs ─────────────────────────────────────────────────────────────

export class ApprovePurchaseRequestDto {
  @IsString() @IsNotEmpty()
  performed_by: string;

  @IsOptional() @IsString() @MaxLength(500)
  note?: string;
}

export class RejectPurchaseRequestDto {
  @IsString() @IsNotEmpty()
  performed_by: string;

  @IsOptional() @IsString() @MaxLength(500)
  note?: string;
}

/**
 * Purchase request endpoints.
 *
 *   POST /purchase-requests                       (public — anyone can buy)
 *   GET  /purchase-requests                       (service-key — backoffice list)
 *   GET  /purchase-requests/:id                   (service-key — backoffice detail)
 *   POST /purchase-requests/:id/approve           (service-key — backoffice action)
 *   POST /purchase-requests/:id/reject            (service-key — backoffice action)
 */
@ApiTags('Purchase Requests')
@Controller('purchase-requests')
export class PurchaseRequestsController {
  constructor(private readonly service: PurchaseRequestsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Submit a purchase request (public). Anyone can request to buy any available franchise.',
  })
  create(@Body() dto: CreatePurchaseRequestDto) {
    return this.service.create({
      franchise_id: dto.franchise_id,
      full_name: dto.full_name,
      email: dto.email,
      phone: dto.phone,
      message: dto.message,
    });
  }

  @Get()
  @UseGuards(ServiceKeyGuard)
  @ApiSecurity('service-key')
  @ApiOperation({ summary: 'List purchase requests (backoffice).' })
  list(@Query('status') status?: string) {
    const allowed: PurchaseRequestStatus[] = ['pending', 'approved', 'rejected'];
    const filterStatus = allowed.includes(status as PurchaseRequestStatus)
      ? (status as PurchaseRequestStatus)
      : undefined;
    return this.service.list({ status: filterStatus });
  }

  @Get(':id')
  @UseGuards(ServiceKeyGuard)
  @ApiSecurity('service-key')
  @ApiOperation({ summary: 'One purchase request, including its review state (backoffice).' })
  detail(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Post(':id/approve')
  @UseGuards(ServiceKeyGuard)
  @ApiSecurity('service-key')
  @ApiOperation({
    summary:
      'Approve a purchase request. Generates a temp password, sets owner credentials on the franchise, and returns the plaintext password ONCE so the admin can forward it to the buyer.',
  })
  approve(@Param('id') id: string, @Body() dto: ApprovePurchaseRequestDto) {
    return this.service.approve({
      request_id: id,
      staff_id: dto.performed_by,
      note: dto.note,
    });
  }

  @Post(':id/reject')
  @UseGuards(ServiceKeyGuard)
  @ApiSecurity('service-key')
  @ApiOperation({ summary: 'Reject a purchase request with an optional note.' })
  reject(@Param('id') id: string, @Body() dto: RejectPurchaseRequestDto) {
    return this.service.reject({
      request_id: id,
      staff_id: dto.performed_by,
      note: dto.note,
    });
  }
}
