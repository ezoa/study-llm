import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { AgentRepository } from '../repository/agent.repository';
import { AgentMapper } from '../mapper/agent.mapper';
import { AgentDto, AgentLightDto } from '../dto/response/agent.dto';
import { CreateAgentDto } from '../dto/request/create-agent.dto';
import { UpdateAgentDto } from '../dto/request/update-agent.dto';
import { PasswordService } from 'src/common/service/password.service';
import { Pager } from 'src/common/objects/pager';

@Injectable()
export class AgentService {
  private readonly logger = new Logger(AgentService.name);

  constructor(
    private readonly agentRepository: AgentRepository,
    private readonly passwordService: PasswordService,
  ) {}

  async create(createAgentDto: CreateAgentDto): Promise<AgentDto> {
    this.logger.log(
      `*** Agent Creation Process started with data: ${JSON.stringify(createAgentDto)} ***`,
    );

    // Vérifier si l'email existe déjà
    const existingAgentByEmail = await this.agentRepository.findByEmail(
      createAgentDto.email,
    );
    if (existingAgentByEmail) {
      throw new ConflictException('Un agent avec cet email existe déjà');
    }

    // Vérifier si le téléphone existe déjà
    const existingAgentByPhone = await this.agentRepository.findByPhone(
      createAgentDto.phone,
    );
    if (existingAgentByPhone) {
      throw new ConflictException('Un agent avec ce numéro de téléphone existe déjà');
    }

    // Hasher le mot de passe si fourni
    const agentData = { ...createAgentDto };
    if (agentData.password) {
      agentData.password = await this.passwordService.hashPassword(agentData.password);
    }

    const newAgent = await this.agentRepository.create(agentData);
    this.logger.log(`Agent created successfully with ID: ${newAgent.id}`);
    
    return AgentMapper.toDto(newAgent);
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    search?: string,
  ): Promise<Pager<AgentDto>> {
    this.logger.log(`Finding all agents - Page: ${page}, Limit: ${limit}, Search: ${search}`);

    let agents;
    let count;

    if (search) {
      agents = await this.agentRepository.search(search, page, limit);
      // Pour la recherche, on compte manuellement (simplification)
      const allSearchResults = await this.agentRepository.search(search, 1, 1000);
      count = allSearchResults.length;
    } else {
      const query = { page, limit, enable: true };
      agents = await this.agentRepository.findAll(query, { createdAt: -1 });
      count = await this.agentRepository.count({ enable: true });
    }

    const agentDtos = AgentMapper.toDtoArray(agents);
    const pager: Pager<AgentDto> = {
      data: agentDtos,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };

    return pager;
  }

  async findOne(id: string): Promise<AgentDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const agent = await this.agentRepository.findOne(id);
    if (!agent || !agent.enable) {
      throw new NotFoundException(`Agent avec l'ID ${id} non trouvé`);
    }

    return AgentMapper.toDto(agent);
  }

  async findByEmail(email: string): Promise<AgentDto> {
    const agent = await this.agentRepository.findByEmail(email);
    if (!agent || !agent.enable) {
      throw new NotFoundException(`Agent avec l'email ${email} non trouvé`);
    }

    return AgentMapper.toDto(agent);
  }

  async findByAgency(agencyId: string): Promise<AgentDto[]> {
    const agents = await this.agentRepository.findByAgency(agencyId);
    return AgentMapper.toDtoArray(agents);
  }

  async update(id: string, updateAgentDto: UpdateAgentDto): Promise<AgentDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    // Vérifier que l'agent existe
    const existingAgent = await this.agentRepository.findOne(id);
    if (!existingAgent) {
      throw new NotFoundException(`Agent avec l'ID ${id} non trouvé`);
    }

    // Vérifier l'unicité de l'email si modifié
    if (updateAgentDto.email && updateAgentDto.email !== existingAgent.email) {
      const agentWithSameEmail = await this.agentRepository.findByEmail(updateAgentDto.email);
      if (agentWithSameEmail) {
        throw new ConflictException('Un agent avec cet email existe déjà');
      }
    }

    // Vérifier l'unicité du téléphone si modifié
    if (updateAgentDto.phone && updateAgentDto.phone !== existingAgent.phone) {
      const agentWithSamePhone = await this.agentRepository.findByPhone(updateAgentDto.phone);
      if (agentWithSamePhone) {
        throw new ConflictException('Un agent avec ce numéro de téléphone existe déjà');
      }
    }

    // Hasher le nouveau mot de passe si fourni
    const updateData = { ...updateAgentDto };
    if (updateData.password) {
      updateData.password = await this.passwordService.hashPassword(updateData.password);
    }

    const updatedAgent = await this.agentRepository.update(id, updateData);
    return AgentMapper.toDto(updatedAgent);
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const agent = await this.agentRepository.findOne(id);
    if (!agent) {
      throw new NotFoundException(`Agent avec l'ID ${id} non trouvé`);
    }

    await this.agentRepository.remove(id);
    this.logger.log(`Agent with ID ${id} has been disabled`);
  }

  async delete(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const agent = await this.agentRepository.findOne(id);
    if (!agent) {
      throw new NotFoundException(`Agent avec l'ID ${id} non trouvé`);
    }

    await this.agentRepository.delete(id);
    this.logger.log(`Agent with ID ${id} has been permanently deleted`);
  }

  async getStats(): Promise<any> {
    const total = await this.agentRepository.count({ enable: true });
    const totalDisabled = await this.agentRepository.count({ enable: false });
    const admins = await this.agentRepository.count({ is_admin: true, enable: true });
    
    return {
      total,
      enabled: total,
      disabled: totalDisabled,
      admins,
      totalAll: total + totalDisabled,
    };
  }

  async search(searchTerm: string, page: number = 1, limit: number = 10): Promise<AgentLightDto[]> {
    const agents = await this.agentRepository.search(searchTerm, page, limit);
    return AgentMapper.toLightDtoArray(agents);
  }

  // Méthode pour l'authentification
  async validateAgent(email: string, password: string): Promise<AgentDto | null> {
    const agent = await this.agentRepository.findByEmail(email);
    if (!agent || !agent.enable || !agent.password) {
      return null;
    }

    const isPasswordValid = await this.passwordService.comparePasswords(password, agent.password);
    if (!isPasswordValid) {
      return null;
    }

    return AgentMapper.toDto(agent);
  }

  async findAdmins(): Promise<AgentDto[]> {
    const agents = await this.agentRepository.findAdmins();
    return AgentMapper.toDtoArray(agents);
  }
}