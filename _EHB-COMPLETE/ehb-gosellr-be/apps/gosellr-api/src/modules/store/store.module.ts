import { Module } from '@nestjs/common';
import { StoreService } from './store.service';
import { StoreController } from './store.controller';
import { PssClientModule } from '../pss-client/pss-client.module';
import { JpsClientModule } from '../jps-client/jps-client.module';
import { FranchisesClientModule } from '../franchises-client/franchises-client.module';
import { AuthModule } from '../auth/auth.module';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    PssClientModule,
    JpsClientModule,
    FranchisesClientModule,
    AuthModule,
    UsersModule,
  ],
  controllers: [StoreController],
  providers: [StoreService],
  exports: [StoreService],
})
export class StoreModule {}
