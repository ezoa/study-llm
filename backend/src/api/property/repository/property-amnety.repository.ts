import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { PropertyAmnetyDocument, PropertyAmnetyEntity } from "../model/property-amnety.model";
import { CreateAmnetyDto } from "../dto/request/create-amnety.dto";

@Injectable()
export class PropertyAmnetyRepository {
  constructor(
    @InjectModel(PropertyAmnetyEntity.name) private readonly amnetiesModel: Model<PropertyAmnetyDocument>,
  ) { }


  async create(createAmnetyDto: CreateAmnetyDto): Promise<PropertyAmnetyDocument> {
    const createdProperty = new this.amnetiesModel(createAmnetyDto);
    return await createdProperty.save();
  }

  async findAll(): Promise<PropertyAmnetyDocument[]> {
    return this.amnetiesModel.find({ enable: true }).exec();
  }

  async findOne(id: string): Promise<PropertyAmnetyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.amnetiesModel.findById(new Types.ObjectId(id)).exec();
  }

  async findList(ids: string[]): Promise<PropertyAmnetyDocument[]> {
    const objectIds = ids.map((id) => new Types.ObjectId(id));

    return this.amnetiesModel.find({
      _id: { $in: objectIds },
    }).exec();
  }

  async findByNom(nom: string): Promise<PropertyAmnetyDocument> {
    return this.amnetiesModel.findOne({ nom }).exec();
  }

  async update(id: string, updateAmnetyDto: CreateAmnetyDto): Promise<PropertyAmnetyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.amnetiesModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAmnetyDto, { new: true })
      .exec();
  }


  async updateEntity(id: string, updateAllProperty: PropertyAmnetyEntity): Promise<PropertyAmnetyDocument> {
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
