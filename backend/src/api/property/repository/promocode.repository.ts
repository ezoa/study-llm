import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { PromoCodeDocument, PromoCodeEntity } from "../model/promocode.model";
import { CreatePromoCodeDto } from "../dto/request/create-promocode.dto";

@Injectable()
export class PromoCodeRepository {
  constructor(
    @InjectModel(PromoCodeEntity.name) private readonly promoCodeModel: Model<PromoCodeDocument>,
  ) {}

  async create(createPromoCodeDto: CreatePromoCodeDto): Promise<PromoCodeDocument> {
    const createdPromoCode = new this.promoCodeModel(createPromoCodeDto);
    return await createdPromoCode.save();
  }

  async findAll(): Promise<PromoCodeDocument[]> {
    return this.promoCodeModel.find({ enable: true }).exec();
  }

  async findOne(id: string): Promise<PromoCodeDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.promoCodeModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByCode(code: string): Promise<PromoCodeDocument> {
    return this.promoCodeModel.findOne({ code }).exec();
  }

  async update(id: string, updatePromoCodeDto: CreatePromoCodeDto): Promise<PromoCodeDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.promoCodeModel
      .findByIdAndUpdate(new Types.ObjectId(id), updatePromoCodeDto, { new: true })
      .exec();
  }

  async updateEntity(id: string, updateAllPromoCode: PromoCodeEntity): Promise<PromoCodeDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.promoCodeModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllPromoCode, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.promoCodeModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
