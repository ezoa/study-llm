import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { JoinRequestRepository } from '../repository/join-request.repository';
import { JoinRequestMapper } from '../mapper/join-request.mapper';
import { JoinRequestDto, JoinRequestLightDto } from '../dto/response/join-request.dto';
import { CreateJoinRequestDto } from '../dto/request/create-join-request.dto';
import { RespondJoinRequestDto } from '../dto/request/respond-join-request.dto';
import { JoinRequestStatus } from '../model/join-request.model';
import { AgentRepository } from '../repository/agent.repository';
import { AgencyRepository } from '../repository/agency.repository';
import { Pager } from 'src/common/objects/pager';

@Injectable()
export class JoinRequestService {
  private readonly logger = new Logger(JoinRequestService.name);

  constructor(
    private readonly joinRequestRepository: JoinRequestRepository,
    private readonly agentRepository: AgentRepository,
    private readonly agencyRepository: AgencyRepository,
  ) {}

  async createJoinRequest(agentId: string, createJoinRequestDto: CreateJoinRequestDto): Promise<JoinRequestDto> {
    this.logger.log(`Agent ${agentId} requesting to join agency ${createJoinRequestDto.agency}`);

    // Vérifier que l'agent existe
    const agent = await this.agentRepository.findOne(agentId);
    if (!agent || !agent.enable) {
      throw new NotFoundException('Agent non trouvé');
    }

    // Vérifier que l'agence existe
    const agency = await this.agencyRepository.findOne(createJoinRequestDto.agency);
    if (!agency || !agency.enable) {
      throw new NotFoundException('Agence non trouvée');
    }

    // Vérifier que l'agent n'appartient pas déjà à une agence
    if (agent.agency) {
      throw new ConflictException('Vous appartenez déjà à une agence');
    }

    // Vérifier qu'il n'y a pas déjà une demande en attente
    const existingRequest = await this.joinRequestRepository.findByAgentAndAgency(
      agentId,
      createJoinRequestDto.agency
    );
    if (existingRequest) {
      throw new ConflictException('Une demande est déjà en attente pour cette agence');
    }

    const newJoinRequest = await this.joinRequestRepository.create(agentId, createJoinRequestDto);
    this.logger.log(`Join request created with ID: ${newJoinRequest.id}`);
    
    // Populate les relations pour le retour
    const populatedRequest = await this.joinRequestRepository.findOne(newJoinRequest.id);
    return JoinRequestMapper.toDto(populatedRequest);
  }

  async getMyJoinRequests(
    agentId: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: JoinRequestDto[]; pager: Pager<JoinRequestDto> }> {
    this.logger.log(`Finding join requests for agent ${agentId}`);

    const joinRequests = await this.joinRequestRepository.findByAgent(agentId, page, limit);
    const count = await this.joinRequestRepository.count({ agent: new Types.ObjectId(agentId) });

    const joinRequestDtos = JoinRequestMapper.toDtoArray(joinRequests);
    const pager: Pager<JoinRequestDto> = {
      data: joinRequestDtos,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };

    return { data: joinRequestDtos, pager };
  }

  async getAgencyJoinRequests(
    agencyId: string,
    currentAgentId: string,
    status?: JoinRequestStatus,
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: JoinRequestDto[]; pager: Pager<JoinRequestDto> }> {
    this.logger.log(`Finding join requests for agency ${agencyId}`);

    // Vérifier que l'agent actuel appartient à l'agence et est admin
    const currentAgent = await this.agentRepository.findOne(currentAgentId);
    if (!currentAgent || !currentAgent.agency || 
        currentAgent.agency._id.toString() !== agencyId || 
        !currentAgent.is_admin) {
      throw new ForbiddenException('Vous n\'avez pas les droits pour consulter ces demandes');
    }

    const joinRequests = await this.joinRequestRepository.findByAgency(agencyId, status, page, limit);
    
    const query: any = { agency: new Types.ObjectId(agencyId) };
    if (status) {
      query.status = status;
    }
    const count = await this.joinRequestRepository.count(query);

    const joinRequestDtos = JoinRequestMapper.toDtoArray(joinRequests);
    const pager: Pager<JoinRequestDto> = {
      data: joinRequestDtos,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };

    return { data: joinRequestDtos, pager };
  }

