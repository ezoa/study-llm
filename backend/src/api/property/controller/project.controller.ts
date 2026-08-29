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
import { AuthGuard } from '@nestjs/passport';
import { ProjectService } from '../service/project.service';
import { CreateProjectDto } from '../dto/request/create-project.dto';
import { UpdateProjectDto } from '../dto/request/update-project.dto';
import { ProjectDto, ProjectLightDto } from '../dto/response/project.dto';
import { Pager } from 'src/common/objects/pager';

@ApiTags('projects')
@Controller('projects')
export class ProjectController {
  private readonly logger = new Logger(ProjectController.name);

  constructor(private readonly projectService: ProjectService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Créer un nouveau projet immobilier' })
  @ApiResponse({ 
    status: 201, 
    description: 'Le projet a été créé avec succès.',
    type: ProjectDto 
  })
  @ApiResponse({ status: 400, description: 'Données invalides.' })
  @ApiResponse({ status: 409, description: 'Un projet avec ce nom existe déjà.' })
  async create(@Body() createProjectDto: CreateProjectDto): Promise<ProjectDto> {
    this.logger.log(`Creating new project: ${createProjectDto.nom}`);
    return await this.projectService.create(createProjectDto);
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer tous les projets avec pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Terme de recherche' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des projets récupérée avec succès.',
  })
  async findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
  ): Promise<{ data: ProjectDto[]; pager: Pager<ProjectDto> }> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    return await this.projectService.findAll(pageNum, limitNum, search);
  }

  @Get('enabled')
  @ApiOperation({ summary: 'Récupérer tous les projets actifs (version light)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des projets actifs récupérée avec succès.',
    type: [ProjectLightDto]
  })
  async findEnabled(): Promise<ProjectLightDto[]> {
    return await this.projectService.findEnabled();
  }

  @Get('stats')
  @ApiOperation({ summary: 'Récupérer les statistiques des projets' })
  @ApiResponse({ status: 200, description: 'Statistiques récupérées avec succès.' })
  async getStats() {
    return await this.projectService.getStats();
  }

  @Get('search')
  @ApiOperation({ summary: 'Rechercher des projets' })
  @ApiQuery({ name: 'q', required: true, type: String, description: 'Terme de recherche' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Résultats de recherche récupérés avec succès.',
    type: [ProjectLightDto]
  })
  async search(
    @Query('q') searchTerm: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<ProjectLightDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    return await this.projectService.search(searchTerm, pageNum, limitNum);
  }

  @Get('by-name/:nom')
  @ApiOperation({ summary: 'Récupérer un projet par nom' })
  @ApiResponse({ 
    status: 200, 
    description: 'Projet trouvé.',
    type: ProjectDto 
  })
  @ApiResponse({ status: 404, description: 'Projet non trouvé.' })
  async findByNom(@Param('nom') nom: string): Promise<ProjectDto> {
    return await this.projectService.findByNom(nom);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un projet par ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Projet trouvé.',
    type: ProjectDto 
  })
  @ApiResponse({ status: 404, description: 'Projet non trouvé.' })
  async findOne(@Param('id') id: string): Promise<ProjectDto> {
    return await this.projectService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Mettre à jour un projet' })
  @ApiResponse({ 
    status: 200, 
    description: 'Le projet a été mis à jour avec succès.',
    type: ProjectDto 
  })
  @ApiResponse({ status: 404, description: 'Projet non trouvé.' })
  @ApiResponse({ status: 409, description: 'Un projet avec ce nom existe déjà.' })
  async update(
    @Param('id') id: string,
    @Body() updateProjectDto: UpdateProjectDto,
  ): Promise<ProjectDto> {
    return await this.projectService.update(id, updateProjectDto);
  }

  @Post(':projectId/items/:itemId')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Ajouter un item à un projet' })
  @ApiResponse({ 
    status: 200, 
    description: 'L\'item a été ajouté au projet avec succès.',
    type: ProjectDto 
  })
  @ApiResponse({ status: 404, description: 'Projet ou item non trouvé.' })
  async addItem(
    @Param('projectId') projectId: string,
    @Param('itemId') itemId: string,
  ): Promise<ProjectDto> {
    return await this.projectService.addItem(projectId, itemId);
  }

  @Delete(':projectId/items/:itemId')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Retirer un item d\'un projet' })
  @ApiResponse({ 
    status: 200, 
    description: 'L\'item a été retiré du projet avec succès.',
    type: ProjectDto 
  })
  @ApiResponse({ status: 404, description: 'Projet non trouvé.' })
  async removeItem(
    @Param('projectId') projectId: string,
    @Param('itemId') itemId: string,
  ): Promise<ProjectDto> {
    return await this.projectService.removeItem(projectId, itemId);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Désactiver un projet (soft delete)' })
  @ApiResponse({ status: 204, description: 'Le projet a été désactivé avec succès.' })
  @ApiResponse({ status: 404, description: 'Projet non trouvé.' })
  async remove(@Param('id') id: string): Promise<void> {
    return await this.projectService.remove(id);
  }

  @Delete(':id/permanent')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer définitivement un projet (hard delete)' })
  @ApiResponse({ status: 204, description: 'Le projet a été supprimé définitivement.' })
  @ApiResponse({ status: 404, description: 'Projet non trouvé.' })
  async delete(@Param('id') id: string): Promise<void> {
    return await this.projectService.delete(id);
  }
}
