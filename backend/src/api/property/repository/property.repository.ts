import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { PropertyDocument, PropertyEntity } from '../model/property.model';
import { CreatePropertyDto } from '../dto/request/create-property.dto';

@Injectable()
export class PropertyRepository {
  constructor(
    @InjectModel(PropertyEntity.name)
    private readonly propertyModel: Model<PropertyDocument>,
  ) {}

  async create(
    createPropertyDto: CreatePropertyDto,
  ): Promise<PropertyDocument> {
    createPropertyDto.enable = true;
    const createdProperty = new this.propertyModel(createPropertyDto);
    return await createdProperty.save();
  }

  async count(query?: any) {
    const { page, limit, ...rest } = query;
    return this.propertyModel.countDocuments(rest);
  }

  async findAll(query: any, sort?: any): Promise<PropertyDocument[]> {
    const { page, limit, ...rest } = query;
    return this.propertyModel
      .find(rest)
      .sort(sort)
      .populate('propertyType')
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }

  async findByOwner(ownerId: string): Promise<PropertyDocument[]> {
    return this.propertyModel.find({ ownerId: ownerId, enable: true }).exec();
  }

  async findByAgency(agencyId: string): Promise<PropertyDocument[]> {
    return this.propertyModel
      .find({ agencyCode: agencyId, enable: true })
      .exec();
  }

  async findByIdList(idList: string[]): Promise<PropertyDocument[]> {
    return this.propertyModel
      .find({ _id: { $in: idList }, enable: true })
      .exec();
  }

  async findByType(type: string): Promise<PropertyDocument[]> {
    return this.propertyModel
      .find({ 'propertyType.id': type, enable: true, isDisplayed: true })
      .sort({ updatedAt: -1 })
      .exec();
  }

  async findOne(id: string): Promise<PropertyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.propertyModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByTitle(title: string): Promise<PropertyDocument> {
    return this.propertyModel.findOne({ title }).exec();
  }

  async update(
    id: string,
    updatePropertyDto: CreatePropertyDto,
  ): Promise<PropertyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.propertyModel
      .findByIdAndUpdate(new Types.ObjectId(id), updatePropertyDto, {
        new: true,
      })
      .exec();
  }

  async updateEntity(
    id: string,
    updateAllProperty: PropertyEntity,
  ): Promise<PropertyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.propertyModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllProperty, {
        new: true,
      })
      .exec();
  }

  async saveEntities(
    updateAllProperty: PropertyEntity[],
  ): Promise<PropertyDocument[]> {
    const bulkOps = updateAllProperty.map((property) => ({
      updateOne: {
        filter: { _id: property._id }, // Assuming each entity has an _id field
        update: { $set: property }, // Updates all fields from the entity
        upsert: true, // Optional: creates if doesn't exist
      },
    }));

    await this.propertyModel.bulkWrite(bulkOps);
    const ids = updateAllProperty.map((p) => p._id);
    return this.propertyModel.find({ _id: { $in: ids } }).exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.propertyModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
