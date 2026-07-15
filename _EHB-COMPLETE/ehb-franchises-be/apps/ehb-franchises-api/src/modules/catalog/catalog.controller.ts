import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CatalogService } from './catalog.service';

/**
 * Public catalog endpoints — no auth. Used by the ehb-franchises landing page
 * and the public franchise detail page. Read-only by design.
 */
@ApiTags('Catalog (public)')
@Controller('catalog')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get('franchises')
  @ApiOperation({ summary: 'List every franchise grouped by level (public)' })
  list() {
    return this.catalogService.list();
  }

  @Get('franchises/:id')
  @ApiOperation({
    summary:
      'Franchise detail with full hierarchy: parents up to root, children + stores down to the leaf (public)',
  })
  detail(@Param('id') id: string) {
    return this.catalogService.detail(id);
  }

  @Get('stores/:store_id')
  @ApiOperation({
    summary:
      'Look up a store and return its Sub franchise plus the parent chain (Corporate + Master). Used by GoSellr seller dashboard.',
  })
  lookupByStore(@Param('store_id') storeId: string) {
    return this.catalogService.lookupByStore(storeId);
  }
}
