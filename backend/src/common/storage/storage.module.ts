import { Module } from '@nestjs/common';
import { MinioModule } from 'nestjs-minio-client';
import { MinioConfigService } from './minio/minio.config';
import { ConfigService } from '@nestjs/config';
import { MinioClientService } from './minio/minio.service';


@Module({
    imports: [
        MinioModule.registerAsync({
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => {
                return {
                    useSSL: false,
                    endPoint: configService.get<string>('MINIO_ENDPOINT'),
                    port: 1 * configService.get<number>('MINIO_PORT'),
                    accessKey: configService.get<string>('MINIO_ACCESSKEY'),
                    secretKey: configService.get<string>('MINIO_SECRETKEY'),
                }
            }
        })
    ],
    providers: [ConfigService, MinioConfigService, MinioClientService],
    exports: [MinioClientService]
})
export class StorageModule { }