import { Injectable } from '@nestjs/common';
import { PropertyProjectRepository } from '../repository/property-project.repository';
import { PropertyProjectEntity } from '../model/property-project.model';

@Injectable()
export class PropertyProjectService {
  constructor(private readonly propertyProjectRepository: PropertyProjectRepository) {}

  create(data: Partial<PropertyProjectEntity>) {
    return this.propertyProjectRepository.create(data);
  }

  findAll() {
    return this.propertyProjectRepository.findAll();
  }

  findById(id: string) {
    return this.propertyProjectRepository.findById(id);
  }

  update(id: string, data: Partial<PropertyProjectEntity>) {
    return this.propertyProjectRepository.update(id, data);
  }

  delete(id: string) {
    return this.propertyProjectRepository.delete(id);
  }
} 