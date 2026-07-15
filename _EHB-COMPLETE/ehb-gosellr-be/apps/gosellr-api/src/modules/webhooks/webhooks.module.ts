import { Module } from '@nestjs/common';
import { WebhooksController } from './webhooks.controller';
import { WebhooksService } from './webhooks.service';
import { ProductsModule } from '../products/products.module';
import { StoreModule } from '../store/store.module';

@Module({
  imports: [ProductsModule, StoreModule],
  controllers: [WebhooksController],
  providers: [WebhooksService],
})
export class WebhooksModule {}
