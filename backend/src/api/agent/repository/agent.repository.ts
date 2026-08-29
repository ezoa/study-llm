import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { AgentDocument, AgentEntity } from '../model/agent.model';
import { Model, Types } from 'mongoose';
import { CreateAgentDto } from '../dto/request/create-agent.dto';
import { UpdateAgentDto } from '../dto/request/update-agent.dto';

@Injectable()
export class AgentRepository {
  constructor(
    @InjectModel(AgentEntity.name)
    private readonly agentModel: Model<AgentDocument>,
  ) {}

  async create(createAgentDto: CreateAgentDto): Promise<AgentDocument> {
    const agentData = {
      ...createAgentDto,
      agency: createAgentDto.agency ? new Types.ObjectId(createAgentDto.agency) : undefined,
    };
    const createdAgent = new this.agentModel(agentData);
    return await createdAgent.save();
  }

  async count(query?: any): Promise<number> {
    const { page, limit, ...rest } = query || {};
    return this.agentModel.countDocuments(rest);
  }

  async findAll(query: any = {}, sort?: any): Promise<AgentDocument[]> {
    const { page, limit, ...rest } = query;
    let queryBuilder = this.agentModel.find(rest).populate('agency');
    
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

  async findOne(id: string): Promise<AgentDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agentModel.findById(new Types.ObjectId(id)).populate('agency').exec();
  }

  async findByEmail(email: string): Promise<AgentDocument> {
    return this.agentModel.findOne({ email: email.toLowerCase() }).populate('agency').exec();
  }

  async findByPhone(phone: string): Promise<AgentDocument> {
    return this.agentModel.findOne({ phone }).populate('agency').exec();
  }

  async findByAgency(agencyId: string): Promise<AgentDocument[]> {
    if (!Types.ObjectId.isValid(agencyId)) {
      return [];
    }
    return this.agentModel.find({ agency: new Types.ObjectId(agencyId), enable: true }).populate('agency').exec();
  }

  async update(id: string, updateAgentDto: UpdateAgentDto): Promise<AgentDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    const updateData = {
      ...updateAgentDto,
      agency: updateAgentDto.agency ? new Types.ObjectId(updateAgentDto.agency) : updateAgentDto.agency,
    };
    return this.agentModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateData, { new: true })
      .populate('agency')
      .exec();
  }

  async updateEntity(id: string, agent: AgentEntity): Promise<AgentDocument> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agentModel
      .findByIdAndUpdate(new Types.ObjectId(id), agent, { new: true })
      .populate('agency')
      .exec();
  }

  async remove(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.agentModel
        .findByIdAndUpdate(new Types.ObjectId(id), { enable: false })
        .exec();
    }
  }

  async delete(id: string): Promise<void> {
    if (Types.ObjectId.isValid(id)) {
      await this.agentModel
        .findByIdAndDelete(new Types.ObjectId(id))
        .exec();
    }
  }

  async findEnabled(): Promise<AgentDocument[]> {
    return this.agentModel.find({ enable: true }).populate('agency').exec();
  }

  async findAdmins(): Promise<AgentDocument[]> {
    return this.agentModel.find({ is_admin: true, enable: true }).populate('agency').exec();
  }

  async search(searchTerm: string, page: number = 1, limit: number = 10): Promise<AgentDocument[]> {
    const regex = new RegExp(searchTerm, 'i');
    return this.agentModel
      .find({
        $or: [
          { nom: regex },
          { prenom: regex },
          { email: regex },
          { phone: regex }
        ],
        enable: true
      })
      .populate('agency')
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
  }
}