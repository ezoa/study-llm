import { Module } from '@nestjs/common';
import { UsersModule } from 'src/api/user/user.module';
import { SubscriptionModule } from 'src/api/subscription/subscription.module';
import { PropertysModule } from 'src/api/property/property.module';
import { SubscriptionHandlerEvent } from './services/subscription.handler';
import { QueueModule } from 'src/common/cache/cache.module';
import { PropertyHandlerEvent } from './services/property.handler';

@Module({
  imports: [
    QueueModule,
    UsersModule,
    SubscriptionModule,
    PropertysModule
  ],
  providers: [
    SubscriptionHandlerEvent,
    PropertyHandlerEvent
  ]
})
export class EventsModule {}
