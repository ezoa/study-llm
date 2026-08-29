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
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { PublicationService } from '../service/publication.service';
import { CreatePublicationDto } from '../dto/request/create-publication.dto';
import { UpdatePublicationDto } from '../dto/request/update-publication.dto';
import { PublicationDto, PublicationLightDto } from '../dto/response/publication.dto';
import { PublicationType } from '../model/publication.model';
import { Pager } from 'src/common/objects/pager';
import { PublicationFinderService } from '../service/publication-finder.service';

@ApiTags('publications')
@Controller('publications')
export class PublicationController {
  private readonly logger = new Logger(PublicationController.name);

  constructor(private readonly publicationService: PublicationService,
    private readonly publicationFinderService: PublicationFinderService
  ) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Créer une nouvelle publication' })
  @ApiResponse({ 
    status: 201, 
    description: 'La publication a été créée avec succès.',
    type: PublicationDto 
  })
  @ApiResponse({ status: 400, description: 'Données invalides.' })
  @ApiResponse({ status: 404, description: 'Propriété, projet, agent ou agence non trouvé.' })
  async create(@Body() createPublicationDto: CreatePublicationDto): Promise<PublicationDto> {
    this.logger.log(`Creating new publication of type: ${createPublicationDto.type}`);
    return await this.publicationService.create(createPublicationDto);
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer toutes les publications avec filtres avancés' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Terme de recherche' })
  @ApiQuery({ name: 'type', required: false, enum: PublicationType, description: 'Type de publication' })
  @ApiQuery({ name: 'minPrice', required: false, type: Number, description: 'Prix minimum' })
  @ApiQuery({ name: 'maxPrice', required: false, type: Number, description: 'Prix maximum' })
  @ApiQuery({ name: 'tags', required: false, type: [String], description: 'Tags à filtrer' })
  @ApiQuery({ name: 'agentId', required: false, type: String, description: 'ID de l\'agent' })
  @ApiQuery({ name: 'agencyId', required: false, type: String, description: 'ID de l\'agence' })
  @ApiQuery({ name: 'featured', required: false, type: Boolean, description: 'Publications en vedette' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des publications récupérée avec succès.',
  })
  async findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
    @Query('type') type?: PublicationType,
    @Query('minPrice') minPrice?: number,
    @Query('maxPrice') maxPrice?: number,
    @Query('tags') tags?: string | string[],
    @Query('agentId') agentId?: string,
    @Query('agencyId') agencyId?: string,
    @Query('featured') featured?: boolean,
  ): Promise<{ data: PublicationDto[]; pager: Pager<PublicationDto> }> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    const tagsArray = tags ? (Array.isArray(tags) ? tags : [tags]) : undefined;
    
    return await this.publicationService.findAll(
      pageNum, limitNum, search, type, minPrice, maxPrice, 
      tagsArray, agentId, agencyId, featured
    );
  }

  @Get('enabled')
  @ApiOperation({ summary: 'Récupérer toutes les publications actives (version light)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des publications actives récupérée avec succès.',
    type: [PublicationLightDto]
  })
  async findEnabled(): Promise<PublicationLightDto[]> {
    return await this.publicationService.findEnabled();
  }

  @Get('featured')
  @ApiOperation({ summary: 'Récupérer les publications en vedette' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre maximum d\'éléments (défaut: 10)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Publications en vedette récupérées avec succès.',
    type: [PublicationLightDto]
  })
  async findFeatured(@Query('limit') limit?: number): Promise<PublicationLightDto[]> {
    const limitNum = limit ? Number(limit) : 10;
    return await this.publicationFinderService.findFeatured(limitNum);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Récupérer les statistiques globales des publications' })
  @ApiResponse({ status: 200, description: 'Statistiques récupérées avec succès.' })
  async getStats() {
    return await this.publicationService.getStats();
  }

  @Get('stats/agent/:agentId')
  @ApiOperation({ summary: 'Récupérer les statistiques d\'un agent' })
  @ApiResponse({ status: 200, description: 'Statistiques de l\'agent récupérées avec succès.' })
  async getStatsByAgent(@Param('agentId') agentId: string) {
    return await this.publicationService.getStatsByAgent(agentId);
  }

  @Get('stats/agency/:agencyId')
  @ApiOperation({ summary: 'Récupérer les statistiques d\'une agence' })
  @ApiResponse({ status: 200, description: 'Statistiques de l\'agence récupérées avec succès.' })
  async getStatsByAgency(@Param('agencyId') agencyId: string) {
    return await this.publicationService.getStatsByAgency(agencyId);
  }

  @Get('search')
  @ApiOperation({ summary: 'Rechercher des publications' })
  @ApiQuery({ name: 'q', required: true, type: String, description: 'Terme de recherche' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Résultats de recherche récupérés avec succès.',
    type: [PublicationLightDto]
  })
  async search(
    @Query('q') searchTerm: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<PublicationLightDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    return await this.publicationService.search(searchTerm, pageNum, limitNum);
  }

  @Get('agent/:agentId')
  @ApiOperation({ summary: 'Récupérer les publications d\'un agent' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Publications de l\'agent récupérées avec succès.',
    type: [PublicationLightDto]
  })
  async findByAgent(
    @Param('agentId') agentId: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<PublicationLightDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.publicationFinderService.findByAgent(agentId, pageNum, limitNum);
  }

  @Get('agency/:agencyId')
  @ApiOperation({ summary: 'Récupérer les publications d\'une agence' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Publications de l\'agence récupérées avec succès.',
    type: [PublicationLightDto]
  })
  async findByAgency(
    @Param('agencyId') agencyId: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<PublicationLightDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.publicationFinderService.findByAgency(agencyId, pageNum, limitNum);
  }

  @Get('type/:type')
  @ApiOperation({ summary: 'Récupérer les publications par type' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Publications du type spécifié récupérées avec succès.',
    type: [PublicationLightDto]
  })
  async findByType(
    @Param('type') type: PublicationType,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<PublicationLightDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.publicationFinderService.findByType(type, pageNum, limitNum);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une publication par ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Publication trouvée.',
    type: PublicationDto 
  })
  @ApiResponse({ status: 404, description: 'Publication non trouvée.' })
  async findOne(@Param('id') id: string): Promise<PublicationDto> {
    return await this.publicationFinderService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mettre à jour une publication' })
  @ApiResponse({ 
    status: 200, 
    description: 'La publication a été mise à jour avec succès.',
    type: PublicationDto 
  })
  @ApiResponse({ status: 404, description: 'Publication non trouvée.' })
  async update(
    @Param('id') id: string,
    @Body() updatePublicationDto: UpdatePublicationDto,
  ): Promise<PublicationDto> {
    return await this.publicationService.update(id, updatePublicationDto);
  }

  @Post(':id/view')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Incrémenter le nombre de vues d\'une publication' })
  @ApiResponse({ status: 204, description: 'Nombre de vues incrémenté avec succès.' })
  @ApiResponse({ status: 404, description: 'Publication non trouvée.' })
  async incrementViews(@Param('id') id: string): Promise<void> {
    return await this.publicationService.incrementViews(id);
  }

  @Post(':id/favorite')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Ajouter une publication aux favoris' })
  @ApiResponse({ status: 204, description: 'Publication ajoutée aux favoris.' })
  async addToFavorites(@Param('id') id: string): Promise<void> {
    return await this.publicationService.addToFavorites(id);
  }

  @Delete(':id/favorite')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Retirer une publication des favoris' })
  @ApiResponse({ status: 204, description: 'Publication retirée des favoris.' })
  async removeFromFavorites(@Param('id') id: string): Promise<void> {
    return await this.publicationService.removeFromFavorites(id);
  }

  @Get(':id/favorite/check')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Vérifier si une publication est dans les favoris de l\'utilisateur' })
  @ApiResponse({ status: 200, description: 'Statut du favori vérifié.' })
  async checkFavorite(@Param('id') id: string, @Request() req: any): Promise<{ isFavorite: boolean }> {
    const isFavorite = await this.publicationService.isFavoriteForUser(id, req.user.id);
    return { isFavorite };
  }

  @Post(':id/contact')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Incrémenter le nombre de contacts d\'une publication' })
  @ApiResponse({ status: 204, description: 'Nombre de contacts incrémenté avec succès.' })
  async incrementContacts(@Param('id') id: string): Promise<void> {
    return await this.publicationService.incrementContacts(id);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Désactiver une publication (soft delete)' })
  @ApiResponse({ status: 204, description: 'La publication a été désactivée avec succès.' })
  @ApiResponse({ status: 404, description: 'Publication non trouvée.' })
  async remove(@Param('id') id: string): Promise<void> {
    return await this.publicationService.remove(id);
  }

  @Delete(':id/permanent')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer définitivement une publication (hard delete)' })
  @ApiResponse({ status: 204, description: 'La publication a été supprimée définitivement.' })
  @ApiResponse({ status: 404, description: 'Publication non trouvée.' })
  async delete(@Param('id') id: string): Promise<void> {
    return await this.publicationService.delete(id);
  }
}
