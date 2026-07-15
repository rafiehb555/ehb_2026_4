import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AppendRecordInput, PassportSection, PassportView } from '@ehb/contracts';
import { UppeService } from './uppe.service';

/** UPPE API — Vol 5 §2.2, under /api/v1/passport. */
@Controller('passport')
export class UppeController {
  constructor(private readonly uppe: UppeService) {}

  @Get(':ownerId')
  get(@Param('ownerId') ownerId: string, @Query('view') view: PassportView = 'public') {
    return this.uppe.getPassport(ownerId, view);
  }

  @Get(':ownerId/section/:section')
  section(
    @Param('ownerId') ownerId: string,
    @Param('section') section: PassportSection,
    @Query('view') view: PassportView = 'public',
  ) {
    return this.uppe.getSection(ownerId, section, view);
  }

  @Post(':ownerId/record')
  append(@Param('ownerId') ownerId: string, @Body() body: AppendRecordInput) {
    return this.uppe.appendRecord(ownerId, body);
  }
}
