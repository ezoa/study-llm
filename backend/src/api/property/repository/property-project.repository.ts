import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PropertyProjectDocument, PropertyProjectEntity } from '../model/property-project.model';

@Injectable()
export class PropertyProjectRepository {
  constructor(
    @InjectModel(PropertyProjectEntity.name)
    private readonly propertyProjectModel: Model<PropertyProjectDocument>,
  ) {}

  async create(data: Partial<PropertyProjectEntity>): Promise<PropertyProjectEntity> {
    const created = new this.propertyProjectModel(data);
    return created.save();
  }

  async findAll(): Promise<PropertyProjectEntity[]> {
    return this.propertyProjectModel.find().exec();
  }

  async findById(id: string): Promise<PropertyProjectEntity | null> {
    return this.propertyProjectModel.findById(id).exec();
  }

  async update(id: string, data: Partial<PropertyProjectEntity>): Promise<PropertyProjectEntity | null> {
    return this.propertyProjectModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<PropertyProjectEntity | null> {
    return this.propertyProjectModel.findByIdAndDelete(id).exec();
  }
} 