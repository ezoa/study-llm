import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { PropertyTypeDocument, PropertyTypeEntity } from "../model/property-type.model";
import { CreateTypeDto } from "../dto/request/create-type.dto";

@Injectable()
export class PropertyTypeRepository {
  constructor(
    @InjectModel(PropertyTypeEntity.name) private readonly typesModel: Model<PropertyTypeDocument>,
  ) { }


  async create(createTypeDto: CreateTypeDto): Promise<PropertyTypeDocument> {
    const createdProperty = new this.typesModel(createTypeDto);
    return await createdProperty.save();
  }

  async findAll(): Promise<PropertyTypeDocument[]> {
    return this.typesModel.find({ enable: true }).exec();
  }

  async findOne(id: string): Promise<PropertyTypeDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.typesModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByTitle(title: string): Promise<PropertyTypeDocument> {
    return this.typesModel.findOne({ title }).exec();
  }

  async update(id: string, updateTypeDto: CreateTypeDto): Promise<PropertyTypeDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.typesModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateTypeDto, { new: true })
      .exec();
  }


  async updateEntity(id: string, updateAllProperty: PropertyTypeEntity): Promise<PropertyTypeDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.typesModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllProperty, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.typesModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
