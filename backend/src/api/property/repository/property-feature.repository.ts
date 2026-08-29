import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { PropertyFeatureDocument, PropertyFeatureEntity } from "../model/property-feature.model";
import { CreateFeatureDto } from "../dto/request/create-feature.dto";

@Injectable()
export class PropertyFeatureRepository {
  constructor(
    @InjectModel(PropertyFeatureEntity.name) private readonly amnetiesModel: Model<PropertyFeatureDocument>,
  ) { }


  async create(createFeatureDto: CreateFeatureDto): Promise<PropertyFeatureDocument> {
    const createdProperty = new this.amnetiesModel(createFeatureDto);
    return await createdProperty.save();
  }

  async findAll(): Promise<PropertyFeatureDocument[]> {
    return this.amnetiesModel.find({ enable: true }).exec();
  }

  async findOne(id: string): Promise<PropertyFeatureDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.amnetiesModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByTitle(title: string): Promise<PropertyFeatureDocument> {
    return this.amnetiesModel.findOne({ title }).exec();
  }

  async update(id: string, updateFeatureDto: CreateFeatureDto): Promise<PropertyFeatureDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.amnetiesModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateFeatureDto, { new: true })
      .exec();
  }


  async updateEntity(id: string, updateAllProperty: PropertyFeatureEntity): Promise<PropertyFeatureDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.amnetiesModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllProperty, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.amnetiesModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
