import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { TemplateEntity, TemplateDocument, TemplateType, TemplateStatus } from '../model/template.model';
import { CreateTemplateDto } from '../dto/request/create-template.dto';
import { UpdateTemplateDto } from '../dto/request/update-template.dto';
import { TemplateFiltersDto } from '../dto/request/template-filters.dto';

@Injectable()
export class TemplateRepository {
  constructor(
    @InjectModel(TemplateEntity.name)
    private readonly templateModel: Model<TemplateDocument>,
  ) {}

  async create(createTemplateDto: CreateTemplateDto, createdBy: string): Promise<TemplateEntity> {
    const template = new this.templateModel({
      ...createTemplateDto,
      createdBy,
      updatedBy: createdBy,
    });

    // Si c'est un template par défaut, désactiver les autres templates par défaut du même type
    if (createTemplateDto.isDefault) {
      await this.templateModel.updateMany(
        { type: createTemplateDto.type, isDefault: true },
        { isDefault: false }
      );
    }

    return await template.save();
  }

  async findById(id: string): Promise<TemplateEntity | null> {
    return await this.templateModel.findById(id).exec();
  }

  async findByName(name: string): Promise<TemplateEntity | null> {
    return await this.templateModel.findOne({ name }).exec();
  }

  async findAll(page: number = 1, limit: number = 10): Promise<TemplateEntity[]> {
    const skip = (page - 1) * limit;
    return await this.templateModel
      .find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec();
  }

  async findByFilters(filters: TemplateFiltersDto, page: number = 1, limit: number = 10): Promise<TemplateEntity[]> {
    const skip = (page - 1) * limit;
    const query: any = {};

    if (filters.type) {
      query.type = filters.type;
    }

    if (filters.status) {
      query.status = filters.status;
    }

    if (filters.language) {
      query.language = filters.language;
    }

    if (filters.categories && filters.categories.length > 0) {
      query.categories = { $in: filters.categories };
    }

    if (filters.search) {
      query.$or = [
        { name: { $regex: filters.search, $options: 'i' } },
        { title: { $regex: filters.search, $options: 'i' } },
        { description: { $regex: filters.search, $options: 'i' } },
      ];
    }

    if (filters.isDefault !== undefined) {
      query.isDefault = filters.isDefault;
    }

    return await this.templateModel
      .find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec();
  }

  async findByType(type: TemplateType, status?: TemplateStatus): Promise<TemplateEntity[]> {
    const query: any = { type };
    if (status) {
      query.status = status;
    }
    return await this.templateModel.find(query).sort({ createdAt: -1 }).exec();
  }

  async findDefaultByType(type: TemplateType, language?: string): Promise<TemplateEntity | null> {
    const query: any = { type, isDefault: true };
    if (language) {
      query.language = language;
    }
    return await this.templateModel.findOne(query).exec();
  }

  async findActiveByType(type: TemplateType, language?: string): Promise<TemplateEntity[]> {
    const query: any = { type, status: TemplateStatus.ACTIVE };
    if (language) {
      query.language = language;
    }
    return await this.templateModel.find(query).sort({ createdAt: -1 }).exec();
  }

  async update(id: string, updateTemplateDto: UpdateTemplateDto, updatedBy: string): Promise<TemplateEntity | null> {
    const updateData = {
      ...updateTemplateDto,
      updatedBy,
    };

    // Si c'est un template par défaut, désactiver les autres templates par défaut du même type
    if (updateTemplateDto.isDefault) {
      const template = await this.findById(id);
      if (template) {
        await this.templateModel.updateMany(
          { type: template.type, isDefault: true, _id: { $ne: id } },
          { isDefault: false }
        );
      }
    }

    return await this.templateModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.templateModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  async publish(id: string, publishedBy: string): Promise<TemplateEntity | null> {
    return await this.templateModel
      .findByIdAndUpdate(
        id,
        {
          status: TemplateStatus.ACTIVE,
          publishedAt: new Date(),
          updatedBy: publishedBy,
        },
        { new: true }
      )
      .exec();
  }

  async archive(id: string, archivedBy: string): Promise<TemplateEntity | null> {
    return await this.templateModel
      .findByIdAndUpdate(
        id,
        {
          status: TemplateStatus.INACTIVE,
          archivedAt: new Date(),
          updatedBy: archivedBy,
        },
        { new: true }
      )
      .exec();
  }

  async duplicate(id: string, newName: string, duplicatedBy: string): Promise<TemplateEntity> {
    const original = await this.findById(id);
    if (!original) {
      throw new Error('Template original non trouvé');
    }

    const duplicate = new this.templateModel({
      ...original,
      _id: undefined,
      name: newName,
      status: TemplateStatus.DRAFT,
      isDefault: false,
      createdBy: duplicatedBy,
      updatedBy: duplicatedBy,
      publishedAt: undefined,
      archivedAt: undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return await duplicate.save();
  }

  async getStats(): Promise<any> {
    const stats = await this.templateModel.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          active: {
            $sum: { $cond: [{ $eq: ['$status', TemplateStatus.ACTIVE] }, 1, 0] }
          },
          draft: {
            $sum: { $cond: [{ $eq: ['$status', TemplateStatus.DRAFT] }, 1, 0] }
          },
          inactive: {
            $sum: { $cond: [{ $eq: ['$status', TemplateStatus.INACTIVE] }, 1, 0] }
          },
          byType: {
            $push: '$type'
          }
        }
      },
      {
        $project: {
          _id: 0,
          total: 1,
          active: 1,
          draft: 1,
          inactive: 1,
          byType: 1
        }
      }
    ]);

    if (stats.length === 0) {
      return {
        total: 0,
        active: 0,
        draft: 0,
        inactive: 0,
        byType: {}
      };
    }

    const typeStats = stats[0].byType.reduce((acc: any, type: string) => {
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {});

    return {
      total: stats[0].total,
      active: stats[0].active,
      draft: stats[0].draft,
      inactive: stats[0].inactive,
      byType: typeStats
    };
  }

  async getCategories(): Promise<string[]> {
    const categories = await this.templateModel.distinct('categories').exec();
    return categories.filter(cat => cat && cat.trim() !== '');
  }

  async getLanguages(): Promise<string[]> {
    const languages = await this.templateModel.distinct('language').exec();
    return languages.filter(lang => lang && lang.trim() !== '');
  }
}
