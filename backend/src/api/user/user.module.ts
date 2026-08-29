import { Module } from "@nestjs/common";
import { UserEntity } from "./model/user.model";
import { UserController } from "./controller/user.controller";
import { UserService } from "./service/user.service";
import { UserMapper } from "./mapper/user.mapper";
import { PasswordService } from "../../common/service/password.service";
import { AuthController } from "./controller/auth.controller";
import { AuthService } from "./service/auth.service";
import { JwtModule } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AgencyEntity } from "./model/agency.model";
import { AgencyController } from "./controller/agency.controller";
import { AgencyService } from "./service/agency.service";
import { AgencyMapper } from "./mapper/agency.mapper";


@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      AgencyEntity
  ]),
    JwtModule.register({
      global: true,
    }),
  ],
  controllers: [
    UserController, 
    AuthController,
    AgencyController
  ],
  providers: [
    UserService, UserMapper, 
    AgencyService, AgencyMapper,
    PasswordService, AuthService],
  
})
export class UsersModule { }