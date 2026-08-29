import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";

import { Types } from "mongoose";
import { PropertyFeatureRepository } from "../repository/property-feature.repository";
import { CreateFeatureDto } from "../dto/request/create-feature.dto";
import { PropertyFeatureDto } from "../dto/response/property-feature.dto";
import { PropertyFeatureMapper } from "../mapper/property-feature.mapper";


@Injectable()
export class PropertyFeatureService {
  constructor(
    private readonly featureRepository: PropertyFeatureRepository,
  ) {}

  async create(createPropertyFeatureDto: CreateFeatureDto): Promise<PropertyFeatureDto> {
    const existingProperty = await this.featureRepository.findByTitle(createPropertyFeatureDto.title);
    if (existingProperty) {
      throw new ConflictException('Feature already exists');
    }
    return PropertyFeatureMapper.toDto(await this.featureRepository.create(createPropertyFeatureDto));
  }

  async findAll(): Promise<PropertyFeatureDto[]> {
    return (await this.featureRepository.findAll()).map(item => PropertyFeatureMapper.toDto(item));
  }

  async findOne(id: string): Promise<PropertyFeatureDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const user = await this.featureRepository.findOne(id);
    if (!user || !user.enable) {
      throw new NotFoundException(`Feature with ID ${id} not found`);
    }
    return PropertyFeatureMapper.toDto(user);
  }



  
  async update(id: string, updateFeatureDto: CreateFeatureDto): Promise<PropertyFeatureDto> {
    const feature = await this.findOne(id);

    if (updateFeatureDto.title && updateFeatureDto.title !== feature.title) {
      const existingFeature = await this.featureRepository.findByTitle(updateFeatureDto.title);
      if (existingFeature) {
        throw new ConflictException('Feature already exists');
      }
    }

    return  PropertyFeatureMapper.toDto(await this.featureRepository.update(id, updateFeatureDto));
  }
  

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }
    
    await this.findOne(id);
    await this.featureRepository.remove(id);
  }


}
