import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { AdminDocument, AdminEntity } from "../model/admin.model";
import { Model, Types } from "mongoose";
import { CreateAdminDto } from "../dto/request/create-admin.dto";

@Injectable()
export class AdminRepository {
  constructor(
    @InjectModel(AdminEntity.name) private readonly userModel: Model<AdminDocument>,
  ) { }


  async create(createAdminDto: CreateAdminDto): Promise<AdminDocument> {
    const createdAdmin = new this.userModel(createAdminDto);
    return await createdAdmin.save();
  }

  async findAll(): Promise<AdminDocument[]> {
    return this.userModel.find({ enable: true }).exec();
  }

  async findOne(id: string): Promise<AdminDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.userModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByEmail(email: string): Promise<AdminDocument> {
    return this.userModel.findOne({ email }).exec();
  }


  async findByContact(contact: string): Promise<AdminDocument> {
    return this.userModel.findOne({ contact }).exec();
  }


  async update(id: string, updateAdminDto: CreateAdminDto): Promise<AdminDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.userModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAdminDto, { new: true })
      .exec();
  }


  async updateEntity(id: string, updateAllAdmin: AdminEntity): Promise<AdminDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.userModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllAdmin, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.userModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
