import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { AgentRepository } from '../repository/agent.repository';
import { AgentMapper } from '../mapper/agent.mapper';
import { AgentEntity } from '../model/agent.model';
import { PasswordService } from 'src/common/service/password.service';
import { AgencyService } from './agency.service';
import { CreateAgentDto } from '../dto/request/create-agent.dto';
import { CreateAgentRegistrationDto } from '../dto/request/create-agent-registration.dto';
import { AgencyType } from '../model/agency.model';
import { UpdateAgentTypeDto } from '../dto/request/update-agent-type.dto';
import { RequestJoinAgencyDto } from '../dto/request/request-join-agency.dto';
import { RespondJoinRequestDto } from '../dto/request/respond-join-request.dto';
import { AgentType } from '../object/user-type.enum';
import { UserAgencyStatus } from '../object/user-agency-status.enum';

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

  async createWithRegistration(data: CreateAgentRegistrationDto) {
    // Validate terms acceptance
    if (!data.acceptTerms) {
      throw new BadRequestException('Terms and conditions must be accepted');
    }

    // Hash password
    const hashedPassword = await this.passwordService.hashPassword(data.password);

    // Handle agency creation/assignment based on agency type
    let agencyId: string | undefined;
    let isAdminAgency = false;

    switch (data.agencyType) {
      case AgencyType.AGENCY:
        if (!data.agencyName || !data.agencyAddress) {
          throw new BadRequestException('Agency name and address are required for new agency');
        }
        const newAgency = await this.agencyService.create({
          title: data.agencyName,
          address: data.agencyAddress,
          contact: data.agencyPhone,
          email: data.agencyEmail,
          description: '',
          onlyPromotion: false,
          isActive: true,
          establismentDate: Date.now(),
          agencyType: AgencyType.AGENCY,
        });
        agencyId = newAgency.id.toString();
        isAdminAgency = true;
        break;

      case AgencyType.EXISTING:
        if (!data.existingAgencyId) {
          throw new BadRequestException('Existing agency ID is required');
        }
        agencyId = data.existingAgencyId;
        break;

      case AgencyType.PROMOTION:
        if (!data.promotionCompany || !data.agencyAddress) {
          throw new BadRequestException('Promotion company name and address are required for promotion agency');
        }
        const promotionAgency = await this.agencyService.create({
          title: data.promotionCompany,
          address: data.agencyAddress,
          contact: data.agencyPhone,
          email: data.agencyEmail,
          description: '',
          onlyPromotion: true,
          isActive: true,
          establismentDate: Date.now(),
          agencyType: AgencyType.PROMOTION,
          promotionCompany: data.promotionCompany,
        });
        agencyId = promotionAgency.id.toString();
        isAdminAgency = true;
        break;
    }

    // Create agent data
    const agentData: CreateAgentDto = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      contact: data.contact,
      password: hashedPassword,
      userType: isAdminAgency ? AgentType.ADMIN_AGENCY : AgentType.AGENT,
      experience: data.experience,
      specializations: data.specializations || [],
      ...(agencyId && { agency: agencyId }),
    };

    const agent = await this.agentRepository.create(agentData);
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

  async findByEmail(email: string) {
    const agents = await this.agentRepository.findByEmail(email);
    return agents.map(AgentMapper.toDto);
  }

  async updateAgentType(id: string, updateAgentTypeDto: UpdateAgentTypeDto, user?: any) {
    const agent = await this.agentRepository.findOne(id);
    if (!agent) {
      throw new NotFoundException('Agent not found');
    }

    // Authorization check - only agency admins can change agent types
    if (user) {
      // Check if user is an agency admin
      if (user.userType !== AgentType.ADMIN_AGENCY) {
        throw new ForbiddenException('Only agency administrators can change agent types');
      }

      // Check if the agent belongs to the same agency as the user
      if (user.agency !== agent.agency?.toString()) {
        throw new ForbiddenException('You can only change agent types within your own agency');
      }
    }

    // Validate the new agent type
    if (!Object.values(AgentType).includes(updateAgentTypeDto.userType)) {
      throw new BadRequestException('Invalid agent type');
    }

    // Prevent changing the last admin of an agency
    if (agent.userType === AgentType.ADMIN_AGENCY && updateAgentTypeDto.userType === AgentType.AGENT) {
      const agencyAdmins = await this.agentRepository.findByAgency(agent.agency?.toString());
      const adminCount = agencyAdmins.filter(a => a.userType === AgentType.ADMIN_AGENCY).length;
      
      if (adminCount <= 1) {
        throw new BadRequestException('Cannot remove the last administrator from an agency');
      }
    }

    // Update only the userType field
    const updatedAgent = await this.agentRepository.update(id, {
      userType: updateAgentTypeDto.userType
    });

    if (!updatedAgent) {
      throw new NotFoundException('Agent not found');
    }

    return AgentMapper.toDto(updatedAgent);
  }

  async requestJoinAgency(agentId: string, requestJoinAgencyDto: RequestJoinAgencyDto) {
    const agent = await this.agentRepository.findOne(agentId);
    if (!agent) {
      throw new NotFoundException('Agent not found');
    }

    // Check if agent already has an agency
    if (agent.agency) {
      throw new BadRequestException('Agent is already part of an agency');
    }

    // Check if agent already has a pending request
    if (agent.agencyStatus === UserAgencyStatus.PENDING) {
      throw new BadRequestException('Agent already has a pending request');
    }

    // Update agent with agency request
    const updatedAgent = await this.agentRepository.update(agentId, {
      agency: requestJoinAgencyDto.agencyId,
      agencyStatus: UserAgencyStatus.PENDING
    });

    return AgentMapper.toDto(updatedAgent);
  }

  async getPendingJoinRequests(agencyId: string, user?: any) {
    // Authorization check - only agency admins can see pending requests
    if (user && user.userType !== AgentType.ADMIN_AGENCY) {
      throw new ForbiddenException('Only agency administrators can view pending requests');
    }

    // Check if user belongs to the agency
    if (user && user.agency !== agencyId) {
      throw new ForbiddenException('You can only view requests for your own agency');
    }

    const pendingAgents = await this.agentRepository.findByAgency(agencyId, UserAgencyStatus.PENDING);
    return pendingAgents.map(AgentMapper.toDto);
  }

  async respondToJoinRequest(agencyId: string, respondJoinRequestDto: RespondJoinRequestDto, user?: any) {
    // Authorization check - only agency admins can respond to requests
    if (user && user.userType !== AgentType.ADMIN_AGENCY) {
      throw new ForbiddenException('Only agency administrators can respond to join requests');
    }

    // Check if user belongs to the agency
    if (user && user.agency !== agencyId) {
      throw new ForbiddenException('You can only respond to requests for your own agency');
    }

    const agent = await this.agentRepository.findOne(respondJoinRequestDto.agentId);
    if (!agent) {
      throw new NotFoundException('Agent not found');
    }

    // Check if the agent is requesting to join the correct agency
    if (agent.agency?.toString() !== agencyId) {
      throw new BadRequestException('Agent is not requesting to join this agency');
    }

    // Check if the request is still pending
    if (agent.agencyStatus !== UserAgencyStatus.PENDING) {
      throw new BadRequestException('This request has already been processed');
    }

    const newStatus = respondJoinRequestDto.accept 
      ? UserAgencyStatus.ACCEPTED 
      : UserAgencyStatus.REFUSED;

    const updatedAgent = await this.agentRepository.update(respondJoinRequestDto.agentId, {
      agencyStatus: newStatus
    });

    return AgentMapper.toDto(updatedAgent);
  }
} 