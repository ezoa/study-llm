import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UserEntity, UserSchema } from "./model/user.model";
import { UserController } from "./controller/user.controller";
import { UserService } from "./service/user.service";
import { UserRepository } from "./repository/user.repository";
import { UserMapper } from "./mapper/user.mapper";
import { PasswordService } from "./service/password.service";
import { AuthController } from "./controller/auth.controller";
import { AuthService } from "./service/auth.service";
import { JwtModule } from "@nestjs/jwt";


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: UserEntity.name, schema: UserSchema },
    ]),
    JwtModule.register({
      global: true,
    }),
  ],
  controllers: [UserController, AuthController],
  providers: [UserService, UserRepository, UserMapper, PasswordService, AuthService],
  exports: [UserService],
})
export class UsersModule { }