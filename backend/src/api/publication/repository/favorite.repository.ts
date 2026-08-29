import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { FavoriteDocument, FavoriteEntity } from '../../publication/model/favorite.model';
import { CreateFavoriteDto } from '../../publication/dto/request/create-favorite.dto';

@Injectable()
export class FavoriteRepository {
  constructor(
    @InjectModel(FavoriteEntity.name) private readonly favoriteModel: Model<FavoriteDocument>,
  ) {}

  async create(createFavoriteDto: CreateFavoriteDto, userId: string): Promise<FavoriteDocument> {
    const favorite = new this.favoriteModel({
      ...createFavoriteDto,
      user: new Types.ObjectId(userId),
      publication: new Types.ObjectId(createFavoriteDto.publication),
    });
    return await favorite.save();
  }

  async findByUserAndPublication(userId: string, publicationId: string): Promise<FavoriteDocument | null> {
    return await this.favoriteModel.findOne({
      user: new Types.ObjectId(userId),
      publication: new Types.ObjectId(publicationId),
    });
  }

  async findByUser(userId: string): Promise<FavoriteDocument[]> {
    return await this.favoriteModel
      .find({ user: new Types.ObjectId(userId) })
      .populate('publication')
      .sort({ createdAt: -1 });
  }

  async delete(id: string): Promise<void> {
    await this.favoriteModel.findByIdAndDelete(id);
  }

  async deleteByUserAndPublication(userId: string, publicationId: string): Promise<void> {
    await this.favoriteModel.deleteOne({
      user: new Types.ObjectId(userId),
      publication: new Types.ObjectId(publicationId),
    });
  }

  async countByUser(userId: string): Promise<number> {
    return await this.favoriteModel.countDocuments({ user: new Types.ObjectId(userId) });
  }

  async countByPublication(publicationId: string): Promise<number> {
    return await this.favoriteModel.countDocuments({ publication: new Types.ObjectId(publicationId) });
  }
}
