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
  Logger,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { AgentService } from '../service/agent.service';
import { CreateAgentDto } from '../dto/request/create-agent.dto';
import { UpdateAgentDto } from '../dto/request/update-agent.dto';
import { AgentDto, AgentLightDto } from '../dto/response/agent.dto';
import { AuthGuard } from '@nestjs/passport';
import { Pager } from 'src/common/objects/pager';

@ApiTags('agents')
@Controller('agents')
export class AgentController {
  private readonly logger = new Logger(AgentController.name);

  constructor(private readonly agentService: AgentService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Créer un nouveau agent' })
  @ApiResponse({ 
    status: 201, 
    description: 'L\'agent a été créé avec succès.',
    type: AgentDto 
  })
  @ApiResponse({ status: 400, description: 'Données invalides.' })
  @ApiResponse({ status: 409, description: 'Un agent avec cet email ou téléphone existe déjà.' })
  async create(@Body() createAgentDto: CreateAgentDto): Promise<AgentDto> {
    this.logger.log(`Creating new agent with email: ${createAgentDto.email}`);
    return await this.agentService.create(createAgentDto);
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer tous les agents avec pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Terme de recherche' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des agents récupérée avec succès.',
  })
  async findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
  ): Promise<Pager<AgentDto>> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    this.logger.log(`Finding all agents - Page: ${pageNum}, Limit: ${limitNum}, Search: ${search}`);
    return await this.agentService.findAll(pageNum, limitNum, search);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Récupérer les statistiques des agents' })
  @ApiResponse({ status: 200, description: 'Statistiques récupérées avec succès.' })
  async getStats() {
    return await this.agentService.getStats();
  }

  @Get('admins')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Récupérer tous les agents administrateurs' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des agents administrateurs récupérée avec succès.',
    type: [AgentDto]
  })
  async findAdmins(): Promise<AgentDto[]> {
    return await this.agentService.findAdmins();
  }

  @Get('search')
  @ApiOperation({ summary: 'Rechercher des agents' })
  @ApiQuery({ name: 'q', required: true, type: String, description: 'Terme de recherche' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Résultats de recherche récupérés avec succès.',
    type: [AgentLightDto]
  })
  async search(
    @Query('q') searchTerm: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<AgentLightDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    return await this.agentService.search(searchTerm, pageNum, limitNum);
  }

  @Get('agency/:agencyId')
  @ApiOperation({ summary: 'Récupérer tous les agents d\'une agence' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des agents de l\'agence récupérée avec succès.',
    type: [AgentDto]
  })
  async findByAgency(@Param('agencyId') agencyId: string): Promise<AgentDto[]> {
    return await this.agentService.findByAgency(agencyId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un agent par ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Agent trouvé.',
    type: AgentDto 
  })
  @ApiResponse({ status: 404, description: 'Agent non trouvé.' })
  async findOne(@Param('id') id: string): Promise<AgentDto> {
    this.logger.log(`Finding agent with ID: ${id}`);
    return await this.agentService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Mettre à jour un agent' })
  @ApiResponse({ 
    status: 200, 
    description: 'L\'agent a été mis à jour avec succès.',
    type: AgentDto 
  })
  @ApiResponse({ status: 404, description: 'Agent non trouvé.' })
  @ApiResponse({ status: 409, description: 'Un agent avec cet email ou téléphone existe déjà.' })
  async update(
    @Param('id') id: string,
    @Body() updateAgentDto: UpdateAgentDto,
  ): Promise<AgentDto> {
    this.logger.log(`Updating agent with ID: ${id}`);
    return await this.agentService.update(id, updateAgentDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Désactiver un agent (soft delete)' })
  @ApiResponse({ status: 204, description: 'L\'agent a été désactivé avec succès.' })
  @ApiResponse({ status: 404, description: 'Agent non trouvé.' })
  async remove(@Param('id') id: string): Promise<void> {
    this.logger.log(`Disabling agent with ID: ${id}`);
    return await this.agentService.remove(id);
  }

  @Delete(':id/permanent')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer définitivement un agent (hard delete)' })
  @ApiResponse({ status: 204, description: 'L\'agent a été supprimé définitivement.' })
  @ApiResponse({ status: 404, description: 'Agent non trouvé.' })
  async delete(@Param('id') id: string): Promise<void> {
    this.logger.log(`Permanently deleting agent with ID: ${id}`);
    return await this.agentService.delete(id);
  }
}