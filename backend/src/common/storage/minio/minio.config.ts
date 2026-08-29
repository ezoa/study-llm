import { Injectable, Inject, ConfigurableModuleOptionsFactory } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MinioClient } from 'nestjs-minio-client';

@Injectable()
export class MinioConfigService implements ConfigurableModuleOptionsFactory<MinioClient, "create"> {


  @Inject(ConfigService)
  private readonly config: ConfigService;

  create: any = () => {
    return {
      useSSL: false,
      endPoint: this.config.get<string>('MINIO_ENDPOINT'),
      port: this.config.get<number>('MINIO_PORT'),
      accessKey: this.config.get<string>('MINIO_ACCESSKEY'),
      secretKey: this.config.get<string>('MINIO_SECRETKEY'),
      bucketName: this.config.get<string>('MINIO_BUCKET'),
    }
  }
}