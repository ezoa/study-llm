import { Inject, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from "@nestjs/typeorm";


@Injectable()
export class PostgresConfig implements TypeOrmOptionsFactory {
  @Inject(ConfigService)
  private readonly config: ConfigService;

  public createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: 'postgres',
      host: this.config.get<string>('PG_DB_HOST'),
      port: this.config.get<number>('PG_DB_PORT'),
      database: this.config.get<string>('PG_DB_NAME'),
      username: this.config.get<string>('PG_DB_USER'),
      password: this.config.get<string>('PG_DB_PASSWORD'),
      migrations: ['dist/migrations/*.{ts,js}'],
      migrationsTableName: 'typeorm_migrations',
      autoLoadEntities: true,
      logger: "simple-console",
      synchronize: true, // never use TRUE in production!
    };
  }
}