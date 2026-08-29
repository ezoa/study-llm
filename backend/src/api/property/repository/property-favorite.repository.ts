import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { PropertyFavoriteDocument, PropertyFavoriteEntity } from "../model/property-favorite.model";
import { CreateFavoriteDto } from "../dto/request/create-favorite.dto";

@Injectable()
export class PropertyFavoriteRepository {
  constructor(
    @InjectModel(PropertyFavoriteEntity.name) private readonly favoriteModel: Model<PropertyFavoriteDocument>,
  ) { }


  
  async create(createFavoriteDto: CreateFavoriteDto): Promise<PropertyFavoriteDocument> {
    const createdProperty = new this.favoriteModel(createFavoriteDto);
    return await createdProperty.save();
  }


  async findAll(): Promise<PropertyFavoriteDocument[]> {
    return this.favoriteModel.find({ enable: true }).exec();
  }

  async findOne(id: string): Promise<PropertyFavoriteDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.favoriteModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByUserId(userId: string): Promise<PropertyFavoriteDocument> {
    return this.favoriteModel.findOne({ user: userId }).exec();
  }

  
  async update(id: string, updateFavoriteDto: Partial<CreateFavoriteDto>): Promise<void> {
    await this.favoriteModel
    .findByIdAndUpdate(new Types.ObjectId(id), {
      ...updateFavoriteDto,
    }, { new: true })
    .exec();
  }


  
  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.favoriteModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
