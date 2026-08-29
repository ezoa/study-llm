import { Module } from "@nestjs/common";
import { UserEntity, UserSchema } from "./model/user.model";
import { UserController } from "./controller/user.controller";
import { UserService } from "./service/user.service";
import { UserMapper } from "./mapper/user.mapper";
import { PasswordService } from "../../common/service/password.service";
import { AuthController } from "./controller/auth.controller";
import { AuthService } from "./service/auth.service";
import { JwtModule } from "@nestjs/jwt";
import { AgencyEntity, AgencySchema } from "./model/agency.model";
import { AgencyController } from "./controller/agency.controller";
import { AgencyService } from "./service/agency.service";
import { AgencyMapper } from "./mapper/agency.mapper";
import { MongooseModule } from "@nestjs/mongoose";
import { UserRepository } from "./repository/user.repository";
import { AgencyRepository } from "./repository/agency.repository";
import { UserStatsController } from "./controller/user-stats.controller";
import { AgentEntity, AgentSchema } from './model/agent.model';
import { AgentController } from "./controller/agent.controller";
import { AgentService } from "./service/agent.service";
import { AgentMapper } from "./mapper/agent.mapper";
import { AgentRepository } from "./repository/agent.repository";


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: UserEntity.name, schema: UserSchema },
      { name: AgencyEntity.name, schema: AgencySchema },
      { name: AgentEntity.name, schema: AgentSchema },
    ]),
   
    JwtModule.register({
      global: true,
    }),
  ],
  controllers: [
    UserController, 
    UserStatsController,
    AuthController,
    AgencyController,
    AgentController
  ],
  providers: [
    UserService, UserMapper, UserRepository, 
    AgencyService, AgencyMapper, AgencyRepository,
    PasswordService, AuthService, AgentService, AgentMapper, AgentRepository],
  exports: [UserService],
})
export class UsersModule { }