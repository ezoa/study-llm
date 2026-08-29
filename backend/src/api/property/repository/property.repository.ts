import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { PropertyDocument, PropertyEntity } from "../model/property.model";
import { CreatePropertyDto } from "../dto/request/create-property.dto";

@Injectable()
export class PropertyRepository {
  constructor(
    @InjectModel(PropertyEntity.name) private readonly userModel: Model<PropertyDocument>,
  ) { }


  async create(createPropertyDto: CreatePropertyDto): Promise<PropertyDocument> {
    const createdProperty = new this.userModel(createPropertyDto);
    return await createdProperty.save();
  }

  async findAll(): Promise<PropertyDocument[]> {
    return this.userModel.find({ enable: true }).exec();
  }

  async findOne(id: string): Promise<PropertyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.userModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByTitle(title: string): Promise<PropertyDocument> {
    return this.userModel.findOne({ title }).exec();
  }

  async update(id: string, updatePropertyDto: CreatePropertyDto): Promise<PropertyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.userModel
      .findByIdAndUpdate(new Types.ObjectId(id), updatePropertyDto, { new: true })
      .exec();
  }


  async updateEntity(id: string, updateAllProperty: PropertyEntity): Promise<PropertyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.userModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllProperty, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.userModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
