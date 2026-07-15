import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { RelationshipKind } from '@ehb/contracts';
import { UideService } from './uide.service';
import { MintIdentityDto, LinkDto, SetStatusDto } from './dto';

/**
 * UIDE HTTP contract — Vol 5 §2.1, mounted under /api/v1 (see main.ts global prefix).
 * NOTE: auth (UIDE principal), RBAC (UGE), and tenancy header are added by the
 * gateway in F2/F3; F1 exposes the engine surface.
 */
@Controller('identity')
export class UideController {
  constructor(private readonly uide: UideService) {}

  @Post()
  mint(@Body() body: MintIdentityDto) {
    return this.uide.mint(body);
  }

  @Get(':id')
  resolve(@Param('id') id: string) {
    return this.uide.resolve(id);
  }

  @Post(':id/link')
  link(@Param('id') id: string, @Body() body: LinkDto) {
    return this.uide.link(id, body.toId, body.kind, body.scopeId);
  }

  @Patch(':id/status')
  setStatus(@Param('id') id: string, @Body() body: SetStatusDto) {
    return this.uide.setStatus(id, body.status);
  }

  @Get(':id/graph')
  graph(@Param('id') id: string, @Query('kind') kind?: RelationshipKind) {
    return this.uide.graph(id, kind);
  }
}
