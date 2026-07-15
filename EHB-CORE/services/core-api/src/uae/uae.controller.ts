import { Controller, Get, Param, Query } from '@nestjs/common';
import { UaeService } from './uae.service';

/** UAE API — Vol 5 §2.9, under /api/v1/analytics. Read-only, advisory. */
@Controller('analytics')
export class UaeController {
  constructor(private readonly uae: UaeService) {}

  @Get('kpi/:name')
  kpi(@Param('name') name: string, @Query('scope') scope?: string) {
    return this.uae.getKPI(name, scope);
  }

  @Get('report')
  report(@Query('scope') scope?: string) {
    return this.uae.getReport(scope);
  }

  @Get('forecast/:target')
  forecast(@Param('target') target: string, @Query('horizon') horizon = '1', @Query('scope') scope?: string) {
    return this.uae.forecast(target, Number(horizon), scope);
  }

  @Get('dashboard/:role')
  dashboard(@Param('role') role: string, @Query('scope') scope?: string) {
    return this.uae.dashboard(role, scope);
  }
}
