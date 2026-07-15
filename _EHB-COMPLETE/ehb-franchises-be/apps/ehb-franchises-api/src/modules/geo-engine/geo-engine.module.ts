import { Module } from '@nestjs/common';
import { FranchiseModule } from '../franchise/franchise.module';
import { StoreLinkModule } from '../store-link/store-link.module';
import { GeoEngineService } from './geo-engine.service';

@Module({
  imports: [FranchiseModule, StoreLinkModule],
  providers: [GeoEngineService],
  exports: [GeoEngineService],
})
export class GeoEngineModule {}
