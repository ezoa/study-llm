import { Injectable, Logger, HttpException, HttpStatus, Inject } from '@nestjs/common';
import { MinioClient, MinioService } from 'nestjs-minio-client';

import * as crypto from 'crypto'
import { MinioConfigService } from './minio.config';
import { BufferedFile } from './dto/file.model';

@Injectable()
export class MinioClientService {
    private readonly config;
    private readonly logger: Logger;
    private readonly baseBucket;


    public get client(): MinioClient {
        return this.minio.client;
    }

    constructor(
        @Inject(MinioConfigService)
        private readonly configService: MinioConfigService,
        private readonly minio: MinioService,
    ) {
        this.config = this.configService.create()
        this.baseBucket = this.config.bucketName
        this.logger = new Logger('MinioStorageService');

    }


    public async getFileFromBase64(base64Image: string) {
        let finalImage = base64Image
        if (base64Image.includes(";base64,")) {
            let arr = base64Image.split(";base64,")
            finalImage = arr[arr.length - 1]
        }
        return Buffer.from(finalImage, 'base64')
    }

    public async upload(file: BufferedFile, baseBucket: string = this.baseBucket) {
        if (!(file.mimetype.includes('jpeg') 
            || file.mimetype.includes('png')
            || file.mimetype.includes('webp'))) {
            throw new HttpException('Error uploading file', HttpStatus.BAD_REQUEST)
        }
        let temp_filename = Date.now().toString()
        let hashedFileName = crypto.createHash('md5').update(temp_filename).digest("hex");
        let ext = file.originalname.substring(file.originalname.lastIndexOf('.'), file.originalname.length);
        const metaData = {
            'Content-Type': file.mimetype,
            'X-Amz-Meta-Testing': 1234,
        };
        let filename = hashedFileName + ext
        const fileName: string = `${filename}`;
        const fileBuffer = file.buffer;
        console.log("ready to push---*-");
        

        await this.client.putObject(baseBucket, fileName, fileBuffer, file.size, metaData)
        return `${this.config.endPoint}:${this.config.port}/${this.config.bucketName}/${filename}`
    }

    async delete(objetName: string, baseBucket: string = this.baseBucket) {
        const response = await this.client.removeObject(baseBucket, objetName)
        console.log("---- response is :: ", response);

    }
}