import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { PublicationDocument, PublicationEntity, PublicationType } from '../model/publication.model';
import { Model, Types } from 'mongoose';

@Injectable()
export class PublicationRepository {
  constructor(
    @InjectModel(PublicationEntity.name)
    private readonly publicationModel: Model<PublicationDocument>,
  ) {}

  async create(createPublicationData: any): Promise<PublicationDocument> {
    const createdPublication = new this.publicationModel(createPublicationData);
    return await createdPublication.save();
  }

  async count(query?: any): Promise<number> {
    const { page, limit, ...rest } = query || {};
    return this.publicationModel.countDocuments(rest);
  }

  async findAll(query: any = {}, sort?: any): Promise<PublicationDocument[]> {
    const { page, limit, ...rest } = query;
    let queryBuilder = this.publicationModel.find(rest);
    
    if (sort) {
      queryBuilder = queryBuilder.sort(sort);
    } else {
      // Tri par défaut : featured d'abord, puis par priority et date
      queryBuilder = queryBuilder.sort({ featured: -1, priority: -1, createdAt: -1 });
    }
    
    if (page && limit) {
      queryBuilder = queryBuilder
        .skip((page - 1) * limit)
        .limit(limit);
    }
    
    return queryBuilder.exec();
  }

  async findOne(id: string): Promise<PublicationDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.publicationModel.findById(new Types.ObjectId(id)).exec();
  }

  async findByAgent(agentId: string, page: number = 1, limit: number = 10): Promise<PublicationDocument[]> {
    return this.publicationModel
      .find({ 'agent.id': agentId, enable: true })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }

  async findByAgency(agencyId: string, page: number = 1, limit: number = 10): Promise<PublicationDocument[]> {
    return this.publicationModel
      .find({ 'agency.id': agencyId, enable: true })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }

  async findByType(type: PublicationType, page: number = 1, limit: number = 10): Promise<PublicationDocument[]> {
    return this.publicationModel
      .find({ type, enable: true })
      .sort({ featured: -1, priority: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }

  async findFeatured(limit: number = 10): Promise<PublicationDocument[]> {
    return this.publicationModel
      .find({ featured: true, enable: true })
      .sort({ priority: -1, createdAt: -1 })
      .limit(limit)
      .exec();
  }

  async findByPriceRange(minPrice: number, maxPrice: number, page: number = 1, limit: number = 10): Promise<PublicationDocument[]> {
    return this.publicationModel
      .find({ 
        prix: { $gte: minPrice, $lte: maxPrice }, 
        enable: true 
      })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }

  async findByTags(tags: string[], page: number = 1, limit: number = 10): Promise<PublicationDocument[]> {
    return this.publicationModel
      .find({ 
        tags: { $in: tags }, 
        enable: true 
      })
      .sort({ featured: -1, priority: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }

  async search(searchTerm: string, page: number = 1, limit: number = 10): Promise<PublicationDocument[]> {
    const regex = new RegExp(searchTerm, 'i');
    return this.publicationModel
      .find({
        $or: [
          { 'property.nom': regex },
          { 'property.description': regex },
          { 'projetImmobilier.nom': regex },
          { 'projetImmobilier.description': regex },
          { 'agent.nom': regex },
          { 'agent.prenom': regex },
          { 'agency.nom': regex },
          { tags: regex }
        ],
        enable: true
      })
      .sort({ featured: -1, priority: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }

  async update(id: string, updatePublicationData: any): Promise<PublicationDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.publicationModel
      .findByIdAndUpdate(new Types.ObjectId(id), updatePublicationData, { new: true })
      .exec();
  }

  async updateEntity(id: string, publication: PublicationEntity): Promise<PublicationDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.publicationModel
      .findByIdAndUpdate(new Types.ObjectId(id), publication, { new: true })
      .exec();
  }

  async incrementViews(id: string): Promise<PublicationDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.publicationModel
      .findByIdAndUpdate(
        new Types.ObjectId(id), 
        { $inc: { nombreVues: 1 } }, 
        { new: true }
      )
      .exec();
  }

  async incrementFavorites(id: string): Promise<PublicationDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.publicationModel
      .findByIdAndUpdate(
        new Types.ObjectId(id), 
        { $inc: { nombreFavoris: 1 } }, 
        { new: true }
      )
      .exec();
  }

  async decrementFavorites(id: string): Promise<PublicationDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.publicationModel
      .findByIdAndUpdate(
        new Types.ObjectId(id), 
        { $inc: { nombreFavoris: -1 } }, 
        { new: true }
      )
      .exec();
  }

  async incrementContacts(id: string): Promise<PublicationDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.publicationModel
      .findByIdAndUpdate(
        new Types.ObjectId(id), 
        { $inc: { nombreContacts: 1 } }, 
        { new: true }
      )
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.publicationModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }

  async delete(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.publicationModel
        .findByIdAndDelete(new Types.ObjectId(id))
        .exec();
    }
  }

  async findEnabled(): Promise<PublicationDocument[]> {
    return this.publicationModel
      .find({ enable: true })
      .sort({ featured: -1, priority: -1, createdAt: -1 })
      .exec();
  }

  // Statistiques
  async getStatsByAgent(agentId: string): Promise<any> {
    const stats = await this.publicationModel.aggregate([
      { $match: { 'agent.id': agentId } },
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
          totalViews: { $sum: '$nombreVues' },
          totalFavorites: { $sum: '$nombreFavoris' },
          totalContacts: { $sum: '$nombreContacts' }
        }
      }
    ]);
    return stats;
  }

  async getStatsByAgency(agencyId: string): Promise<any> {
    const stats = await this.publicationModel.aggregate([
      { $match: { 'agency.id': agencyId } },
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
          totalViews: { $sum: '$nombreVues' },
          totalFavorites: { $sum: '$nombreFavoris' },
          totalContacts: { $sum: '$nombreContacts' }
        }
      }
    ]);
    return stats;
  }

  async getGlobalStats(): Promise<any> {
    const stats = await this.publicationModel.aggregate([
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
          enabled: { $sum: { $cond: ['$enable', 1, 0] } },
          totalViews: { $sum: '$nombreVues' },
          totalFavorites: { $sum: '$nombreFavoris' },
          totalContacts: { $sum: '$nombreContacts' }
        }
      }
    ]);
    return stats;
  }
}
