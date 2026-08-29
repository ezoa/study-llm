import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ProducerService } from './services/producer.service';
import { RedisCacheService } from './redis-cache.service';

@Module({
  imports: [
    BullModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        connection: {
          host: configService.get('REDIS_HOST'),
          port: configService.get<number>('REDIS_PORT'),
        },
      }),
      inject: [ConfigService],
    })
  ],
})
export class DefaultBullModule {}

//----------------------------------------

@Module({
  imports: [
    BullModule.registerQueue(
      { name: 'subscriptionQueue' },
      { name: 'paymentQueue' },
      { name: 'notificationQueue' },
      { name: 'statsQueue' },
    ),
  ],
  exports: [BullModule],
})
export class QueueModule {}

//----------------------------------------

@Module({
  imports: [QueueModule],
  providers: [ProducerService],
  exports: [ProducerService],
})
export class ProducerModule {}



//----------------------------------------

@Module({
  imports: [DefaultBullModule],
  providers: [RedisCacheService],
  exports: [RedisCacheService],
})
export class SimpleCacheModule {}
