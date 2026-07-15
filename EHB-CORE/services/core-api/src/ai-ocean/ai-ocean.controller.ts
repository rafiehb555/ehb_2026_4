import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AiOceanService } from './ai-ocean.service';
import { Principal } from '../platform/decorators';

/** AI Ocean API — advisory only, under /api/v1/ai. */
@Controller('ai')
export class AiOceanController {
  constructor(private readonly ai: AiOceanService) {}

  @Get('agents')
  agents() {
    return this.ai.agents();
  }

  @Get('ask/:agent')
  ask(@Param('agent') agent: string, @Query('q') q: string) {
    return this.ai.ask(agent, q);
  }

  @Post('recommend')
  recommend(
    @Body() body: { agent: string; action: string; rationale: string },
    @Principal() principalId?: string,
  ) {
    return this.ai.recommend(body.agent, body.action, body.rationale, principalId);
  }

  @Post('suggest')
  suggest(@Body() body: { recipientId: string; templateId: string }) {
    return this.ai.suggest(body.recipientId, body.templateId);
  }

  @Get('insight/:role')
  insight(@Param('role') role: string) {
    return this.ai.insight(role);
  }
}
