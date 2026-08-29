import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { VisiteurDocument, VisiteurEntity } from '../model/visiteur.model';
import { Model, Types } from 'mongoose';
import { CreateVisiteurDto } from '../dto/request/create-visiteur.dto';
import { UpdateVisiteurDto } from '../dto/request/update-visiteur.dto';

@Injectable()
export class VisiteurRepository {
  constructor(
    @InjectModel(VisiteurEntity.name)
    private readonly visiteurModel: Model<VisiteurDocument>,
  ) {}

  async create(createVisiteurDto: CreateVisiteurDto): Promise<VisiteurDocument> {
    const createdVisiteur = new this.visiteurModel(createVisiteurDto);
    return await createdVisiteur.save();
  }

  async count(query?: any): Promise<number> {
    const { page, limit, ...rest } = query || {};
    return this.visiteurModel.countDocuments(rest);
  }

  async findAll(query: any = {}, sort?: any): Promise<VisiteurDocument[]> {
    const { page, limit, ...rest } = query;
    let queryBuilder = this.visiteurModel.find(rest);
    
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

  async findOne(id: string): Promise<VisiteurDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.visiteurModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByEmail(email: string): Promise<VisiteurDocument> {
    return this.visiteurModel.findOne({ email: email.toLowerCase() }).exec();
  }

  async findByPhone(phone: string): Promise<VisiteurDocument> {
    return this.visiteurModel.findOne({ phone }).exec();
  }

  async update(id: string, updateVisiteurDto: UpdateVisiteurDto): Promise<VisiteurDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.visiteurModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateVisiteurDto, { new: true })
      .exec();
  }

  async updateEntity(id: string, visiteur: VisiteurEntity): Promise<VisiteurDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.visiteurModel
      .findByIdAndUpdate(new Types.ObjectId(id), visiteur, { new: true })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.visiteurModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }

  async delete(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.visiteurModel
        .findByIdAndDelete(new Types.ObjectId(id))
        .exec();
    }
  }

  async findEnabled(): Promise<VisiteurDocument[]> {
    return this.visiteurModel.find({ enable: true }).exec();
  }

  async search(searchTerm: string, page: number = 1, limit: number = 10): Promise<VisiteurDocument[]> {
    const regex = new RegExp(searchTerm, 'i');
    return this.visiteurModel
      .find({
        $or: [
          { nom: regex },
          { prenoms: regex },
          { email: regex },
          { phone: regex }
        ],
        enable: true
      })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }
}
