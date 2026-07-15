import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CreateSettlementInput, SplitPart } from '@ehb/contracts';
import { UseService } from './use.service';

/** USE API — Vol 5 §2.5, under /api/v1/settlement and /api/v1/wallet. */
@Controller()
export class UseController {
  constructor(private readonly use: UseService) {}

  @Post('settlement')
  create(@Body() body: CreateSettlementInput) {
    return this.use.create(body);
  }
  @Post('settlement/:id/release')
  release(@Param('id') id: string, @Body() body: { approvalId: string }) {
    return this.use.release(id, body.approvalId);
  }
  @Post('settlement/:id/refund')
  refund(@Param('id') id: string, @Body() body: { approvalId: string }) {
    return this.use.refund(id, body.approvalId);
  }
  @Post('settlement/split')
  split(@Body() body: { payerId: string; workRef?: string; parts: SplitPart[] }) {
    return this.use.split(body.payerId, body.workRef, body.parts);
  }

  @Get('wallet/:ownerId')
  wallet(@Param('ownerId') ownerId: string, @Query('currency') currency?: string) {
    return this.use.wallet(ownerId, currency);
  }
}
