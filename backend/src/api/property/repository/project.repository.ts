import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ProjectDocument, ProjectEntity } from '../model/project.model';
import { Model, Types } from 'mongoose';
import { CreateProjectDto } from '../dto/request/create-project.dto';
import { UpdateProjectDto } from '../dto/request/update-project.dto';

@Injectable()
export class ProjectRepository {
  constructor(
    @InjectModel(ProjectEntity.name)
    private readonly projectModel: Model<ProjectDocument>,
  ) {}

  async create(createProjectDto: any): Promise<ProjectDocument> {
    const projectData = {
      ...createProjectDto,
      items: createProjectDto.items ? createProjectDto.items.map((id: string) => new Types.ObjectId(id)) : [],
    };
    const createdProject = new this.projectModel(projectData);
    return await createdProject.save();
  }

  async count(query?: any): Promise<number> {
    const { page, limit, ...rest } = query || {};
    return this.projectModel.countDocuments(rest);
  }

  async findAll(query: any = {}, sort?: any): Promise<ProjectDocument[]> {
    const { page, limit, ...rest } = query;
    let queryBuilder = this.projectModel.find(rest).populate({
      path: 'items',
      populate: {
        path: 'typePropriete',
        model: 'PropertyTypeEntity'
      }
    });
    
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

  async findOne(id: string): Promise<ProjectDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.projectModel.findById(new Types.ObjectId(id)).populate({
      path: 'items',
      populate: {
        path: 'typePropriete',
        model: 'PropertyTypeEntity'
      }
    }).exec();
  }

  async findByNom(nom: string): Promise<ProjectDocument> {
    return this.projectModel.findOne({ nom }).populate({
      path: 'items',
      populate: {
        path: 'typePropriete',
        model: 'PropertyTypeEntity'
      }
    }).exec();
  }

  async update(id: string, updateProjectDto: any): Promise<ProjectDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    const updateData = {
      ...updateProjectDto,
      items: updateProjectDto.items ? updateProjectDto.items.map((id: string) => new Types.ObjectId(id)) : updateProjectDto.items,
    };
    return this.projectModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateData, { new: true })
      .populate({
        path: 'items',
        populate: {
          path: 'typePropriete',
          model: 'PropertyTypeEntity'
        }
      })
      .exec();
  }

  async updateEntity(id: string, project: ProjectEntity): Promise<ProjectDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.projectModel
      .findByIdAndUpdate(new Types.ObjectId(id), project, { new: true })
      .populate({
        path: 'items',
        populate: {
          path: 'typePropriete',
          model: 'PropertyTypeEntity'
        }
      })
      .exec();
  }

  async addItem(projectId: string, itemId: string): Promise<ProjectDocument> {
    if (!Types.ObjectId.isValid(projectId) || !Types.ObjectId.isValid(itemId)) {
      return null;
    }
    return this.projectModel
      .findByIdAndUpdate(
        new Types.ObjectId(projectId),
        { $addToSet: { items: new Types.ObjectId(itemId) } },
        { new: true }
      )
      .populate({
        path: 'items',
        populate: {
          path: 'typePropriete',
          model: 'PropertyTypeEntity'
        }
      })
      .exec();
  }

  async removeItem(projectId: string, itemId: string): Promise<ProjectDocument> {
    if (!Types.ObjectId.isValid(projectId) || !Types.ObjectId.isValid(itemId)) {
      return null;
    }
    return this.projectModel
      .findByIdAndUpdate(
        new Types.ObjectId(projectId),
        { $pull: { items: new Types.ObjectId(itemId) } },
        { new: true }
      )
      .populate({
        path: 'items',
        populate: {
          path: 'typePropriete',
          model: 'PropertyTypeEntity'
        }
      })
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.projectModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }

  async delete(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.projectModel
        .findByIdAndDelete(new Types.ObjectId(id))
        .exec();
    }
  }

  async findEnabled(): Promise<ProjectDocument[]> {
    return this.projectModel.find({ enable: true }).populate({
      path: 'items',
      populate: {
        path: 'typePropriete',
        model: 'PropertyTypeEntity'
      }
    }).exec();
  }

  async search(searchTerm: string, page: number = 1, limit: number = 10): Promise<ProjectDocument[]> {
    const regex = new RegExp(searchTerm, 'i');
    return this.projectModel
      .find({
        $or: [
          { nom: regex },
          { description: regex }
        ],
        enable: true
      })
      .populate({
        path: 'items',
        populate: {
          path: 'typePropriete',
          model: 'PropertyTypeEntity'
        }
      })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }
}
