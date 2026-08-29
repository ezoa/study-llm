import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { UserDocument, UserEntity } from '../model/user.model';
import { Model, Types } from 'mongoose';
import { CreateUserDto } from '../dto/request/create-user.dto';
import { UserType } from '../object/user-type.enum';
import { UserAgencyStatus } from '../object/user-agency-status.enum';

@Injectable()
export class UserRepository {
  constructor(
    @InjectModel(UserEntity.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<UserDocument> {
    const createdUser = new this.userModel(createUserDto);
    return await createdUser.save();
  }

  async count(query?: any) {
    const { page, limit, ...rest } = query;
    return this.userModel.countDocuments(rest);
  }

  async pageSearch(query: any, sort?: any): Promise<UserDocument[]> {
    const { page, limit, ...rest } = query;
    return this.userModel
      .find(rest)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }

  async findAll(): Promise<UserDocument[]> {
    return this.userModel.find({ enable: true }).populate('agency').exec();
  }

  async findOne(id: string): Promise<UserDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.userModel
      .findById(new Types.ObjectId(id))
      .populate('agency')
      .exec();
  }

  async findOneByAgency(id: string, agency: string): Promise<UserDocument[]> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.userModel
      .find({ _id: new Types.ObjectId(id), agency: new Types.ObjectId(agency) })
      .populate('agency')
      .exec();
  }

  async findByAgency(
    id: string,
    status?: UserAgencyStatus,
  ): Promise<UserDocument[]> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    if (status) {
      return this.userModel
        .find({
          enable: true,
          agency: new Types.ObjectId(id),
          agencyStatus: status,
        })
        .exec();
    }
    return this.userModel
      .find({ enable: true, agency: new Types.ObjectId(id) })
      .exec();
  }

  async findByEmail(email: string): Promise<UserDocument> {
    return this.userModel.findOne({ email }).exec();
  }

  async findByContact(contact: string): Promise<UserDocument> {
    return this.userModel.findOne({ contact }).exec();
  }

  async update(
    id: string,
    updateUserDto: CreateUserDto,
  ): Promise<UserDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.userModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateUserDto, { new: true })
      .exec();
  }

  async updateEntity(
    id: string,
    updateAllUser: UserEntity,
  ): Promise<UserDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.userModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllUser, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.userModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }


  async changeUsertype(id: string, userType : UserType): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.userModel
        .findByIdAndUpdate(new Types.ObjectId(id), { userType: userType })
        .exec();
    }
  }

  countVisitor(): number | PromiseLike<number> {
    return this.userModel
      .countDocuments({ enable: true, userType: UserType.USER })
      .exec();
  }
  countLoginLastWeek(): number | PromiseLike<number> {
    const now = new Date();
    const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    return this.userModel
      .countDocuments({ enable: true, lastConnexion: { $gte: lastWeek } })
      .exec();
  }
  countFreeAgents(): number | PromiseLike<number> {
    return this.userModel
      .countDocuments({
        enable: true,
        userType: UserType.AGENT,
        agency: { $eq: null },
      })
      .exec();
  }
  countAgents(): number | PromiseLike<number> {
    return this.userModel
      .countDocuments({
        enable: true,
        userType: UserType.AGENT,
        agency: { $ne: null },
      })
      .exec();
  }
}