  async respondToJoinRequest(
    requestId: string,
    respondDto: RespondJoinRequestDto,
    processedBy: string,
  ): Promise<JoinRequestDto> {
    if (!Types.ObjectId.isValid(requestId)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    // Vérifier que la demande existe
    const joinRequest = await this.joinRequestRepository.findOne(requestId);
    if (!joinRequest) {
      throw new NotFoundException('Demande d\'adhésion non trouvée');
    }

    // Vérifier que la demande est en attente
    if (joinRequest.status !== JoinRequestStatus.PENDING) {
      throw new ConflictException('Cette demande a déjà été traitée');
    }

    // Vérifier que l'agent qui traite la demande est admin de l'agence
    const processingAgent = await this.agentRepository.findOne(processedBy);
    if (!processingAgent || !processingAgent.agency || 
        processingAgent.agency._id.toString() !== joinRequest.agency._id.toString() || 
        !processingAgent.is_admin) {
      throw new ForbiddenException('Vous n\'avez pas les droits pour traiter cette demande');
    }

    // Mettre à jour le statut de la demande
    const updatedRequest = await this.joinRequestRepository.updateStatus(
      requestId,
      respondDto,
      processedBy
    );

    // Si la demande est approuvée, ajouter l'agent à l'agence
    if (respondDto.status === JoinRequestStatus.APPROVED) {
      await this.agentRepository.update(joinRequest.agent._id.toString(), {
        agency: joinRequest.agency._id.toString()
      });
      this.logger.log(`Agent ${joinRequest.agent._id} added to agency ${joinRequest.agency._id}`);
    }

    this.logger.log(`Join request ${requestId} ${respondDto.status} by agent ${processedBy}`);
    
    return JoinRequestMapper.toDto(updatedRequest);
  }

  async cancelJoinRequest(requestId: string, agentId: string): Promise<void> {
    if (!Types.ObjectId.isValid(requestId)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const joinRequest = await this.joinRequestRepository.findOne(requestId);
    if (!joinRequest) {
      throw new NotFoundException('Demande d\'adhésion non trouvée');
    }

    // Vérifier que l'agent est bien le propriétaire de la demande
    if (joinRequest.agent._id.toString() !== agentId) {
      throw new ForbiddenException('Vous ne pouvez annuler que vos propres demandes');
    }

    // Vérifier que la demande est en attente
    if (joinRequest.status !== JoinRequestStatus.PENDING) {
      throw new ConflictException('Vous ne pouvez annuler que les demandes en attente');
    }

    await this.joinRequestRepository.delete(requestId);
    this.logger.log(`Join request ${requestId} cancelled by agent ${agentId}`);
  }

  async findOne(id: string): Promise<JoinRequestDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const joinRequest = await this.joinRequestRepository.findOne(id);
    if (!joinRequest) {
      throw new NotFoundException('Demande d\'adhésion non trouvée');
    }

    return JoinRequestMapper.toDto(joinRequest);
  }

  async getPendingRequestsForAgency(agencyId: string): Promise<JoinRequestLightDto[]> {
    const pendingRequests = await this.joinRequestRepository.findPendingByAgency(agencyId);
    return JoinRequestMapper.toLightDtoArray(pendingRequests);
  }

  async getStats(agencyId?: string): Promise<any> {
    const query: any = {};
    if (agencyId) {
      query.agency = new Types.ObjectId(agencyId);
    }

    const total = await this.joinRequestRepository.count(query);
    const pending = await this.joinRequestRepository.count({ ...query, status: JoinRequestStatus.PENDING });
    const approved = await this.joinRequestRepository.count({ ...query, status: JoinRequestStatus.APPROVED });
    const rejected = await this.joinRequestRepository.count({ ...query, status: JoinRequestStatus.REJECTED });

    return {
      total,
      pending,
      approved,
      rejected,
    };
  }
}
