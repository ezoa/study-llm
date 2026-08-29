import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { JwtModule } from "@nestjs/jwt";
import { AdminEntity, AdminSchema } from "./model/admin.model";
import { AdminController } from "./controller/admin.controller";
import { AuthAdminController } from "./controller/auth-admin.controller";
import { AuthAdminService } from "./service/auth-admin.service";
import { AdminService } from "./service/admin.service";
import { AdminRepository } from "./repository/admin.repository";
import { AdminMapper } from "./mapper/admin.mapper";
import { PasswordService } from "src/common/service/password.service";


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: AdminEntity.name, schema: AdminSchema },
    ]),
    JwtModule.register({
      global: true,
    }),
  ],
  controllers: [AdminController, AuthAdminController],
  providers: [
    AdminService, AdminRepository, AdminMapper,
    PasswordService, AuthAdminService],
  exports: [ AdminService ],
})
export class AdminModule { }