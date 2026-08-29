import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  UserStatDocument,
  UserStatEntity,
} from '../model/user-stat.model';

@Injectable()
export class UserStatsRepository {
  constructor(
    @InjectModel(UserStatEntity.name)
    private readonly userStatModel: Model<UserStatDocument>,
  ) {}

  async create(userId: string, stats: Partial<UserStatEntity>): Promise<UserStatDocument> {
    const data = {
      userid: userId,
      ...stats,
      enable: true
    };
    
    const createdStat = new this.userStatModel(data);
    return await createdStat.save();
  }

  async findByUserId(userId: string): Promise<UserStatDocument> {
    return this.userStatModel.findOne({ userid: userId, enable: true }).exec();
  }

  async update(userId: string, stats: Partial<UserStatEntity>): Promise<UserStatDocument> {
    return this.userStatModel.findOneAndUpdate(
      { userid: userId, enable: true },
      stats,
      { new: true }
    ).exec();
  }

  async remove(userId: string): Promise<void> {
    await this.userStatModel.findOneAndUpdate(
      { userid: userId },
      { enable: false },
      { new: true }
    ).exec();
  }

  async findAll(): Promise<UserStatDocument[]> {
    return this.userStatModel.find({ enable: true }).exec();
  }
}
