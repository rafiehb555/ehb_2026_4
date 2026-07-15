import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { EmploymentType, PassportView } from '@ehb/contracts';
import { JpsService } from './jps.service';

/** JPS product API — orchestration over engines. Under /api/v1/jps. */
@Controller('jps')
export class JpsController {
  constructor(private readonly jps: JpsService) {}

  @Post('professional')
  registerProfessional(@Body() b: { name: string; region?: string }) {
    return this.jps.registerProfessional(b.name, b.region);
  }
  @Post('professional/:id/verify')
  verify(@Param('id') id: string, @Body() b: { pssLevel: number }) {
    return this.jps.verify(id, b.pssLevel);
  }
  @Post('professional/:id/learning')
  learning(@Param('id') id: string, @Body() b: { courseTitle: string; authoredBy: string }) {
    return this.jps.enrollLearning(id, b.courseTitle, b.authoredBy);
  }

  @Post('employer')
  registerEmployer(@Body() b: { region?: string }) {
    return this.jps.registerEmployer(b.region);
  }
  @Post('job')
  postJob(@Body() b: { employerId: string; workspaceId: string; officerId: string }) {
    return this.jps.postJob(b.employerId, b.workspaceId, b.officerId);
  }
  @Post('job/:jobId/apply')
  apply(@Param('jobId') jobId: string, @Body() b: { candidateId: string }) {
    return this.jps.apply(jobId, b.candidateId);
  }
  @Post('hire')
  hire(@Body() b: { candidateId: string; employerId: string; workspaceId: string; type: EmploymentType; officerId: string }) {
    return this.jps.hire(b.candidateId, b.employerId, b.workspaceId, b.type, b.officerId);
  }
  @Post('employment/:id/onboard')
  onboard(@Param('id') id: string, @Body() b: { officerId: string; workspaceId: string }) {
    return this.jps.onboard(id, b.officerId, b.workspaceId);
  }
  @Post('payroll')
  payroll(@Body() b: { subjectId: string; employerId: string; workspaceId: string; amount: number; officerId: string }) {
    return this.jps.runPayroll(b.subjectId, b.employerId, b.workspaceId, b.amount, b.officerId);
  }
  @Post('work/:id/complete')
  complete(@Param('id') id: string) {
    return this.jps.completeWork(id);
  }
  @Post('dispute')
  dispute(@Body() b: { kind: 'payroll' | 'contract_violation' | 'freelance' | 'promotion_appeal'; openedBy: string; againstId?: string; workRef?: string }) {
    return this.jps.openDispute(b.kind, b.openedBy, b.againstId, b.workRef);
  }

  @Get('professional/:id/passport')
  passport(@Param('id') id: string, @Query('view') view: PassportView = 'public') {
    return this.jps.passport(id, view);
  }
  @Get('professional/:id/reputation')
  reputation(@Param('id') id: string) {
    return this.jps.reputation(id);
  }
}
