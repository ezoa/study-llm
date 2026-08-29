import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { AgencyDocument, AgencyEntity } from "../model/agency.model";
import { Model, Types } from "mongoose";
import { CreateAgencyDto } from "../dto/request/create-agency.dto";

@Injectable()
export class AgencyRepository {
  
  constructor(
    @InjectModel(AgencyEntity.name) private readonly agencyModel: Model<AgencyDocument>,
  ) { }


  async create(createAgencyDto: CreateAgencyDto): Promise<AgencyDocument> {
    const createdAgency = new this.agencyModel(createAgencyDto);
    return await createdAgency.save();
  }

  async findAll(isActive?: boolean): Promise<AgencyDocument[]> {
    const whereClause :any =  { enable : true }
    if (isActive != null && isActive != undefined ) {
      whereClause["isActive"] =  isActive
    }
    return this.agencyModel.find(whereClause).exec();
  }

  async findOne(id: string): Promise<AgencyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agencyModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByEmail(email: string): Promise<AgencyDocument> {
    return this.agencyModel.findOne({ email }).exec();
  }


  async findByTitle(title: string): Promise<AgencyDocument> {
    return this.agencyModel.findOne({ title }).exec();
  }


  async findByContact(contact: string): Promise<AgencyDocument> {
    return this.agencyModel.findOne({ contact }).exec();
  }


  async update(id: string, updateAgencyDto: CreateAgencyDto): Promise<AgencyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agencyModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAgencyDto, { new: true })
      .exec();
  }


  async updateEntity(id: string, updateAllAgency: AgencyEntity): Promise<AgencyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agencyModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllAgency, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.agencyModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }
}
