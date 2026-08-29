import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { OfferDocument, OfferEntity } from "../model/offer.model";
import { CreateOfferDto } from "../dto/request/create-offer.dto";

@Injectable()
export class OfferRepository {
  constructor(
    @InjectModel(OfferEntity.name) private readonly amnetiesModel: Model<OfferDocument>,
  ) { }


  async create(createofferDto: CreateOfferDto): Promise<OfferDocument> {
    const createdProperty = new this.amnetiesModel(createofferDto);
    return await createdProperty.save();
  }

  async findAll(): Promise<OfferDocument[]> {
    return this.amnetiesModel.find({ enable: true }).exec();
  }


  async findSystemOffer(): Promise<OfferDocument> {
    return this.amnetiesModel.findOne({ system: true }).exec();
  }

  async findOne(id: string): Promise<OfferDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.amnetiesModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByTitle(title: string): Promise<OfferDocument> {
    return this.amnetiesModel.findOne({ title }).exec();
  }

  async update(id: string, updateAmnetyDto: CreateOfferDto): Promise<OfferDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.amnetiesModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAmnetyDto, { new: true })
      .exec();
  }


  async updateEntity(id: string, updateAllProperty: OfferEntity): Promise<OfferDocument> {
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
