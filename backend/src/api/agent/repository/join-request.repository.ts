import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { JoinRequestDocument, JoinRequestEntity, JoinRequestStatus } from '../model/join-request.model';
import { Model, Types } from 'mongoose';
import { CreateJoinRequestDto } from '../dto/request/create-join-request.dto';
import { RespondJoinRequestDto } from '../dto/request/respond-join-request.dto';

@Injectable()
export class JoinRequestRepository {
  constructor(
    @InjectModel(JoinRequestEntity.name)
    private readonly joinRequestModel: Model<JoinRequestDocument>,
  ) {}

  async create(agentId: string, createJoinRequestDto: CreateJoinRequestDto): Promise<JoinRequestDocument> {
    const joinRequestData = {
      agent: new Types.ObjectId(agentId),
      agency: new Types.ObjectId(createJoinRequestDto.agency),
      message: createJoinRequestDto.message,
      status: JoinRequestStatus.PENDING,
    };
    const createdJoinRequest = new this.joinRequestModel(joinRequestData);
    return await createdJoinRequest.save();
  }

  async count(query?: any): Promise<number> {
    const { page, limit, ...rest } = query || {};
    return this.joinRequestModel.countDocuments(rest);
  }

  async findAll(query: any = {}, sort?: any): Promise<JoinRequestDocument[]> {
    const { page, limit, ...rest } = query;
    let queryBuilder = this.joinRequestModel
      .find(rest)
      .populate('agent', 'nom prenom email phone is_admin')
      .populate('agency', 'nom description email phone logo')
      .populate('processed_by', 'nom prenom email');
    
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

  async findOne(id: string): Promise<JoinRequestDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.joinRequestModel
      .findById(new Types.ObjectId(id))
      .populate('agent', 'nom prenom email phone is_admin')
      .populate('agency', 'nom description email phone logo')
      .populate('processed_by', 'nom prenom email')
      .exec();
  }

  async findByAgentAndAgency(agentId: string, agencyId: string): Promise<JoinRequestDocument> {
    if (!Types.ObjectId.isValid(agentId) || !Types.ObjectId.isValid(agencyId)) {
      return null;
    }
    return this.joinRequestModel
      .findOne({
        agent: new Types.ObjectId(agentId),
        agency: new Types.ObjectId(agencyId),
        status: JoinRequestStatus.PENDING
      })
      .populate('agent', 'nom prenom email phone is_admin')
      .populate('agency', 'nom description email phone logo')
      .exec();
  }

  async findByAgent(agentId: string, page: number = 1, limit: number = 10): Promise<JoinRequestDocument[]> {
    if (!Types.ObjectId.isValid(agentId)) {
      return [];
    }
    return this.joinRequestModel
      .find({ agent: new Types.ObjectId(agentId) })
      .populate('agency', 'nom description email phone logo')
      .populate('processed_by', 'nom prenom email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }

  async findByAgency(agencyId: string, status?: JoinRequestStatus, page: number = 1, limit: number = 10): Promise<JoinRequestDocument[]> {
    if (!Types.ObjectId.isValid(agencyId)) {
      return [];
    }
    
    const query: any = { agency: new Types.ObjectId(agencyId) };
    if (status) {
      query.status = status;
    }

    return this.joinRequestModel
      .find(query)
      .populate('agent', 'nom prenom email phone is_admin')
      .populate('processed_by', 'nom prenom email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }

  async updateStatus(
    id: string, 
    respondDto: RespondJoinRequestDto, 
    processedBy: string
  ): Promise<JoinRequestDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    
    const updateData = {
      status: respondDto.status,
      response_message: respondDto.response_message,
      processed_by: new Types.ObjectId(processedBy),
      processed_at: new Date(),
    };

    return this.joinRequestModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateData, { new: true })
      .populate('agent', 'nom prenom email phone is_admin')
      .populate('agency', 'nom description email phone logo')
      .populate('processed_by', 'nom prenom email')
      .exec();
  }

  async delete(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.joinRequestModel
        .findByIdAndDelete(new Types.ObjectId(id))
        .exec();
    }
  }

  async findPendingByAgency(agencyId: string): Promise<JoinRequestDocument[]> {
    if (!Types.ObjectId.isValid(agencyId)) {
      return [];
    }
    return this.joinRequestModel
      .find({ 
        agency: new Types.ObjectId(agencyId),
        status: JoinRequestStatus.PENDING 
      })
      .populate('agent', 'nom prenom email phone is_admin')
      .sort({ createdAt: -1 })
      .exec();
  }
}
