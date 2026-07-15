import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  Req,
  HttpCode,
  HttpStatus,
  UseGuards,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiProperty,
  ApiPropertyOptional,
  ApiSecurity,
  ApiHeader,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
} from 'class-validator';
import { Request } from 'express';
import { Prisma } from '@prisma/client';
import { VerificationService } from './verification.service';
import { AdminKeyGuard } from '../auth/admin-key.guard';
import { PlatformKeyGuard } from '../auth/platform-key.guard';
import { EhbUserGuard } from '../auth/ehb-user.guard';

// ── DTOs ────────────────────────────────────────────────────────────────────

export class CreateVerificationAppDto {
  @ApiProperty({ example: 'facial' })
  @IsString() @IsNotEmpty()
  app_id: string;

  @ApiProperty({ example: 'Facial Verification' })
  @IsString() @IsNotEmpty()
  name: string;

  @ApiPropertyOptional()
  @IsOptional() @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'identity' })
  @IsOptional() @IsString()
  category?: string;

  @ApiPropertyOptional({ example: 'manual_review' })
  @IsOptional() @IsString()
  engine?: string;

  @ApiPropertyOptional({ type: Object })
  @IsOptional() @IsObject()
  config?: Prisma.InputJsonValue;

  @ApiPropertyOptional({ type: Object, example: { selfie: true, liveness: ['blink', 'turn_head'], max_attempts: 3 } })
  @IsOptional() @IsObject()
  capture_spec?: Prisma.InputJsonValue;

  @ApiPropertyOptional({ example: 365 })
  @IsOptional() @IsInt()
  validity_days?: number | null;

  @ApiPropertyOptional({ example: true })
  @IsOptional() @IsBoolean()
  reusable?: boolean;

  @ApiPropertyOptional({ example: true })
  @IsOptional() @IsBoolean()
  active?: boolean;
}

export class UpdateVerificationAppDto {
  @ApiPropertyOptional() @IsOptional() @IsString() name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() description?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() category?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() engine?: string;
  @ApiPropertyOptional({ type: Object }) @IsOptional() @IsObject() config?: Prisma.InputJsonValue;
  @ApiPropertyOptional({ type: Object }) @IsOptional() @IsObject() capture_spec?: Prisma.InputJsonValue;
  @ApiPropertyOptional() @IsOptional() @IsInt() validity_days?: number | null;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() reusable?: boolean;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() active?: boolean;
}

export class PreflightDto {
  @ApiProperty() @IsString() @IsNotEmpty() user_id: string;
  @ApiProperty({ example: 'jps' }) @IsString() @IsNotEmpty() platform_id: string;
  @ApiProperty({ example: 'jps_profile' }) @IsString() @IsNotEmpty() entity_type: string;
  @ApiPropertyOptional({ example: 'doctor' }) @IsOptional() @IsString() entity_subtype?: string;
}

export class StartVerificationDto {
  @ApiProperty({ example: 'jps' }) @IsString() @IsNotEmpty() platform_id: string;
  @ApiPropertyOptional() @IsOptional() @IsString() origin_entity?: string;
}

export class SubmitVerificationDto {
  @ApiProperty() @IsString() @IsNotEmpty() request_id: string;
  @ApiProperty({ description: 'Object-storage key of the uploaded proof (selfie)' })
  @IsString() @IsNotEmpty() proof_ref: string;
}

export class ApproveDto {
  @ApiPropertyOptional() @IsOptional() @IsString() notes?: string;
  @ApiPropertyOptional({ description: 'Reviewing staff id (recorded on the decision)' })
  @IsOptional() @IsString() staff_id?: string;
}

export class RejectDto {
  @ApiProperty() @IsString() @IsNotEmpty() reason: string;
  @ApiPropertyOptional() @IsOptional() @IsString() staff_id?: string;
}

export class RevokeDto {
  @ApiProperty() @IsString() @IsNotEmpty() reason: string;
  @ApiPropertyOptional() @IsOptional() @IsString() staff_id?: string;
}

export class PlatformStartDto {
  @ApiProperty({ example: 'facial' }) @IsString() @IsNotEmpty() app_id: string;
  @ApiProperty() @IsString() @IsNotEmpty() user_id: string;
  @ApiProperty({ example: 'jps' }) @IsString() @IsNotEmpty() platform_id: string;
  @ApiPropertyOptional() @IsOptional() @IsString() origin_entity?: string;
}

