import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { JwtStrategy } from "./jwt.strategy";
import { GoogleStrategy } from "./google.strategy";


@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' })
  ],
  controllers: [],
  providers: [JwtStrategy, GoogleStrategy],
  exports: [PassportModule, JwtStrategy, GoogleStrategy],
})
export class CustomPassportModule { }