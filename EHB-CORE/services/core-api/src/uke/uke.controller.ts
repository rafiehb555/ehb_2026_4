import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { IndexKnowledgeInput } from '@ehb/contracts';
import { UkeService } from './uke.service';

/** UKE API — Vol 5 §2.8, under /api/v1/knowledge. */
@Controller('knowledge')
export class UkeController {
  constructor(private readonly uke: UkeService) {}

  @Post('index')
  index(@Body() body: IndexKnowledgeInput) {
    return this.uke.index(body);
  }
  @Post(':id/review')
  review(@Param('id') id: string) {
    return this.uke.submitForReview(id);
  }
  @Post(':id/approve')
  approve(@Param('id') id: string, @Body() body: { approverId: string }) {
    return this.uke.approve(id, body.approverId);
  }
  @Post(':id/quarantine')
  quarantine(@Param('id') id: string) {
    return this.uke.quarantine(id);
  }
  @Get('search')
  search(@Query('q') q: string, @Query('kind') kind?: string) {
    return this.uke.search(q, kind);
  }
  @Get('retrieve')
  retrieve(@Query('query') query: string) {
    return this.uke.retrieve(query);
  }
  @Get('policy/:name')
  policy(@Param('name') name: string) {
    return this.uke.getPolicy(name);
  }
}
