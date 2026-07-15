import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { RecordSignalInput } from '@ehb/contracts';
import { UpreService } from './upre.service';

/** UPRE API — Vol 5 §2.3, under /api/v1/reputation. Public = summary only. */
@Controller('reputation')
export class UpreController {
  constructor(private readonly upre: UpreService) {}

  @Get(':ownerId')
  get(@Param('ownerId') ownerId: string) {
    return this.upre.getReputation(ownerId);
  }

  @Get(':ownerId/band')
  band(@Param('ownerId') ownerId: string) {
    return this.upre.getBand(ownerId);
  }

  @Post(':ownerId/signal')
  signal(@Param('ownerId') ownerId: string, @Body() body: RecordSignalInput) {
    return this.upre.recordSignal(ownerId, body);
  }
}
