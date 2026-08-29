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
import { ProjectItemService } from '../service/project-item.service';
import { CreateProjectItemDto } from '../dto/request/create-project-item.dto';
import { UpdateProjectItemDto } from '../dto/request/update-project-item.dto';
import { ProjectItemDto, ProjectItemLightDto } from '../dto/response/project-item.dto';
import { Pager } from 'src/common/objects/pager';

@ApiTags('project-items')
@Controller('project-items')
export class ProjectItemController {
  private readonly logger = new Logger(ProjectItemController.name);

  constructor(private readonly projectItemService: ProjectItemService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Créer un nouvel item de projet' })
  @ApiResponse({ 
    status: 201, 
    description: 'L\'item de projet a été créé avec succès.',
    type: ProjectItemDto 
  })
  @ApiResponse({ status: 400, description: 'Données invalides.' })
  @ApiResponse({ status: 404, description: 'Type de propriété non trouvé.' })
  async create(@Body() createProjectItemDto: CreateProjectItemDto): Promise<ProjectItemDto> {
    this.logger.log(`Creating new project item: ${createProjectItemDto.description}`);
    return await this.projectItemService.create(createProjectItemDto);
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer tous les items de projet avec pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Terme de recherche' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des items de projet récupérée avec succès.',
  })
  async findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
  ): Promise<{ data: ProjectItemDto[]; pager: Pager<ProjectItemDto> }> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    return await this.projectItemService.findAll(pageNum, limitNum, search);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Récupérer les statistiques des items de projet' })
  @ApiResponse({ status: 200, description: 'Statistiques récupérées avec succès.' })
  async getStats() {
    return await this.projectItemService.getStats();
  }

  @Get('search')
  @ApiOperation({ summary: 'Rechercher des items de projet' })
  @ApiQuery({ name: 'q', required: true, type: String, description: 'Terme de recherche' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Résultats de recherche récupérés avec succès.',
    type: [ProjectItemLightDto]
  })
  async search(
    @Query('q') searchTerm: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<ProjectItemLightDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    return await this.projectItemService.search(searchTerm, pageNum, limitNum);
  }

  @Get('by-type/:typeId')
  @ApiOperation({ summary: 'Récupérer les items par type de propriété' })
  @ApiResponse({ 
    status: 200, 
    description: 'Items trouvés pour ce type.',
    type: [ProjectItemDto]
  })
  async findByType(@Param('typeId') typeId: string): Promise<ProjectItemDto[]> {
    return await this.projectItemService.findByType(typeId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un item de projet par ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Item de projet trouvé.',
    type: ProjectItemDto 
  })
  @ApiResponse({ status: 404, description: 'Item de projet non trouvé.' })
  async findOne(@Param('id') id: string): Promise<ProjectItemDto> {
    return await this.projectItemService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Mettre à jour un item de projet' })
  @ApiResponse({ 
    status: 200, 
    description: 'L\'item de projet a été mis à jour avec succès.',
    type: ProjectItemDto 
  })
  @ApiResponse({ status: 404, description: 'Item de projet non trouvé.' })
  async update(
    @Param('id') id: string,
    @Body() updateProjectItemDto: UpdateProjectItemDto,
  ): Promise<ProjectItemDto> {
    return await this.projectItemService.update(id, updateProjectItemDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Désactiver un item de projet (soft delete)' })
  @ApiResponse({ status: 204, description: 'L\'item de projet a été désactivé avec succès.' })
  @ApiResponse({ status: 404, description: 'Item de projet non trouvé.' })
  async remove(@Param('id') id: string): Promise<void> {
    return await this.projectItemService.remove(id);
  }

  @Delete(':id/permanent')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer définitivement un item de projet (hard delete)' })
  @ApiResponse({ status: 204, description: 'L\'item de projet a été supprimé définitivement.' })
  @ApiResponse({ status: 404, description: 'Item de projet non trouvé.' })
  async delete(@Param('id') id: string): Promise<void> {
    return await this.projectItemService.delete(id);
  }
}
