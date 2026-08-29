import { DynamicModule, Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { MongooseModule } from '@nestjs/mongoose';
import { TypeOrmModule } from "@nestjs/typeorm";
import { PostgresConfig } from "./postgres.config";


@Module({})
export class DatabaseModule {
  static async forRoot(): Promise<DynamicModule> {
    return {
      module: DatabaseModule,
      imports: [
        TypeOrmModule.forRootAsync({ useClass: PostgresConfig }),
        MongooseModule.forRootAsync({
            inject : [ConfigService],
            useFactory : (configService: ConfigService) => {
                return {
                   uri : configService.get("DATABASE_HOST"),
                   dbName : configService.get("DATABASE_NAME")
                }
            }
        })
      ],
      exports: [MongooseModule, TypeOrmModule],
    };
  }

}