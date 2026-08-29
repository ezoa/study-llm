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
import { VisiteurService } from '../service/visiteur.service';
import { CreateVisiteurDto } from '../dto/request/create-visiteur.dto';
import { UpdateVisiteurDto } from '../dto/request/update-visiteur.dto';
import { VisiteurDto, VisiteurLightDto } from '../dto/response/visiteur.dto';
import { AuthGuard } from '@nestjs/passport';
import { Pager } from 'src/common/objects/pager';

@ApiTags('visiteurs')
@Controller('visiteurs')
export class VisiteurController {
  private readonly logger = new Logger(VisiteurController.name);

  constructor(private readonly visiteurService: VisiteurService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Créer un nouveau visiteur' })
  @ApiResponse({ 
    status: 201, 
    description: 'Le visiteur a été créé avec succès.',
    type: VisiteurDto 
  })
  @ApiResponse({ status: 400, description: 'Données invalides.' })
  @ApiResponse({ status: 409, description: 'Un visiteur avec cet email ou téléphone existe déjà.' })
  async create(@Body() createVisiteurDto: CreateVisiteurDto): Promise<VisiteurDto> {
    this.logger.log(`Creating new visiteur with email: ${createVisiteurDto.email}`);
    return await this.visiteurService.create(createVisiteurDto);
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer tous les visiteurs avec pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Terme de recherche' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des visiteurs récupérée avec succès.',
  })
  async findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
  ): Promise<Pager<VisiteurDto>> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    this.logger.log(`Finding all visiteurs - Page: ${pageNum}, Limit: ${limitNum}, Search: ${search}`);
    return await this.visiteurService.findAll(pageNum, limitNum, search);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Récupérer les statistiques des visiteurs' })
  @ApiResponse({ status: 200, description: 'Statistiques récupérées avec succès.' })
  async getStats() {
    return await this.visiteurService.getStats();
  }

  @Get('search')
  @ApiOperation({ summary: 'Rechercher des visiteurs' })
  @ApiQuery({ name: 'q', required: true, type: String, description: 'Terme de recherche' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Résultats de recherche récupérés avec succès.',
    type: [VisiteurLightDto]
  })
  async search(
    @Query('q') searchTerm: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<VisiteurLightDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    return await this.visiteurService.search(searchTerm, pageNum, limitNum);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un visiteur par ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Visiteur trouvé.',
    type: VisiteurDto 
  })
  @ApiResponse({ status: 404, description: 'Visiteur non trouvé.' })
  async findOne(@Param('id') id: string): Promise<VisiteurDto> {
    this.logger.log(`Finding visiteur with ID: ${id}`);
    return await this.visiteurService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Mettre à jour un visiteur' })
  @ApiResponse({ 
    status: 200, 
    description: 'Le visiteur a été mis à jour avec succès.',
    type: VisiteurDto 
  })
  @ApiResponse({ status: 404, description: 'Visiteur non trouvé.' })
  @ApiResponse({ status: 409, description: 'Un visiteur avec cet email ou téléphone existe déjà.' })
  async update(
    @Param('id') id: string,
    @Body() updateVisiteurDto: UpdateVisiteurDto,
  ): Promise<VisiteurDto> {
    this.logger.log(`Updating visiteur with ID: ${id}`);
    return await this.visiteurService.update(id, updateVisiteurDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Désactiver un visiteur (soft delete)' })
  @ApiResponse({ status: 204, description: 'Le visiteur a été désactivé avec succès.' })
  @ApiResponse({ status: 404, description: 'Visiteur non trouvé.' })
  async remove(@Param('id') id: string): Promise<void> {
    this.logger.log(`Disabling visiteur with ID: ${id}`);
    return await this.visiteurService.remove(id);
  }

  @Delete(':id/permanent')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer définitivement un visiteur (hard delete)' })
  @ApiResponse({ status: 204, description: 'Le visiteur a été supprimé définitivement.' })
  @ApiResponse({ status: 404, description: 'Visiteur non trouvé.' })
  async delete(@Param('id') id: string): Promise<void> {
    this.logger.log(`Permanently deleting visiteur with ID: ${id}`);
    return await this.visiteurService.delete(id);
  }
}
