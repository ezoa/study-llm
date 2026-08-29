import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { OfferTypeDocument, OfferTypeEntity } from "../model/offer-type.model";
import { CreateOfferTypeDto } from "../dto/request/create-offer-type.dto";

@Injectable()
export class OfferTypeRepository {
  constructor(
    @InjectModel(OfferTypeEntity.name) private readonly offerTypeModel: Model<OfferTypeDocument>,
  ) { }

  async create(createOfferTypeDto: CreateOfferTypeDto): Promise<OfferTypeDocument> {
    const createdOfferType = new this.offerTypeModel(createOfferTypeDto);
    return await createdOfferType.save();
  }

  async findAll(): Promise<OfferTypeDocument[]> {
    return this.offerTypeModel.find({ enable: true }).exec();
  }

  async findOne(id: string): Promise<OfferTypeDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.offerTypeModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByTitle(title: string): Promise<OfferTypeDocument> {
    return this.offerTypeModel.findOne({ title }).exec();
  }

  async update(id: string, updateOfferTypeDto: CreateOfferTypeDto): Promise<OfferTypeDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.offerTypeModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateOfferTypeDto, { new: true })
      .exec();
  }

  async updateEntity(id: string, updateOfferType: OfferTypeEntity): Promise<OfferTypeDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.offerTypeModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateOfferType, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.offerTypeModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}