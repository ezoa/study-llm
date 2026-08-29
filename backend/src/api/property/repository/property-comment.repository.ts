import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { PropertyCommentDocument, PropertyCommentEntity } from "../model/property-comment.model";
import { CreateCommentDto } from "../dto/request/create-comment.dto";

@Injectable()
export class PropertyCommentRepository {
  constructor(
    @InjectModel(PropertyCommentEntity.name) private readonly commentModel: Model<PropertyCommentDocument>,
  ) { }


  async create(createCommentDto: CreateCommentDto): Promise<PropertyCommentDocument> {
    const createdProperty = new this.commentModel(createCommentDto);
    return await createdProperty.save();
  }

  async findAll(propertyId? : string): Promise<PropertyCommentDocument[]> {
    let query : any = { enable: true }
    if (propertyId) {
      query = { ...query, property: propertyId }
    }
    return this.commentModel.find(query).exec();
  }

  async findOne(id: string): Promise<PropertyCommentDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.commentModel.findById(new Types.ObjectId(id)).exec();
  }


  async findByProperty(property: string): Promise<PropertyCommentDocument[]> {
    return this.commentModel.find({ property :   property , enable: true })
    .exec();
  }


  async update(id: string, updateCommentDto: CreateCommentDto): Promise<PropertyCommentDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.commentModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateCommentDto, { new: true })
      .exec();
  }


  
  async findByVisitor(visitorId: string): Promise<PropertyCommentDocument[]> {
    return this.commentModel.find({ "userInfo.id" :  visitorId , enable: true })
    .exec();
  }


  async updateEntity(id: string, updateAllProperty: PropertyCommentEntity): Promise<PropertyCommentDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.commentModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllProperty, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.commentModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
