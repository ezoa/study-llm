import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { StorageModule } from 'src/common/storage/storage.module';
import { AgentEntity, AgentSchema } from './model/agent.model';
import { AgencyEntity, AgencySchema } from './model/agency.model';
import { JoinRequestEntity, JoinRequestSchema } from './model/join-request.model';
import { AgentController } from './controller/agent.controller';
import { AgentAuthController } from './controller/agent-auth.controller';
import { AgentGoogleAuthController } from './controller/agent-google-auth.controller';
import { AgencyController } from './controller/agency.controller';
import { JoinRequestController } from './controller/join-request.controller';
import { AgentService } from './service/agent.service';
import { AgentAuthService } from './service/agent-auth.service';
import { AgentGoogleAuthService } from './service/agent-google-auth.service';
import { AgencyService } from './service/agency.service';
import { JoinRequestService } from './service/join-request.service';
import { AgentRepository } from './repository/agent.repository';
import { AgencyRepository } from './repository/agency.repository';
import { JoinRequestRepository } from './repository/join-request.repository';
import { AgentMapper } from './mapper/agent.mapper';
import { AgencyMapper } from './mapper/agency.mapper';
import { JoinRequestMapper } from './mapper/join-request.mapper';
import { CustomPassportModule } from 'src/common/guards/passport.module';
import { ProducerModule } from 'src/common/cache/cache.module';
import { HtmlGeneratorModule } from 'src/common/html/html.module';
import { CommonAppModule } from 'src/common/common.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: AgentEntity.name, schema: AgentSchema },
      { name: AgencyEntity.name, schema: AgencySchema },
      { name: JoinRequestEntity.name, schema: JoinRequestSchema },
    ]),
    JwtModule.register({
      global: true,
    }),
    StorageModule,
    CustomPassportModule,
    ProducerModule,
    HtmlGeneratorModule,
    CommonAppModule,
  ],
  controllers: [
    AgentController,
    AgentAuthController,
    AgentGoogleAuthController,
    AgencyController,
    JoinRequestController,
  ],
  providers: [
    AgentService,
    AgentAuthService,
    AgentGoogleAuthService,
    AgencyService,
    JoinRequestService,
    AgentRepository,
    AgencyRepository,
    JoinRequestRepository,
    AgentMapper,
    AgencyMapper,
    JoinRequestMapper,
  ],
  exports: [
    AgentService,
    AgentAuthService,
    AgencyService,
    JoinRequestService,
    AgentRepository,
    AgencyRepository,
    JoinRequestRepository,
    AgentMapper,
    AgencyMapper,
    JoinRequestMapper,
  ],
})
export class AgentModule {}
