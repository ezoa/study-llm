import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { AgencyDocument, AgencyEntity } from '../model/agency.model';
import { Model, Types } from 'mongoose';
import { CreateAgencyDto } from '../dto/request/create-agency.dto';
import { UpdateAgencyDto } from '../dto/request/update-agency.dto';

@Injectable()
export class AgencyRepository {
  constructor(
    @InjectModel(AgencyEntity.name)
    private readonly agencyModel: Model<AgencyDocument>,
  ) {}

  async create(createAgencyDto: CreateAgencyDto): Promise<AgencyDocument> {
    const agencyData = {
      ...createAgencyDto,
      date_creation: createAgencyDto.date_creation ? new Date(createAgencyDto.date_creation) : undefined,
    };
    const createdAgency = new this.agencyModel(agencyData);
    return await createdAgency.save();
  }

  async count(query?: any): Promise<number> {
    const { page, limit, ...rest } = query || {};
    return this.agencyModel.countDocuments(rest);
  }

  async findAll(query: any = {}, sort?: any): Promise<AgencyDocument[]> {
    const { page, limit, ...rest } = query;
    let queryBuilder = this.agencyModel.find(rest);
    
    if (sort) {
      queryBuilder = queryBuilder.sort(sort);
    }
    
    if (page && limit) {
      queryBuilder = queryBuilder
        .skip((page - 1) * limit)
        .limit(limit);
    }
    
    return queryBuilder.exec();
  }

  async findOne(id: string): Promise<AgencyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agencyModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByEmail(email: string): Promise<AgencyDocument> {
    return this.agencyModel.findOne({ email: email.toLowerCase() }).exec();
  }

  async findByPhone(phone: string): Promise<AgencyDocument> {
    return this.agencyModel.findOne({ phone }).exec();
  }

  async findByNom(nom: string): Promise<AgencyDocument> {
    return this.agencyModel.findOne({ nom }).exec();
  }

  async update(id: string, updateAgencyDto: UpdateAgencyDto): Promise<AgencyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    const updateData = {
      ...updateAgencyDto,
      date_creation: updateAgencyDto.date_creation ? new Date(updateAgencyDto.date_creation) : updateAgencyDto.date_creation,
    };
    return this.agencyModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateData, { new: true })
      .exec();
  }

  async updateEntity(id: string, agency: AgencyEntity): Promise<AgencyDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agencyModel
      .findByIdAndUpdate(new Types.ObjectId(id), agency, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.agencyModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }

  async delete(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.agencyModel
        .findByIdAndDelete(new Types.ObjectId(id))
        .exec();
    }
  }

  async findEnabled(): Promise<AgencyDocument[]> {
    return this.agencyModel.find({ enable: true }).exec();
  }

  async search(searchTerm: string, page: number = 1, limit: number = 10): Promise<AgencyDocument[]> {
    const regex = new RegExp(searchTerm, 'i');
    return this.agencyModel
      .find({
        $or: [
          { nom: regex },
          { description: regex },
          { email: regex },
          { phone: regex },
          { adresse: regex }
        ],
        enable: true
      })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }
}