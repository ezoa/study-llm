import { Module } from '@nestjs/common';
import { UsersModule } from 'src/api/user/user.module';
import { SubscriptionModule } from 'src/api/subscription/subscription.module';
import { PropertysModule } from 'src/api/property/property.module';
import { SubscriptionCronService } from './services/subscription.cron';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    UsersModule,
    SubscriptionModule,
    PropertysModule
  ],
  providers: [
    SubscriptionCronService
  ]
})
export class CronModule {}
