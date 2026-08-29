import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  AgencyProjectDocument,
  AgencyProjectEntity,
} from '../model/agency-project.model';
import { CreateAgencyProjectDto } from '../dto/request/create-agency-project.dto';

@Injectable()
export class AgencyProjectRepository {
  constructor(
    @InjectModel(AgencyProjectEntity.name)
    private readonly agencyProjectModel: Model<AgencyProjectDocument>,
  ) {}

  async create(
    createAgencyProjectDto: CreateAgencyProjectDto,
    imgObj: {
      images: string[];
      thumbnails: string[];
    },
  ): Promise<AgencyProjectDocument> {
    const data: any = {
        ...createAgencyProjectDto,
        ...imgObj,
        enable: false
    };
    
    const createdProject = new this.agencyProjectModel(data);
    return await createdProject.save();
  }

  async findAll(agencyId?: string): Promise<AgencyProjectDocument[]> {
    const query: any = { enable: true };

    if (agencyId && Types.ObjectId.isValid(agencyId)) {
      query.agency = new Types.ObjectId(agencyId);
    }

    return this.agencyProjectModel.find(query).populate('agency').exec();
  }

  async findOne(id: string): Promise<AgencyProjectDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agencyProjectModel
      .findById(new Types.ObjectId(id))
      .populate('agency')
      .exec();
  }

  async findByTitle(title: string): Promise<AgencyProjectDocument[]> {
    return this.agencyProjectModel
      .find({
        title: { $regex: title, $options: 'i' },
        enable: true,
      })
      .populate('agency')
      .exec();
  }

  async update(
    id: string,
    updateAgencyProjectDto: Partial<CreateAgencyProjectDto>,
  ): Promise<AgencyProjectDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agencyProjectModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAgencyProjectDto, {
        new: true,
      })
      .populate('agency')
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.agencyProjectModel
        .findByIdAndUpdate(
          new Types.ObjectId(id),
          { enable: false },
          { new: true },
        )
        .exec();
    }
  }

  async addImage(id: string, imageUrl: string): Promise<AgencyProjectDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agencyProjectModel
      .findByIdAndUpdate(
        new Types.ObjectId(id),
        { $push: { images: imageUrl } },
        { new: true },
      )
      .exec();
  }

  async addThumbnail(
    id: string,
    thumbnailUrl: string,
  ): Promise<AgencyProjectDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agencyProjectModel
      .findByIdAndUpdate(
        new Types.ObjectId(id),
        { $push: { thumbnails: thumbnailUrl } },
        { new: true },
      )
      .exec();
  }
}
