import { Module } from '@nestjs/common';
import { FranchiseModule } from '../franchise/franchise.module';
import { StoreLinkModule } from '../store-link/store-link.module';
import { CatalogController } from './catalog.controller';
import { CatalogService } from './catalog.service';

@Module({
  imports: [FranchiseModule, StoreLinkModule],
  controllers: [CatalogController],
  providers: [CatalogService],
})
export class CatalogModule {}
