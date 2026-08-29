import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { getEnvPath } from './common/helper/env.helper';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './common/database/database.module';
import { UsersModule } from './api/user/user.module';
import { PropertysModule } from './api/property/property.module';
import { AdminModule } from './api/admin/admin.module';
import { SubscriptionModule } from './api/subscription/subscription.module';
import { CronModule } from './cron/cron.module';
import { DefaultBullModule } from './common/cache/cache.module';
import { EventsModule } from './events/events.module';


const envFilePath: string = getEnvPath(`${__dirname}/common/env`);

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath, isGlobal: true }),
    DatabaseModule.forRoot(),
    DefaultBullModule,
    CronModule,
    EventsModule,
    UsersModule,
    PropertysModule,
    SubscriptionModule,
    AdminModule
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
