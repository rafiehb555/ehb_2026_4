import { Global, Module } from '@nestjs/common';
import { EventBus } from './event-bus';

/** Global so any engine can inject EventBus without importing a module. */
@Global()
@Module({
  providers: [EventBus],
  exports: [EventBus],
})
export class EventBusModule {}
