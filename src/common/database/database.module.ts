import { DynamicModule, Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { MongooseModule } from '@nestjs/mongoose';


@Module({})
export class DatabaseModule {
  static async forRoot(): Promise<DynamicModule> {
    return {
      module: DatabaseModule,
      imports: [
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
      exports: [MongooseModule],
    };
  }

}