import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ProductsModule } from './modules/products/products.module';
import { PssClientModule } from './modules/pss-client/pss-client.module';
import { JpsClientModule } from './modules/jps-client/jps-client.module';
import { WebhooksModule } from './modules/webhooks/webhooks.module';
import { EmailModule } from './modules/email/email.module';
import { StoreModule } from './modules/store/store.module';
import { RiderModule } from './modules/rider/rider.module';
import { CartModule } from './modules/cart/cart.module';
import { OrdersModule } from './modules/orders/orders.module';
import { DeliveryRequestsModule } from './modules/delivery-requests/delivery-requests.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { HomeModule } from './modules/home/home.module';
import { WishlistModule } from './modules/wishlist/wishlist.module';
// Re-enabled with --verbose build to surface the actual TS error.
import { UploadsModule } from './modules/uploads/uploads.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    PrismaModule,
    AuthModule,
    UsersModule,
    ProductsModule,
    PssClientModule,
    JpsClientModule,
    WebhooksModule,
    EmailModule,
    StoreModule,
    RiderModule,
    CartModule,
    OrdersModule,
    DeliveryRequestsModule,
    NotificationsModule,
    HomeModule,
    WishlistModule,
    UploadsModule,
  ],
})
export class AppModule {}
