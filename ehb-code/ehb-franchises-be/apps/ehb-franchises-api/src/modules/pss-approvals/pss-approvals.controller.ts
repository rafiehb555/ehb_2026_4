import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateIf,
} from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { FranchiseJwtPayload } from '../auth/jwt.strategy';
import { PssApprovalsService } from './pss-approvals.service';

class DecideDto {
  @IsEnum(['approve', 'reject', 'changes_requested'])
  decision!: 'approve' | 'reject' | 'changes_requested';

  @ValidateIf((o: DecideDto) => o.decision === 'approve')
  @IsOptional()
  @IsNumber()
  sq_level_assigned?: number | null;

  @ValidateIf((o: DecideDto) => o.decision === 'reject')
  @IsString()
  @IsNotEmpty()
  rejection_reason?: string | null;

  @ValidateIf((o: DecideDto) => o.decision === 'changes_requested')
  @IsString()
  @IsNotEmpty()
  review_message?: string | null;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  requested_items?: string[];
}

interface AuthedRequest {
  user: FranchiseJwtPayload;
}

/** Franchise-owner endpoints for PSS approval requests routed to their territory. */
@Controller('pss-approvals')
@UseGuards(JwtAuthGuard)
export class PssApprovalsController {
  constructor(private readonly svc: PssApprovalsService) {}

  @Get()
  list(@Req() req: AuthedRequest) {
    return this.svc.list(req.user);
  }

  @Get(':review_id')
  detail(@Param('review_id') reviewId: string, @Req() req: AuthedRequest) {
    return this.svc.detail(req.user, reviewId);
  }

  @Post(':review_id/decide')
  decide(
    @Param('review_id') reviewId: string,
    @Body() dto: DecideDto,
    @Req() req: AuthedRequest,
  ) {
    return this.svc.decide(req.user, reviewId, dto);
  }
}
