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
      .populate('typePropriete')
      .populate('agent')
      .populate('agency')
      .populate('commodites')
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }

  async findByOwner(ownerId: string): Promise<PropertyDocument[]> {
    return this.propertyModel.find({ ownerId: ownerId, enable: true }).exec();
  }

  async findByAgent(agentId: string): Promise<PropertyDocument[]> {
    return this.propertyModel
      .find({ agent: new Types.ObjectId(agentId), enable: true })
      .populate('agent')
      .populate('agency')
      .exec();
  }

  async findByAgency(agencyId: string): Promise<PropertyDocument[]> {
    return this.propertyModel
      .find({ agency: new Types.ObjectId(agencyId), enable: true })
      .populate('agent')
      .populate('agency')
      .exec();
  }

  async findByIdList(idList: string[]): Promise<PropertyDocument[]> {
    return this.propertyModel
      .find({ _id: { $in: idList }, enable: true })
      .populate('agent')
      .populate('agency')
      .exec();
  }

  async findByType(type: string): Promise<PropertyDocument[]> {
    return this.propertyModel
      .find({ 'typePropriete': new Types.ObjectId(type), enable: true })
      .populate('typePropriete')
      .populate('agent')
      .populate('agency')
      .populate('commodites')
      .sort({ updatedAt: -1 })
      .exec();
  }

  async findOne(id: string): Promise<PropertyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.propertyModel
      .findById(new Types.ObjectId(id))
      .populate('typePropriete')
      .populate('agent')
      .populate('agency')
      .populate('commodites')
      .exec();
  }

  async findByNom(nom: string): Promise<PropertyDocument> {
    return this.propertyModel.findOne({ nom }).exec();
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
      .populate('typePropriete')
      .populate('agent')
      .populate('agency')
      .populate('commodites')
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
      .populate('typePropriete')
      .populate('agent')
      .populate('agency')
      .populate('commodites')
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
    return this.propertyModel
      .find({ _id: { $in: ids } })
      .populate('typePropriete')
      .populate('agent')
      .populate('agency')
      .populate('commodites')
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.propertyModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
