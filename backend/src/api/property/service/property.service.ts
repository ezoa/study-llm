import { BadRequestException, ConflictException, Inject, Injectable, Logger, NotFoundException } from "@nestjs/common";

import { Types } from "mongoose";
import { PropertyDto } from "../dto/response/property.dto";
import { PropertyMapper } from "../mapper/property.mapper";
import { PropertyRepository } from "../repository/property.repository";
import { MinioClientService } from "src/common/storage/minio/minio.service";
import { CreatePropertyDto } from "../dto/request/create-property.dto";
import { getFileSize } from "src/common/helper/functions.helper";



@Injectable()
export class PropertyService {

  private readonly logger = new Logger(PropertyService.name);
  constructor(
    private readonly proprieteRepository: PropertyRepository,
    @Inject(MinioClientService)
    private minioService: MinioClientService
  ) {}

  async create(createPropertyDto: CreatePropertyDto): Promise<PropertyDto> {
    this.logger.log(` *** Property Creation Process started with data ; ${JSON.stringify(createPropertyDto)} *** `)
    const existingProperty = await this.proprieteRepository.findByTitle(createPropertyDto.title);
    if (existingProperty) {
      throw new ConflictException('Email already exists');
    }

    let urls = await this.handleFiles(createPropertyDto.contents, createPropertyDto);


    const userToCreate = {
      ...createPropertyDto,
      images: urls,
    };
    
    return PropertyMapper.toDto(await this.proprieteRepository.create(userToCreate));
  }

  async findAll(): Promise<PropertyDto[]> {
    return (await this.proprieteRepository.findAll()).map(item => PropertyMapper.toDto(item));
  }

  async findOne(id: string): Promise<PropertyDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const user = await this.proprieteRepository.findOne(id);
    if (!user || !user.enable) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }
    return PropertyMapper.toDto(user);
  }

  

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }
    
    await this.findOne(id);
    await this.proprieteRepository.remove(id);
  }


  
  private async handleFiles(contents: string[], body: CreatePropertyDto) {
    let urls = [];
    for (let ind = 0; ind < contents.length; ind++) {
      this.logger.log(" ---  ready to store file");
      let fileName = `img_${body.title}_${ind + 1}.png`;
      const base64Image = contents[ind];
      const fileBuffer = await this.minioService.getFileFromBase64(base64Image);
      this.logger.log(`file buffer for index [${ind}] :  `, fileBuffer);
      let result_url = await this.minioService.upload({
        buffer: fileBuffer,
        size: getFileSize(base64Image.length),
        mimetype: "image/png",
        fieldname: fileName,
        originalname: fileName,
        encoding: ''
      });
      urls.push(result_url);
    }
    this.logger.log("link are :: ", urls);
    return urls;
  }
}
