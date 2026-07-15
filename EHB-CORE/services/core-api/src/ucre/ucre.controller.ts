import { Body, Controller, Param, Post } from '@nestjs/common';
import { OpenCaseInput, EvidenceInput, DecideCaseInput } from '@ehb/contracts';
import { UcreService } from './ucre.service';

/** UCRE API — Vol 5 §2.6, under /api/v1/case. */
@Controller('case')
export class UcreController {
  constructor(private readonly ucre: UcreService) {}

  @Post()
  open(@Body() body: OpenCaseInput) {
    return this.ucre.open(body);
  }
  @Post(':id/evidence')
  evidence(@Param('id') id: string, @Body() body: EvidenceInput) {
    return this.ucre.attachEvidence(id, body);
  }
  @Post(':id/decide')
  decide(@Param('id') id: string, @Body() body: DecideCaseInput) {
    return this.ucre.decide(id, body);
  }
  @Post(':id/appeal')
  appeal(@Param('id') id: string) {
    return this.ucre.appeal(id);
  }
  @Post(':id/archive')
  archive(@Param('id') id: string) {
    return this.ucre.archive(id);
  }
}
