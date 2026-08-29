import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  PropertyViewCountDocument,
  PropertyViewCountEntity,
} from '../model/property-view-count.model';
import { CreateTypeDto } from '../dto/request/create-type.dto';
import { addDays } from 'date-fns';

@Injectable()
export class PropertyViewCountRepository {
  constructor(
    @InjectModel(PropertyViewCountEntity.name)
    private readonly viewCountModel: Model<PropertyViewCountDocument>,
  ) {}

  async create(
    propertyId: string,
    userId: string,
    fingerprint: string,
    ip: string,
  ): Promise<PropertyViewCountDocument> {
    const createdProperty = new this.viewCountModel({
      userId,
      fingerprint,
      ip,
      propertyId,
      expiry: addDays(new Date(), 2),
    });
    return await createdProperty.save();
  }

  async findAll(): Promise<PropertyViewCountDocument[]> {
    return this.viewCountModel.find({ enable: true }).exec();
  }

  async findOne(id: string): Promise<PropertyViewCountDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.viewCountModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByPropertyAndAllParams(
    propertyId: string,
    userId: string,
    fingerprint: string,
    ip: string,
  ): Promise<PropertyViewCountDocument> {
    const query: any = { propertyId };
    if (userId) {
      query.userId = userId;
    } else {
      query.$or = [{ fingerprint }, { ip }];
    }
    return this.viewCountModel.findOne(query).exec();
  }

  async update(
    id: string,
    updateTypeDto: CreateTypeDto,
  ): Promise<PropertyViewCountDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.viewCountModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateTypeDto, { new: true })
      .exec();
  }

  async updateAllParams(
    id: string,
    userId: string,
    fingerprint: string,
    ip: string,
  ): Promise<PropertyViewCountDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.viewCountModel
      .findByIdAndUpdate(
        new Types.ObjectId(id),
        {
          userId,
          fingerprint,
          ip,
        },
        { new: true },
      )
      .exec();
  }


    async findCompareByExpiryDate(date: Date): Promise<PropertyViewCountDocument[]> {
      return this.viewCountModel.find({
        enable: true, // Only enabled views
        expiry: { $lt: date }, // Expiry date before the provided date
      })
      .exec();
    }
  

  async updateEntity(
    id: string,
    updateAllProperty: PropertyViewCountEntity,
  ): Promise<PropertyViewCountDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.viewCountModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllProperty, {
        new: true,
      })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.viewCountModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
