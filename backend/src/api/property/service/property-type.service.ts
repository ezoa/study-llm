import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";

import { Types } from "mongoose";
import { CreateTypeDto } from "../dto/request/create-type.dto";
import { PropertyTypeRepository } from "../repository/property-type.repository";
import { PropertyTypeMapper } from "../mapper/property-type.mapper";
import { PropertyTypeDto } from "../dto/response/property-type.dto";

@Injectable()
export class PropertyTypeService {
  constructor(
    private readonly typeRepository: PropertyTypeRepository,
  ) {}

  async create(createPropertyTypeDto: CreateTypeDto): Promise<PropertyTypeDto> {
    const existingProperty = await this.typeRepository.findByTitle(createPropertyTypeDto.title);
    if (existingProperty) {
      throw new ConflictException('Type already exists');
    }
    return PropertyTypeMapper.toDto(await this.typeRepository.create(createPropertyTypeDto));
  }

  async findAll(): Promise<PropertyTypeDto[]> {
    return (await this.typeRepository.findAll()).map(item => PropertyTypeMapper.toDto(item));
  }

  async findOne(id: string): Promise<PropertyTypeDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const user = await this.typeRepository.findOne(id);
    if (!user || !user.enable) {
      throw new NotFoundException(`Type with ID ${id} not found`);
    }
    return PropertyTypeMapper.toDto(user);
  }



  
  async update(id: string, updateTypeDto: CreateTypeDto): Promise<PropertyTypeDto> {
    const type = await this.findOne(id);

    if (updateTypeDto.title && updateTypeDto.title !== type.title) {
      const existingType = await this.typeRepository.findByTitle(updateTypeDto.title);
      if (existingType) {
        throw new ConflictException('Type already exists');
      }
    }

    return  PropertyTypeMapper.toDto(await this.typeRepository.update(id, updateTypeDto));
  }
  

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }
    
    await this.findOne(id);
    await this.typeRepository.remove(id);
  }


}
