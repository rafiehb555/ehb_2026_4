import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import {
  AssignRoleInput,
  RequestApprovalInput,
  DecideApprovalInput,
  PermissionCheck,
} from '@ehb/contracts';
import { UgeService } from './uge.service';

/** UGE governance API — Vol 5 §2.10, under /api/v1/gov. */
@Controller('gov')
export class UgeController {
  constructor(private readonly uge: UgeService) {}

  @Post('check-permission')
  check(@Body() body: PermissionCheck) {
    return this.uge.check(body);
  }

  @Post('role')
  assignRole(@Body() body: AssignRoleInput) {
    return this.uge.assignRole(body);
  }

  @Post('approval')
  requestApproval(@Body() body: RequestApprovalInput) {
    return this.uge.requestApproval(body);
  }

  @Post('approval/:id/decide')
  decide(@Param('id') id: string, @Body() body: DecideApprovalInput) {
    return this.uge.decideApproval(id, body);
  }

  @Post('policy')
  policy(@Body() body: { name: string; rule: unknown; region?: string }) {
    return this.uge.createPolicy(body.name, body.rule, body.region);
  }

  @Get('audit')
  audit(@Query('target') target?: string, @Query('workspace') workspace?: string) {
    return this.uge.queryAudit(target, workspace);
  }
}
