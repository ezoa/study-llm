import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CommentDocument, CommentEntity, CommentStatus } from '../model/comment.model';
import { CreateCommentDto } from '../dto/request/create-comment.dto';
import { UpdateCommentDto } from '../dto/request/update-comment.dto';
import { CommentFiltersDto } from '../dto/request/comment-filters.dto';



@Injectable()
export class CommentRepository {
  constructor(
    @InjectModel(CommentEntity.name) private readonly commentModel: Model<CommentDocument>,
  ) {}

  async create(createCommentDto: CreateCommentDto, visitorId: string, visitorName: string, visitorEmail: string): Promise<CommentDocument> {
    const comment = new this.commentModel({
      ...createCommentDto,
      visitor: new Types.ObjectId(visitorId),
      publication: new Types.ObjectId(createCommentDto.publication),
      visitorName,
      visitorEmail,
    });
    return await comment.save();
  }

  async findById(id: string): Promise<CommentDocument | null> {
    return await this.commentModel.findById(id);
  }

  async findByIdWithPublication(id: string): Promise<CommentDocument | null> {
    return await this.commentModel
      .findById(id)
      .populate('publication');
  }

  async findByPublication(publicationId: string, page: number = 1, limit: number = 10): Promise<CommentDocument[]> {
    const skip = (page - 1) * limit;
    return await this.commentModel
      .find({ 
        publication: new Types.ObjectId(publicationId),
        status: CommentStatus.APPROVED 
      })
      .populate('publication')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  }

  async findByVisitor(visitorId: string, page: number = 1, limit: number = 10): Promise<CommentDocument[]> {
    const skip = (page - 1) * limit;
    return await this.commentModel
      .find({ visitor: new Types.ObjectId(visitorId) })
      .populate('publication')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  }

  async findByFilters(filters: CommentFiltersDto, page: number = 1, limit: number = 10): Promise<CommentDocument[]> {
    const skip = (page - 1) * limit;
    const query: any = {};

    if (filters.status) query.status = filters.status;
    if (filters.publication) query.publication = new Types.ObjectId(filters.publication);
    if (filters.visitor) query.visitor = new Types.ObjectId(filters.visitor);
    if (filters.minRating || filters.maxRating) {
      query.rating = {};
      if (filters.minRating) query.rating.$gte = filters.minRating;
      if (filters.maxRating) query.rating.$lte = filters.maxRating;
    }

    return await this.commentModel
      .find(query)
      .populate('publication')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  }

  async findByVisitorAndPublication(visitorId: string, publicationId: string): Promise<CommentDocument | null> {
    return await this.commentModel.findOne({
      visitor: new Types.ObjectId(visitorId),
      publication: new Types.ObjectId(publicationId),
    });
  }

  async update(id: string, updateCommentDto: UpdateCommentDto): Promise<CommentDocument | null> {
    const updateData: any = { ...updateCommentDto };

    // Mettre à jour les timestamps selon le statut
    if (updateCommentDto.status === CommentStatus.APPROVED) {
      updateData.approvedAt = new Date();
    } else if (updateCommentDto.status === CommentStatus.REJECTED) {
      updateData.rejectedAt = new Date();
    }

    return await this.commentModel.findByIdAndUpdate(id, updateData, { new: true });
  }

  async delete(id: string): Promise<void> {
    await this.commentModel.findByIdAndDelete(id);
  }

  async countByPublication(publicationId: string): Promise<number> {
    return await this.commentModel.countDocuments({ 
      publication: new Types.ObjectId(publicationId),
      status: CommentStatus.APPROVED 
    });
  }

  async countByVisitor(visitorId: string): Promise<number> {
    return await this.commentModel.countDocuments({ visitor: new Types.ObjectId(visitorId) });
  }

  async countByStatus(status: CommentStatus): Promise<number> {
    return await this.commentModel.countDocuments({ status });
  }

  async getAverageRating(publicationId: string): Promise<number> {
    const result = await this.commentModel.aggregate([
      {
        $match: {
          publication: new Types.ObjectId(publicationId),
          status: CommentStatus.APPROVED
        }
      },
      {
        $group: {
          _id: null,
          averageRating: { $avg: '$rating' },
          totalComments: { $sum: 1 }
        }
      }
    ]);

    return result.length > 0 ? Math.round(result[0].averageRating * 10) / 10 : 0;
  }

  async getRatingDistribution(publicationId: string): Promise<any> {
    const result = await this.commentModel.aggregate([
      {
        $match: {
          publication: new Types.ObjectId(publicationId),
          status: CommentStatus.APPROVED
        }
      },
      {
        $group: {
          _id: '$rating',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: -1 }
      }
    ]);

    // Créer un objet avec toutes les notes (1-5)
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    result.forEach(item => {
      distribution[item._id] = item.count;
    });

    return distribution;
  }

  async getStats(): Promise<any> {
    const stats = await this.commentModel.aggregate([
      {
        $group: {
          _id: null,
          totalComments: { $sum: 1 },
          pendingComments: {
            $sum: { $cond: [{ $eq: ['$status', CommentStatus.PENDING] }, 1, 0] }
          },
          approvedComments: {
            $sum: { $cond: [{ $eq: ['$status', CommentStatus.APPROVED] }, 1, 0] }
          },
          rejectedComments: {
            $sum: { $cond: [{ $eq: ['$status', CommentStatus.REJECTED] }, 1, 0] }
          },
          averageRating: { $avg: '$rating' }
        }
      }
    ]);

    return stats[0] || {
      totalComments: 0,
      pendingComments: 0,
      approvedComments: 0,
      rejectedComments: 0,
      averageRating: 0
    };
  }

  async getPendingComments(page: number = 1, limit: number = 10): Promise<CommentDocument[]> {
    const skip = (page - 1) * limit;
    return await this.commentModel
      .find({ status: CommentStatus.PENDING })
      .populate('publication')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  }
}

