import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { SendInput, NotificationPrefsInput } from '@ehb/contracts';
import { UneService } from './une.service';
import { Principal } from '../platform/decorators';

/** UNE API — Vol 5 §2.7, under /api/v1/notify. */
@Controller('notify')
export class UneController {
  constructor(private readonly une: UneService) {}

  @Post('send')
  send(@Body() body: SendInput) {
    return this.une.send(body);
  }

  @Get(':recipientId')
  inbox(@Param('recipientId') recipientId: string) {
    return this.une.inbox(recipientId);
  }

  @Put('prefs/:ownerId')
  prefs(@Param('ownerId') ownerId: string, @Body() body: NotificationPrefsInput) {
    return this.une.setPrefs(ownerId, body);
  }

  @Post('announce')
  announce(@Body() body: { audience: string; templateId: string }, @Principal() principalId?: string) {
    return this.une.announce(principalId ?? '', body.audience, body.templateId);
  }
}
