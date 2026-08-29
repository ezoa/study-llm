import { Injectable, NotFoundException } from '@nestjs/common';
import { AgentRepository } from '../repository/agent.repository';
import { AgentMapper } from '../mapper/agent.mapper';
import { AgentEntity } from '../model/agent.model';
import { PasswordService } from 'src/common/service/password.service';
import { AgencyService } from './agency.service';
import { CreateAgentDto } from '../dto/request/create-agent.dto';

@Injectable()
export class AgentService {
  constructor(
    private readonly agencyService: AgencyService,  
    private readonly passwordService: PasswordService,
    private agentRepository: AgentRepository) {}

  async create(data: CreateAgentDto) {
    const agent = await this.agentRepository.create(data);
    return AgentMapper.toDto(agent);
  }

  async findAll() {
    const agents = await this.agentRepository.findAll();
    return agents.map(AgentMapper.toDto);
  }

  async findOne(id: string) {
    const agent = await this.agentRepository.findOne(id);
    if (!agent) throw new NotFoundException('Agent not found');
    return AgentMapper.toDto(agent);
  }

  async update(id: string, data: Partial<CreateAgentDto>) {
    const agent = await this.agentRepository.update(id, data);
    if (!agent) throw new NotFoundException('Agent not found');
    return AgentMapper.toDto(agent);
  }

  async remove(id: string) {
    return this.agentRepository.remove(id);
  }

  async findByAgency(agencyId: string) {
    const agents = await this.agentRepository.findByAgency(agencyId);
    return agents.map(AgentMapper.toDto);
  }

  async findByUserContact(contact: string) {
    const agents = await this.agentRepository.findByUserContact(contact);
    return agents.map(AgentMapper.toDto);
  }
} 