export class PlatformSubmitDto {
  @ApiProperty({ example: 'facial' }) @IsString() @IsNotEmpty() app_id: string;
  @ApiProperty() @IsString() @IsNotEmpty() user_id: string;
  @ApiProperty() @IsString() @IsNotEmpty() request_id: string;
  @ApiProperty() @IsString() @IsNotEmpty() proof_ref: string;
}

// ── Controller ────────────────────────────────────────────────────────────────

@ApiTags('Verification')
@Controller('verification')
export class VerificationController {
  private readonly logger = new Logger(VerificationController.name);

  constructor(private readonly verificationService: VerificationService) {}

  // ===== Admin: registry =====

  @Get('apps')
  @UseGuards(AdminKeyGuard)
  @ApiSecurity('admin-key')
  @ApiHeader({ name: 'x-ehb-admin-key', required: true })
  @ApiOperation({ summary: 'List verification apps (also feeds the criteria builder dropdown)' })
  @ApiQuery({ name: 'active', required: false })
  listApps(@Query('active') active?: string) {
    const flag = active === undefined ? undefined : active === 'true';
    return this.verificationService.listApps(flag);
  }

  @Post('apps')
  @UseGuards(AdminKeyGuard)
  @ApiSecurity('admin-key')
  @ApiHeader({ name: 'x-ehb-admin-key', required: true })
  @ApiOperation({ summary: 'Register a new verification app' })
  createApp(@Body() dto: CreateVerificationAppDto) {
    return this.verificationService.createApp(dto);
  }

  @Patch('apps/:app_id')
  @UseGuards(AdminKeyGuard)
  @ApiSecurity('admin-key')
  @ApiHeader({ name: 'x-ehb-admin-key', required: true })
  @ApiOperation({ summary: 'Update a verification app (toggle active, change validity, etc.)' })
  @ApiParam({ name: 'app_id', example: 'facial' })
  updateApp(@Param('app_id') appId: string, @Body() dto: UpdateVerificationAppDto) {
    return this.verificationService.updateApp(appId, dto);
  }

  // ===== Admin: review queue =====

  @Get('requests')
  @UseGuards(AdminKeyGuard)
  @ApiSecurity('admin-key')
  @ApiHeader({ name: 'x-ehb-admin-key', required: true })
  @ApiOperation({ summary: 'Admin review queue — list verification requests' })
  @ApiQuery({ name: 'status', required: false, example: 'needs_review' })
  @ApiQuery({ name: 'app_id', required: false, example: 'facial' })
  listRequests(@Query('status') status?: string, @Query('app_id') appId?: string) {
    return this.verificationService.listRequests({ status, app_id: appId });
  }

  @Get('requests/:id')
  @UseGuards(AdminKeyGuard)
  @ApiSecurity('admin-key')
  @ApiHeader({ name: 'x-ehb-admin-key', required: true })
  @ApiOperation({ summary: 'One verification request (photo + context to compare vs CNIC)' })
  getRequest(@Param('id') id: string) {
    return this.verificationService.getRequest(id);
  }

  @Post('requests/:id/approve')
  @UseGuards(AdminKeyGuard)
  @HttpCode(HttpStatus.OK)
  @ApiSecurity('admin-key')
  @ApiHeader({ name: 'x-ehb-admin-key', required: true })
  @ApiOperation({ summary: 'Approve → vault verified (+expiry) → reused everywhere' })
  approve(@Param('id') id: string, @Body() dto: ApproveDto) {
    return this.verificationService.approve(id, dto.staff_id ?? 'admin', dto.notes);
  }

  @Post('requests/:id/reject')
  @UseGuards(AdminKeyGuard)
  @HttpCode(HttpStatus.OK)
  @ApiSecurity('admin-key')
  @ApiHeader({ name: 'x-ehb-admin-key', required: true })
  @ApiOperation({ summary: 'Reject → request failed; user may retry' })
  reject(@Param('id') id: string, @Body() dto: RejectDto) {
    return this.verificationService.reject(id, dto.staff_id ?? 'admin', dto.reason);
  }

  // ===== Admin: vault =====

