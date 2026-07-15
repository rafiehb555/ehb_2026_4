import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { PssClientModule } from '../pss-client/pss-client.module';
import { JpsClientModule } from '../jps-client/jps-client.module';
import { FranchisesClientModule } from '../franchises-client/franchises-client.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    PssClientModule,
    JpsClientModule,
    FranchisesClientModule,
    AuthModule,
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}
