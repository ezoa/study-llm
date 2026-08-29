import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { getEnvPath } from './common/helper/env.helper';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './common/database/database.module';
import { PropertysModule } from './api/property/property.module';
import { AdminModule } from './api/admin/admin.module';
import { SubscriptionModule } from './api/subscription/subscription.module';
import { BookingModule } from './api/booking/booking.module';
import { TemplateModule } from './api/template/template.module';
import { CronModule } from './cron/cron.module';
import { DefaultBullModule } from './common/cache/cache.module';
import { EventsModule } from './events/events.module';
import { ZoneModule } from './api/zone/zone.module';
import { VisiteurModule } from './api/visiteur/visiteur.module';
import { AgentModule } from './api/agent/agent.module';
import { PublicationModule } from './api/publication/publication.module';


const envFilePath: string = getEnvPath(`${__dirname}/common/env`);

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath, isGlobal: true }),
    DatabaseModule.forRoot(),
    DefaultBullModule,
    CronModule,
    EventsModule,
    PropertysModule,
    SubscriptionModule,
    VisiteurModule,
    AgentModule,
    AdminModule,
    BookingModule,
    TemplateModule,
    PublicationModule,
    ZoneModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
