import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { VisiteDocument, VisiteEntity } from "../model/visite.model";
import { CreateVisiteDto } from "../dto/request/create-visite.dto";
import { VisiteStatus } from "../object/visite-status.object";

@Injectable()
export class VisiteRepository {
  constructor(
    @InjectModel(VisiteEntity.name) private readonly visitModel: Model<VisiteDocument>,
  ) { }


  async create(createVisiteDto: CreateVisiteDto): Promise<VisiteDocument> {
    const createdVisite = new this.visitModel(createVisiteDto);
    return await createdVisite.save();
  }

  async findAll(): Promise<VisiteDocument[]> {
    return this.visitModel.find({ enable: true })
    .populate('property')
    .exec();
  }

  async searchAll(query: any, sort?: any): Promise<VisiteDocument[]> {
    const { page, limit, ...rest } = query;
    return this.visitModel.find(rest)
    .sort(sort)
    .populate('property')
    .skip((page - 1) * limit)
    .limit(limit)
    .exec();
  }

  
  async count(query?: any) {
    const { page, limit, ...rest } = query;
    return this.visitModel.countDocuments(rest);
  }

  async findOne(id: string): Promise<VisiteDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.visitModel.findById(new Types.ObjectId(id))
    .populate('property')
    .exec();
  }


  async hasIntervalOverlap(debut : Date, fin : Date, propertyId : string): Promise<boolean> {
    const conflictingItems = await this.visitModel.find({
      property: propertyId,
      $or: [
        { startDate: { $lt: fin }, endDate: { $gt: debut } },
        { startDate: { $gte: debut }, endDate: { $lte: fin } }
      ]
    })
    .exec();
    return conflictingItems.length > 0;

  }

  async findByProperty(property: string): Promise<VisiteDocument[]> {
    return this.visitModel.find({ property :   property , enable: true })
    .exec();
  }

  async findByVisitor(visitorId: string): Promise<VisiteDocument[]> {
    return this.visitModel.find({ "userInfo.id" :  visitorId , enable: true })
    .populate('property')
    .exec();
  }



  async findByVisitorAndProperty(property: string, visitorId: string): Promise<VisiteDocument[]> {
    return this.visitModel.find({ property , "userInfo.id" :  visitorId , enable: true })
    .limit(1)
    .populate('property')
    .exec();
  }


  
  async findByOwner(ownerId: string): Promise<VisiteDocument[]> {
    return this.visitModel.find({ owner : ownerId , enable: true })
    .populate('property')
    .exec();
  }



  
  async findByStatus(ownerId: string, status : VisiteStatus): Promise<VisiteDocument[]> {
    return this.visitModel.find({owner : ownerId , enable: true , status : status})
    .exec();
  }



  async update(id: string, updateVisiteDto: VisiteEntity): Promise<VisiteDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.visitModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateVisiteDto, { new: true })
      .exec();
  }


  async updateEntity(id: string, updateAllVisite: VisiteEntity): Promise<VisiteDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.visitModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllVisite, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.visitModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
