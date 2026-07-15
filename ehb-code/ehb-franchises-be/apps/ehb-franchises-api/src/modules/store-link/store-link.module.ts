import { Module } from '@nestjs/common';
import { StoreLinkService } from './store-link.service';

@Module({
  providers: [StoreLinkService],
  exports: [StoreLinkService],
})
export class StoreLinkModule {}
