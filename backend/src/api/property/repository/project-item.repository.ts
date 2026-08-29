import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ProjectItemDocument, ProjectItemEntity } from '../model/project-item.model';
import { Model, Types } from 'mongoose';
import { CreateProjectItemDto } from '../dto/request/create-project-item.dto';
import { UpdateProjectItemDto } from '../dto/request/update-project-item.dto';

@Injectable()
export class ProjectItemRepository {
  constructor(
    @InjectModel(ProjectItemEntity.name)
    private readonly projectItemModel: Model<ProjectItemDocument>,
  ) {}

  async create(createProjectItemDto: any): Promise<ProjectItemDocument> {
    const itemData = {
      ...createProjectItemDto,
      typePropriete: createProjectItemDto.typePropriete ? new Types.ObjectId(createProjectItemDto.typePropriete) : undefined,
    };
    const createdItem = new this.projectItemModel(itemData);
    return await createdItem.save();
  }

  async count(query?: any): Promise<number> {
    const { page, limit, ...rest } = query || {};
    return this.projectItemModel.countDocuments(rest);
  }

  async findAll(query: any = {}, sort?: any): Promise<ProjectItemDocument[]> {
    const { page, limit, ...rest } = query;
    let queryBuilder = this.projectItemModel.find(rest).populate('typePropriete');
    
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

  async findOne(id: string): Promise<ProjectItemDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.projectItemModel.findById(new Types.ObjectId(id)).populate('typePropriete').exec();
  }

  async findByIds(ids: string[]): Promise<ProjectItemDocument[]> {
    const validIds = ids.filter(id => Types.ObjectId.isValid(id)).map(id => new Types.ObjectId(id));
    return this.projectItemModel.find({ _id: { $in: validIds } }).populate('typePropriete').exec();
  }

  async findByType(typeId: string): Promise<ProjectItemDocument[]> {
    if (!Types.ObjectId.isValid(typeId)) {
      return [];
    }
    return this.projectItemModel.find({ typePropriete: new Types.ObjectId(typeId), enable: true }).populate('typePropriete').exec();
  }

  async update(id: string, updateProjectItemDto: any): Promise<ProjectItemDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    const updateData = {
      ...updateProjectItemDto,
      typePropriete: updateProjectItemDto.typePropriete ? new Types.ObjectId(updateProjectItemDto.typePropriete) : updateProjectItemDto.typePropriete,
    };
    return this.projectItemModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateData, { new: true })
      .populate('typePropriete')
      .exec();
  }

  async updateEntity(id: string, item: ProjectItemEntity): Promise<ProjectItemDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.projectItemModel
      .findByIdAndUpdate(new Types.ObjectId(id), item, { new: true })
      .populate('typePropriete')
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.projectItemModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }

  async delete(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.projectItemModel
        .findByIdAndDelete(new Types.ObjectId(id))
        .exec();
    }
  }

  async findEnabled(): Promise<ProjectItemDocument[]> {
    return this.projectItemModel.find({ enable: true }).populate('typePropriete').exec();
  }

  async search(searchTerm: string, page: number = 1, limit: number = 10): Promise<ProjectItemDocument[]> {
    const regex = new RegExp(searchTerm, 'i');
    return this.projectItemModel
      .find({
        $or: [
          { description: regex }
        ],
        enable: true
      })
      .populate('typePropriete')
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }
}
