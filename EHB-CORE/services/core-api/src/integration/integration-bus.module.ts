import { Global, Module } from '@nestjs/common';
import { IntegrationBus } from './integration-bus';
import { SecretStore } from './secret-store';
import { INTEGRATION_ADAPTERS } from './adapter.port';
import {
  ConsoleMessagingAdapter,
  NullChainAnchorAdapter,
} from './adapters/skeleton.adapters';

/**
 * F5 — Integration Bus. Global so any engine can inject it. Skeleton adapters are
 * registered now; real providers replace them behind the same port in later phases.
 */
@Global()
@Module({
  providers: [
    SecretStore,
    ConsoleMessagingAdapter,
    NullChainAnchorAdapter,
    {
      provide: INTEGRATION_ADAPTERS,
      useFactory: (
        messaging: ConsoleMessagingAdapter,
        chain: NullChainAnchorAdapter,
      ) => [messaging, chain],
      inject: [ConsoleMessagingAdapter, NullChainAnchorAdapter],
    },
    IntegrationBus,
  ],
  exports: [IntegrationBus, SecretStore],
})
export class IntegrationBusModule {}
