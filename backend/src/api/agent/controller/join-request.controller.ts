import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
  UseGuards,
  Request,
  Logger,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { JoinRequestService } from '../service/join-request.service';
import { CreateJoinRequestDto } from '../dto/request/create-join-request.dto';
import { RespondJoinRequestDto } from '../dto/request/respond-join-request.dto';
import { JoinRequestDto, JoinRequestLightDto } from '../dto/response/join-request.dto';
import { JoinRequestStatus } from '../model/join-request.model';
import { Pager } from 'src/common/objects/pager';

@ApiTags('join-requests')
@Controller('join-requests')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class JoinRequestController {
  private readonly logger = new Logger(JoinRequestController.name);

  constructor(private readonly joinRequestService: JoinRequestService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Demander à rejoindre une agence' })
  @ApiResponse({ 
    status: 201, 
    description: 'La demande d\'adhésion a été créée avec succès.',
    type: JoinRequestDto 
  })
  @ApiResponse({ status: 400, description: 'Données invalides.' })
  @ApiResponse({ status: 409, description: 'Une demande existe déjà ou l\'agent appartient déjà à une agence.' })
  async createJoinRequest(
    @Request() req,
    @Body() createJoinRequestDto: CreateJoinRequestDto
  ): Promise<JoinRequestDto> {
    const agentId = req.user.sub;
    this.logger.log(`Agent ${agentId} requesting to join agency ${createJoinRequestDto.agency}`);
    return await this.joinRequestService.createJoinRequest(agentId, createJoinRequestDto);
  }

  @Get('my-requests')
  @ApiOperation({ summary: 'Récupérer mes demandes d\'adhésion' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des demandes d\'adhésion récupérée avec succès.',
  })
  async getMyJoinRequests(
    @Request() req,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<{ data: JoinRequestDto[]; pager: Pager<JoinRequestDto> }> {
    const agentId = req.user.sub;
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    return await this.joinRequestService.getMyJoinRequests(agentId, pageNum, limitNum);
  }

  @Get('agency/:agencyId')
  @ApiOperation({ summary: 'Récupérer les demandes d\'adhésion pour une agence (admin seulement)' })
  @ApiQuery({ name: 'status', required: false, enum: JoinRequestStatus, description: 'Filtrer par statut' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des demandes d\'adhésion pour l\'agence récupérée avec succès.',
  })
  @ApiResponse({ status: 403, description: 'Accès refusé - Admin d\'agence requis.' })
  async getAgencyJoinRequests(
    @Request() req,
    @Param('agencyId') agencyId: string,
    @Query('status') status?: JoinRequestStatus,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<{ data: JoinRequestDto[]; pager: Pager<JoinRequestDto> }> {
    const currentAgentId = req.user.sub;
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    return await this.joinRequestService.getAgencyJoinRequests(
      agencyId, 
      currentAgentId, 
      status, 
      pageNum, 
      limitNum
    );
  }

  @Get('agency/:agencyId/pending')
  @ApiOperation({ summary: 'Récupérer les demandes en attente pour une agence' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des demandes en attente récupérée avec succès.',
    type: [JoinRequestLightDto]
  })
  async getPendingRequestsForAgency(
    @Param('agencyId') agencyId: string,
  ): Promise<JoinRequestLightDto[]> {
    return await this.joinRequestService.getPendingRequestsForAgency(agencyId);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Récupérer les statistiques des demandes d\'adhésion' })
  @ApiQuery({ name: 'agencyId', required: false, type: String, description: 'ID de l\'agence pour filtrer les stats' })
  @ApiResponse({ status: 200, description: 'Statistiques récupérées avec succès.' })
  async getStats(@Query('agencyId') agencyId?: string) {
    return await this.joinRequestService.getStats(agencyId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une demande d\'adhésion par ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Demande d\'adhésion trouvée.',
    type: JoinRequestDto 
  })
  @ApiResponse({ status: 404, description: 'Demande d\'adhésion non trouvée.' })
  async findOne(@Param('id') id: string): Promise<JoinRequestDto> {
    return await this.joinRequestService.findOne(id);
  }

  @Patch(':id/respond')
  @ApiOperation({ summary: 'Répondre à une demande d\'adhésion (admin d\'agence seulement)' })
  @ApiResponse({ 
    status: 200, 
    description: 'La demande d\'adhésion a été traitée avec succès.',
    type: JoinRequestDto 
  })
  @ApiResponse({ status: 403, description: 'Accès refusé - Admin d\'agence requis.' })
  @ApiResponse({ status: 404, description: 'Demande d\'adhésion non trouvée.' })
  @ApiResponse({ status: 409, description: 'La demande a déjà été traitée.' })
  async respondToJoinRequest(
    @Request() req,
    @Param('id') id: string,
    @Body() respondDto: RespondJoinRequestDto,
  ): Promise<JoinRequestDto> {
    const processedBy = req.user.sub;
    this.logger.log(`Agent ${processedBy} responding to join request ${id} with status ${respondDto.status}`);
    return await this.joinRequestService.respondToJoinRequest(id, respondDto, processedBy);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Annuler une demande d\'adhésion (propriétaire seulement)' })
  @ApiResponse({ status: 204, description: 'La demande d\'adhésion a été annulée avec succès.' })
  @ApiResponse({ status: 403, description: 'Accès refusé - Seul le propriétaire peut annuler.' })
  @ApiResponse({ status: 404, description: 'Demande d\'adhésion non trouvée.' })
  @ApiResponse({ status: 409, description: 'Seules les demandes en attente peuvent être annulées.' })
  async cancelJoinRequest(
    @Request() req,
    @Param('id') id: string,
  ): Promise<void> {
    const agentId = req.user.sub;
    this.logger.log(`Agent ${agentId} cancelling join request ${id}`);
    return await this.joinRequestService.cancelJoinRequest(id, agentId);
  }
}
