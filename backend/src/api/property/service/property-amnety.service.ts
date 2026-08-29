import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Types } from 'mongoose';
import { CreateAmnetyDto } from '../dto/request/create-amnety.dto';
import { PropertyAmnetyRepository } from '../repository/property-amnety.repository';
import { PropertyAmnetyMapper } from '../mapper/property-amnety.mapper';
import { PropertyAmnetyDto } from '../dto/response/property-amnety.dto';

@Injectable()
export class PropertyAmnetyService {
  constructor(private readonly amnetyRepository: PropertyAmnetyRepository) {}

  async create(
    createPropertyAmnetyDto: CreateAmnetyDto,
  ): Promise<PropertyAmnetyDto> {
    const existingProperty = await this.amnetyRepository.findByNom(
      createPropertyAmnetyDto.nom,
    );
    if (existingProperty) {
      throw new ConflictException('Commodité already exists');
    }
    return PropertyAmnetyMapper.toDto(
      await this.amnetyRepository.create(createPropertyAmnetyDto),
    );
  }

  async findAll(): Promise<PropertyAmnetyDto[]> {
    return (await this.amnetyRepository.findAll()).map((item) =>
      PropertyAmnetyMapper.toDto(item),
    );
  }

  async findOne(id: string): Promise<PropertyAmnetyDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const user = await this.amnetyRepository.findOne(id);
    if (!user || !user.enable) {
      throw new NotFoundException(`Amnety with ID ${id} not found`);
    }
    return PropertyAmnetyMapper.toDto(user);
  }

  async findByList(ids: string[]): Promise<PropertyAmnetyDto[]> {
    for (let index = 0; index < ids.length; index++) {
      const element = ids[index];
      if (!Types.ObjectId.isValid(element)) {
        throw new BadRequestException('iD de commodité invalide');
      }
    }

    const comodites = await this.amnetyRepository.findList(ids);
    if (!comodites) {
      throw new NotFoundException(`Aucune comm`);
    }
    return comodites.map(comodite => PropertyAmnetyMapper.toDto(comodite)) ;
  }

  async update(
    id: string,
    updateAmnetyDto: CreateAmnetyDto,
  ): Promise<PropertyAmnetyDto> {
    const amnety = await this.findOne(id);

    if (updateAmnetyDto.nom && updateAmnetyDto.nom !== amnety.nom) {
      const existingAmnety = await this.amnetyRepository.findByNom(
        updateAmnetyDto.nom,
      );
      if (existingAmnety) {
        throw new ConflictException('Commodité already exists');
      }
    }

    return PropertyAmnetyMapper.toDto(
      await this.amnetyRepository.update(id, updateAmnetyDto),
    );
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    await this.findOne(id);
    await this.amnetyRepository.remove(id);
  }
}
