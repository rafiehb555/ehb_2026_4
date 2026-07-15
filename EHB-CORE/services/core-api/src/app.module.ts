import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EventBusModule } from './events/event-bus.module';
import { IntegrationBusModule } from './integration/integration-bus.module';
import { UideModule } from './uide/uide.module';
import { UgeModule } from './uge/uge.module';
import { UweModule } from './uwe/uwe.module';
import { UseModule } from './use/use.module';
import { UcreModule } from './ucre/ucre.module';
import { UppeModule } from './uppe/uppe.module';
import { UpreModule } from './upre/upre.module';
import { UneModule } from './une/une.module';
import { UkeModule } from './uke/uke.module';
import { UaeModule } from './uae/uae.module';
import { AiOceanModule } from './ai-ocean/ai-ocean.module';
import { JpsModule } from './products/jps/jps.module';
import { PlatformModule } from './platform/platform.module';
import { ContextMiddleware } from './platform/context.middleware';

/**
 * EHB Core API root module. One module per engine (Vol 6 §2).
 * Phase F FOUNDATION COMPLETE: F1 UIDE ✅ · F2 gateway/multi-tenant ✅ · F3 UGE ✅ · F4 Event Bus ✅ · F5 Integration Bus ✅.
 * Phase E COMPLETE (all 10 engines): E1 UWE ✅ · E2 USE ✅ · E3 UCRE ✅ · E4 UPPE ✅ · E5 UPRE ✅ · E6 UNE ✅ · E7 UKE ✅ · E8 UAE ✅ · E9 AI Ocean ✅.
 * Phase P (products): P1 JPS ✅ (orchestration over engines).
 * Postgres via Prisma; Mongo (UPPE/UKE) via Mongoose (Vol 6 §3). ContextMiddleware runs on every route (Vol 5 §5).
 */
@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGO_URL ?? 'mongodb://localhost:27017/ehb_core'),
    EventBusModule,
    IntegrationBusModule,
    PlatformModule,
    UideModule,
    UgeModule,
    UweModule,
    UseModule,
    UcreModule,
    UppeModule,
    UpreModule,
    UneModule,
    UkeModule,
    UaeModule,
    AiOceanModule,
    JpsModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(ContextMiddleware).forRoutes('*');
  }
}
