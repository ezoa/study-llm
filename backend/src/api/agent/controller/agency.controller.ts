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
import { AgencyService } from '../service/agency.service';
import { CreateAgencyDto } from '../dto/request/create-agency.dto';
import { UpdateAgencyDto } from '../dto/request/update-agency.dto';
import { AgencyDto, AgencyLightDto } from '../dto/response/agency.dto';
import { AuthGuard } from '@nestjs/passport';
import { Pager } from 'src/common/objects/pager';

@ApiTags('agencies')
@Controller('agencies')
export class AgencyController {
  private readonly logger = new Logger(AgencyController.name);

  constructor(private readonly agencyService: AgencyService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Créer une nouvelle agence' })
  @ApiResponse({ 
    status: 201, 
    description: 'L\'agence a été créée avec succès.',
    type: AgencyDto 
  })
  @ApiResponse({ status: 400, description: 'Données invalides.' })
  @ApiResponse({ status: 409, description: 'Une agence avec cet email, téléphone ou nom existe déjà.' })
  async create(@Body() createAgencyDto: CreateAgencyDto): Promise<AgencyDto> {
    this.logger.log(`Creating new agency with email: ${createAgencyDto.email}`);
    return await this.agencyService.create(createAgencyDto);
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer toutes les agences avec pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Terme de recherche' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des agences récupérée avec succès.',
  })
  async findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
  ): Promise<{ data: AgencyDto[]; pager: Pager<AgencyDto> }> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    this.logger.log(`Finding all agencies - Page: ${pageNum}, Limit: ${limitNum}, Search: ${search}`);
    return await this.agencyService.findAll(pageNum, limitNum, search);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Récupérer les statistiques des agences' })
  @ApiResponse({ status: 200, description: 'Statistiques récupérées avec succès.' })
  async getStats() {
    return await this.agencyService.getStats();
  }

  @Get('enabled')
  @ApiOperation({ summary: 'Récupérer toutes les agences actives' })
  @ApiResponse({ 
    status: 200, 
    description: 'Liste des agences actives récupérée avec succès.',
    type: [AgencyDto]
  })
  async findEnabled(): Promise<AgencyDto[]> {
    return await this.agencyService.findEnabled();
  }

  @Get('search')
  @ApiOperation({ summary: 'Rechercher des agences' })
  @ApiQuery({ name: 'q', required: true, type: String, description: 'Terme de recherche' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Numéro de page (défaut: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Nombre d\'éléments par page (défaut: 10)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Résultats de recherche récupérés avec succès.',
    type: [AgencyLightDto]
  })
  async search(
    @Query('q') searchTerm: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<AgencyLightDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    
    return await this.agencyService.search(searchTerm, pageNum, limitNum);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une agence par ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Agence trouvée.',
    type: AgencyDto 
  })
  @ApiResponse({ status: 404, description: 'Agence non trouvée.' })
  async findOne(@Param('id') id: string): Promise<AgencyDto> {
    this.logger.log(`Finding agency with ID: ${id}`);
    return await this.agencyService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Mettre à jour une agence' })
  @ApiResponse({ 
    status: 200, 
    description: 'L\'agence a été mise à jour avec succès.',
    type: AgencyDto 
  })
  @ApiResponse({ status: 404, description: 'Agence non trouvée.' })
  @ApiResponse({ status: 409, description: 'Une agence avec cet email, téléphone ou nom existe déjà.' })
  async update(
    @Param('id') id: string,
    @Body() updateAgencyDto: UpdateAgencyDto,
  ): Promise<AgencyDto> {
    this.logger.log(`Updating agency with ID: ${id}`);
    return await this.agencyService.update(id, updateAgencyDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Désactiver une agence (soft delete)' })
  @ApiResponse({ status: 204, description: 'L\'agence a été désactivée avec succès.' })
  @ApiResponse({ status: 404, description: 'Agence non trouvée.' })
  async remove(@Param('id') id: string): Promise<void> {
    this.logger.log(`Disabling agency with ID: ${id}`);
    return await this.agencyService.remove(id);
  }

  @Delete(':id/permanent')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer définitivement une agence (hard delete)' })
  @ApiResponse({ status: 204, description: 'L\'agence a été supprimée définitivement.' })
  @ApiResponse({ status: 404, description: 'Agence non trouvée.' })
  async delete(@Param('id') id: string): Promise<void> {
    this.logger.log(`Permanently deleting agency with ID: ${id}`);
    return await this.agencyService.delete(id);
  }
}