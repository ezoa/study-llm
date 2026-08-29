import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { AgentEntity, AgentDocument } from '../model/agent.model';
import { CreateAgentDto } from '../dto/request/create-agent.dto';
import { UserAgencyStatus } from '../object/user-agency-status.enum';

@Injectable()
export class AgentRepository {
  constructor(
    @InjectModel(AgentEntity.name) private agentModel: Model<AgentDocument>,
  ) {}

  async create(data: CreateAgentDto): Promise<AgentEntity> {
    return this.agentModel.create(data);
  }

  async findAll(): Promise<AgentEntity[]> {
    return this.agentModel.find().populate('agency').exec();
  }

  async findOne(id: string): Promise<AgentEntity | null> {
    return this.agentModel.findById(id).populate('agency').exec();
  }

  async update(id: string, data: Partial<CreateAgentDto>): Promise<AgentEntity | null> {
    return this.agentModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async remove(id: string): Promise<any> {
    return this.agentModel.findByIdAndDelete(id).exec();
  }

  
  async findByUserContact(contact: string): Promise<AgentEntity[]> {
    return this.agentModel.find({ contact }).populate('agency').exec();
  }

  async findByEmail(email: string): Promise<AgentEntity[]> {
    return this.agentModel.find({ email }).populate('agency').exec();
  }

  
  async findOneByAgency(id: string, agency: string): Promise<AgentEntity[]> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agentModel
      .find({ _id: new Types.ObjectId(id), agency: new Types.ObjectId(agency) })
      .populate('agency')
      .exec();
  }


  async updateEntity(
    id: string,
    updateAllUser: AgentEntity,
  ): Promise<AgentEntity> {
    if (!Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.agentModel
      .findByIdAndUpdate(new Types.ObjectId(id), updateAllUser, { new: true })
      .exec();
  }


  async findByAgency(
    agencyId: string,
    status?: UserAgencyStatus,
  ): Promise<AgentEntity[]> {
    if (!Types.ObjectId.isValid(agencyId)) {
      return null;
    }
    if (status) {
      return this.agentModel
        .find({
          enable: true,
          agency: agencyId,
          agencyStatus: status,
        })
        .populate('agency')
        .exec();
    }
    return this.agentModel
      .find({ enable: true, agency: agencyId })
      .populate('agency')
      .exec();
  }
} 