  @Get('vault')
  @UseGuards(AdminKeyGuard)
  @ApiSecurity('admin-key')
  @ApiHeader({ name: 'x-ehb-admin-key', required: true })
  @ApiOperation({ summary: "View a user's vault (support / audit)" })
  @ApiQuery({ name: 'user_id', required: true })
  vault(@Query('user_id') userId: string) {
    return this.verificationService.vaultForUser(userId);
  }

  @Post('vault/:user_id/:app_id/revoke')
  @UseGuards(AdminKeyGuard)
  @HttpCode(HttpStatus.OK)
  @ApiSecurity('admin-key')
  @ApiHeader({ name: 'x-ehb-admin-key', required: true })
  @ApiOperation({ summary: 'Revoke (fraud) → instantly missing everywhere on next preflight' })
  revoke(
    @Param('user_id') userId: string,
    @Param('app_id') appId: string,
    @Body() dto: RevokeDto,
  ) {
    return this.verificationService.revoke(userId, appId, dto.staff_id ?? 'admin', dto.reason);
  }

  // ===== Platform: preflight (service-to-service) =====

  @Post('preflight')
  @UseGuards(PlatformKeyGuard)
  @HttpCode(HttpStatus.OK)
  @ApiSecurity('platform-key')
  @ApiHeader({ name: 'x-platform-key', required: true })
  @ApiHeader({ name: 'x-platform-id', required: true })
  @ApiOperation({ summary: 'Which active proofs does (type, subtype) need, and does the user have them?' })
  preflight(@Body() dto: PreflightDto) {
    return this.verificationService.preflight(
      dto.user_id,
      dto.platform_id,
      dto.entity_type,
      dto.entity_subtype ?? '*',
    );
  }

  // ===== Platform-brokered capture (the platform vouches for its user via platform key) =====

  @Post('platform/start')
  @UseGuards(PlatformKeyGuard)
  @ApiSecurity('platform-key')
  @ApiHeader({ name: 'x-platform-key', required: true })
  @ApiHeader({ name: 'x-platform-id', required: true })
  @ApiOperation({ summary: 'Platform-brokered: begin a verification attempt for one of its users' })
  platformStart(@Body() dto: PlatformStartDto) {
    return this.verificationService.start(dto.user_id, dto.app_id, dto.platform_id, dto.origin_entity);
  }

  @Post('platform/submit')
  @UseGuards(PlatformKeyGuard)
  @HttpCode(HttpStatus.OK)
  @ApiSecurity('platform-key')
  @ApiHeader({ name: 'x-platform-key', required: true })
  @ApiHeader({ name: 'x-platform-id', required: true })
  @ApiOperation({ summary: 'Platform-brokered: submit proof -> manual review queue (vault pending_review)' })
  platformSubmit(@Body() dto: PlatformSubmitDto) {
    return this.verificationService.submit(dto.user_id, dto.app_id, dto.request_id, dto.proof_ref);
  }

  // ===== User: capture (validated ehb_token) =====

  @Get('me')
  @UseGuards(EhbUserGuard)
  @ApiOperation({ summary: "The caller's own vault (FE renders status)" })
  me(@Req() req: Request) {
    const userId = req.ehbUser?.user_id;
    if (!userId) throw new UnauthorizedException('No authenticated user');
    return this.verificationService.getMine(userId);
  }

  @Post(':app_id/start')
  @UseGuards(EhbUserGuard)
  @ApiOperation({ summary: 'Begin a verification attempt → returns request_id + capture_spec' })
  @ApiParam({ name: 'app_id', example: 'facial' })
  start(
    @Param('app_id') appId: string,
    @Body() dto: StartVerificationDto,
    @Req() req: Request,
  ) {
    const userId = req.ehbUser?.user_id;
    if (!userId) throw new UnauthorizedException('No authenticated user');
    return this.verificationService.start(userId, appId, dto.platform_id, dto.origin_entity);
  }

  @Post(':app_id/submit')
  @UseGuards(EhbUserGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Submit proof → manual review (v1): vault pending_review, enters admin queue' })
  @ApiParam({ name: 'app_id', example: 'facial' })
  submit(
    @Param('app_id') appId: string,
    @Body() dto: SubmitVerificationDto,
    @Req() req: Request,
  ) {
    const userId = req.ehbUser?.user_id;
    if (!userId) throw new UnauthorizedException('No authenticated user');
    return this.verificationService.submit(userId, appId, dto.request_id, dto.proof_ref);
  }
}
