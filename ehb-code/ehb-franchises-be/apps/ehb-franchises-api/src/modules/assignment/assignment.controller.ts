import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiSecurity } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { AssignmentService } from './assignment.service';
import { ServiceKeyGuard } from '../../common/service-key.guard';

export class AssignFranchiseDto {
  @IsString() @IsNotEmpty()
  new_owner_id: string;

  @IsString() @IsNotEmpty()
  performed_by: string;

  @IsString() @IsOptional()
  note?: string;
}

export class RevokeFranchiseDto {
  @IsString() @IsNotEmpty()
  performed_by: string;

  @IsString() @IsOptional()
  note?: string;
}

/**
 * Assignment endpoints — called server-to-server by ehb-backoffice
 * (franchises-client module). Guarded by the shared service key.
 */
@ApiTags('Assignment')
@Controller('franchises')
@UseGuards(ServiceKeyGuard)
@ApiSecurity('service-key')
export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  @Post(':id/assign')
  @ApiOperation({ summary: 'Assign (or reassign) a franchise to an EHB user' })
  async assign(@Param('id') id: string, @Body() dto: AssignFranchiseDto) {
    return this.assignmentService.assign({
      franchiseId: id,
      newOwnerId: dto.new_owner_id,
      performedBy: dto.performed_by,
      note: dto.note,
    });
  }

  @Post(':id/revoke')
  @ApiOperation({ summary: 'Revoke a franchise from its current owner' })
  async revoke(@Param('id') id: string, @Body() dto: RevokeFranchiseDto) {
    return this.assignmentService.revoke({
      franchiseId: id,
      performedBy: dto.performed_by,
      note: dto.note,
    });
  }

  @Get(':id/history')
  @ApiOperation({ summary: 'Assignment + reassignment history for a franchise' })
  async history(@Param('id') id: string) {
    return this.assignmentService.history(id);
  }
}
