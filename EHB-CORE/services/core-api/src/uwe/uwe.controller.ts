import { Body, Controller, Param, Post } from '@nestjs/common';
import { CreateWorkInput, CreateEmploymentInput, EmploymentStage } from '@ehb/contracts';
import { UweService } from './uwe.service';

/** UWE API — Vol 5 §2.4, under /api/v1/work and /api/v1/employment. */
@Controller()
export class UweController {
  constructor(private readonly uwe: UweService) {}

  @Post('work')
  create(@Body() body: CreateWorkInput) {
    return this.uwe.create(body);
  }
  @Post('work/:id/assign')
  assign(@Param('id') id: string, @Body() body: { workerId: string }) {
    return this.uwe.assign(id, body.workerId);
  }
  @Post('work/:id/submit')
  submit(@Param('id') id: string) {
    return this.uwe.submit(id);
  }
  @Post('work/:id/review')
  review(@Param('id') id: string, @Body() body: { approve: boolean }) {
    return this.uwe.review(id, body.approve);
  }
  @Post('work/:id/approve')
  approve(@Param('id') id: string) {
    return this.uwe.approve(id);
  }

  @Post('employment')
  createEmployment(@Body() body: CreateEmploymentInput) {
    return this.uwe.createEmployment(body);
  }
  @Post('employment/:id/stage')
  advance(
    @Param('id') id: string,
    @Body() body: { stage: EmploymentStage; approvalId?: string },
  ) {
    return this.uwe.advanceStage(id, body.stage, body.approvalId);
  }
}
