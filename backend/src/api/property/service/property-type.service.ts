import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';

import { Types } from 'mongoose';
import { CreateTypeDto } from '../dto/request/create-type.dto';
import { PropertyTypeRepository } from '../repository/property-type.repository';
import { PropertyTypeMapper } from '../mapper/property-type.mapper';
import { PropertyTypeDto } from '../dto/response/property-type.dto';
import { PropertyTypeEntity } from '../model/property-type.model';

@Injectable()
export class PropertyTypeService {
  private readonly logger = new Logger(PropertyTypeService.name);
  constructor(private readonly typeRepository: PropertyTypeRepository) {}

  async create(createPropertyTypeDto: CreateTypeDto): Promise<PropertyTypeDto> {
    this.logger.log(
      ` *** Property Type Creation Process started with data ; ${JSON.stringify(createPropertyTypeDto)} *** `,
    );

    const existingProperty = await this.typeRepository.findByTitle(
      createPropertyTypeDto.title,
    );
    if (existingProperty) {
      throw new ConflictException('Type already exists');
    }
    return PropertyTypeMapper.toDto(
      await this.typeRepository.create(createPropertyTypeDto),
    );
  }

  async findAll(): Promise<PropertyTypeDto[]> {
    return (await this.typeRepository.findAll()).map((item) =>
      PropertyTypeMapper.toDto(item),
    );
  }

  async findOne(id: string): Promise<PropertyTypeDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const typeProperty = await this.typeRepository.findOne(id);
    if (!typeProperty || !typeProperty.enable) {
      throw new NotFoundException(`Type with ID ${id} not found`);
    }
    return PropertyTypeMapper.toDto(typeProperty);
  }

  async getOne(id: string): Promise<PropertyTypeEntity> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const typeProperty = await this.typeRepository.findOne(id);
    if (!typeProperty || !typeProperty.enable) {
      throw new NotFoundException(`Type with ID ${id} not found`);
    }
    return (typeProperty);
  }



  async update(
    id: string,
    updateTypeDto: CreateTypeDto,
  ): Promise<PropertyTypeDto> {
    const type = await this.findOne(id);

    if (updateTypeDto.title && updateTypeDto.title !== type.title) {
      const existingType = await this.typeRepository.findByTitle(
        updateTypeDto.title,
      );
      if (existingType) {
        throw new ConflictException('Type already exists');
      }
    }

    if (!updateTypeDto.forrent) {
      updateTypeDto.forrent = null;
    }

    return PropertyTypeMapper.toDto(
      await this.typeRepository.update(id, updateTypeDto),
    );
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    await this.findOne(id);
    await this.typeRepository.remove(id);
  }
}
